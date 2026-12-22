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

export function cn(...inputs: ClassValue[]): string {
	const tokens: string[] = [];
	for (const input of inputs) flattenClassValue(input, tokens);
	return [...new Set(tokens)].join(" ");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
