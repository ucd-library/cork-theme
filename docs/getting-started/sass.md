# Compiling the Sass Yourself

Most apps use the built stylesheet, `style-ucdlib.css`, and the Lit style modules (`styles/js/...css.js`), as [With a Build](build.md) shows. That's the recommended way. The package also ships its Sass, for the rare app that needs to compile it: to change campus's Sass variables, or to build only part of the stylesheet. This page is for that case.

## What you give up

The package's own build does more than compile Sass. An app that compiles the Sass gets campus's plain output, without:

- **The image custom properties** (`--cork-image-*`) and the small images embedded in the CSS. The compiled CSS loads every image from a relative `../images/` folder instead. See [Images and fonts](#images-and-fonts).
- **The Font Awesome subset** the theme's CSS uses for its built-in icons. Load `@ucd-lib/cork-theme/styles/css/font-awesome-subset.css` alongside your CSS, or Font Awesome 7 Free.
- **Your changes inside the elements.** The `cork-*` elements style their shadow DOM with the prebuilt `css.js` modules, so changed variables reach the global stylesheet only: the markup on your pages, not the inside of the elements.

## Setting up Sass

The Sass is written for [Dart Sass](https://sass-lang.com/dart-sass) (the `sass` package on npm), with `@use`. Let it find packages in `node_modules`, one of two ways:

- **The Node package importer** (Dart Sass 1.71 or later), for `pkg:` URLs:

  ```js
  import * as sass from 'sass';

  const { css } = sass.compile('src/styles/theme.scss', {
    importers: [new sass.NodePackageImporter()],
    quietDeps: true
  });
  ```

  ```scss
  @use "pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/style-ucdlib";
  ```

- **A load path**, `loadPaths: ['node_modules']`, with the package's real paths, which include its `package/` folder:

  ```scss
  @use "@ucd-lib/cork-theme/package/styles/ucdlib-sass/style-ucdlib";
  ```

Either way, the image gallery's styles load PhotoSwipe's CSS from `node_modules`, which cork-theme installs. `quietDeps` hides deprecation warnings from the package's Sass.

With webpack's `sass-loader`, pass the same options in its `sassOptions`.

## The whole stylesheet

`styles/ucdlib-sass/style-ucdlib.scss` is the entry for `style-ucdlib.css`: campus's styles, the Library's configuration and additions, and the global styles for the `cork-*` elements. `@use` it as above.

## Changing campus's variables

Campus's Sass variables (`styles/sass/_variables.scss`) are `!default`, so they can be configured, but only once, on the first `@use`. `style-ucdlib.scss` already configures them, in `ucdlib-sass/_config.scss`, so configuring them again before it fails with "This module was already loaded, so it can't be configured".

Instead, write your own entry: configure the variables, then `@use` the same layers as `style-ucdlib.scss`, without its `config`. Copy the list from the installed `style-ucdlib.scss`, as it changes between versions, and keep the Library's own setting (`$o-box-spacer: .75rem`) unless you mean to change it:

```scss
// src/styles/theme.scss
@use "pkg:@ucd-lib/cork-theme/styles/sass/variables" with (
  $o-box-spacer: .75rem,   // cork-theme's setting, from ucdlib-sass/_config.scss
  $your-variable: value
);

// then every @use from style-ucdlib.scss except "config", as pkg: URLs:
@use "pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/base-html";
@use "pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/custom-properties";
@use "pkg:@ucd-lib/cork-theme/styles/sass/2_base_class" as base_class;
// ...and the rest, in the same order
```

A path that starts `../sass/` in `style-ucdlib.scss` becomes `pkg:@ucd-lib/cork-theme/styles/sass/`; any other becomes `pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/`. Recheck your entry against the new `style-ucdlib.scss` when you update cork-theme.

## Part of the stylesheet

To build only some components, `@use` their partials, after the configuration:

```scss
@use "pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/config";
@use "pkg:@ucd-lib/cork-theme/styles/sass/2_base_class/buttons";
```

Without `config`, a partial compiles with campus's own defaults rather than the Library's. A partial doesn't bring the base styles, custom properties or fonts with it; the [styles docs](../styles/readme.md) name each component's partials. For a Lit element, the prebuilt `css.js` modules are simpler (see [Styles](../styles/readme.md#using-them)).

## Images and fonts

- **Images:** the compiled CSS loads them from `../images/<file>`, relative to the CSS file. Copy all of them, and serve them as an `images/` folder next to the folder that holds your CSS, e.g. CSS at `/css/theme.css` and images at `/images/`:

  ```dockerfile
  RUN npx cork-theme copy-images ./public/images --all
  ```

  `--all` copies the small images too, which the built stylesheet embeds. `setImageCssCustomProperties()` has no effect here.
- **Fonts:** compile `fonts.scss` with your fonts' URL, and copy the fonts there, or call `setFontFaces()` instead ([Images and Fonts](assets.md)):

  ```scss
  @use "pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/fonts" with ($fonts-url: "/fonts/cork-theme");
  ```

  ```dockerfile
  RUN npx cork-theme copy-fonts ./public/fonts/cork-theme
  ```
