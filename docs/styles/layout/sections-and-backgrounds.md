# Sections and Backgrounds

A layout section is a band of the page, such as a colored strip on a landing page, with its own container, background color or image, and columns. Use `layout-section` with `layout-section--force-contrast` and a color, so the text, links and components inside it switch to colors that read on the background.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import `@ucd-lib/cork-theme/styles/js/4_component/_layout-section.css.js`, with the [container and column](containers-and-columns.md) partials the section uses, from `5_layout/`. For a lazy-loaded background, also `4_component/_lazyload.css.js`.
- **Lazy-loaded backgrounds** need a script that cork-theme doesn't include (see [Lazy-loaded backgrounds](#lazy-loaded-backgrounds)).

## The section

`layout-section` wraps a band's content. On its own it adds nothing: the container sets its width, and campus puts its content in a [panel](../content/panels.md).

```html preview
<div class="layout-section l-container">
  <div class="panel">
    <h2>New in Special Collections</h2>
    <p>The Wodehouse letters to his stepdaughter, Leonora, are now open to readers. <a href="#">See the finding aid</a></p>
  </div>
</div>
```

For a section whose background reaches the edges of the window, use `l-container--edge` in place of `l-container`, and `l-gutter--narrow` (or `l-gutter`) to pad the content back in line with the page. `l-container--edge` has no styles of its own: it marks the section as full width, for readers of the markup.

The section has no padding of its own above and below. To add some, use a spacing utility, e.g. `u-space-py--medium` (see [Utility Classes](../utilities/u-classes.md)).

## Background colors

Add a color class and `layout-section--force-contrast`:

```html preview
<div class="layout-section l-container--edge layout-section--wonder-blue layout-section--force-contrast l-gutter--narrow">
  <div class="panel">
    <h2>Blandings Castle Week</h2>
    <p>Talks, readings and a pig-calling contest, all week in the reading room. <a href="#">See the program</a></p>
  </div>
</div>
```

- **Colors:** three for sections only: `layout-section--wonder-blue` (a mid blue), `layout-section--light-gray` and `layout-section--dark-gray`. A section also takes some of the [category brand colors](../utilities/category-brand.md), as `layout-section--<brand>`: `primary`, `secondary`, `rec-pool`, `gunrock`, `bodega`, `rain`, `arboretum`, `delta`, `farmers-market`, `sage`, `golden-state`, `rose`, `double-decker`, `merlot`, `thiebaud-icing`, `pinot` and `cabernet`.
- **Contrast:** `layout-section--force-contrast` sets the text, headings and links to the color that reads on the background: white on the dark ones, and Aggie Blue or black on the light ones. It also makes the panels inside transparent.
- **Always add `--force-contrast`.** Without it, a panel inside keeps its white background, which hides the section's color; and text outside a panel keeps its usual color, which may not read on the background.

## Background images

Add `layout-section__bg-image`, and set the image in the `--layout-section-bg-url` custom property. Add `layout-section--force-contrast`, with `layout-section--dark-on-light` or `layout-section--light-on-dark` for the text's color:

```html preview
<div class="layout-section l-container--edge layout-section__bg-image layout-section--dark-on-light layout-section--force-contrast l-gutter--narrow" style="--layout-section-bg-url: url(https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-2000x1125.jpg);">
  <div class="panel">
    <h2>The Blandings Castle Archive</h2>
    <p>Estate records, photographs and letters, 1915 to 1975. <a href="#">Explore the archive</a></p>
  </div>
</div>
```

- **Dark on light** gives black text, Aggie Blue headings and black links, for a pale image. **Light on dark** gives white text and links, for a dark one. Neither adds a background color.
- **Darken the image** for white text over a busy photo: add `layout-section__bg-image--darken`, with `layout-section--light-on-dark`. It darkens the image by 25%; set `--layout-section-bg-darken` for more, e.g. `50`:

  ```html
  <div class="layout-section l-container--edge layout-section__bg-image layout-section__bg-image--darken layout-section--light-on-dark layout-section--force-contrast l-gutter--narrow" style="--layout-section-bg-url: url(https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-2000x1125.jpg); --layout-section-bg-darken: 50;">
  ```

- **Position and size:** the image covers the section, centered. Set `--layout-section-bg-position` and `--layout-section-bg-size` to change them, as for CSS's `background-position` and `background-size`.
- **Without `--force-contrast`,** the panel inside keeps its white background, which covers the image behind the content.

### Lazy-loaded backgrounds

