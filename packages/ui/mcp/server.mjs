#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP server for @fractaldesign/fractalsvelte-shadcn.
 * Helps AI agents compose layouts/designs, use all 62 components, style with
 * Fractalstyler, scaffold new components, and lint generated code.
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, "catalog.json");
const REGISTRY_PATH = path.join(__dirname, "fractalstyler-registry.json");

const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));
const fractalRegistry = fs.existsSync(REGISTRY_PATH)
	? JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"))
	: [];

const LAYOUT_RECIPES = {
	"app-shell": {
		title: "Application Shell (Sidebar + Header + Main Content)",
		components: ["sidebar", "breadcrumb", "button", "avatar"],
		code: `<script lang="ts">
\timport * as Sidebar from "@fractaldesign/fractalsvelte-shadcn/sidebar";
\timport { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Sidebar.Provider>
\t<Sidebar.Root>
\t\t<Sidebar.Header class="pad-md">Workspace</Sidebar.Header>
\t\t<Sidebar.Content class="box gap-sm pad-sm">
\t\t\t<Sidebar.Group>
\t\t\t\t<Sidebar.GroupLabel>Navigation</Sidebar.GroupLabel>
\t\t\t\t<Sidebar.Menu>
\t\t\t\t\t<Sidebar.MenuItem><Sidebar.MenuButton>Overview</Sidebar.MenuButton></Sidebar.MenuItem>
\t\t\t\t</Sidebar.Menu>
\t\t\t</Sidebar.Group>
\t\t</Sidebar.Content>
\t</Sidebar.Root>
\t<main class="box full min0">
\t\t<header class="row xbetween ycenter pad-md border-b">
\t\t\t<Sidebar.Trigger />
\t\t\t<Button variant="themed" size="sm" shape="modern">New</Button>
\t\t</header>
\t\t<div class="box gap-xl pad-lg clamp-xl">
\t\t\t<!-- Page content -->
\t\t</div>
\t</main>
</Sidebar.Provider>`,
	},
	settings: {
		title: "Settings Page (Tabs + Card + Field)",
		components: ["tabs", "card", "field", "input", "switch", "button"],
		code: `<script lang="ts">
\timport * as Tabs from "@fractaldesign/fractalsvelte-shadcn/tabs";
\timport * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
\timport * as Field from "@fractaldesign/fractalsvelte-shadcn/field";
\timport { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
\timport { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<section class="box gap-xl clamp-lg pad-lg">
\t<header class="box gap-sm">
\t\t<h1>Settings</h1>
\t\t<p class="text-muted-foreground">Manage your account preferences.</p>
\t</header>
\t<Tabs.Root value="general" class="box gap-lg">
\t\t<Tabs.List shape="modern">
\t\t\t<Tabs.Trigger value="general">General</Tabs.Trigger>
\t\t\t<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
\t\t</Tabs.List>
\t\t<Tabs.Content value="general">
\t\t\t<Card.Root shape="curved">
\t\t\t\t<Card.Header>
\t\t\t\t\t<Card.Title>Profile</Card.Title>
\t\t\t\t\t<Card.Description>Update your public display name.</Card.Description>
\t\t\t\t</Card.Header>
\t\t\t\t<Card.Content class="box gap-bs">
\t\t\t\t\t<Field.Field>
\t\t\t\t\t\t<Field.Label>Display Name</Field.Label>
\t\t\t\t\t\t<Input shape="modern" placeholder="Ada Lovelace" />
\t\t\t\t\t</Field.Field>
\t\t\t\t</Card.Content>
\t\t\t\t<Card.Footer class="row xright gap-sm">
\t\t\t\t\t<Button variant="themed" shape="modern">Save</Button>
\t\t\t\t</Card.Footer>
\t\t\t</Card.Root>
\t\t</Tabs.Content>
\t</Tabs.Root>
</section>`,
	},
	dashboard: {
		title: "KPI Dashboard Grid",
		components: ["card", "badge", "table", "button"],
		code: `<script lang="ts">
\timport * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
\timport { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
</script>

<section class="box gap-xl clamp-2xl pad-lg">
\t<div class="grid gap-lg" style="grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))">
\t\t<Card.Root shape="curved">
\t\t\t<Card.Header class="row xbetween ycenter">
\t\t\t\t<Card.Title>Revenue</Card.Title>
\t\t\t\t<Badge variant="success" shape="round">+12.4%</Badge>
\t\t\t</Card.Header>
\t\t\t<Card.Content><strong>$48,290</strong></Card.Content>
\t\t</Card.Root>
\t</div>
</section>`,
	},
	"modal-form": {
		title: "Modal Dialog Form",
		components: ["dialog", "field", "input", "textarea", "button"],
		code: `<script lang="ts">
\timport * as Dialog from "@fractaldesign/fractalsvelte-shadcn/dialog";
\timport * as Field from "@fractaldesign/fractalsvelte-shadcn/field";
\timport { Input } from "@fractaldesign/fractalsvelte-shadcn/input";
\timport { Textarea } from "@fractaldesign/fractalsvelte-shadcn/textarea";
\timport { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
</script>

<Dialog.Root>
\t<Dialog.Trigger>
\t\t{#snippet child({ props })}
\t\t\t<Button variant="themed" shape="modern" {...props}>Create Item</Button>
\t\t{/snippet}
\t</Dialog.Trigger>
\t<Dialog.Content shape="curved" class="box gap-bs">
\t\t<Dialog.Header>
\t\t\t<Dialog.Title>Create Item</Dialog.Title>
\t\t\t<Dialog.Description>Add details below.</Dialog.Description>
\t\t</Dialog.Header>
\t\t<Field.Field>
\t\t\t<Field.Label>Name</Field.Label>
\t\t\t<Input shape="modern" />
\t\t</Field.Field>
\t\t<Field.Field>
\t\t\t<Field.Label>Notes</Field.Label>
\t\t\t<Textarea shape="modern" />
\t\t</Field.Field>
\t\t<Dialog.Footer class="row xright gap-sm">
\t\t\t<Button variant="themed" shape="modern">Submit</Button>
\t\t</Dialog.Footer>
\t</Dialog.Content>
</Dialog.Root>`,
	},
	"card-grid": {
		title: "Responsive Card Grid",
		components: ["card", "badge", "button"],
		code: `<section class="box gap-lg pad-lg clamp-xl">
\t<div class="row wrap gap-lg">
\t\t<!-- Card.Root items with shape="curved" -->
\t</div>
</section>`,
	},
	chat: {
		title: "AI Conversation Thread",
		components: ["message-scroller", "message", "bubble", "marker", "button"],
		code: `<script lang="ts">
\timport * as Message from "@fractaldesign/fractalsvelte-shadcn/message";
\timport * as Bubble from "@fractaldesign/fractalsvelte-shadcn/bubble";
\timport * as Marker from "@fractaldesign/fractalsvelte-shadcn/marker";
</script>

<div class="box gap-bs clamp-lg pad-md">
\t<Message.Root>
\t\t<Bubble.Root>How can I help build your UI today?</Bubble.Root>
\t</Message.Root>
\t<Marker.Root role="status">
\t\t<Marker.Content class="shimmer">Thinking…</Marker.Content>
\t</Marker.Root>
</div>`,
	},
};

