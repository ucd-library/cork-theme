# Containers and Columns

Classes that set how wide a page's content is, and split it into columns. Start with a **container**, `l-container`, around the page's content, and the **column layouts**, `l-2col`, `l-3col` and `l-4col`, inside it. Every column layout stacks into one column on phones.

| Use | For |
| --- | --- |
| [Containers](#containers) | The page's width, and breaking out of it |
| [Columns](#columns) | Two, three or four columns, equal or in set ratios |
| [Content and sidebars](#content-and-sidebars) | A main column with one or two sidebars |
| [Quad layouts](#quad-layouts) | Four regions in a grid, such as two rows of two |
| [Sibling grid](#sibling-grid) | Halves or thirds, without a wrapper |
| [Text columns](#text-columns) | Running text that flows across columns |

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials you use, from `@ucd-lib/cork-theme/styles/js/5_layout/`: `_l-container.css.js`, `_l-2col.css.js`, `_l-3col.css.js`, `_l-4col.css.js`, `_l-basic.css.js`, `_l-quad-defaults.css.js`, `_l-sibling-grid.css.js`, `_l-multi-column.css.js`, and `_l-modifiers.css.js` (full width, overflow, shrink, gaps). The column layouts also need `_l-grid-regions.css.js`, which places `l-first`, `l-content` and the other regions.
- **Breakpoints:** the column layouts become columns from 992px wide. Some quad layouts start at 768px, and the plain `l-quad` goes to four across at 1200px (see [Quad layouts](#quad-layouts)).
- **Colored or image backgrounds** for a band of the page: see [Sections and Backgrounds](sections-and-backgrounds.md). For padding, spacing and media objects inside a region, see [Layout Objects](layout-objects.md).

## Containers

`l-container` centers its content at 92% of the width (88% from 1600px). `l-container--narrow` is narrower, 80% (68% from 768px), for long reading.

```html preview
<div class="l-container panel">
  The Library's Wodehouse collection: novels, short stories and letters, in the standard container.
</div>
<div class="l-container--narrow panel">
  "It is a good rule in life never to apologize." A narrow container, for long reading.
</div>
```

- **Nested:** a container inside a container takes its parent's full width, rather than shrinking again. A narrow container inside `l-container` does too.
- **Gutters:** `l-gutter` and `l-gutter--narrow` pad an element in by the same side space as `l-container` and `l-container--narrow`, rather than narrowing it. Use them on an element whose background should reach the edges of the window, such as a colored [section](sections-and-backgrounds.md), so its content still lines up with the container's.

Inside a container, three classes change an element's width:

```html preview
<div class="l-container">
  <div class="l-full-width panel">Full width: Blandings Castle, from one side of the window to the other.</div>
  <div class="l-overflow panel">Overflow: the Empress of Blandings, a little wider than the container.</div>
  <div class="l-shrink panel">Shrink: Lord Emsworth, three quarters of the container's width.</div>
</div>
```

- `l-full-width` breaks out of the container to the full width of the window.
- `l-overflow` spills slightly outside the container, from 992px (104% of its width; 108% from 1600px). Below that it's the container's width.
- `l-shrink` is 75% of its container's width, centered.

## Columns

`l-2col`, `l-3col` and `l-4col` split a region into equal columns. Put each column's content in a region: `l-first`, `l-second`, `l-third` and `l-fourth`.

```html preview
<div class="l-3col">
  <div class="l-first">
    <div class="panel">Right Ho, Jeeves</div>
  </div>
  <div class="l-second">
    <div class="panel">The Code of the Woosters</div>
  </div>
  <div class="l-third">
    <div class="panel">Joy in the Morning</div>
  </div>
</div>
```

Add a ratio class for unequal columns:

```html preview
<div class="l-2col l-2col--33-67">
  <div class="l-first">
    <div class="panel">Leave It to Psmith</div>
  </div>
  <div class="l-second">
    <div class="panel">Psmith takes a job at Blandings Castle, to steal a necklace for a good cause, and finds himself among several other thieves with the same idea.</div>
  </div>
</div>
```

| Layout | Ratio classes |
| --- | --- |
| `l-2col` | `l-2col--33-67`, `l-2col--67-33`, `l-2col--25-75`, `l-2col--75-25` |
| `l-3col` | `l-3col--25-50-25`, `l-3col--25-25-50`, `l-3col--50-25-25` |
| `l-4col` | None: always four equal columns |

- **The ratio is in source order**, first region first, except `l-2col--75-25`: it puts `l-second` in the wide column on the left, and `l-first` in the narrow column on the right.
- **On phones and tablets** (below 992px), the columns stack in source order, with space between them.
- **Gap:** 3rem between columns. To change it, add a gap class: `l-gap--flush` (none), `l-gap--tiny`, `l-gap--small`, `l-gap` (1.5rem), `l-gap--medium`, `l-gap--large` or `l-gap--huge` (4rem).
- **Columns on phones too:** add `l-force` to keep the columns at every width. Below 992px, every column after the first keeps the space it would have had when stacked, so it sits lower than the first. Use it only for short content, such as icons or numbers.

### Campus's WYSIWYG columns

Campus's Drupal editor has a `<layout-columns>` element. cork-theme doesn't include it: without its script, the tag only sets its children in a row, spread to either side, at every width, and none of its attributes work. Use the column layouts above.

## Content and sidebars

`l-basic` sets a main region, `l-content`, beside one or two sidebars, `l-sidebar-first` and `l-sidebar-second`. From 992px, the content takes two thirds of the width, and the sidebars stack in the third on the left. Below that, all the regions stack in source order.

```html preview
<div class="l-basic">
  <div class="l-content">
    <div class="panel">Summer Lightning: the Empress of Blandings has vanished, and everyone at the castle suspects someone else.</div>
  </div>
  <div class="l-sidebar-first">
    <div class="panel">More Blandings novels</div>
  </div>
  <div class="l-sidebar-second">
    <div class="panel">Related exhibits</div>
  </div>
</div>
```

- `l-basic--flipped` puts the sidebars on the right.
- `l-basic--3col` puts `l-sidebar-first` on the left and `l-sidebar-second` on the right, with the content between them, slightly wider than each.
- **Sidebar first on phones:** put `l-sidebar-first` before `l-content` in the source. It shows in the same place on wider screens, and above the content on phones.

## Quad layouts

Four regions in a grid, for a landing page's blocks. Each takes regions `l-first` to `l-fourth`, in order:

```html preview
<div class="l-quad--1x3">
  <div class="l-first panel o-box">Featured: the P. G. Wodehouse papers, newly catalogd.</div>
  <div class="l-second panel o-box">Jeeves and Wooster</div>
  <div class="l-third panel o-box">Blandings Castle</div>
  <div class="l-fourth panel o-box">Psmith and Ukridge</div>
</div>
```

| Class | From | Arrangement |
| --- | --- | --- |
| `l-quad` | 768px | Two rows of two; four across from 1200px |
| `l-quad--fixed` | 992px | Four across |
| `l-quad--2x2` | 992px | Two rows of two |
| `l-quad--1x2x1` | 768px | First across the top, second and third side by side, fourth across the bottom |
| `l-quad--1x3` | 992px | First across the top, the other three below |
| `l-quad--3x1` | 992px | Three across, fourth across the bottom |
| `l-quad--75-25` | 992px | First (75%) and second (25%), then third (25%) and fourth (75%) |
| `l-quad--67-33` | 992px | First (67%) and second (33%), then third (67%) and fourth (33%) |
| `l-quad--half` | 992px | Two regions, side by side |
| `l-quad--third` | 992px | Three regions, side by side |
| `l-quad--full` | Always | One column |

Below the width in the table, the regions stack.

- **Regions:** instead of `l-first` to `l-fourth`, a region can take `l-quad__region`, which places it by its position. `l-quad`, `l-quad--half`, `l-quad--third` and `l-quad--full` use these in campus's examples.
- **A missing region:** if a region may be left out, name the others with `l-quad__region--first` to `l-quad__region--fourth` (with `l-quad__region`), so each still goes to its own place:

  ```html
  <div class="l-quad--1x3">
    <div class="l-quad__region l-quad__region--second panel o-box">Jeeves and Wooster</div>
    <div class="l-quad__region l-quad__region--third panel o-box">Blandings Castle</div>
    <div class="l-quad__region l-quad__region--fourth panel o-box">Psmith and Ukridge</div>
  </div>
  ```

- **No space between stacked regions:** unlike the column layouts, quad layouts add none. Campus's examples rely on each region's `panel` margin.

## Sibling grid

Halves or thirds, from 768px, set on the items themselves, with no wrapper. They float, so clear the element after them, e.g. with `u-clear`:

```html preview
<div class="l-sibling-grid--third panel">Uncle Fred in the Springtime</div>
<div class="l-sibling-grid--third panel">Full Moon</div>
<div class="l-sibling-grid--third panel">Pigs Have Wings</div>
<h2 class="u-clear">More from Blandings</h2>
```

Use `l-sibling-grid--half` for two. Prefer `l-2col` and `l-3col` where you can add a wrapper.

## Text columns

`l-column--2` to `l-column--5` flow running text, such as a long list, across columns: two or three from 768px, four or five from 992px.

```html preview
<ul class="l-column--3">
  <li>Leave It to Psmith</li>
  <li>Right Ho, Jeeves</li>
  <li>Summer Lightning</li>
  <li>The Code of the Woosters</li>
  <li>Joy in the Morning</li>
  <li>Heavy Weather</li>
</ul>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `l-container` | a wrapper | Centers content at the page's width |
| `l-container--narrow` | a wrapper | Centers content at a narrower width |
| `l-gutter`, `l-gutter--narrow` | a full-width element | Pads its content in to line up with a container |
| `l-full-width` | inside a container | Full window width |
| `l-overflow` | inside a container | Slightly wider than the container, from 992px |
| `l-shrink` | any block | 75% wide, centered |
| `l-2col`, `l-3col`, `l-4col` | a wrapper | Equal columns, from 992px |
| `l-2col--33-67` and the other ratio classes | with its layout | Unequal columns (see [Columns](#columns)) |
| `l-first`, `l-second`, `l-third`, `l-fourth` | a column | The column's region |
| `l-gap`, `l-gap--flush`, `--tiny`, `--small`, `--medium`, `--large`, `--huge` | with a layout | The gap between columns |
| `l-force` | with a column layout | Keeps the columns on phones |
| `l-basic`, `l-basic--flipped`, `l-basic--3col` | a wrapper | Content and sidebars |
| `l-content`, `l-sidebar-first`, `l-sidebar-second` | in `l-basic` | The content and sidebar regions |
| `l-quad`, `l-quad--fixed`, `--2x2`, `--1x2x1`, `--1x3`, `--3x1`, `--75-25`, `--67-33`, `--half`, `--third`, `--full` | a wrapper | Four-region grids (see [Quad layouts](#quad-layouts)) |
| `l-quad__region`, with `--first` to `--fourth` | in a quad layout | A region, placed by position or by name |
| `l-sibling-grid--half`, `l-sibling-grid--third` | each item | Halves or thirds, from 768px |
| `l-column--2` to `l-column--5` | a block of text or a list | Text in columns |

## Accessibility

- **Source order is reading order.** Screen readers and keyboards follow the source, not the columns' places on screen. Put the regions in the order they should be read, especially with `l-2col--75-25`, which shows its first region second.
- **Landmarks:** these classes don't add any. Use `<main>`, `<aside>` and `<nav>` for the regions where they fit, e.g. an `<aside class="l-sidebar-first">`.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/layouts/` (`00-container.hbs`, `00-basic.hbs`, `01-1column.hbs` to `04-4column.hbs`, `05-sibling-grid.hbs`), `00-atoms/quad-layouts/` (`00-quad.hbs` to `10-quad-66-33.hbs`), `01-molecules/wysiwyg-widgets/03-layout-columns.hbs`
- Sass: `services/package/styles/sass/5_layout/` (`_l-container.scss`, `_l-2col.scss`, `_l-3col.scss`, `_l-4col.scss`, `_l-basic.scss`, `_l-quad-defaults.scss`, `_l-sibling-grid.scss`, `_l-multi-column.scss`, `_l-modifiers.scss`, `_l-grid-regions.scss`), `4_component/_layout-columns.scss`
