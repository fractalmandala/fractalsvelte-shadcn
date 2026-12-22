#!/usr/bin/env node
/**
 * Mechanical contract linter for fractalsvelte-shadcn.
 * Inspired by vercel-labs/ui's check-code.mjs: every settled convention gets a script.
 *
 * Enforces:
 * 1. Zero Tailwind packages in any workspace package.json.
 * 2. Zero Tailwind CSS directives (@apply, @theme, @custom-variant, etc.) in active CSS.
 * 3. Master @layer cascade order in docs/src/app.css.
 * 4. @component docblocks on all core ported UI primitives.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

const FORBIDDEN_PACKAGES = new Set([
	"tailwindcss",
	"@tailwindcss/vite",
	"@tailwindcss/postcss",
	"@tailwindcss/cli",
	"tw-animate-css",
	"tailwind-variants",
	"tailwind-merge",
]);

const FORBIDDEN_CSS_DIRECTIVE =
	/@(import\s+["']tailwindcss|apply\b|theme\b|custom-variant\b|source\b|reference\b|utility\b|variant\b|plugin\b|config\b)/;

const EXPECTED_LAYER_ORDER =
	"@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;";

const CORE_COMPONENTS = [
	"docs/src/lib/registry/ui/button/button.svelte",
	"docs/src/lib/registry/ui/badge/badge.svelte",
	"docs/src/lib/registry/ui/alert/alert.svelte",
	"docs/src/lib/registry/ui/input/input.svelte",
	"docs/src/lib/registry/ui/textarea/textarea.svelte",
	"docs/src/lib/registry/ui/card/card.svelte",
	"docs/src/lib/registry/ui/toggle/toggle.svelte",
	"docs/src/lib/registry/ui/avatar/avatar.svelte",
	"docs/src/lib/registry/ui/select/select-trigger.svelte",
	"docs/src/lib/registry/ui/native-select/native-select.svelte",
	"docs/src/lib/registry/ui/dialog/dialog-content.svelte",
	"docs/src/lib/registry/ui/popover/popover-content.svelte",
	"docs/src/lib/registry/ui/switch/switch.svelte",
	"docs/src/lib/registry/ui/checkbox/checkbox.svelte",
	"docs/src/lib/registry/ui/kbd/kbd.svelte",
	"docs/src/lib/registry/ui/tabs/tabs-list.svelte",
];

function walkFiles(dir, predicate, out = []) {
	if (!fs.existsSync(dir)) return out;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (
			entry.name === "node_modules" ||
			entry.name === ".svelte-kit" ||
			entry.name === "dist" ||
			entry.name === "fixtures"
		) {
			continue;
		}
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) walkFiles(full, predicate, out);
		else if (predicate(full)) out.push(full);
	}
	return out;
}

// 1. Check all package.json files for forbidden Tailwind dependencies.
const pkgFiles = [
	path.join(ROOT, "package.json"),
	...walkFiles(path.join(ROOT, "docs"), (f) => path.basename(f) === "package.json"),
	...walkFiles(path.join(ROOT, "packages"), (f) => path.basename(f) === "package.json"),
	...walkFiles(path.join(ROOT, "sv-addons"), (f) => path.basename(f) === "package.json"),
	...walkFiles(path.join(ROOT, "repro"), (f) => path.basename(f) === "package.json"),
];

for (const file of pkgFiles) {
	const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
	for (const section of [
		"dependencies",
		"devDependencies",
		"peerDependencies",
		"optionalDependencies",
	]) {
		const deps = pkg[section];
		if (!deps) continue;
		for (const name of Object.keys(deps)) {
			if (FORBIDDEN_PACKAGES.has(name)) {
				errors.push(
					`[no-tailwind-pkg] ${path.relative(ROOT, file)} lists "${name}" in ${section}`
				);
			}
		}
	}
}

// 2. Check all active CSS files for forbidden Tailwind directives.
const cssDirs = [
	path.join(ROOT, "docs/src"),
	path.join(ROOT, "repro/src"),
	path.join(ROOT, "sv-addons"),
	path.join(ROOT, "packages/cli/src"),
];
for (const dir of cssDirs) {
	for (const file of walkFiles(dir, (f) => f.endsWith(".css"))) {
		const content = fs.readFileSync(file, "utf8");
		const match = FORBIDDEN_CSS_DIRECTIVE.exec(content);
		if (match) {
			errors.push(
				`[no-tailwind-css] ${path.relative(ROOT, file)} contains Tailwind directive "${match[0]}"`
			);
		}
	}
}

// 3. Check master @layer order in docs/src/app.css.
const appCssPath = path.join(ROOT, "docs/src/app.css");
const appCss = fs.readFileSync(appCssPath, "utf8");
if (!appCss.includes(EXPECTED_LAYER_ORDER)) {
	errors.push(
		`[cascade-order] docs/src/app.css must declare exact layer order: ${EXPECTED_LAYER_ORDER}`
	);
}

// 4. Check @component docblock on core ported UI components.
for (const rel of CORE_COMPONENTS) {
	const full = path.join(ROOT, rel);
	if (!fs.existsSync(full)) {
		errors.push(`[missing-component] ${rel} does not exist`);
		continue;
	}
	const content = fs.readFileSync(full, "utf8");
	if (!content.trimStart().startsWith("<!-- @component")) {
		errors.push(
			`[component-doc] ${rel} is missing a top-level <!-- @component ... --> docblock`
		);
	}
}

if (errors.length > 0) {
	console.error(`Contract check failed with ${errors.length} error(s):\n`);
	for (const err of errors) console.error(`  - ${err}`);
	process.exit(1);
}

console.log(
	`Contract check passed: ${pkgFiles.length} package.json files, pure CSS layers, cascade order, and ${CORE_COMPONENTS.length} core components verified.`
);
