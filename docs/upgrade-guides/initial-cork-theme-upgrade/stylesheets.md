# Stylesheets

The compiled stylesheets moved from the root of `@ucd-lib/theme-sass` to `styles/css/` in `@ucd-lib/cork-theme`. An app that compiled the old package's Sass itself, rather than using its CSS, should see [Compiling the Sass Yourself](../../getting-started/sass.md).

## Steps

Update the import or copy path of each stylesheet the app uses:

| Old | New |
| --- | --- |
| `@ucd-lib/theme-sass/style-ucdlib.css` | `@ucd-lib/cork-theme/styles/css/style-ucdlib.css` |
| `@ucd-lib/theme-sass/style.css` | `@ucd-lib/cork-theme/styles/css/style.css` |

`style-ucdlib.css` is the library stylesheet and the one most apps should use. `style.css` is campus's stylesheet, unmodified.

## Notes

- `style-ucdlib.css` still does not include fonts (Proxima Nova, Ryman Eco), as before. The recommended way to load them is `setFontFaces()`, from the app's own copy of the fonts: see [Images and Fonts](images-and-fonts.md). Alternatively, the fonts are served by the cork-theme app at `https://cork-theme.library.ucdavis.edu/fonts`, and the package has a ready-made stylesheet for them. Use one of:
  - CSS: `@ucd-lib/cork-theme/styles/css/fonts.css`
  - Lit: `@ucd-lib/cork-theme/styles/js/ucdlib-sass/fonts.css.js`. Browsers ignore `@font-face` inside a shadow root, so adopt it on the document, not in a component's `static styles`: `document.adoptedStyleSheets = [...document.adoptedStyleSheets, fonts.styleSheet];`
  - Sass, to load the fonts from somewhere else: `@use "pkg:@ucd-lib/cork-theme/styles/ucdlib-sass/fonts" with ($fonts-url: "https://example.edu/fonts");`. The folder must have the layout `npx cork-theme copy-fonts` creates (`proximanova/…`, `ryman-eco.woff2`).
- Large images in `style-ucdlib.css` (header bar, nav trays, footer) are now `--cork-image-*` custom properties and show no image until the app sets them: see [Images and Fonts](images-and-fonts.md). `style.css` is unchanged and still uses relative `../images/` URLs.
- `@ucd-lib/cork-theme/styles/css/print.css` is new: campus's print stylesheet.
- `style-ucdlib.css` now includes `.h1`–`.h6` classes, which give an element the look of a heading level without its semantics (e.g. `<p class="h2">`). They are built from campus's own heading styles. Apps that defined these classes themselves (e.g. in a `headings.css`) can delete them. Campus's redesign changed some heading styles: `h3` is now blue rather than gray, and links in headings use `:focus-visible` rather than `:focus`.
- `style-ucdlib.css` now includes every custom property in `css-properties.css` (campus's and ours). An app that loads `style-ucdlib.css` does not also need `css-properties.css`.
- `style-ucdlib.css` now includes the Font Awesome icons the theme's CSS uses (e.g. `.icon--calendar`, collapse and panel icons), as a small embedded font subset. The app no longer needs to load Font Awesome for these. The same subset is available on its own as `@ucd-lib/cork-theme/styles/css/font-awesome-subset.css`.
- If the app uses other Font Awesome icons (in its own markup, or its own `--fa` value on `.btn--icon`), it must still load Font Awesome 7 itself. The two coexist: the subset only covers its own icons (`unicode-range`), so the full font supplies the rest.
- `style-ucdlib.css` now keeps links and headings in campus's collapse content readable inside force-contrast layout sections, where campus turns them white on the collapse's white box. It also has rules for `cork-collapse`: the same fix, campus's collapse list spacing, and hiding closed content until the element is registered.
- The same fix applies to campus's new accordion (`.accordion`, except the FAQ style). `style-ucdlib.css` also has rules for `cork-accordion`: the same fix, and hiding closed content until the element is registered.
- `style-ucdlib.css` has rules for `cork-brand-textbox`: campus's removal of the bottom margin after the content's last element, which can't reach slotted content from inside the element, and the box's color and padding before the element is registered, with collapsed content hidden.
- `style-ucdlib.css` has rules for `cork-flip-fact`: links in the back's content take the back's text color (otherwise they're the same blue as the back), and the card keeps its square, with its content hidden, until the element is registered.
- `style-ucdlib.css` has rules for `cork-nav-footer`: campus's border between collapsed footer navs (also between `cork-footer-collapse` elements, in any mix), which can't reach from one element's shadow DOM to the next, and white, unbulleted links until the element is registered.
- `style-ucdlib.css` has rules for `cork-panel-mobile-collapse`: the toggle button it puts in the title on narrow screens fills campus's title bar, with campus's hover color and a focus outline.
- `style-ucdlib.css` has rules for `cork-image-gallery`: campus's gallery link and expand icon styles for its slotted links, the poster image width, and campus's grid until the element is registered. PhotoSwipe's own styles aren't in it: the element adds them to the document.
- Campus's redesign also renamed and removed some CSS classes. Those changes will be documented separately.
