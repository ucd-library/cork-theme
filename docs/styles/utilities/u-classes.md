# Utility Classes

Single-purpose `u-` classes for floating, spacing, widths, colors and visibility, to adjust a component without writing CSS. Each uses `!important`, so it wins over the component's own styles. Reach for a component's own modifiers first, and these for one-off adjustments.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial for each group you use, from `@ucd-lib/cork-theme/styles/js/6_utility/`: `_u-alignment.css.js`, `_u-clearfix.css.js`, `_u-space.css.js`, `_u-widths.css.js`, `_u-coloring.css.js`, `_u-visibility.css.js`; or `_index.css.js` for them all. cork-theme's text alignment classes are in `@ucd-lib/cork-theme/styles/js/ucdlib-sass/_u-text-alignment.css.js`.

## Alignment

`u-align--left` and `u-align--right` float an element, usually an image, to one side, with text wrapping around it. `u-align--center` centers it. Wrap the lot in `u-clearfix`, so the container grows to fit the floated element:

```html preview
<section class="u-clearfix">
  <div class="u-align--left"><img src="https://library.ucdavis.edu/wp-content/uploads/2025/08/20250304-weathering-books-square-135x135.jpg" alt="" width="135" height="135" loading="lazy"></div>
  <p>Lord Emsworth's prize pig, the Empress of Blandings, has won the Fat Pigs class at the Shropshire Agricultural Show for the third year running.</p>
</section>

<section class="u-clearfix">
  <div class="u-align--right"><img src="https://library.ucdavis.edu/wp-content/uploads/2025/12/ASC_P500_002-135x135.jpg" alt="" width="135" height="135" loading="lazy"></div>
  <p>Summer Lightning returns to the reading room on February 10.</p>
</section>

<section class="u-clearfix">
  <div class="u-align--center">
    <img src="https://library.ucdavis.edu/wp-content/uploads/2023/05/ChineseCookbook_1991_CoverThumb-135x135.jpg" alt="" width="135" height="135" loading="lazy">
    <p>Leave It to Psmith, first edition, 1923.</p>
  </div>
</section>
```

The floats apply at every screen width, even on a phone. To stop one floating, add `u-align--stack`, e.g. from your own media query. `u-clear` on an element makes it start below any floats.

### Text alignment

