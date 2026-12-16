# Category Brand Colors

Category brand classes give a component one of the brand colors: wrap it in, or add to it, `category-brand--<name>`, e.g. `category-brand--tahoe`. Campus uses them to color-code content by category, e.g. each department's articles. Many components take the color: buttons, headings, teasers, focal and vertical links, tile links, posters and others say so on their pages.

For the palette itself, and its CSS custom properties, see [Colors](../foundations/colors.md).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/4_component/_category-brand.css.js`. A `category-brand--*` class only sets custom properties, which reach inside shadow roots, so one on the element or an ancestor colors the components in its shadow DOM, if their partials are imported.
- **cork-theme elements** that take a brand color, e.g. [`cork-brand-textbox`](../../reference/elements/cork-brand-textbox.md), take the same classes: `<cork-brand-textbox class="category-brand--rec-pool">`.

## Giving a component a brand

Put `category-brand--<name>` on the component or on an element around it. Components inside pick up the color, and the text color that goes with it:

```html preview
<div class="category-brand--redwood">
  <h2 class="heading--invert-box">Summer Lightning</h2>
  <p class="category-brand__text">Now in the reading room: the 1929 first edition.</p>
</div>
<div class="category-brand--gunrock">
  <h2 class="heading--invert-box">Leave It to Psmith</h2>
  <p class="category-brand__text">Now in the reading room: the 1923 first edition.</p>
</div>
```

On its own, the class changes nothing you can see: it sets the color for the components and the classes below to use. Without one, those components use their default color, usually Aggie Blue 80.

## A branded background

`category-brand__background` fills an element with the brand color. Headings, links, list markers and buttons inside it switch to the brand's text color, but plain text doesn't, so add `category-brand__text--knock-out` too:

```html preview
<div class="category-brand--pinot category-brand__background category-brand__text--knock-out u-space-px u-space-py">
  <h3>Blandings Castle</h3>
  <p>Home of Lord Emsworth and the Empress. <a href="#">Visit the archive</a>.</p>
  <a href="#" class="btn btn--primary">Borrow Summer Lightning</a>
</div>
<div class="category-brand--sunflower category-brand__background category-brand__text--knock-out u-space-px u-space-py">
  <h3>Blandings Castle</h3>
  <p>Home of Lord Emsworth and the Empress. <a href="#">Visit the archive</a>.</p>
  <a href="#" class="btn btn--primary">Borrow Summer Lightning</a>
</div>
```

On a branded background, a `btn--primary` button turns white, with text in the brand color, and `btn--invert` becomes an outline in the brand's text color.

`category-brand__background--lighten` is the light version: a pale wash of the brand color, with dark text. A `btn--primary` inside it takes the brand color:

```html preview
<div class="category-brand--quad category-brand__background--lighten u-space-px u-space-py">
  <h3>Heavy Weather</h3>
  <p>The sequel to Summer Lightning. <a href="#" class="btn btn--primary">Borrow it</a></p>
</div>
```

For a box with a brand background, [`cork-brand-textbox`](../../reference/elements/cork-brand-textbox.md) does this for you, with padding and an optional collapse button.

## Brand text

Inside a brand, `category-brand__text` colors text with the brand color, and `category-brand__text--knock-out` gives it a brand background with the brand's text color:

```html preview
<p class="category-brand--merlot">
  <span class="category-brand__text--knock-out">Overdue</span>
  <span class="category-brand__text">Right Ho, Jeeves was due back on February 10.</span>