const TOOLS = [
	{
		name: "list_components",
		description:
			"List all 62 @fractaldesign/fractalsvelte-shadcn UI component families with their subpath imports and supported unified props (variant, size, shape, iconOnly).",
		inputSchema: {
			type: "object",
			properties: {
				query: { type: "string", description: "Optional substring filter on component name or description." },
				hasVariant: { type: "boolean", description: "Filter components that accept a variant prop." },
				hasSize: { type: "boolean", description: "Filter components that accept a size prop." },
				hasShape: { type: "boolean", description: "Filter components that accept a shape prop." },
			},
		},
	},
	{
		name: "get_component",
		description:
			"Get exact Svelte 5 import statement, exported symbols, unified prop support (variant/size/shape/iconOnly), and usage snippet for a component.",
		inputSchema: {
			type: "object",
			properties: {
				name: { type: "string", description: "Component folder name (e.g. 'button', 'card', 'dialog', 'badge')." },
			},
			required: ["name"],
		},
	},
	{
		name: "get_props_and_tokens",
		description:
			"Inspect the unified variant, size, shape, tone prop axes, Fractalstyler CSS cascade order, and CSS custom property bridge.",
		inputSchema: {
			type: "object",
			properties: {
				axis: {
					type: "string",
					enum: ["all", "variant", "size", "shape", "tone", "bridge", "cascade"],
					description: "Which axis or section to return (default: 'all').",
				},
			},
		},
	},
	{
		name: "search_fractalstyler",
		description:
			"Search the Fractalstyler CSS class registry by class name, CSS property, description, file, or cascade layer.",
		inputSchema: {
			type: "object",
			properties: {
				query: { type: "string", description: "Search term (e.g. 'row', 'gap-md', 'elevated', 'rounded', 'flex')." },
				file: { type: "string", description: "Optional Fractalstyler CSS filename filter (e.g. 'containers.css', 'shapes-sizes.css')." },
				cascade: { type: "string", description: "Optional cascade layer filter ('base', 'components', 'types', 'utility')." },
				loadedOnly: {
					type: "boolean",
					description: "If true, only return classes from layers loaded by @fractaldesign/fractalsvelte-shadcn/styles (default: false).",
				},
				limit: { type: "number", description: "Max results to return (default: 20, max: 50)." },
			},
			required: ["query"],
		},
	},
	{
		name: "get_setup_guide",
		description:
			"Get npm install, pure CSS stylesheet import, dark mode, cascade rules, and MCP setup instructions for @fractaldesign/fractalsvelte-shadcn.",
		inputSchema: { type: "object", properties: {} },
	},
	{
		name: "get_layout_recipes",
		description:
			"Get canonical Svelte 5 + Fractalstyler layout composition recipes built from @fractaldesign/fractalsvelte-shadcn components.",
		inputSchema: {
			type: "object",
			properties: {
				recipe: {
					type: "string",
					enum: ["all", "app-shell", "settings", "dashboard", "modal-form", "card-grid", "chat"],
					description: "Which layout recipe to return (default: 'all').",
				},
			},
		},
	},
	{
		name: "scaffold_component",
		description:
			"Generate compliant Svelte 5 component file(s) and index.ts barrel wired to @fractaldesign/fractalsvelte-shadcn/{tokens,variants,utils} and unified variant/size/shape props.",
		inputSchema: {
			type: "object",
			properties: {
				name: { type: "string", description: "Kebab-case component name (e.g. 'stepper', 'status-pill')." },
				kind: {
					type: "string",
					enum: ["control", "container", "multipart"],
					description: "Component kind: 'control' (ControlShape), 'container' (ContainerShape), or 'multipart' (Root + parts).",
				},
				variant: { type: "boolean", description: "Include unified variant prop (default: true)." },
				size: { type: "boolean", description: "Include unified size prop (default: true)." },
				shape: { type: "boolean", description: "Include unified shape prop (default: true)." },
				iconOnly: { type: "boolean", description: "Include iconOnly boolean prop (default: false)." },
				parts: {
					type: "array",
					items: { type: "string" },
					description: "For 'multipart' kind, sub-part names (default: ['Root', 'Header', 'Content']).",
				},
			},
			required: ["name"],
		},
	},
	{
		name: "lint_snippet",
		description:
			"Validate a Svelte or CSS snippet against fractalsvelte-shadcn & Fractalstyler rules (no Tailwind, no legacy imports, no raw hex, no hand-rolled shipped ARIA roles, valid shape usage).",
		inputSchema: {
			type: "object",
			properties: {
				code: { type: "string", description: "Svelte or CSS source code to validate." },
				isComponentFile: {
					type: "boolean",
					description: "If true, also checks for a top-level <!-- @component ... --> docblock.",
				},
			},
			required: ["code"],
		},
	},
];

