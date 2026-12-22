#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UI_PKG_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(UI_PKG_ROOT, "../..");
const DOCS_LIB = path.join(REPO_ROOT, "docs/src/lib");
const DOCS_UI = path.join(DOCS_LIB, "registry/ui");
const DOCS_STYLES = path.join(REPO_ROOT, "docs/src/styles");
const PRIMITIVES_LIB = path.join(REPO_ROOT, "packages/primitives/src/lib");
const LIB_DIR = path.join(UI_PKG_ROOT, "src/lib");

const SKIP_CN_CLASSES = new Set([
	"cn-menu-translucent",
	"cn-menu-target",
	"cn-logical-sides",
	"cn-rtl-flip",
	"cn-font-heading",
	"cn-toast",
	"cn-input-otp",
]);

function toTailwindArbitraryCalc(value) {
	return value.replace(/\[calc\(([^[\]]+)\)\]/g, (_match, expr) => {
		const vars = [];
		const protectedExpr = expr.replace(/var\((--[\w-]+)\)/g, (raw) => {
			vars.push(raw);
			return `§§${vars.length - 1}§§`;
		});
		const spaced = protectedExpr
			.replaceAll("_", " ")
			.replace(/(?<=[\w%)§])\s*([+*/-])\s*(?=\S)/g, " $1 ")
			.replace(/\s+/g, " ")
			.trim();
		const restored = spaced.replace(/§§(\d+)§§/g, (_m, i) => vars[Number(i)]);
		return `[calc(${restored.replaceAll(" ", "_")})]`;
	});
}