Campus loads a background image only when its section scrolls into view, from a `data-lazy-bg-url` attribute:

```html
<div class="layout-section l-container--edge layout-section__bg-image l-gutter--narrow" data-lazy-bg-url="url(https://library.ucdavis.edu/wp-content/uploads/2026/06/ArtScapes_16x9-2000x1125.jpg)">
```

The styles read the image from the `--lazy-bg-url` custom property, which campus's script sets from the attribute. cork-theme doesn't include that script, so without one of your own the section shows no image. The same goes for `lazyload__bg`, which lazy-loads a background on any element. For most pages, set `--layout-section-bg-url` directly and let the browser load it.

## Columns in a section

Put a [column layout](containers-and-columns.md#columns) inside the section, with any content that goes above the columns before it:

```html preview
<div class="layout-section l-container--edge layout-section--wonder-blue layout-section--force-contrast l-gutter--narrow">
  <div class="panel"><h2>Visit the Wodehouse Collection</h2><p>Open to all readers, Monday to Friday.</p></div>
  <div class="l-2col l-2col--33-67">
    <div class="l-first">
      <div class="panel">
        <h3>Plan your visit</h3>
        <p><a href="#">Opening hours</a></p>
        <p><a href="#">Request an item</a></p>
      </div>
    </div>
    <div class="l-second">
      <div class="panel">
        <h2>Highlights</h2>
        <p>First editions of <em>Leave It to Psmith</em> and <em>Summer Lightning</em>, with the author's notes. <a href="#">See the highlights</a></p>
      </div>
    </div>
  </div>
</div>
```

The columns stack below 992px, like any column layout. Campus's examples also put `l-2col` in a plain `layout-section l-container`, and `l-3col` in a dark gray section. To remove the gap between the columns, add `layout-section--no-gap` to the section.

## Components in a section

Many of campus's components read the forced contrast colors, so in a section with `layout-section--force-contrast` they switch with the text: headings, links and list markers, for example. Campus checks each of its components in each section color, but check yours on its background before you publish.

Not everything switches. The plain `btn`, with no style class, keeps its dark blue text, which is hard to read on a dark section: use a filled style, such as `btn--primary` (see [Buttons](../content/buttons.md)).

## Classes

| Class | On | Does |
| --- | --- | --- |
| `layout-section` | a wrapper | A band of the page |
| `l-container--edge` | with `layout-section` | Marks a full-width section; no styles of its own |
| `layout-section--force-contrast` | with `layout-section` | Sets text, headings, links and components to read on the background; panels transparent |
| `layout-section--wonder-blue`, `--light-gray`, `--dark-gray` | with `layout-section` | A background color |
| `layout-section--<brand>` | with `layout-section` | A category brand background color (see [Background colors](#background-colors)) |
| `layout-section__bg-image` | with `layout-section` | A background image, from `--layout-section-bg-url` |
| `layout-section__bg-image--darken` | with `__bg-image` | Darkens the image, by `--layout-section-bg-darken` (default 25) |
| `layout-section--dark-on-light`, `layout-section--light-on-dark` | with `--force-contrast` | Dark or light text, with no background color |
| `layout-section--no-gap` | with `layout-section` | No gap between the columns inside |
| `lazyload__bg` | any element | A background from `--lazy-bg-url`, set by a script |

| Custom property | Does |
| --- | --- |
| `--layout-section-bg-url` | The background image, as `url(...)` |
| `--layout-section-bg-position` | The image's position (default `center center`) |
| `--layout-section-bg-size` | The image's size (default `cover`) |
| `--layout-section-bg-darken` | How much to darken it, as a percentage without the `%` (default 25) |

## Accessibility

- **Check the contrast** of text on a background image yourself: the classes can't see the image. Darken it, or choose a quieter one, until the text reads clearly everywhere it falls.
- **Background images are decoration.** Screen readers don't announce them, so don't put anything the reader needs in one, such as text in the image.
- **Sections aren't landmarks.** Use a `<section>` with a heading, or an `aria-labelledby`, where the band is a distinct part of the page.

## Sources

- Campus patterns: `upstream/patterns/01-molecules/layout-section/` (`00-layout-section.hbs` and `.md` to `08-header-with-columns.hbs`), `00-atoms/media/03-lazy-background.hbs`, `02-organisms/layout-section-contrast/ls.hbs` (each component in each section color)
- Sass: `services/package/styles/sass/4_component/_layout-section.scss`, `4_component/_lazyload.scss`; the section colors are `$section-brands` in `services/package/styles/sass/_variables.scss`
