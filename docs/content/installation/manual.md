---
title: Manual Installation
description: How to setup fractalsvelte-shadcn manually.
---

<script>
	import Steps from "$lib/components/steps.svelte";
	import PMInstall from "$lib/components/pm-install.svelte";
</script>

<Steps>

### Install from npm

<PMInstall command="@fractaldesign/fractalsvelte-shadcn" />

### Import pure CSS styles

Import `@fractaldesign/fractalsvelte-shadcn/styles` once in your app entry (zero Tailwind required):

```ts title="src/routes/+layout.svelte" showLineNumbers
import "@fractaldesign/fractalsvelte-shadcn/styles";
```

### Override theme tokens (optional)

Customize `:root` and `.dark` CSS variables in your own stylesheet imported after `@fractaldesign/fractalsvelte-shadcn/styles`:

```css title="src/app.css" showLineNumbers
:root {
  --radius: 0.625rem;
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
}
```

### Use components

```svelte showLineNumbers
<script lang="ts">
  import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
  import { Badge } from "@fractaldesign/fractalsvelte-shadcn/badge";
</script>

<Button variant="themed" size="lg" shape="curved">Save</Button>
<Badge variant="success" shape="round">Active</Badge>
```

</Steps>