const RESOURCES = [
	{
		uri: "fractalsvelte-shadcn://catalog",
		name: "Component & Prop Catalog",
		description: "Complete JSON catalog of all 62 components, prop axes, and bridge variables.",
		mimeType: "application/json",
	},
	{
		uri: "fractalsvelte-shadcn://fractalstyler-registry",
		name: "Fractalstyler Registry",
		description: "Annotated Fractalstyler CSS class registry.",
		mimeType: "application/json",
	},
];

function textResult(data) {
	return {
		content: [
			{
				type: "text",
				text: typeof data === "string" ? data : JSON.stringify(data, null, 2),
			},
		],
	};
}

function toPascal(name) {
	return String(name)
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9-]+/g, "-")
		.split("-")
		.filter(Boolean)
		.map((p) => p.charAt(0).toUpperCase() + p.slice(1))
		.join("");
}

function buildScaffold(args) {
	const rawName = String(args.name ?? "custom-component")
		.trim()
		.toLowerCase()
		.replace(/[^a-z0-9-]+/g, "-");
	const pascal = toPascal(rawName) || "CustomComponent";
	const kind = args.kind ?? "control";
	const withVariant = args.variant !== false;
	const withSize = args.size !== false;
	const withShape = args.shape !== false;
	const withIconOnly = Boolean(args.iconOnly);
	const shapeType = kind === "control" ? "ControlShape" : "ContainerShape";
	const tag = kind === "control" ? "button" : "div";

	const tokenImports = [
		withShape ? `type ${shapeType}` : "",
		withSize ? "type ExtendedSize, resolveFractalSize" : "",
		withVariant ? "type FractalVariant, normalizeShadcnVariant, resolveFractalVariant" : "",
	]
		.filter(Boolean)
		.join(", ");

	const svelte = [
		`<!-- @component ${pascal} ${kind} component using @fractaldesign/fractalsvelte-shadcn unified props. -->`,
		`<script lang="ts" module>`,
		`\timport { tv, type VariantProps } from "@fractaldesign/fractalsvelte-shadcn/variants";`,
		tokenImports
			? `\timport { ${tokenImports} } from "@fractaldesign/fractalsvelte-shadcn/tokens";`
			: "",
		`\timport { cn, type WithElementRef } from "@fractaldesign/fractalsvelte-shadcn/utils";`,
		`\timport type { ${kind === "control" ? "HTMLButtonAttributes" : "HTMLAttributes"} } from "svelte/elements";`,
		``,
		`\texport const ${rawName.replace(/-/g, "")}Variants = tv({`,
		`\t\tbase: "${kind === "control" ? "row ycenter gap-sm border outline-none select-none" : "box gap-bs border bg-card text-card-foreground"}",`,
		`\t\tvariants: {`,
		withVariant
			? `\t\t\tvariant: {\n\t\t\t\tdefault: "bg-primary text-primary-foreground",\n\t\t\t\toutline: "bg-transparent border",\n\t\t\t},`
			: "",
		withSize
			? `\t\t\tsize: {\n\t\t\t\tdefault: "${kind === "control" ? "h-lg px-md text-sm" : "pad-bs"}",\n\t\t\t\tsm: "${kind === "control" ? "h-bs px-sm text-xs" : "pad-sm"}",\n\t\t\t},`
			: "",
		`\t\t},`,
		`\t\tdefaultVariants: {`,
		withVariant ? `\t\t\tvariant: "default",` : "",
		withSize ? `\t\t\tsize: "default",` : "",
		`\t\t},`,
		`\t});`,
		``,
		withVariant
			? `\texport type ${pascal}Variant = VariantProps<typeof ${rawName.replace(/-/g, "")}Variants>["variant"] | FractalVariant;`
			: "",
		withSize
			? `\texport type ${pascal}Size = VariantProps<typeof ${rawName.replace(/-/g, "")}Variants>["size"] | ExtendedSize;`
			: "",
		`\texport type ${pascal}Props = WithElementRef<${kind === "control" ? "HTMLButtonAttributes" : "HTMLAttributes<HTMLDivElement>"}> & {`,
		withVariant ? `\t\tvariant?: ${pascal}Variant;` : "",
		withSize ? `\t\tsize?: ${pascal}Size;` : "",
		withShape ? `\t\tshape?: ${shapeType};` : "",
		withIconOnly ? `\t\ticonOnly?: boolean;` : "",
		`\t};`,
		`</script>`,
		``,
		`<script lang="ts">`,
		`\tlet {`,
		`\t\tref = $bindable(null),`,
		withVariant ? `\t\tvariant = "default",` : "",
		withSize ? `\t\tsize = "default",` : "",
		withShape ? `\t\tshape = undefined,` : "",
		withIconOnly ? `\t\ticonOnly = false,` : "",
		`\t\tclass: className,`,
		`\t\tchildren,`,
		`\t\t...restProps`,
		`\t}: ${pascal}Props = $props();`,
		withVariant ? `\tconst fsVariant = $derived(resolveFractalVariant(variant));` : "",
		withSize ? `\tconst fsSize = $derived(resolveFractalSize(size));` : "",
		withVariant
			? `\tconst nativeVariant = $derived(normalizeShadcnVariant<"default" | "outline">(variant, "default"));`
			: "",
		withSize
			? `\tconst nativeSize = $derived((fsSize ? "default" : size) as "default" | "sm");`
			: "",
		`</script>`,
		``,
		`<${tag}`,
		`\tbind:this={ref}`,
		`\tdata-slot="${rawName}"`,
		withShape ? `\tdata-shape={shape}` : "",
		withVariant ? `\tdata-fs-variant={fsVariant}` : "",
		withSize ? `\tdata-fs-size={fsSize}` : "",
		withIconOnly ? `\tdata-icon-only={iconOnly || undefined}` : "",
		`\tclass={cn(${rawName.replace(/-/g, "")}Variants({ ${[withVariant ? "variant: nativeVariant" : "", withSize ? "size: nativeSize" : ""].filter(Boolean).join(", ")} }), className)}`,
		`\t{...restProps}`,
		`>`,
		`\t{@render children?.()}`,
		`</${tag}>`,
	]
		.filter((l) => l !== "")
		.join("\n");

	const files = {
		[`${rawName}.svelte`]: svelte,
		"index.ts": `export { default as ${pascal}, type ${pascal}Props } from "./${rawName}.svelte";\n`,
	};

	if (kind === "multipart") {
		const parts = Array.isArray(args.parts) && args.parts.length ? args.parts : ["Root", "Header", "Content"];
		const barrelLines = [`import Root from "./${rawName}.svelte";`];
		for (const p of parts) {
			if (p === "Root") continue;
			const slug = p.toLowerCase();
			files[`${rawName}-${slug}.svelte`] = [
				`<!-- @component ${pascal}.${p} slot part. -->`,
				`<script lang="ts">`,
				`\timport { cn, type WithElementRef } from "@fractaldesign/fractalsvelte-shadcn/utils";`,
				`\timport type { HTMLAttributes } from "svelte/elements";`,
				`\tlet { ref = $bindable(null), class: className, children, ...restProps }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();`,
				`</script>`,
				`<div bind:this={ref} data-slot="${rawName}-${slug}" class={cn("box gap-sm", className)} {...restProps}>{@render children?.()}</div>`,
			].join("\n");
			barrelLines.push(`import ${p} from "./${rawName}-${slug}.svelte";`);
		}
		barrelLines.push(`export { ${parts.join(", ")} };`);
		files["index.ts"] = barrelLines.join("\n") + "\n";
	}

	return { name: rawName, pascalName: pascal, kind, files };
}

