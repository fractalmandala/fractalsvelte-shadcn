# @fractaldesign/fractalsvelte-shadcn

Zero-Tailwind Svelte 5 component library built on **Bits UI**, **pure standard CSS**, **Fractalstyler** layers, and unified `variant`, `size`, and `shape` props.

- **npm**: https://www.npmjs.com/package/@fractaldesign/fractalsvelte-shadcn
- **GitHub**: https://github.com/fractalmandala/fractalsvelte-shadcn

## Install

```bash
pnpm add @fractaldesign/fractalsvelte-shadcn
# or
npm install @fractaldesign/fractalsvelte-shadcn
```

Import the pure CSS stylesheet once in your app entry (e.g. `src/routes/+layout.svelte` or `src/main.ts`):

```ts
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

## Usage

Import any component from its subpath (`@fractaldesign/fractalsvelte-shadcn/<component>`) or from the root barrel, and customize `variant`, `size`, `shape`, `iconOnly`, or `class`:

```svelte
<script lang="ts">
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
	import * as Dialog from "@fractaldesign/fractalsvelte-shadcn/dialog";
</script>

<Card.Root shape="curved">
	<Card.Header>
		<Card.Title>Zero-Tailwind UI</Card.Title>
		<Card.Description>Pure CSS + Fractalstyler prop axes.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Badge variant="success" shape="round">Ready</Badge>
	</Card.Content>
	<Card.Footer>
		<Button variant="themed" size="lg" shape="modern">Continue</Button>
	</Card.Footer>
</Card.Root>
```

## Subpath Exports

- `@fractaldesign/fractalsvelte-shadcn/styles` — Pure CSS entrypoint (`utilities.css` + `fractalstyler` layers)
- `@fractaldesign/fractalsvelte-shadcn/tokens` — Shared `FractalVariant`, `ControlShape`, `ContainerShape`, `ExtendedSize`, and `Tone` types/helpers
- `@fractaldesign/fractalsvelte-shadcn/<component>` — Any of the 62 UI components (`button`, `badge`, `card`, `dialog`, `input`, `select`, etc.)

## License

MIT — see [LICENSE.md](LICENSE.md).