</p>
```

Outside a brand wrapper, the brand name itself is a text-color class, e.g. `<span class="tahoe">`. It also colors links inside it. Use it only with the brands marked "Text on white" below: the others are too light to read on white.

```html preview
<p class="redwood">Blandings Castle, Shropshire</p>
<p class="double-decker">Blandings Castle, Shropshire</p>
<p class="cabernet">Blandings Castle, Shropshire</p>
```

`category-brand__arrow` puts an arrow in the brand color before the text, in the element's left margin, so give the element room there:

```html preview
<p class="category-brand--delta" style="padding-left: 2em"><span class="category-brand__arrow">Galahad at Blandings</span></p>
```

## The brands

Every brand has a wrapper class, `category-brand--<name>`, and a text class, `<name>`. The text color is what headings, links and buttons use on a background of the brand.

| Brand | Wrapper class | Text class | Color property | Text color on it | Text on white |
| --- | --- | --- | --- | --- | --- |
| Admin Blue | `category-brand--admin-blue` | `admin-blue` | `--ucd-blue-80` | White | Yes |
| Rec Pool | `category-brand--rec-pool` | `rec-pool` | `--rec-pool` | Aggie Blue | No |
| Tahoe | `category-brand--tahoe` | `tahoe` | `--tahoe` | Aggie Blue | No |
| Gunrock | `category-brand--gunrock` | `gunrock` | `--gunrock` | White | Yes |
| Bodega | `category-brand--bodega` | `bodega` | `--bodega` | White | Yes |
| Rain | `category-brand--rain` | `rain` | `--rain` | Aggie Blue | No |
| Arboretum | `category-brand--arboretum` | `arboretum` | `--arboretum` | Aggie Blue | No |
| Putah Creek | `category-brand--putah-creek` | `putah-creek` | `--putah-creek` | Black | Yes |
| Delta | `category-brand--delta` | `delta` | `--delta` | White | Yes |
| Farmers Market | `category-brand--farmers-market` | `farmers-market` | `--farmers-market` | Dark green | No |
| Sage | `category-brand--sage` | `sage` | `--sage` | Dark teal | No |
| Quad | `category-brand--quad` | `quad` | `--quad` | Dark blue | No |
| Redwood | `category-brand--redwood` | `redwood` | `--redwood` | White | Yes |
| Golden State | `category-brand--golden-state` | `golden-state` | `--golden-state` | Aggie Blue | No |
| Sunflower | `category-brand--sunflower` | `sunflower` | `--sunflower` | Aggie Blue | No |
| Poppy | `category-brand--poppy` | `poppy` | `--poppy` | Black | No |
| California | `category-brand--california` | `california` | `--california` | White | Yes |
| Rose | `category-brand--rose` | `rose` | `--rose` | Aggie Blue | No |
| Strawberry | `category-brand--strawberry` | `strawberry` | `--strawberry` | Black | Yes |
| Double Decker | `category-brand--double-decker` | `double-decker` | `--double-decker` | White | Yes |
| Merlot | `category-brand--merlot` | `merlot` | `--merlot` | White | Yes |
| Thiebaud Icing | `category-brand--thiebaud-icing` | `thiebaud-icing` | `--thiebaud-icing` | Cabernet | No |
| Redbud | `category-brand--redbud` | `redbud` | `--redbud` | White | Yes |
| Pinot | `category-brand--pinot` | `pinot` | `--pinot` | White | Yes |
| Cabernet | `category-brand--cabernet` | `cabernet` | `--cabernet` | White | Yes |
| Primary | `category-brand--primary` | `primary` | `--ucd-blue` | White | Yes |
| Primary 50 | `category-brand--primary-50` | `primary-50` | `--ucd-blue-50` | Aggie Blue | No |
| Secondary | `category-brand--secondary` | `secondary` | `--ucd-gold` | Aggie Blue | No |
| Secondary 50 | `category-brand--secondary-50` | `secondary-50` | `--ucd-gold-50` | Aggie Blue | No |
| Centennial Walk Gray | `category-brand--centennial-walk-gray` | `centennial-walk-gray` | `--black-30` | Black | No |

The same list, with hex values, is exported as `categoryBrands` from `@ucd-lib/cork-theme/styles/colors.js`.

Some of these brands can also color a whole page section: see [Sections and Backgrounds](../layout/sections-and-backgrounds.md).

## Custom properties

A `category-brand--*` class sets these, for components, and your own CSS, to use:

| Property | Is |
| --- | --- |
| `--category-brand` | The brand color |
| `--category-brand-contrast-color` | The text color on the brand color |
| `--category-brand--dark` | The brand color darkened by half |
| `--category-brand--on-white` | The brand color, set only for brands readable on white |
| `--category-brand-featured`, `--category-brand-filter` | Set only for light brands, for components' "featured" states and icons |

```html preview
<div class="category-brand--gunrock">
  <p style="border-left: 4px solid var(--category-brand); padding-left: 1rem">Uncle Fred in the Springtime</p>
</div>
```

## Classes

| Class | On | Does |
| --- | --- | --- |
| `category-brand--<name>` | A component, or an element around components | Sets the brand color for everything inside |
| `<name>`, e.g. `tahoe` | Any text element | Colors the text, and links in it, with the brand color |
| `category-brand__background` | Inside or with a brand | Brand background; headings, links, list markers and buttons inside take the brand's text color |
| `category-brand__background--lighten` | Inside or with a brand | A pale wash of the brand color |
| `category-brand__text` | Inside or with a brand | Text in the brand color |
| `category-brand__text--knock-out` | Inside or with a brand | Brand background, with the brand's text color |
| `category-brand__arrow` | Inside or with a brand | An arrow in the brand color before the text, in the left margin |

## Accessibility

- **Text on white:** only the brands marked "Text on white" are readable as text on a white background. Use the others as backgrounds, with their text color.
- **Don't rely on color alone** to tell categories apart: name the category in the text too, as teasers do with their category links.

## Sources

- Campus pattern: `upstream/patterns/02-organisms/branding/branding.hbs`, with a variant per component (`branding~*.json`) showing each component in every brand
- Sass: `services/package/styles/sass/4_component/_category-brand.scss`, the brand list in `services/package/styles/sass/_variables.scss` (`$category-brands`), and the mixins in `services/package/styles/sass/0_tools/_mixins.scss`
