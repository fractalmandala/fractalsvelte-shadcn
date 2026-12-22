#!/usr/bin/env node
/**
 * Byte-size budget tracker for fractalsvelte-shadcn CSS & runtime helpers.
 * Inspired by vercel-labs/ui's scripts/size.mjs + size-budget.json.
 *
 * Usage:
 *   node scripts/size.mjs          # Check current sizes against size-budget.json
 *   node scripts/size.mjs --write  # Update size-budget.json with current sizes
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BUDGET_PATH = path.join(ROOT, "size-budget.json");
const writeMode = process.argv.includes("--write");

function dirBytes(dir, ext) {
	let total = 0;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) total += dirBytes(full, ext);
		else if (!ext || entry.name.endsWith(ext)) total += fs.statSync(full).size;
	}
	return total;
}

const targets = {
	"docs/src/styles/utilities.css": () =>
		fs.statSync(path.join(ROOT, "docs/src/styles/utilities.css")).size,
	"docs/src/styles/fractalstyler (all css)": () =>
		dirBytes(path.join(ROOT, "docs/src/styles/fractalstyler"), ".css"),
	"docs/src/lib/tokens.ts": () => fs.statSync(path.join(ROOT, "docs/src/lib/tokens.ts")).size,
	"docs/src/lib/variants.ts": () =>
		fs.statSync(path.join(ROOT, "docs/src/lib/variants.ts")).size,
	"docs/src/lib/utils.ts": () => fs.statSync(path.join(ROOT, "docs/src/lib/utils.ts")).size,
	"repro/src/styles/utilities.css": () =>
		fs.statSync(path.join(ROOT, "repro/src/styles/utilities.css")).size,
};

const measured = {};
for (const [name, fn] of Object.entries(targets)) {
	measured[name] = fn();
}

if (writeMode || !fs.existsSync(BUDGET_PATH)) {
	const budgets = {};
	for (const [name, bytes] of Object.entries(measured)) {
		// 5% headroom above current baseline
		budgets[name] = Math.ceil(bytes * 1.05);
	}
	fs.writeFileSync(BUDGET_PATH, JSON.stringify(budgets, null, "\t") + "\n", "utf8");
	console.log("Updated size-budget.json:");
	for (const [name, bytes] of Object.entries(measured)) {
		console.log(
			`  ${name}: ${(bytes / 1024).toFixed(1)} KB (budget ${(budgets[name] / 1024).toFixed(1)} KB)`
		);
	}
	process.exit(0);
}

const budgets = JSON.parse(fs.readFileSync(BUDGET_PATH, "utf8"));
let failed = false;

for (const [name, bytes] of Object.entries(measured)) {
	const limit = budgets[name];
	const status = limit === undefined ? "UNTRACKED" : bytes > limit ? "OVER" : "OK";
	if (status === "OVER") failed = true;
	const limitStr = limit !== undefined ? `${(limit / 1024).toFixed(1)} KB` : "none";
	console.log(`  [${status}] ${name}: ${(bytes / 1024).toFixed(1)} KB / ${limitStr}`);
}

if (failed) {
	console.error(
		"\nSize budget exceeded! Reduce asset size or update with `node scripts/size.mjs --write`."
	);
	process.exit(1);
}
console.log("\nAll size budgets passed.");
