export type ClassDictionary = Record<string, unknown>;
export type ClassArray = ClassValue[];
export type ClassValue =
	| ClassArray
	| ClassDictionary
	| string
	| number
	| bigint
	| null
	| boolean
	| undefined;

const DISPLAY_TOKENS = new Set([
	"block",
	"inline-block",
	"inline",
	"flex",
	"inline-flex",
	"grid",
	"inline-grid",
	"contents",
	"hidden",
	"table",
]);

const POSITION_TOKENS = new Set(["static", "fixed", "absolute", "relative", "sticky"]);

const TEXT_SIZE_TOKENS = new Set([
	"text-xs",
	"text-sm",
	"text-base",
	"text-lg",
	"text-xl",
	"text-2xl",
	"text-3xl",
	"text-4xl",
	"text-5xl",
	"text-6xl",
	"text-7xl",
	"text-8xl",
	"text-9xl",
]);

const TEXT_ALIGN_TOKENS = new Set([
	"text-left",
	"text-center",
	"text-right",
	"text-justify",
	"text-start",
	"text-end",
]);

const FONT_WEIGHT_TOKENS = new Set([
	"font-thin",
	"font-extralight",
	"font-light",
	"font-normal",
	"font-medium",
	"font-semibold",
	"font-bold",
	"font-extrabold",
	"font-black",
]);

function flattenClassValue(input: ClassValue, out: string[]): void {
	if (!input) return;
	if (typeof input === "string" || typeof input === "number" || typeof input === "bigint") {
		const str = String(input).trim();
		if (str) {
			for (const tok of str.split(/\s+/)) {
				if (tok) out.push(tok);
			}
		}
		return;
	}
	if (Array.isArray(input)) {
		for (const item of input) flattenClassValue(item, out);
		return;
	}
	if (typeof input === "object") {
		for (const [k, v] of Object.entries(input)) {
			if (v) flattenClassValue(k, out);
		}
	}
}

function splitVariantPrefix(token: string): [string, string] {
	let depth = 0;
	let lastColon = -1;
	for (let i = 0; i < token.length; i++) {
		const ch = token[i];
		if (ch === "[") depth++;
		else if (ch === "]") depth = Math.max(0, depth - 1);
		else if (ch === ":" && depth === 0) lastColon = i;
	}
	if (lastColon === -1) return ["", token];
	return [token.slice(0, lastColon + 1), token.slice(lastColon + 1)];
}

function conflictGroupOf(base: string): string | null {
	const core = base.startsWith("-") ? base.slice(1) : base;
	if (DISPLAY_TOKENS.has(core)) return "display";
	if (POSITION_TOKENS.has(core)) return "position";
	if (TEXT_SIZE_TOKENS.has(core)) return "text-size";
	if (TEXT_ALIGN_TOKENS.has(core)) return "text-align";
	if (FONT_WEIGHT_TOKENS.has(core)) return "font-weight";

	const m =
		/^(p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|w|min-w|max-w|h|min-h|max-h|size|gap|gap-x|gap-y|inset|inset-x|inset-y|top|right|bottom|left|z|opacity|justify|items|self|content|bg|rounded|rounded-t|rounded-r|rounded-b|rounded-l|leading|tracking|overflow|overflow-x|overflow-y|cursor)-/.exec(
			core
		);
	if (m) return m[1]!;
	if (core === "rounded") return "rounded";
	if (core.startsWith("text-") && !core.startsWith("text-[")) return "text-color";
	return null;
}

export function cn(...inputs: ClassValue[]): string {
	const tokens: string[] = [];
	for (const input of inputs) flattenClassValue(input, tokens);
	if (tokens.length <= 1) return tokens[0] ?? "";

	const lastByKey = new Map<string, number>();
	for (let i = 0; i < tokens.length; i++) {
		const tok = tokens[i]!;
		const [prefix, base] = splitVariantPrefix(tok);
		const group = conflictGroupOf(base);
		const key = group ? `${prefix}${group}` : tok;
		lastByKey.set(key, i);
	}

	const result: string[] = [];
	for (let i = 0; i < tokens.length; i++) {
		const tok = tokens[i]!;
		const [prefix, base] = splitVariantPrefix(tok);
		const group = conflictGroupOf(base);
		const key = group ? `${prefix}${group}` : tok;
		if (lastByKey.get(key) === i) result.push(tok);
	}
	return result.join(" ");
}

export function getComponentName(name: string): string {
	// convert kebab-case to title case
	return name.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
