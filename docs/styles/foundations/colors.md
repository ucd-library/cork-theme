# Colors

The UC Davis palette: Aggie Blue and Aggie Gold, their tints, black and its tints, and the secondary colors. Every color is a CSS custom property, so use `var(--ucd-blue)` and the rest rather than hex values. Aggie Blue, Aggie Gold and black text are enough for most pages; use the secondary colors only as accents.

To give a component a brand color with a class, e.g. `category-brand--tahoe`, see [Category Brand Colors](../utilities/category-brand.md).

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, defines every property below on `:root`. A page that only wants the properties, without the styles, can link `@ucd-lib/cork-theme/styles/css/css-properties.css` instead.
- **In a Lit element's shadow DOM:** custom properties set on `:root` reach inside shadow roots, so an element on a page with the global stylesheet can use `var(--ucd-blue)` with no import. An element that must work without it can import `@ucd-lib/cork-theme/styles/js/1_base_html/_root.css.js` and `@ucd-lib/cork-theme/styles/js/ucdlib-sass/_custom-properties.css.js`.
- **In JavaScript:** `@ucd-lib/cork-theme/styles/colors.js` exports the palette as data (`baseColors`, `blueTints`, `goldTints`, `blackTints`, `categoryBrands`), each with its property name, title and hex value, e.g. for a color picker.

## Using the properties

```html preview
<p style="color: var(--ucd-blue)">Right Ho, Jeeves is back on the shelf.</p>
<div style="background-color: var(--ucd-gold); color: var(--ucd-blue); padding: 1rem">
  Leave It to Psmith: due back on February 10.
</div>
<div style="background-color: var(--ucd-blue-30); border-left: 4px solid var(--tahoe); padding: 1rem">
  Summer Lightning is on hold for you at the Shields Library desk.
</div>
```

Pair a background with the text color campus pairs it with: Aggie Blue text on gold and on the light tints, white on Aggie Blue and the dark tints. [Category Brand Colors](../utilities/category-brand.md#the-brands) lists the text color for each secondary color.

## Aggie Blue and Aggie Gold

| Swatch | Color | Property | Hex |
| --- | --- | --- | --- |
| <span class="docs-swatch" style="background-color: var(--ucd-blue)"></span> | Aggie Blue | `--ucd-blue` | `#022851` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold)"></span> | Aggie Gold | `--ucd-gold` | `#FFBF00` |

## Blue tints

Campus's own mix: a straight tint of Aggie Blue won't match, so use only these.

| Swatch | Color | Property | Hex |
| --- | --- | --- | --- |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-100)"></span> | Aggie Blue 100 | `--ucd-blue-100` (same as `--ucd-blue`) | `#022851` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-90)"></span> | Aggie Blue 90 | `--ucd-blue-90` | `#14447A` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-80)"></span> | Aggie Blue 80 | `--ucd-blue-80` | `#13639E` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-70)"></span> | Aggie Blue 70 | `--ucd-blue-70` | `#73ABDD` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-60)"></span> | Aggie Blue 60 | `--ucd-blue-60` | `#B0D0ED` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-50)"></span> | Aggie Blue 50 | `--ucd-blue-50` | `#CCE0F3` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-40)"></span> | Aggie Blue 40 | `--ucd-blue-40` | `#DBEAF7` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-30)"></span> | Aggie Blue 30 | `--ucd-blue-30` | `#EBF3FA` |
| <span class="docs-swatch" style="background-color: var(--ucd-blue-20)"></span> | Aggie Blue 20 | `--ucd-blue-20` | `#F7FAFD` |

Aggie Blue 80 is the theme's link color, and the color of `<h2>`.

## Gold tints

| Swatch | Color | Property | Hex |
| --- | --- | --- | --- |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-100)"></span> | Aggie Gold 100 | `--ucd-gold-100` (same as `--ucd-gold`) | `#FFBF00` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-90)"></span> | Aggie Gold 90 | `--ucd-gold-90` | `#FFC519` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-80)"></span> | Aggie Gold 80 | `--ucd-gold-80` | `#FFD24C` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-70)"></span> | Aggie Gold 70 | `--ucd-gold-70` | `#FFDF80` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-60)"></span> | Aggie Gold 60 | `--ucd-gold-60` | `#FFECB2` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-50)"></span> | Aggie Gold 50 | `--ucd-gold-50` | `#FDE9AC` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-40)"></span> | Aggie Gold 40 | `--ucd-gold-40` | `#FFF4D2` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-30)"></span> | Aggie Gold 30 | `--ucd-gold-30` | `#FFF9E6` |
| <span class="docs-swatch" style="background-color: var(--ucd-gold-20)"></span> | Aggie Gold 20 | `--ucd-gold-20` | `#FFFBED` |

## Black tints

| Swatch | Color | Property | Hex |
| --- | --- | --- | --- |
| <span class="docs-swatch" style="background-color: var(--black)"></span> | Black | `--black` | `#000000` |
| <span class="docs-swatch" style="background-color: var(--black-90)"></span> | Black 90 | `--black-90` | `#191919` |
| <span class="docs-swatch" style="background-color: var(--black-80)"></span> | Black 80 | `--black-80` | `#333333` |
| <span class="docs-swatch" style="background-color: var(--black-70)"></span> | Black 70 | `--black-70` | `#4C4C4C` |
| <span class="docs-swatch" style="background-color: var(--black-60)"></span> | Black 60 | `--black-60` | `#666666` |
| <span class="docs-swatch" style="background-color: var(--black-50)"></span> | Black 50 | `--black-50` | `#7F7F7F` |
| <span class="docs-swatch" style="background-color: var(--black-40)"></span> | Black 40 | `--black-40` | `#999999` |
| <span class="docs-swatch" style="background-color: var(--black-30)"></span> | Black 30 | `--black-30` | `#B2B2B2` |
| <span class="docs-swatch" style="background-color: var(--black-20)"></span> | Black 20 | `--black-20` | `#CCCCCC` |
| <span class="docs-swatch" style="background-color: var(--black-10)"></span> | Black 10 | `--black-10` | `#E5E5E5` |
| <span class="docs-swatch" style="background-color: var(--white)"></span> | White | `--white` | `#FFFFFF` |

