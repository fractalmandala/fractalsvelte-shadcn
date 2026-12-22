# Props & Tokens Reference — @fractaldesign/fractalsvelte-shadcn

## Unified Prop Axes (`@fractaldesign/fractalsvelte-shadcn/tokens`)

| Axis | Values | DOM Attribute | Notes |
|---|---|---|---|
| `FractalVariant` | `primary`, `secondary`, `themed`, `soft`, `outline`, `ghost`, `link`, `info`, `success`, `warning`, `danger`, `neutral` | `data-fs-variant` | `primary` aliases `default`; `danger` aliases `destructive` and activates semantic status styling. |
| `ExtendedSize` | `md`, `bs`, `xl`, `2xl`, `3xl`, `h-xs`, `h-sm`, `h-md`, `h-bs`, `h-lg`, `h-xl`, `h-2xl`, `h-3xl` | `data-fs-size` | Native sizes (`default`, `xs`, `sm`, `lg`, `icon*`) keep exact shadcn geometry. `Button` also supports `iconOnly?: boolean` (`data-icon-only="true"`). |
| `ControlShape` | `rect`, `mincurved`, `modern`, `curved`, `round` | `data-shape` | Used by `Button`, `Badge`, `Toggle`, `Input`, `Select.Trigger`, `NativeSelect`, `Avatar`, `Switch`, `Checkbox`, `Kbd`, `Tabs.List`. |
| `ContainerShape` | `rect`, `mincurved`, `modern`, `curved` | `data-shape` | Used by `Card`, `Textarea`, `Dialog.Content`, `Popover.Content`, `Alert` (excludes `round`). |
| `Tone` | `neutral`, `info`, `success`, `warning`, `danger` | — | Backed by OKLCH `--fs-*` status variables in `bridge.css`. |

## Fractalstyler ↔ shadcn Token Bridge (`bridge.css`)

| Fractalstyler Token | Mapped shadcn Token |
|---|---|
| `--bg` | `var(--background)` |
| `--bg-surface` | `var(--card)` |
| `--bg-panel` | `var(--popover)` |
| `--bg-muted` | `var(--muted)` |
| `--text-primary` | `var(--foreground)` |
| `--text-secondary`, `--text-muted` | `var(--muted-foreground)` |
| `--text-inverse` | `var(--primary-foreground)` |
| `--bg-button`, `--theme-color` | `var(--primary)` |
| `--bg-button-secondary` | `var(--secondary)` |
| `--border-subtle` | `var(--border)` |
| `--border-strong` | `var(--input)` |
| `--state-hover` | `var(--accent)` |
| `--state-selected` | `var(--muted)` |
| `--fs-info`, `--fs-success`, `--fs-warning`, `--fs-danger` | OKLCH status tokens with `.dark` overrides |
