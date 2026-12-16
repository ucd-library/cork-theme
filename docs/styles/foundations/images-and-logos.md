# Images and Logos

How the theme treats images, the image shapes campus uses, and the UC Davis and Aggies logos. Images are responsive with no classes: they shrink to fit their container.

## With cork-theme

- **In a page:** the global stylesheet, `style-ucdlib.css`, includes these styles. Use the markup below.
- **In a Lit element's shadow DOM:** import the partial: `@ucd-lib/cork-theme/styles/js/1_base_html/_media.css.js`. For the aspect ratio classes, also `@ucd-lib/cork-theme/styles/js/ucdlib-sass/_u-aspect.css.js`.
- **The logo files** are in the package, at `@ucd-lib/cork-theme/styles/images/`, and the docs site serves them at `https://cork-theme.library.ucdavis.edu/images/`. `npx cork-theme copy-images <dest>` copies only the theme's large background images; add `--all` to copy the logos too. See [Images and Fonts](../../getting-started/assets.md).
- **The header's logo:** [`cork-header`](../../reference/elements/cork-header.md) draws the UC Davis logo itself. You don't need the markup below for it.

## Images

Every `<img>`, `<video>`, `<object>` and `<embed>` gets `max-width: 100%` and `height: auto`, so it never overflows its container and keeps its proportions. Give each image its `width` and `height`, so the browser saves its space before it loads.

Campus uses three shapes:

| Shape | Size | Used for |
| --- | --- | --- |
| Thumbnail | Square, 135 × 135 | Listings and teasers |
| Landscape 4:3 | e.g. 640 × 480 | Cards and figures |
| Landscape 16:9 | e.g. 1280 × 720 | Featured items, hero banners and video |

```html preview
<img src="https://library.ucdavis.edu/wp-content/uploads/2023/05/ChineseCookbook_1991_CoverThumb-135x135.jpg" alt="The cover of Chinese Cookery, 1911" width="135" height="135" loading="lazy">
<img src="https://library.ucdavis.edu/wp-content/uploads/2025/07/Circ-Desk-decorations_4x3-768x576.jpeg" alt="The Circulation Desk at Shields Library" width="640" height="480" loading="lazy">
<img src="https://library.ucdavis.edu/wp-content/uploads/2024/05/East-Asian-Languages-Collection_16x9-1536x864.jpg" alt="An open book of traditional Chinese art" width="1280" height="720" loading="lazy">
```

The theme doesn't crop an image to its shape: the image's own proportions show. Crop images to the shape before uploading, or use an aspect ratio class.

### Aspect ratio classes

cork-theme adds classes that crop an image to a shape: wrap it in `aspect--1x1`, `aspect--4x3` or `aspect--16x9`. The wrapper takes the shape at its container's full width, the image sits at its top, and anything below the shape is cut off. The image isn't stretched, so it needs to be at least as wide as the wrapper: give it `width: 100%` if it might not be. `aspect--520x580` is a portrait shape, whose image fills the box's height and is cropped to fit.

```html preview
<div class="aspect--16x9">
  <img src="https://library.ucdavis.edu/wp-content/uploads/2026/04/image6-scaled-1-768x574.jpg" alt="A gnome figurine in a UC Davis shirt, with a set of buttons" width="640" height="480" style="width: 100%" loading="lazy">
</div>
```

To float an image beside text, see `u-align--left` and `u-align--right` in [Utility Classes](../utilities/u-classes.md#alignment). For an image with a caption, see `<figure>` in [Media](../content/media.md).

## UC Davis logo

The UC Davis wordmark comes in three colors. Use Aggie Blue or gold on a light background, and white on a dark one.

```html preview
<a href="https://www.ucdavis.edu/"><img src="/images/uc-logo-blue.svg" class="ucd-logo" alt="UC Davis Logo" loading="lazy"></a>
<a href="https://www.ucdavis.edu/"><img src="/images/uc-logo-gold.svg" class="ucd-logo" alt="UC Davis Logo" loading="lazy"></a>
<div style="background-color: var(--ucd-blue); padding: 1rem">
  <a href="https://www.ucdavis.edu/"><img src="/images/uc-logo-white.svg" class="ucd-logo" alt="UC Davis Logo" loading="lazy"></a>
</div>
```

| File | Use |
| --- | --- |
| `uc-logo-blue.svg` | On white or light backgrounds |
| `uc-logo-gold.svg` | On white or light backgrounds |
| `uc-logo-white.svg` | On Aggie Blue or other dark backgrounds |

The `ucd-logo` class is only sized inside campus's header. Elsewhere the logo shows at its file's size, 100 pixels wide; set a `width` or `height` for another size.

## Aggies logo

The Aggies script logo, for athletics and school spirit, in full color or in white for dark backgrounds:

```html preview
<a href="https://www.ucdavis.edu/"><img src="/images/aggie-logo.svg" class="logo" alt="Aggies Logo" width="250" loading="lazy"></a>
<div style="background-color: var(--ucd-blue); padding: 1rem">
  <a href="https://www.ucdavis.edu/"><img src="/images/aggie-logo-white.svg" class="logo" alt="Aggies Logo" width="250" loading="lazy"></a>
</div>
```

The `logo` class has no styles of its own, and the files have no fixed size, so the logo fills its container's width unless you set a `width`.

## Site logo

A site's own logo, in campus's header, goes in a link to the site's home page, with the class `site-logo`, which limits its height to 5.5rem:

```html preview
<a href="#"><img src="/images/site-logo.svg" class="site-logo" alt="Blandings Castle Archive" loading="lazy"></a>
```

`site-logo.svg` is campus's placeholder: use your own site's logo. With cork-theme, the header and its site name come from [`cork-header`](../../reference/elements/cork-header.md); see [Header and Menus](../navigation/header-and-menus.md).

## Classes

| Class | On | Does |
| --- | --- | --- |
| `aspect--1x1`, `aspect--4x3`, `aspect--16x9` | A wrapper around an `<img>` | Crops the image to the shape, filling the width |
| `aspect--520x580` | A wrapper around an `<img>` | A portrait shape; the image fills it and is cropped to fit |
| `ucd-logo` | The UC Davis logo `<img>` | Sizes the logo in campus's header; no style elsewhere |
| `logo` | The Aggies logo `<img>` | No style of its own |
| `site-logo` | A site logo `<img>` | Limits its height to 5.5rem |

## Accessibility

- **Alt text:** describe what an image shows, or give `alt=""` if it's decoration, or repeats nearby text, e.g. a book cover next to its title.
- **A linked logo's alt** names the link's destination, e.g. "UC Davis" for a link to ucdavis.edu.
- **Width and height** stop the page jumping as images load.

## Sources

- Campus patterns: `upstream/patterns/00-atoms/images/` (`00-site-logo.hbs` to `05-logo-aggies-white.hbs`, and `07-thumbnail.hbs` to `09-landscape-16x9.hbs`)
- Sass: `services/package/styles/sass/1_base_html/_media.scss`, `services/package/styles/sass/4_component/_header.scss` (`ucd-logo`, `site-logo`) and `services/package/styles/ucdlib-sass/_u-aspect.scss`
- Images: `services/package/styles/images/`