function lintSnippet(code, isComponentFile = false) {
	const diagnostics = [];
	if (/["'](?:tailwindcss|@tailwindcss\/vite|tw-animate-css|tailwind-variants|tailwind-merge)["']/.test(code)) {
		diagnostics.push({
			rule: "no-tailwind-import",
			severity: "error",
			message: "Forbidden Tailwind package import. Use @fractaldesign/fractalsvelte-shadcn/{tokens,variants,utils,styles}.",
		});
	}
	const twDir = /@(import\s+["']tailwindcss|apply\b|theme\b|custom-variant\b|source\b|reference\b|utility\b)/.exec(code);
	if (twDir) {
		diagnostics.push({
			rule: "no-tailwind-directive",
			severity: "error",
			message: `Forbidden Tailwind CSS directive "${twDir[0]}". Use pure CSS or Fractalstyler classes.`,
		});
	}
	if (/\$lib\/components\/ui\//.test(code)) {
		diagnostics.push({
			rule: "use-package-subpath",
			severity: "error",
			message: 'Replace "$lib/components/ui/<name>" with "@fractaldesign/fractalsvelte-shadcn/<name>".',
		});
	}
	const hex = /#[0-9a-fA-F]{3,8}\b/.exec(code);
	if (hex) {
		diagnostics.push({
			rule: "no-raw-hex",
			severity: "warning",
			message: `Raw hex color "${hex[0]}" found. Prefer semantic CSS variables like var(--primary) or var(--bg-surface).`,
		});
	}
	if (/\sstyle\s*=\s*["'{]/.test(code)) {
		diagnostics.push({
			rule: "no-inline-style",
			severity: "warning",
			message: "Avoid inline style=... attributes; use Fractalstyler utility classes or CSS variables.",
		});
	}
	const roleMatch = /role\s*=\s*["'](dialog|menu|tablist|switch|listbox|radiogroup|alert)["']/.exec(code);
	if (roleMatch) {
		diagnostics.push({
			rule: "no-hand-rolled-role",
			severity: "warning",
			message: `Found hand-rolled role="${roleMatch[1]}". Prefer the shipped @fractaldesign/fractalsvelte-shadcn component.`,
		});
	}
	if (/<(?:Card\.Root|Textarea|Dialog\.Content|Popover\.Content|Alert\.Root)\b[^>]*\bshape\s*=\s*["']round["']/.test(code)) {
		diagnostics.push({
			rule: "container-shape-no-round",
			severity: "error",
			message: 'Multi-line containers accept ContainerShape ("rect" | "mincurved" | "modern" | "curved"), not "round".',
		});
	}
	if (isComponentFile && !code.trimStart().startsWith("<!-- @component")) {
		diagnostics.push({
			rule: "missing-component-docblock",
			severity: "error",
			message: "Component file must start with a <!-- @component ... --> docblock.",
		});
	}
	return { valid: diagnostics.filter((d) => d.severity === "error").length === 0, diagnostics };
}

function handleToolCall(name, args = {}) {
	if (name === "list_components") {
		const q = (args.query ?? "").toLowerCase().trim();
		const items = catalog.components.filter((c) => {
			if (q && !c.name.includes(q) && !(c.description ?? "").toLowerCase().includes(q)) return false;
			if (args.hasVariant !== undefined && c.props.hasVariant !== args.hasVariant) return false;
			if (args.hasSize !== undefined && c.props.hasSize !== args.hasSize) return false;
			if (args.hasShape !== undefined && c.props.hasShape !== args.hasShape) return false;
			return true;
		});
		return textResult({
			count: items.length,
			components: items.map((c) => ({
				name: c.name,
				subpath: c.subpath,
				importStyle: c.importStyle,
				props: c.props,
				description: c.description,
			})),
		});
	}

	if (name === "get_component") {
		const target = String(args.name ?? "").toLowerCase().trim();
		const comp = catalog.components.find(
			(c) => c.name === target || c.pascalName.toLowerCase() === target
		);
		if (!comp) {
			const suggestions = catalog.components.filter((c) => c.name.includes(target)).map((c) => c.name);
			return textResult({ error: `Component "${args.name}" not found.`, suggestions });
		}
		return textResult(comp);
	}

	if (name === "get_props_and_tokens") {
		const axis = args.axis ?? "all";
		if (axis === "all") {
			return textResult({ cascadeOrder: catalog.cascadeOrder, axes: catalog.axes, bridgeVars: catalog.bridgeVars });
		}
		if (axis === "bridge") return textResult({ bridgeVars: catalog.bridgeVars });
		if (axis === "cascade") return textResult({ cascadeOrder: catalog.cascadeOrder });
		return textResult({ [axis]: catalog.axes[axis] ?? null });
	}

	if (name === "search_fractalstyler") {
		const q = String(args.query ?? "").toLowerCase().trim();
		const limit = Math.min(Math.max(Number(args.limit ?? 20), 1), 50);
		const matches = fractalRegistry
			.filter((entry) => {
				if (args.loadedOnly && !entry.loadedInPackageStyles) return false;
				if (args.file && entry.file !== args.file) return false;
				if (args.cascade && entry.cascade !== args.cascade) return false;
				if (!q) return true;
				return (
					(entry.class ?? "").toLowerCase().includes(q) ||
					(entry.property ?? "").toLowerCase().includes(q) ||
					(entry.description ?? "").toLowerCase().includes(q)
				);
			})
			.slice(0, limit);
		return textResult({ count: matches.length, results: matches });
	}

	if (name === "get_setup_guide") {
		return textResult({
			package: catalog.package,
			version: catalog.version,
			npm: catalog.npm,
			github: catalog.github,
			install: "pnpm add @fractaldesign/fractalsvelte-shadcn",
			stylesImport: 'import "@fractaldesign/fractalsvelte-shadcn/styles";',
			cascadeOrder: catalog.cascadeOrder,
			darkMode: "Toggle .dark on <html> (e.g. via mode-watcher).",
			rules: [
				"Zero Tailwind: never add tailwindcss, @apply, @theme, or @custom-variant.",
				"Namespace import for multi-part components (exporting Root), named import for single components.",
				"Pass variant/size/shape/iconOnly props directly; omitting shape preserves the preset radius.",
			],
		});
	}

	if (name === "get_layout_recipes") {
		const key = args.recipe ?? "all";
		if (key === "all") return textResult(LAYOUT_RECIPES);
		return textResult(LAYOUT_RECIPES[key] ?? { error: `Unknown recipe "${key}".` });
	}

	if (name === "scaffold_component") {
		return textResult(buildScaffold(args));
	}

	if (name === "lint_snippet") {
		return textResult(lintSnippet(String(args.code ?? ""), Boolean(args.isComponentFile)));
	}

	throw new Error(`Unknown tool: ${name}`);
}

function send(msg) {
	process.stdout.write(JSON.stringify(msg) + "\n");
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });

rl.on("line", (line) => {
	const trimmed = line.trim();
	if (!trimmed) return;
	let req;
	try {
		req = JSON.parse(trimmed);
	} catch (err) {
		console.error("Invalid JSON-RPC input:", err);
		return;
	}

	const { id, method, params } = req;
	if (id === undefined) return;

	try {
		if (method === "initialize") {
			send({
				jsonrpc: "2.0",
				id,
				result: {
					protocolVersion: params?.protocolVersion ?? "2024-11-05",
					capabilities: { tools: {}, resources: {} },
					serverInfo: { name: "fractalsvelte-shadcn", version: catalog.version },
				},
			});
		} else if (method === "ping") {
			send({ jsonrpc: "2.0", id, result: {} });
		} else if (method === "tools/list") {
			send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
		} else if (method === "tools/call") {
			send({ jsonrpc: "2.0", id, result: handleToolCall(params?.name, params?.arguments) });
		} else if (method === "resources/list") {
			send({ jsonrpc: "2.0", id, result: { resources: RESOURCES } });
		} else if (method === "resources/read") {
			const uri = params?.uri;
			if (uri === "fractalsvelte-shadcn://catalog") {
				send({
					jsonrpc: "2.0",
					id,
					result: {
						contents: [{ uri, mimeType: "application/json", text: JSON.stringify(catalog, null, 2) }],
					},
				});
			} else if (uri === "fractalsvelte-shadcn://fractalstyler-registry") {
				send({
					jsonrpc: "2.0",
					id,
					result: {
						contents: [{ uri, mimeType: "application/json", text: JSON.stringify(fractalRegistry) }],
					},
				});
			} else {
				send({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown resource: ${uri}` } });
			}
		} else {
			send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
		}
	} catch (err) {
		send({
			jsonrpc: "2.0",
			id,
			error: { code: -32603, message: err instanceof Error ? err.message : String(err) },
		});
	}
});