cork-theme adds `u-text-align--left`, `u-text-align--center` and `u-text-align--right`, to align text. On a heading with a dotted underline (`heading--underline` or `heading--weighted-underline`, see [Typography](../foundations/typography.md#heading-styles)), the underline moves to match:

```html preview
<h2 class="heading--underline u-text-align--center">Blandings Castle</h2>
<p class="u-text-align--right">Market Blandings, Shropshire</p>
```

## Spacing

Margin and padding classes, named `u-space-` + `m` (margin) or `p` (padding) + a direction:

| Direction | Sets |
| --- | --- |
| `x` | Left and right |
| `y` | Top and bottom |
| `t`, `r`, `b`, `l` | Top, right, bottom or left |

On its own, a class adds 1rem, e.g. `u-space-mb` is a 1rem bottom margin. Add a size for more or less:

| Size | Space |
| --- | --- |
| `--small` | 0.5rem |
| (none) | 1rem |
| `--medium` | 1.5rem |
| `--large` | 2rem |
| `--huge` | 4rem |
| `--vast` | 8rem |
| `--flush` | 0 |
| `--auto` | `auto` (cork-theme's addition) |

```html preview
<p class="u-space-ml--large u-space-py" style="background-color: var(--ucd-gold-30)">Indented, with padding above and below.</p>
<p class="u-space-px--medium u-space-mb--flush" style="background-color: var(--ucd-blue-30)">Padding left and right, and no bottom margin.</p>
```

`u-space-m--flush` removes all an element's margins. `u-space--no-margin-collapse` on a container stops its children's margins collapsing into each other, by making it a grid: check its layout afterwards.

## Widths

On screens 768px wide and up, `u-width--half`, `u-width--one-third` and `u-width--two-thirds` set an element's width to that share of its container. Below 768px, they do nothing, so the element keeps its full width.

```html preview
<section class="u-width--half" style="background-color: var(--ucd-blue-30)">Right Ho, Jeeves</section>
<section class="u-width--one-third" style="background-color: var(--ucd-blue-30)">Summer Lightning</section>
<section class="u-width--two-thirds" style="background-color: var(--ucd-blue-30)">Leave It to Psmith</section>
```

For columns, use the layouts in [Containers and Columns](../layout/containers-and-columns.md) instead.

## Colors

```html preview
<p class="u-error">Right Ho, Jeeves is overdue.</p>
<p class="u-warning">Summer Lightning is due tomorrow.</p>
<p class="u-success">Leave It to Psmith has been renewed.</p>
<p class="u-info">Heavy Weather is on order.</p>
```

| Class | Color |
| --- | --- |
| `u-error`, `u-warning` | Black 90: near-black |
| `u-success` | Bodega, a dark blue |
| `u-info` | Aggie Blue 80 |

They're campus's status colors, but `u-error` and `u-warning` barely differ from body text: say the status in the words too. `u-bg--transparent` removes an element's background, and `u-bg--opaque` gives it a white one.

## Visibility

```html preview
<p>Renew <span class="u-hidden--visually">Right Ho, Jeeves</span></p>
<span class="u-block" style="background-color: var(--ucd-blue-30)">A span shown as a block</span>
<div class="u-inline" style="background-color: var(--ucd-blue-30)">A div shown inline</div>
```

- `u-hidden--visually` hides an element but leaves it for screen readers, e.g. to finish a short link text. `u-shown--visually` shows it again.
- `u-hidden` hides it from everyone.
- `u-block` and `u-inline` set its display.
- `u-hide-text` hides an element's text, so only its background image shows.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `u-align--left`, `u-align--right` | Any element | Floats it, with a margin on the text side |
| `u-align--center` | Any element | Centers it and its text |
| `u-align--stack` | With `u-align--left` or `--right` | Stops it floating |
| `u-clearfix` | The floated element's container | Grows to contain the float |
| `u-clear` | Any element | Starts below any floats |
| `u-text-align--left`, `--center`, `--right` | Any element | Aligns its text, and a heading's dotted underline |
| `u-space-{m\|p}{x\|y\|t\|r\|b\|l}` | Any element | 1rem margin or padding on those sides |
| `--small`, `--medium`, `--large`, `--huge`, `--vast`, `--flush`, `--auto` | Added to a `u-space-` class | Changes its size (see [Spacing](#spacing)) |
| `u-space-m--flush`, `u-space--flush` | Any element | Removes all margins |
| `u-space--no-margin-collapse` | A container | Stops its children's margins collapsing |
| `u-width--half`, `--one-third`, `--two-thirds` | Any element | Width, from 768px up |
| `u-error`, `u-warning`, `u-success`, `u-info` | Text | Status color |
| `u-bg--transparent`, `u-bg--opaque` | Any element | Transparent or white background |
| `u-block`, `u-inline` | Any element | Display block or inline |
| `u-hidden` | Any element | Hidden from everyone |
| `u-hidden--visually`, `u-shown--visually` | Any element | Hidden except to screen readers, and shown again |
| `u-hide-text` | An element with a background image | Hides its text |

For brand colors, see [Category Brand Colors](category-brand.md). For image shapes (`aspect--16x9` and others), see [Images and Logos](../foundations/images-and-logos.md#aspect-ratio-classes).

## Accessibility

- **`u-hidden` hides content from screen readers too.** To hide it only on screen, use `u-hidden--visually`.
- **Floated images** come before their text in the markup, so screen readers read them first: give them alt text, or `alt=""` if they're decoration.
- **Don't use color alone** for a status: `u-error` text should say what's wrong.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/utility-helpers/` (`00-u-alignment.hbs` to `04-u-visibility.hbs`, with their `.md` notes)
- Sass: `services/package/styles/sass/6_utility/` (`_u-alignment.scss`, `_u-clearfix.scss`, `_u-space.scss`, `_u-widths.scss`, `_u-coloring.scss`, `_u-visibility.scss`) and `services/package/styles/ucdlib-sass/_u-text-alignment.scss`
