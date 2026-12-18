# Initial Cork Theme Upgrade

Changes an app must make when moving from `@ucd-lib/theme-sass` and `@ucd-lib/theme-elements` to `@ucd-lib/cork-theme`. Work through each topic below.

- [CSS Custom Properties](css-properties.md): new import path, `html` to `:root`, renamed and removed properties.
- [Stylesheets](stylesheets.md): new paths for `style-ucdlib.css` and `style.css`.
- [Images and Fonts](images-and-fonts.md): copy the theme's images and fonts into the app, and point the theme at them.
- [Lit Styles](lit-styles.md): new paths for `*.css.js` modules, and campus partials that were removed.
- [Colors](colors.md): new path for `colors.js`, and new brand fields.
- [Mixins](mixins.md): new path for the Lit element mixins, and `MainDomElement` renamed (in progress).
- [Controllers](controllers.md): new path for the Lit reactive controllers, and the new `NavController`, `HeadingController`, `PopoverController`, `ScriptPropsController`, `MediaQueryController`, `IntersectionObserverController` and `WaitController`, and the controllers that aren't moving (`BreakPointsController`, `SilsPrimoController`, `PopStateObserverController`).
- [Elements](elements.md): `ucd-theme-*` elements replaced by `cork-*` elements, and how to import and register them (in progress).
- [Header](header.md): `cork-header` and its components: primary nav, nav lite, search, quick links and branding bar.
- [Nav Markup](nav-markup.md): the new markup for menus: nested `li` items, `data-nav` fields, `data-active`, and buttons.
- [Breadcrumbs](breadcrumbs.md): a new decorative row of dots to add after each trail: `breadcrumbs__dots`
- [Cork App State](cork-app-state.md): updating `@ucd-lib/cork-app-state` to 4.0. Do it as part of this upgrade, though cork-theme also accepts 3.x: its `app-state-update` now only fires when the app state changed, and it brings the controllers apps used to copy.
- [SPA Router Middleware](spa-router-middleware.md): updating `@ucd-lib/spa-router-middleware` to 1.0, an ES module that now includes the full-site loader, and reads cork-kube's build info and versions the bundle, which apps did themselves.
- [Cork App Build](cork-app-build.md): updating `@ucd-lib/cork-app-build` to 1.0, an ES module with new option names and a `BundleLoader` for code-split pages.
- cork-app-utils: update to 6.7, which has no breaking changes. It adds `cork-app-modal` and `cork-app-toast`, which replace an app's own copies: see [Elements](elements.md#cork-app-modal).
- [Cork Icon](cork-icon.md): updating `@ucd-lib/cork-icon` to 2.0, which uses cork-theme's styles, has accessible names for its icons and buttons, and leaves downloading iconsets to the app.
