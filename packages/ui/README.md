# @fractaldesign/fractalsvelte-shadcn

Zero-Tailwind Svelte 5 component library built on **Bits UI**, **pure standard CSS**, **Fractalstyler** layers, and unified `variant`, `size`, and `shape` props.

## Install

```bash
pnpm add @fractaldesign/fractalsvelte-shadcn
```

Import the pure CSS stylesheet once in your app entry (e.g. `src/routes/+layout.svelte` or `src/main.ts`):

```ts
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

## Usage

Import any component from its subpath or from the root barrel, and customize `variant`, `size`, `shape`, or `class`:

```svelte
<script lang="ts">
	import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
	import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
	import * as Card from "@fractaldesign/fractalsvelte-shadcn/card";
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

## License

MIT — see [LICENSE.md](LICENSE.md).
