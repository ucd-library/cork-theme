# Typography

The theme's fonts, and how it styles headings, paragraphs, quotes and other text. Plain HTML elements are styled as they are, with no classes; the heading classes below give a heading a different look.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partials it uses, from `@ucd-lib/cork-theme/styles/js/`:
  - `1_base_html/_headings.css.js` and `1_base_html/_text.css.js`, for the plain elements (`<h1>`, `<p>`, `<blockquote>`, `<code>` and so on);
  - `2_base_class/_headings.css.js`, for the `heading--*` classes;
  - `ucdlib-sass/_heading-classes.css.js`, for `.h1` to `.h6`;
  - `2_base_class/_text.css.js`, for `font--secondary` and `font--monospace`;
  - `2_base_class/_highlight.css.js`, for the highlight markers.
- **Fonts:** the stylesheets don't include the font files. Set them up as [Images and Fonts](../../getting-started/assets.md) describes; without them, text falls back to the system font.

## Fonts

| Font | Use | How |
| --- | --- | --- |
| Proxima Nova | Body text and headings, in regular, bold, extra bold (800) and light, with italics | The default |
| Ryman Eco | A serif, for an occasional accent | `font--secondary` |
| Menlo, Monaco, Consolas | Code | `font--monospace`, or `<code>`, `<kbd>`, `<samp>`, `<pre>` |

```html preview
<p>Leave It to Psmith, by P. G. Wodehouse</p>
<p><em>Leave It to Psmith, by P. G. Wodehouse</em></p>
<p><strong>Leave It to Psmith, by P. G. Wodehouse</strong></p>
<p style="font-weight: 800">Leave It to Psmith, by P. G. Wodehouse</p>
<p class="font--secondary">Leave It to Psmith, by P. G. Wodehouse</p>
<p class="font--secondary"><em>Leave It to Psmith, by P. G. Wodehouse</em></p>
<p class="font--monospace">Leave It to Psmith, by P. G. Wodehouse</p>
```

