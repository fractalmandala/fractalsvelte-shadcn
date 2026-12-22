import { cn, type ClassValue } from "./utils.js";

type VariantRecord = Record<string, Record<string, ClassValue>>;

type StringToBoolean<T> = T extends "true" | "false" ? boolean : T;

type VariantSelections<V extends VariantRecord | undefined> = V extends VariantRecord
	? {
			[K in keyof V]?: StringToBoolean<keyof V[K]>;
		}
	: Record<never, never>;

type CompoundVariant<V extends VariantRecord | undefined> = VariantSelections<V> & {
	class?: ClassValue;
	className?: ClassValue;
};

export interface TVConfig<V extends VariantRecord | undefined = undefined> {
	base?: ClassValue;
	variants?: V;
	defaultVariants?: VariantSelections<V>;
	compoundVariants?: Array<CompoundVariant<V>>;
}

export type TVReturnType<V extends VariantRecord | undefined> = {
	(props?: VariantSelections<V> & { class?: ClassValue; className?: ClassValue }): string;
	base?: ClassValue;
	variants?: V;
	defaultVariants?: VariantSelections<V>;
	compoundVariants?: Array<CompoundVariant<V>>;
};

export type VariantProps<T> = T extends (props?: infer P) => string
	? Omit<NonNullable<P>, "class" | "className">
	: never;

export function tv<V extends VariantRecord | undefined = undefined>(
	config: TVConfig<V>
): TVReturnType<V> {
	const fn = (props?: VariantSelections<V> & { class?: ClassValue; className?: ClassValue }) => {
		const classes: ClassValue[] = [];
		if (config.base) classes.push(config.base);

		const resolved: Record<string, unknown> = {};
		if (config.variants) {
			for (const key of Object.keys(config.variants)) {
				const propVal = props && key in props ? (props as Record<string, unknown>)[key] : undefined;
				const val =
					propVal !== undefined
						? propVal
						: config.defaultVariants
							? (config.defaultVariants as Record<string, unknown>)[key]
							: undefined;
				resolved[key] = val;
				if (val !== undefined && val !== null) {
					const lookup = String(val);
					const variantClasses = config.variants[key]?.[lookup];
					if (variantClasses) classes.push(variantClasses);
				}
			}
		}

		if (config.compoundVariants) {
			for (const cv of config.compoundVariants) {
				let matches = true;
				for (const [key, expected] of Object.entries(cv)) {
					if (key === "class" || key === "className") continue;
					const actual = resolved[key];
					if (Array.isArray(expected)) {
						if (!expected.includes(actual)) {
							matches = false;
							break;
						}
					} else if (actual !== expected && String(actual) !== String(expected)) {
						matches = false;
						break;
					}
				}
				if (matches) {
					if (cv.class) classes.push(cv.class);
					if (cv.className) classes.push(cv.className);
				}
			}
		}

		if (props?.class) classes.push(props.class);
		if (props?.className) classes.push(props.className);

		return cn(...classes);
	};

	fn.base = config.base;
	fn.variants = config.variants;
	fn.defaultVariants = config.defaultVariants;
	fn.compoundVariants = config.compoundVariants;

	return fn as TVReturnType<V>;
}
