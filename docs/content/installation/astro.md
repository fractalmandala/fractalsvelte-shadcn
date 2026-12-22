---
title: Astro
description: How to setup fractalsvelte-shadcn in an Astro project.
---

<script>
	import Steps from "$lib/components/steps.svelte";
	import Callout from "$lib/components/callout.svelte";
	import PMCreate from "$lib/components/pm-create.svelte";
	import PMExecute from "$lib/components/pm-execute.svelte";
	import PMInstall from "$lib/components/pm-install.svelte";
</script>

<Steps>

### Create project

Start by creating a new Astro project:

<PMCreate command="astro@latest" />

### Add Svelte to your project

Install Svelte using the Astro CLI:

<PMExecute command="astro add svelte" />

### Install @fractaldesign/fractalsvelte-shadcn

<PMInstall command="@fractaldesign/fractalsvelte-shadcn" />

### Troubleshoot Svelte library imports

If your Astro build reports `ERR_UNKNOWN_FILE_EXTENSION` for a `.svelte` file from a dependency, add `@fractaldesign/fractalsvelte-shadcn` and its peer helpers to `vite.resolve.noExternal` in `astro.config.mjs`:

```js title="astro.config.mjs" {7-9} showLineNumbers
import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";

export default defineConfig({
  integrations: [svelte()],
  vite: {
    resolve: {
      noExternal: ["@fractaldesign/fractalsvelte-shadcn", "@lucide/svelte", "bits-ui", "runed", "svelte-toolbelt"],
    },
  },
});
```

### Import styles & use components

```astro title="src/pages/index.astro" showLineNumbers
---
import "@fractaldesign/fractalsvelte-shadcn/styles";
import { Button } from "@fractaldesign/fractalsvelte-shadcn/button";
---

<Button client:load variant="themed" shape="modern">Click me</Button>
```

</Steps>