## Secondary colors

Accents only, never a page's main color or a large background. Keep to two or three of them beyond Aggie Blue and Gold, and don't add colors from outside this list.

| Swatch | Color | Property | Hex |
| --- | --- | --- | --- |
| <span class="docs-swatch" style="background-color: var(--rec-pool)"></span> | Rec Pool | `--rec-pool` | `#6FCFEB` |
| <span class="docs-swatch" style="background-color: var(--tahoe)"></span> | Tahoe | `--tahoe` | `#00B2E3` |
| <span class="docs-swatch" style="background-color: var(--gunrock)"></span> | Gunrock | `--gunrock` | `#0047BA` |
| <span class="docs-swatch" style="background-color: var(--bodega)"></span> | Bodega | `--bodega` | `#003A5D` |
| <span class="docs-swatch" style="background-color: var(--rain)"></span> | Rain | `--rain` | `#03F9E6` |
| <span class="docs-swatch" style="background-color: var(--arboretum)"></span> | Arboretum | `--arboretum` | `#00C4B3` |
| <span class="docs-swatch" style="background-color: var(--putah-creek)"></span> | Putah Creek | `--putah-creek` | `#008EAA` |
| <span class="docs-swatch" style="background-color: var(--delta)"></span> | Delta | `--delta` | `#00524C` |
| <span class="docs-swatch" style="background-color: var(--farmers-market)"></span> | Farmers Market | `--farmers-market` | `#AADA91` |
| <span class="docs-swatch" style="background-color: var(--sage)"></span> | Sage | `--sage` | `#6CCA98` |
| <span class="docs-swatch" style="background-color: var(--quad)"></span> | Quad | `--quad` | `#3DAE2B` |
| <span class="docs-swatch" style="background-color: var(--redwood)"></span> | Redwood | `--redwood` | `#266041` |
| <span class="docs-swatch" style="background-color: var(--golden-state)"></span> | Golden State | `--golden-state` | `#FFFF3B` |
| <span class="docs-swatch" style="background-color: var(--sunflower)"></span> | Sunflower | `--sunflower` | `#FFDC00` |
| <span class="docs-swatch" style="background-color: var(--poppy)"></span> | Poppy | `--poppy` | `#F18A00` |
| <span class="docs-swatch" style="background-color: var(--california)"></span> | California | `--california` | `#8A532F` |
| <span class="docs-swatch" style="background-color: var(--rose)"></span> | Rose | `--rose` | `#FF8189` |
| <span class="docs-swatch" style="background-color: var(--strawberry)"></span> | Strawberry | `--strawberry` | `#F93549` |
| <span class="docs-swatch" style="background-color: var(--double-decker)"></span> | Double Decker | `--double-decker` | `#C10230` |
| <span class="docs-swatch" style="background-color: var(--merlot)"></span> | Merlot | `--merlot` | `#79242F` |
| <span class="docs-swatch" style="background-color: var(--thiebaud-icing)"></span> | Thiebaud Icing | `--thiebaud-icing` | `#F095CD` |
| <span class="docs-swatch" style="background-color: var(--redbud)"></span> | Redbud | `--redbud` | `#C6007E` |
| <span class="docs-swatch" style="background-color: var(--pinot)"></span> | Pinot | `--pinot` | `#76236C` |
| <span class="docs-swatch" style="background-color: var(--cabernet)"></span> | Cabernet | `--cabernet` | `#481268` |

## Other properties

Campus's styles use a second set of names for the same colors. They have the same values in cork-theme; prefer the `--ucd-*` names above in your own CSS.

| Property | Is |
| --- | --- |
| `--brand-primary`, `--brand-primary-10` to `-90` | Aggie Blue and its tints |
| `--brand-secondary`, `--brand-secondary-10` to `-90` | Aggie Gold and its tints |
| `--gray-darker`, `--gray-dark`, `--gray`, `--gray-light`, `--gray-lighter` | Black 90, 80, 70, 40 and 10 |
| `--brand-success`, `--brand-info` | Bodega, Aggie Blue 80 |
| `--brand-warning`, `--brand-danger` | Black 90 |
| `--wonder-blue` | Aggie Blue 80 |
| `--font-color` | Body text: black |
| `--link-color`, `--link-color-hover`, `--link-color-visited`, `--link-color-focus` | Aggie Blue 80, Tahoe, Pinot, Tahoe |

For color classes, such as `u-error` and `u-info`, see [Utility Classes](../utilities/u-classes.md#colors).

## Accessibility

- **Check contrast** before putting text on a color. The light secondary colors (Rec Pool, Rain, Golden State, Sunflower and others) aren't readable as text on white; [Category Brand Colors](../utilities/category-brand.md#the-brands) marks which are.
- **Don't use color alone** to carry meaning, e.g. a red date for "overdue": say it in the text too.

## Sources

- Campus pattern: `upstream/patterns/00-atoms/global/00-colors.hbs`
- Sass: `services/package/styles/sass/_variables.scss` (the values), `services/package/styles/sass/1_base_html/_root.scss` (campus's properties) and `services/package/styles/ucdlib-sass/_custom-properties.scss` (cork-theme's additions, e.g. `--ucd-blue-80`)
