# Images and Fonts

The theme's large images and its fonts aren't built into the stylesheets or the elements: your app chooses where they're loaded from. This guide covers what needs setting up, and the three ways to do it.

## What needs setting up

- **Fonts:** Proxima Nova, the UC Davis brand font, in its regular, bold, extra bold and light weights with their italics, and Ryman Eco. Without them, text falls back to the system font.
- **Large images:** the header bar (whichever variant the header uses), the nav tray backgrounds, and the footer background. Without them, those places keep their background color, with no image.

Everything else works with no setup, since it's built in:

- the small images, such as icons, arrows and checkmarks;
- the Font Awesome glyphs the stylesheet draws itself.

Browsers only download what a page shows, e.g. a nav tray's image when that tray first opens. So pointing the theme at every image costs nothing for the ones a page doesn't use.

## Which way?

| | Use it for | |
| --- | --- | --- |
| [Copy them into your app](#copy-them-into-your-app) | **Apps: the preferred option** | Your app serves its own copies, so it doesn't depend on another site. |
| [Load them from the docs site](#load-them-from-the-docs-site) | Small apps, demos, prototypes | No copying: point the theme at the docs site's copies. |
| [Bundles](#bundles) | Pages without a build | Set up for you: the bundle loads them from the docs site. |

## Copy them into your app

Copy the images and fonts into your app when it's built, e.g. in its Dockerfile after `npm install`:

```dockerfile
RUN npx cork-theme copy-images ./public/images/cork-theme
RUN npx cork-theme copy-fonts ./public/fonts/cork-theme
```

Each command prints the line to add to your app. From Node, the same functions are `copyImages(dest)` and `copyFonts(dest)` in `@ucd-lib/cork-theme/utils/assets/copy.js`.

Then point the theme at them, early in your app's entry file, before the header first renders:

```js
import { setImageCssCustomProperties, setFontFaces } from '@ucd-lib/cork-theme/utils/assets';

setImageCssCustomProperties('/images/cork-theme');
setFontFaces('/fonts/cork-theme');
```

Both take any base URL, e.g. a CDN. Copy again whenever you update cork-theme, so the files match the version.

### Without a JS entry point

An app with no entry file of its own to call them from, e.g. a server-rendered page using a few elements, can set them on `cork-header` instead:

```html
<cork-header image-url="/images/cork-theme" font-url="/fonts/cork-theme">
  …
</cork-header>
```

These call the same functions, so they act on the whole page, not just the header. Use them or the function calls, not both.

## Load them from the docs site

The docs site serves the images and fonts at `https://cork-theme.library.ucdavis.edu/images` and `/fonts`, open to any site. Point the theme at them, and there's nothing to copy:

```js
import { setImageCssCustomProperties, setFontFaces } from '@ucd-lib/cork-theme/utils/assets';

setImageCssCustomProperties('https://cork-theme.library.ucdavis.edu/images');
setFontFaces('https://cork-theme.library.ucdavis.edu/fonts');
```

Or, for the fonts, link the stylesheet that points at the docs site: `@ucd-lib/cork-theme/styles/css/fonts.css`. A page with no build can link the bundle's copy, `https://cork-theme.library.ucdavis.edu/bundle/files/<version>/fonts.css` (see [Bundles](bundles.md#options)).

This suits small apps and demos. Your app then depends on the docs site being up, and gets the docs site's copies, which are the newest version's rather than necessarily your app's. For a production app, copy them in.

## Bundles

A [prebuilt bundle](bundles.md) sets up the fonts and images itself, loading them from the docs site. Its options change that:

- **`no-fonts` and `no-images`:** turn them off, e.g. if the page loads them some other way.
- **`assets-url`:** loads them from somewhere else.
- **`/bundle/assets`:** downloads them as a zip, to host next to a self-hosted bundle.

See [Self-hosting](bundles.md#self-hosting-and-ai-agent-pages).

## Changing an image

- **For one header:** `cork-header` can replace its own images, on that header only:
  - `backdrop` picks campus's header bar variant, `"1"` (the default) to `"7"`;
  - `background-image-url` replaces the header bar image, whichever variant is picked;
  - `nav-tray-menu-background-image-url`, `nav-tray-search-background-image-url`, `nav-tray-quicklinks-background-image-url` and `nav-tray-quicklinks-accent-image-url` each replace one tray's image.

  To replace the quick links tray's icon and accent with an icon of your own, see the header icon in [cork-quick-links](/elements/cork-quick-links).

- **For the whole site:** each image is a CSS custom property, named after its file, e.g. `--cork-image-nav-tray-menu-bg` for `nav-tray-menu-bg.webp`. Set one in your own CSS to replace it:

  ```css
  :root {
    --cork-image-footer-bg: url("/images/blandings-castle-footer.webp");
  }
  ```

  Always give a full `url(...)`. An invalid value, such as a bare path, makes the browser drop the whole background, color included. `setImageCssCustomProperties()` puts its values at the start of the page's `<head>`, so your own CSS overrides them. The full list is in `@ucd-lib/cork-theme/styles/image-properties.js`.

## How it works

- **Images:**
  - In the global stylesheet and the elements' styles, every image is a `--cork-image-*` custom property. A large image falls back to no image; a small one falls back to its built-in copy.
  - Custom properties inherit into elements' shadow DOM, so setting them once on the page covers every element.
  - `setImageCssCustomProperties()` sets them all, from a base URL.
- **Fonts:**
  - `@font-face` can't use custom properties, so `setFontFaces()` adds the fonts with the browser's FontFace API instead. That also reaches shadow DOM.
  - Each font downloads only when a page first uses it.

See the [assets utils](/utils/assets) for every function and its options.

An app that compiles cork-theme's Sass itself, rather than using the built stylesheets, works differently: its compiled CSS loads images from a relative `../images/` folder. See the [upgrade guide's Images and Fonts](../upgrade-guides/initial-cork-theme-upgrade/images-and-fonts.md#building-the-sass-yourself).
