#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UI_PKG_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(UI_PKG_ROOT, "../..");
const UI_LIB_DIR = path.join(UI_PKG_ROOT, "src/lib/ui");
const MCP_DIR = path.join(UI_PKG_ROOT, "mcp");
const TOKENS_PATH = path.join(REPO_ROOT, "docs/src/lib/tokens.ts");
const BRIDGE_CSS_PATH = path.join(REPO_ROOT, "docs/src/styles/fractalstyler/bridge.css");
const APP_CSS_PATH = path.join(REPO_ROOT, "docs/src/app.css");
const FRACTALSTYLER_REG_PATH = "/Users/amrit/fractaldesign/packages/fractalstyler/registry.json";
const ROOT_SKILL_DIR = path.join(REPO_ROOT, "skills/fractalsvelte-shadcn");
const PKG_SKILL_DIR = path.join(UI_PKG_ROOT, "skills/fractalsvelte-shadcn");

const LOADED_FRACTALSTYLER_FILES = new Set([
	"gaps-pads-margins.css",
	"shapes-sizes.css",
	"containers.css",
	"border-elevation-focus.css",
	"motion-animation.css",
	"component-props.css",
	"types.css",
]);

function toPascalCase(name) {
	return name
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join("");
}

function copyDirClean(src, dest) {
	fs.rmSync(dest, { recursive: true, force: true });
	fs.mkdirSync(dest, { recursive: true });
	for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
		const s = path.join(src, entry.name);
		const d = path.join(dest, entry.name);
		if (entry.isDirectory()) copyDirClean(s, d);
		else fs.copyFileSync(s, d);
	}
}

function parseExports(indexContent) {
	const exported = new Set();
	for (const m of indexContent.matchAll(/\bas\s+([A-Za-z0-9_]+)/g)) {
		exported.add(m[1]);
	}
	for (const m of indexContent.matchAll(/export\s+(?:const|function|type)\s+([A-Za-z0-9_]+)/g)) {
		exported.add(m[1]);
	}
	return [...exported];
}

function buildComponentExample(name, pascalName, importStyle, exportsList, props) {
	const subpath = `@fractaldesign/fractalsvelte-shadcn/${name}`;
	const propSnippet = [
		props.hasVariant ? `variant="outline"` : "",
		props.hasSize ? `size="sm"` : "",
		props.hasShape ? `shape="modern"` : "",
	]
		.filter(Boolean)
		.join(" ");
	const attrStr = propSnippet ? ` ${propSnippet}` : "";

	if (importStyle === "namespace") {
		const hasRoot = exportsList.includes("Root");
		const tag = hasRoot ? `${pascalName}.Root` : `${pascalName}.${exportsList[0] ?? "Root"}`;
		return [
			`<script lang="ts">`,
			`\timport * as ${pascalName} from "${subpath}";`,
			`</script>`,
			``,
			`<${tag}${attrStr}>...</${tag}>`,
		].join("\n");
	}

	const primary = exportsList.find((e) => /^[A-Z]/.test(e)) ?? pascalName;
	return [
		`<script lang="ts">`,
		`\timport { ${primary} } from "${subpath}";`,
		`</script>`,
		``,
		`<${primary}${attrStr}>...</${primary}>`,
	].join("\n");
}

// 1. Scan all 62 UI component families
fs.mkdirSync(MCP_DIR, { recursive: true });
const componentDirs = fs
	.readdirSync(UI_LIB_DIR, { withFileTypes: true })
	.filter((d) => d.isDirectory() && fs.existsSync(path.join(UI_LIB_DIR, d.name, "index.ts")))
	.map((d) => d.name)
	.sort();

const components = componentDirs.map((name) => {
	const compDir = path.join(UI_LIB_DIR, name);
	const indexContent = fs.readFileSync(path.join(compDir, "index.ts"), "utf8");
	const pascalName = toPascalCase(name);
	const importStyle = /\bRoot\b/.test(indexContent) ? "namespace" : "named";
	const exportsList = parseExports(indexContent);

	const svelteFiles = fs
		.readdirSync(compDir)
		.filter((f) => f.endsWith(".svelte"))
		.map((f) => ({
			file: f,
			content: fs.readFileSync(path.join(compDir, f), "utf8"),
		}));

	const combined = svelteFiles.map((s) => s.content).join("\n");
	const docMatch = svelteFiles
		.map((s) => s.content.match(/<!--\s*@component\s+([\s\S]*?)\s*-->/))
		.find(Boolean);

	const hasVariant = /\bvariant\s*[?:=]/.test(combined);
	const hasSize = /\bsize\s*[?:=]/.test(combined);
	const hasShape = /\bshape\s*[?:=]/.test(combined);
	const shapeKind = /ContainerShape/.test(combined)
		? "ContainerShape"
		: /ControlShape/.test(combined)
			? "ControlShape"
			: null;
	const hasIconOnly = /\biconOnly\s*[?:=]/.test(combined);

	const props = { hasVariant, hasSize, hasShape, shapeKind, hasIconOnly };
	return {
		name,
		pascalName,
		subpath: `@fractaldesign/fractalsvelte-shadcn/${name}`,
		importStyle,
		exports: exportsList,
		description: docMatch ? docMatch[1].trim() : null,
		props,
		example: buildComponentExample(name, pascalName, importStyle, exportsList, props),
	};
});