function escapeRegExp(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function injectStyleClasses(content, styleMap) {
	content = content
		.replace(/^[ \t]*<!--\s*parity-ignore(?:-file|-upstream)?:[^\n]*?-->[ \t]*\r?\n/gm, "")
		.replace(/^[ \t]*\/\/\s*parity-ignore(?:-file|-upstream)?:[^\n]*\r?\n/gm, "");

	const entries = Object.entries(styleMap)
		.filter(([className]) => !SKIP_CN_CLASSES.has(className) && !className.endsWith("-logical"))
		.sort(([a], [b]) => b.length - a.length)
		.map(([className, raw]) => {
			const classes = toTailwindArbitraryCalc(raw);
			return {
				className,
				classes,
				tokenRegex: new RegExp(`(?<![\\w-])${escapeRegExp(className)}(?![\\w-])`, "g"),
				dedupeRegex: classes
					? new RegExp(`(?<![\\w-])(?:${escapeRegExp(classes)}\\s*){2,}(?![\\w-])`, "g")
					: undefined,
			};
		});

	const valuesContainTokens = entries.some((e) => e.classes.includes("cn-"));
	const presentTokens = new Set(content.match(/cn-[\w-]+/g));

	for (const entry of entries) {
		if (!valuesContainTokens && !presentTokens.has(entry.className)) continue;
		content = content.replace(entry.tokenRegex, entry.classes);
		if (entry.dedupeRegex) content = content.replace(entry.dedupeRegex, entry.classes);
	}

	content = content.replace(/(?<![\w-])(cn-[\w-]+)(?![\w-])/g, (token) =>
		SKIP_CN_CLASSES.has(token) ? token : ""
	);
	content = content.replace(
		/(")([^"\\]*)(")/g,
		(_match, open, body, close) => `${open}${body.replace(/ {2,}/g, " ").trim()}${close}`
	);
	content = content.replace(/cn\(\s*""\s*,\s*/g, "cn(");
	return toTailwindArbitraryCalc(content);
}

function toPascalCase(name) {
	return name
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join("");
}

function copyDirClean(src, dest, transformFile) {
	fs.rmSync(dest, { recursive: true, force: true });
	fs.mkdirSync(dest, { recursive: true });
	for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
		const srcPath = path.join(src, entry.name);
		const destPath = path.join(dest, entry.name);
		if (entry.isDirectory()) {
			copyDirClean(srcPath, destPath, transformFile);
		} else if (transformFile) {
			transformFile(srcPath, destPath);
		} else {
			fs.copyFileSync(srcPath, destPath);
		}
	}
}

function rewriteImports(content, filePathInsideLib) {
	const dir = path.dirname(filePathInsideLib);
	const relToLib = path.relative(dir, LIB_DIR).replaceAll("\\", "/") || ".";
	const prefix = relToLib === "." ? "." : relToLib;

	return content
		.replaceAll('"$lib/utils.js"', `"${prefix}/utils.js"`)
		.replaceAll("'$lib/utils.js'", `'${prefix}/utils.js'`)
		.replaceAll('"$lib/variants.js"', `"${prefix}/variants.js"`)
		.replaceAll("'$lib/variants.js'", `'${prefix}/variants.js'`)
		.replaceAll('"$lib/tokens.js"', `"${prefix}/tokens.js"`)
		.replaceAll("'$lib/tokens.js'", `'${prefix}/tokens.js'`)
		.replaceAll('"$lib/registry/ui/', `"${prefix}/ui/`)
		.replaceAll("'$lib/registry/ui/", `'${prefix}/ui/`)
		.replaceAll('"$lib/registry/hooks/', `"${prefix}/hooks/`)
		.replaceAll("'$lib/registry/hooks/", `'${prefix}/hooks/`)
		.replaceAll(
			'"$lib/components/icon-placeholder/icon-placeholder.svelte"',
			`"${prefix}/internal/icon-placeholder.svelte"`
		)
		.replaceAll(
			'"@shadcn-svelte/primitives/',
			`"${prefix}/primitives/`
		);
}

// 1. Copy core helpers & hooks & primitives
fs.copyFileSync(path.join(DOCS_LIB, "tokens.ts"), path.join(LIB_DIR, "tokens.ts"));
fs.copyFileSync(path.join(DOCS_LIB, "variants.ts"), path.join(LIB_DIR, "variants.ts"));
fs.copyFileSync(path.join(DOCS_LIB, "utils.ts"), path.join(LIB_DIR, "utils.ts"));

fs.mkdirSync(path.join(LIB_DIR, "hooks"), { recursive: true });
fs.copyFileSync(
	path.join(DOCS_LIB, "registry/hooks/is-mobile.svelte.ts"),
	path.join(LIB_DIR, "hooks/is-mobile.svelte.ts")
);

copyDirClean(PRIMITIVES_LIB, path.join(LIB_DIR, "primitives"), (src, dest) => {
	fs.copyFileSync(src, dest);
});

// 2. Copy pure CSS stylesheets
const stylesDest = path.join(LIB_DIR, "styles");
fs.rmSync(stylesDest, { recursive: true, force: true });
fs.mkdirSync(stylesDest, { recursive: true });
fs.copyFileSync(path.join(DOCS_STYLES, "utilities.css"), path.join(stylesDest, "utilities.css"));
copyDirClean(path.join(DOCS_STYLES, "fractalstyler"), path.join(stylesDest, "fractalstyler"));
fs.writeFileSync(
	path.join(stylesDest, "index.css"),
	`@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;\n\n@import "./utilities.css";\n@import "./fractalstyler/index.css";\n`,
	"utf8"
);

// 3. Copy & flatten all UI components with style-nova.json
const styleMap = JSON.parse(
	fs.readFileSync(path.join(DOCS_LIB, "registry/styles/style-nova.json"), "utf8")
);
const uiDest = path.join(LIB_DIR, "ui");
copyDirClean(DOCS_UI, uiDest, (src, dest) => {
	if (/\.(svelte|ts|js)$/.test(src)) {
		let content = fs.readFileSync(src, "utf8");
		content = injectStyleClasses(content, styleMap);
		content = rewriteImports(content, dest);
		fs.writeFileSync(dest, content, "utf8");
	} else {
		fs.copyFileSync(src, dest);
	}
});

// 4. Generate src/lib/index.ts & update package.json exports
const componentDirs = fs
	.readdirSync(uiDest, { withFileTypes: true })
	.filter((d) => d.isDirectory() && fs.existsSync(path.join(uiDest, d.name, "index.ts")))
	.map((d) => d.name)
	.sort();

const indexLines = [
	`export * from "./tokens.js";`,
	`export * from "./variants.js";`,
	`export { cn, getComponentName, type ClassValue, type ClassArray, type ClassDictionary, type WithElementRef, type WithoutChild, type WithoutChildren, type WithoutChildrenOrChild } from "./utils.js";`,
	``,
];

const pkgPath = path.join(UI_PKG_ROOT, "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const exportsMap = {
	".": {
		types: "./dist/index.d.ts",
		svelte: "./dist/index.js",
		default: "./dist/index.js",
	},
	"./styles": {
		style: "./dist/styles/index.css",
		default: "./dist/styles/index.css",
	},
	"./styles/utilities.css": {
		style: "./dist/styles/utilities.css",
		default: "./dist/styles/utilities.css",
	},
	"./styles/fractalstyler": {
		style: "./dist/styles/fractalstyler/index.css",
		default: "./dist/styles/fractalstyler/index.css",
	},
	"./tokens": {
		types: "./dist/tokens.d.ts",
		default: "./dist/tokens.js",
	},
	"./variants": {
		types: "./dist/variants.d.ts",
		default: "./dist/variants.js",
	},
	"./utils": {
		types: "./dist/utils.d.ts",
		default: "./dist/utils.js",
	},
};

for (const name of componentDirs) {
	const indexContent = fs.readFileSync(path.join(uiDest, name, "index.ts"), "utf8");
	const pascal = toPascalCase(name);
	const isMultiPart = /\bRoot\b/.test(indexContent);
	if (isMultiPart) {
		indexLines.push(`export * as ${pascal} from "./ui/${name}/index.js";`);
	} else {
		indexLines.push(`export * from "./ui/${name}/index.js";`);
	}
	exportsMap[`./${name}`] = {
		types: `./dist/ui/${name}/index.d.ts`,
		svelte: `./dist/ui/${name}/index.js`,
		default: `./dist/ui/${name}/index.js`,
	};
}

fs.writeFileSync(path.join(LIB_DIR, "index.ts"), indexLines.join("\n") + "\n", "utf8");
pkg.exports = exportsMap;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, "\t") + "\n", "utf8");

console.log(`Synced ${componentDirs.length} UI component families into packages/ui/src/lib.`);
