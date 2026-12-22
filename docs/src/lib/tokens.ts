/**
 * Shared visual prop axes ported from @fractaldesign/fractalsvelte-ui,
 * designed to stay 100% backward-compatible with shadcn-svelte component APIs.
 */

/**
 * Semantic visual variants ported from `@fractaldesign/fractalsvelte-ui`.
 * @stable
 */
export const FRACTAL_VARIANTS = [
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
] as const;
export type FractalVariant = (typeof FRACTAL_VARIANTS)[number];

/**
 * Corner shapes for single-line interactive controls.
 * @stable
 */
export const CONTROL_SHAPES = ["rect", "mincurved", "modern", "curved", "round"] as const;
export type ControlShape = (typeof CONTROL_SHAPES)[number];

/**
 * Corner shapes for multi-line containers (excludes `round` to avoid clipped content).
 * @stable
 */
export const CONTAINER_SHAPES = ["rect", "mincurved", "modern", "curved"] as const;
export type ContainerShape = (typeof CONTAINER_SHAPES)[number];

/**
 * Fractalstyler height ladder tokens (`h-xs` through `h-3xl`).
 * @stable
 */
export const FRACTAL_SIZES = [
	"h-xs",
	"h-sm",
	"h-md",
	"h-bs",
	"h-lg",
	"h-xl",
	"h-2xl",
	"h-3xl",
] as const;
export type FractalSize = (typeof FRACTAL_SIZES)[number];

/**
 * Extended size tokens accepted alongside native shadcn sizes.
 * @stable
 */
export const EXTENDED_SIZES = [
	"md",
	"bs",
	"xl",
	"2xl",
	"3xl",
	...FRACTAL_SIZES,
] as const;
export type ExtendedSize = (typeof EXTENDED_SIZES)[number];

/**
 * Semantic status tones.
 * @stable
 */
export const TONES = ["neutral", "info", "success", "warning", "danger"] as const;
export type Tone = (typeof TONES)[number];

const EXTENDED_VARIANT_SET = new Set<string>([
	"themed",
	"soft",
	"info",
	"success",
	"warning",
	"danger",
	"neutral",
]);

const EXTENDED_SIZE_MAP: Record<string, FractalSize> = {
	md: "h-md",
	bs: "h-bs",
	xl: "h-xl",
	"2xl": "h-2xl",
	"3xl": "h-3xl",
	"h-xs": "h-xs",
	"h-sm": "h-sm",
	"h-md": "h-md",
	"h-bs": "h-bs",
	"h-lg": "h-lg",
	"h-xl": "h-xl",
	"h-2xl": "h-2xl",
	"h-3xl": "h-3xl",
};

/**
 * Returns a `data-fs-variant` attribute value only when the caller passes one of
 * the ported Fractalstyler semantic variants (leaving native shadcn variants untouched).
 * @stable
 */
export function resolveFractalVariant(variant?: string): string | undefined {
	if (!variant) return undefined;
	return EXTENDED_VARIANT_SET.has(variant) ? variant : undefined;
}

/**
 * Maps Fractalstyler's `primary` alias to shadcn's `default` so native button/badge
 * variant classes apply seamlessly, while preserving every existing shadcn variant.
 * @stable
 */
export function normalizeShadcnVariant<T extends string>(
	variant: string | undefined,
	fallback: T
): T {
	if (!variant || variant === "primary") return fallback;
	if (variant === "danger") return "destructive" as T;
	return variant as T;
}

/**
 * Returns a `data-fs-size` attribute value when the caller passes a Fractalstyler
 * size (`md`, `bs`, `xl`, `2xl`, `3xl`, or `h-xs`..`h-3xl`). Native shadcn sizes
 * (`default`, `xs`, `sm`, `lg`, `icon*`) return undefined so their look is untouched.
 * @stable
 */
export function resolveFractalSize(size?: string): FractalSize | undefined {
	if (!size) return undefined;
	return EXTENDED_SIZE_MAP[size];
}
