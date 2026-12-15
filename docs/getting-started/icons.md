# Icons

cork-theme works best with three icon systems. Each theme element or component that takes an icon accepts any of them.

| | Use it for | Icons come from | Loads |
| --- | --- | --- | --- |
| [cork-icon](#cork-icon) | When building a cork-app-utils SPA | Your app's server, or the docs site | Only the icons on the page |
| [Font Awesome](#font-awesome) | Pages already using it, or campus markup copied as is | Font Awesome's own files, or a bundle | All of its icons |
| [ucdlib-icon](#ucdlib-icon-legacy) | Nothing new: legacy, kept for upgrading | The iconsets you import | Whole iconsets |

## cork-icon

[cork-icon](/extensions/cork-icon) is the Library's icon system, and the one to use for SPAs. It:

- **loads only the icons on the page.** They're fetched by name, in batches, as they're shown. An app can also preload the first few with the page.
- **has every set in one place.** Font Awesome, custom, and the Library's own iconsets all behave the same way. New iconsets are added to the shared bucket once, and any app can then download them.
- **is built on cork-app-utils.** Icons are a model and a store like any other data, so they're cached across the app, and other elements can use them.

```html
<cork-icon icon="fas.book-open"></cork-icon>
<cork-icon icon="ucdlib-core.ucdlib-logo" size="large"></cork-icon>
<cork-icon icon="fas.circle-check" label="Available"></cork-icon>
<cork-icon-button icon="fas.rotate" label="Renew Leave It to Psmith"></cork-icon-button>
```

### Setting it up

In an app with a build:

```bash
npm install @ucd-lib/cork-icon
```

```js
// in the browser: the elements, and the model that fetches icons
import '@ucd-lib/cork-icon';
```

Then choose where the icons come from:

- **Your app's server** (recommended): serve the icon API with `iconApiMiddleware()`, and download the iconsets your app uses with `npx cork-icon download`. Your app then picks its iconsets and their aliases, and can preload the icons it shows first. See [cork-icon's setup](/extensions/cork-icon).
- **The docs site:** `https://cork-theme.library.ucdavis.edu/icon` serves the same API, open to any site, with Font Awesome 7 (`fas`, `fab`) and `ucdlib-core`. Point the browser at it, and your server needs no setup:

  ```js
  // before cork-icon loads, e.g. in spa-router-middleware's getConfig, which puts it on window.APP_CONFIG
  window.APP_CONFIG = { corkIconConfig: { apiDomain: 'https://cork-theme.library.ucdavis.edu' } };
  ```

  This suits small apps and demos. An app that needs other iconsets, its own aliases, or icons that show straight away should serve them itself.

Without a build, use the bundle with `icon=cork`. It fetches icons from the site it was loaded from, the docs site: see [Without a Build](bundles.md).

## Font Awesome

[Font Awesome](https://fontawesome.com) is what the campus styles are built around, so cork-theme supports it natively, in two places:

- **The global stylesheet draws Font Awesome glyphs itself,** e.g. list bullets, button arrows, the pager's arrows and alert icons. It includes the few glyphs it uses, so these work without loading Font Awesome.
- **Campus markup that holds an icon,** e.g. `<span class="fas fa-book">` in a focal link, needs Font Awesome loaded on the page.

To use Font Awesome icons in your own markup, load it yourself:

```bash
npm install @fortawesome/fontawesome-free
```

```js
// SVG+JS: swaps each <i class="fa-..."> for an svg
import '@fortawesome/fontawesome-free/js/fontawesome.js';
import '@fortawesome/fontawesome-free/js/solid.js';
import '@fortawesome/fontawesome-free/js/brands.js';
```

```html
<i class="fa-solid fa-book"></i>
```

Use the **SVG+JS** version, as above, rather than the webfont CSS. cork-theme's elements read an icon's svg, e.g. to use it as the quick links' header icon or a nav icon, and a webfont icon has no svg to read.

Without a build, use the bundle with `icon=fa`, which has Font Awesome's SVG+JS: solid, regular and brands. It holds every icon, so it's large (about 2.4 MB minified, much less gzipped), but it needs nothing else. See [Without a Build](bundles.md).

## ucdlib-icon (legacy)

`ucdlib-icon` and `ucdlib-iconset` are the icon elements from the deprecated `@ucd-lib/theme-elements` package. They're in cork-theme only so that apps can upgrade without changing their icons at once, and will be retired. **Don't use them in new work**: use cork-icon. To move an app off them, replace each `ucdlib-icon` with a `cork-icon` from a matching iconset, e.g. `fas`.

For an app that still uses them:

```js
// ucdlib-icon, ucdlib-iconset and the default ucdlib iconset
import '@ucd-lib/cork-theme/elements/ucdlib-icons';

// other iconsets, one at a time (academic is large: import it only if it's used)
import '@ucd-lib/cork-theme/elements/ucdlib-icons/academic.js';
import '@ucd-lib/cork-theme/elements/ucdlib-icons/editor.js';
import '@ucd-lib/cork-theme/elements/ucdlib-icons/sitefarm.js';
```

```html
<!-- the default ucdlib set: just the icon's name -->
<ucdlib-icon icon="book"></ucdlib-icon>
<!-- another set: set:icon -->
<ucdlib-icon icon="academic:zotero"></ucdlib-icon>
```

An app's own icons go in a `ucdlib-iconset` in the document head, or are added with `renderIconSet()` from `@ucd-lib/cork-theme/elements/ucdlib-icons/utils.js`.

Without a build, the bundle with `icon=ucdlib` has the elements and all four iconsets.

See the [ucdlib-icon](/elements/ucdlib-icon) and [ucdlib-iconset](/elements/ucdlib-iconset) references, and the [upgrade guide](../upgrade-guides/initial-cork-theme-upgrade/elements.md#ucdlib-icon) for what changed from `@ucd-lib/theme-elements`.