The fonts are also custom properties, for your own CSS: `--font-family` (Proxima Nova's stack), `--font-family-serif`, `--font-family-monospace`, with `--font-weight`, `--font-weight-bold`, `--font-weight-extra-bold` and `--font-weight-light`.

## Headings

Headings are bold Proxima Nova in Aggie Blue, except `<h2>`, which is Aggie Blue 80, a mid blue. Linked headings are underlined.

```html preview
<h1>Leave It to Psmith</h1>
<h2>Right Ho, Jeeves</h2>
<h3>Summer Lightning</h3>
<h4>Heavy Weather</h4>
<h5>Galahad at Blandings</h5>
<h6>Uncle Fred in the Springtime</h6>
<h2><a href="">Right Ho, Jeeves</a></h2>
<h4><a href="">Heavy Weather</a></h4>
```

For a heading's look without changing the outline, e.g. a `<p>` that looks like an `<h2>`, use the class `h1` to `h6`: `<p class="h2">`.

### Heading styles

Add one of these to any heading. Choose the level for the page's outline, and the class for the look:

```html preview
<h2 class="heading--primary">New in Special Collections</h2>
<h2 class="heading--secondary">New in Special Collections</h2>
<h2 class="heading--auxiliary">New in Special Collections</h2>
<h2 class="heading--highlight">New in Special Collections</h2>
<h2 class="heading--underline">New in Special Collections</h2>
<h2 class="heading--weighted"><span class="heading--weighted--weighted">New</span> in Special Collections</h2>
<h2 class="heading--weighted-underline"><span class="heading--weighted--weighted">New</span> in Special Collections</h2>
<h2 class="heading--center-underline">New in Special Collections</h2>
<h2 class="heading--invert-box">New in Special Collections</h2>
```

| Class | Looks like |
| --- | --- |
| `heading--primary` | An `<h2>`: bold, Aggie Blue 80 |
| `heading--secondary` | An `<h3>`: bold, Aggie Blue |
| `heading--auxiliary` | Bold italic, Aggie Blue |
| `heading--highlight` | Bold, Aggie Blue, smaller |
| `heading--underline` | Light weight, with a dotted gold underline |
| `heading--weighted` | Light weight, with the words in `<span class="heading--weighted--weighted">` in bold |
| `heading--weighted-underline` | `heading--weighted`, with the dotted gold underline |
| `heading--center-underline` | Bold and centered, with a centered dotted gold underline |
| `heading--invert` | Bold white text, for a dark background |
| `heading--invert-box` | Bold white text in an Aggie Blue box. In a [category brand](../utilities/category-brand.md), the box takes the brand's color |

To center or right-align an underlined heading, add `u-text-align--center` or `u-text-align--right` (see [Utility Classes](../utilities/u-classes.md#alignment)): the underline moves with it.

## Paragraphs and quotes

```html preview
<p>Lord Emsworth's prize pig, the Empress of Blandings, has gone missing on the eve of the Shropshire Agricultural Show, and suspicion falls on everyone at the castle.</p>
<blockquote>
  <p>It is never difficult to distinguish between a Scotsman with a grievance and a ray of sunshine.</p>
</blockquote>
```

A `<blockquote>` is indented, in Aggie Blue 80, with a large quotation mark before it. For a quote that stands out from the text, see the pull quote in [Text Components](../content/text-components.md).

## Inline elements

The usual inline elements are styled as browsers do, with a few changes: `<code>` has a gray background, `<abbr title>` a dotted underline, and `<mark>` a yellow highlight.

```html preview
<div class="text">
  <p><a href="#">Borrow Right Ho, Jeeves</a></p>
  <p><strong>Due back February 10</strong> and <em>renewable once</em></p>
  <p><del>Leave It to Psmith</del> and <ins>Psmith in the City</ins></p>
  <p>Ordered from the <abbr title="Northern Regional Library Facility">NRLF</abbr>; press <kbd>Enter</kbd> to search</p>
  <p><q>What ho!</q> from <cite>Right Ho, Jeeves</cite></p>
  <p>Call number: <code>PR6045.O53 R5</code></p>
  <p>The <mark>Empress of Blandings</mark> is a pig.</p>
</div>
```

`<b>`, `<i>`, `<u>`, `<s>`, `<sup>`, `<sub>`, `<small>`, `<dfn>`, `<samp>` and `<var>` also work as usual.

### Highlight markers

Colored highlights for status words, on a `<mark>`:

```html preview
<p>
  <mark class="custom-highlight-marker-info">On order</mark>
  <mark class="custom-highlight-marker-success">Available</mark>
  <mark class="custom-highlight-marker-warning">Due soon</mark>
  <mark class="custom-highlight-marker-danger">Overdue</mark>
</p>
```

They're light blue, green, yellow and red.

## Dates, preformatted text and rules

```html preview
<time datetime="2026-02-10T13:20-08:00">February 10, 2026</time>
<pre>Blandings Castle
  Market Blandings, Shropshire</pre>
<hr>
```

- `<time>` has no style of its own; give it a `datetime` for machines.
- `<pre>` keeps its spacing and uses the monospace font.
- `<hr>` is a thin Aggie Blue rule, with 2rem of space above and below.

## Classes

| Class | On | Does |
| --- | --- | --- |
| `h1` to `h6` | Any element | The look of that heading level |
| `heading--primary`, `heading--secondary`, `heading--auxiliary`, `heading--highlight` | A heading | Heading styles (see [Heading styles](#heading-styles)) |
| `heading--underline`, `heading--weighted`, `heading--weighted-underline`, `heading--center-underline` | A heading | Light or centered headings with a dotted gold underline |
| `heading--weighted--weighted` | A `<span>` in a `heading--weighted` heading | Makes those words bold |
| `heading--invert`, `heading--invert-box` | A heading | White text, for a dark background, or in a blue box |
| `font--secondary` | Any element | Ryman Eco |
| `font--monospace` | Any element | The monospace font |
| `custom-highlight-marker-info`, `-success`, `-warning`, `-danger` | `<mark>` | A colored highlight |

## Accessibility

- **Keep headings in order:** don't skip levels to get a look. Use the level the outline needs, and a `heading--*` or `h1`–`h6` class for the look.
- **One `<h1>` per page**, for its title.
- **`heading--invert`** is white: use it only on a dark background.
- **`<abbr>`:** give it a `title` with the full words, or spell them out the first time.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/global/01-fonts.hbs`, and `upstream/patterns/00-atoms/text/` (`00-headings.hbs` to `06-hr.hbs`)
- Sass: `services/package/styles/sass/1_base_html/_headings.scss` and `_text.scss`; `services/package/styles/sass/2_base_class/_headings.scss`, `_text.scss` and `_highlight.scss`; `services/package/styles/sass/0_tools/_headings-mixin.scss`; `services/package/styles/ucdlib-sass/_heading-classes.scss`
