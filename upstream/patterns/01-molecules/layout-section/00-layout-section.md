---
title: Layout Section
---

Provides a section wrapper with background image, color scheme, container/gutter, spacing, and optional column layout.

## Content

Pass content via a block partial or the `content` variable. When `columns` is set, wrap each column's content in `l-first`, `l-second`, etc.

```hbs
{{#> molecules-layout-section colorScheme="wonder-blue" forceContrast=true columns="2" columnWidths="33-67"}}
  <div class="l-first">First</div>
  <div class="l-second">Second</div>
{{/molecules-layout-section}}
```

## Variables

| Variable | Type | Description |
|---|---|---|
| `bgImage` | bool | Adds `layout-section__bg-image` |
| `bgImageDarken` | bool | Adds `layout-section__bg-image--darken` overlay |
| `bgImageUrl` | string | Sets `--layout-section-bg-url` |
| `bgImageLazy` | string | Sets `data-lazy-bg-url` for lazy loading |
| `bgImagePosition` | string | Sets `--layout-section-bg-position` (default: `center center`) |
| `bgImageSize` | string | Sets `--layout-section-bg-size` (default: `cover`) |
| `bgDarkenAmount` | number | Sets `--layout-section-bg-darken` percentage (default: `25`) |
| `colorScheme` | string | Adds `layout-section--{value}`. A brand name (e.g. `wonder-blue`, `merlot`) applies a `background-color`; `light-on-dark`/`dark-on-light` set only the text-contrast direction (no fill) for image bands. Same param for both. |
| `forceContrast` | bool | Adds `layout-section--force-contrast` |
| `noGap` | bool | Adds `layout-section--no-gap` |
| `container` | string | Adds modifier to `l-container`: `edge` → `l-container--edge`, `narrow` → `l-container--narrow`, unset → `l-container` |
| `gutter` | string | Inner horizontal padding — use with `container="edge"` to pad content back inward while the background stays edge-to-edge: `narrow` → `l-gutter--narrow`, `normal` → `l-gutter`, unset → none |
| `spaceYClass` | string | Vertical spacing utility classes e.g. `u-space-py--vast u-space-mt--large` |
| `inlineStyle` | string | Additional inline styles appended to the style attribute |
| `columns` | string | Number of columns — `2`, `3`, `4` → wraps content in `l-{n}col` |
| `columnWidths` | string | Column width ratio e.g. `33-67` → adds `l-{n}col--33-67` |
| `header` | string | Content rendered above the column container — only output when `columns` is set |
| `content` | string | Section content (alternative to block partial) |