// 2. Extract cascade order, tokens, and bridge vars
const appCss = fs.existsSync(APP_CSS_PATH) ? fs.readFileSync(APP_CSS_PATH, "utf8") : "";
const layerMatch = appCss.match(/@layer\s+[^;]+;/);
const cascadeOrder = layerMatch
	? layerMatch[0]
	: "@layer properties, fractalstyler, theme, tokens, base, components, types, utilities;";

const bridgeCss = fs.existsSync(BRIDGE_CSS_PATH)
	? fs.readFileSync(BRIDGE_CSS_PATH, "utf8")
	: "";
const bridgeVars = [...bridgeCss.matchAll(/^\s*(--[a-z0-9-]+)\s*:\s*([^;]+);/gm)].map((m) => ({
	name: m[1],
	value: m[2].trim(),
}));

const tokensSource = fs.existsSync(TOKENS_PATH) ? fs.readFileSync(TOKENS_PATH, "utf8") : "";

const pkgJson = JSON.parse(fs.readFileSync(path.join(UI_PKG_ROOT, "package.json"), "utf8"));

const catalog = {
	package: "@fractaldesign/fractalsvelte-shadcn",
	version: pkgJson.version,
	npm: "https://www.npmjs.com/package/@fractaldesign/fractalsvelte-shadcn",
	github: "https://github.com/fractalmandala/fractalsvelte-shadcn",
	cascadeOrder,
	axes: {
		variant: {
			shadcnNative: ["default", "secondary", "outline", "ghost", "destructive", "link"],
			fractalstyler: [
				"primary",
				"secondary",
				"themed",
				"soft",
				"outline",
				"ghost",
				"link",
				"info",
				"success",
				"warning",
				"danger",
				"neutral",
			],
			aliases: { primary: "default", danger: "destructive + data-fs-variant='danger'" },
			attribute: "data-fs-variant",
		},
		size: {
			shadcnNative: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
			extendedShort: ["md", "bs", "xl", "2xl", "3xl"],
			fractalHeightLadder: ["h-xs", "h-sm", "h-md", "h-bs", "h-lg", "h-xl", "h-2xl", "h-3xl"],
			modifiers: ["iconOnly (boolean -> data-icon-only='true')"],
			attribute: "data-fs-size",
		},
		shape: {
			ControlShape: ["rect", "mincurved", "modern", "curved", "round"],
			ContainerShape: ["rect", "mincurved", "modern", "curved"],
			attribute: "data-shape",
			note: "Omitting shape preserves the shadcn preset radius; passing shape applies an unlayered border-radius override.",
		},
		tone: {
			values: ["neutral", "info", "success", "warning", "danger"],
		},
	},
	bridgeVars,
	tokensSource,
	componentCount: components.length,
	components,
};

fs.writeFileSync(path.join(MCP_DIR, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n", "utf8");

// 3. Copy & annotate Fractalstyler registry.json
if (fs.existsSync(FRACTALSTYLER_REG_PATH)) {
	const rawReg = JSON.parse(fs.readFileSync(FRACTALSTYLER_REG_PATH, "utf8"));
	const annotated = rawReg.map((entry) => ({
		...entry,
		loadedInPackageStyles: LOADED_FRACTALSTYLER_FILES.has(entry.file),
	}));
	fs.writeFileSync(
		path.join(MCP_DIR, "fractalstyler-registry.json"),
		JSON.stringify(annotated),
		"utf8"
	);
	console.log(`Synced ${annotated.length} Fractalstyler registry entries.`);
} else {
	console.warn(`Warning: ${FRACTALSTYLER_REG_PATH} not found; keeping existing fractalstyler-registry.json if present.`);
}

// 4. Sync root skill -> packages/ui/skills/fractalsvelte-shadcn
if (fs.existsSync(ROOT_SKILL_DIR)) {
	copyDirClean(ROOT_SKILL_DIR, PKG_SKILL_DIR);
}

console.log(`Built MCP catalog for ${components.length} components at packages/ui/mcp/catalog.json.`);
