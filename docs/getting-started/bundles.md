# Without a Build: Prebuilt Bundles

The docs site serves cork-theme prebuilt, for pages without a build step: one script tag registers every element, adds the global stylesheet, and loads the theme's fonts and images.

```html
<script src="https://cork-theme.library.ucdavis.edu/bundle?icon=cork"></script>

<cork-header>
  <cork-primary-nav>
    <a href="/">Home</a>
    <a href="/reading-room">Reading Room</a>
  </cork-primary-nav>
  <cork-branding-bar site-name="Blandings Castle Library"></cork-branding-bar>
</cork-header>
```

**A build step is preferable.** If your app can have one, install the package instead (`npm install @ucd-lib/cork-theme`), as [Getting Started](readme.md#installing) describes.

## Options

The bundle's URL chooses what it includes and does. Flags count as set by their name alone, e.g. `/bundle?icon=fa&no-fonts`.

| Param | Values | Default |
| --- | --- | --- |
| `ver` | A version, e.g. `1.2.0`, or the start of one, e.g. `1` or `1.2`, for the newest that matches. | The newest version. |
| `icon` | The icon system: `cork`, `ucdlib` or `fa` (see [Icons](#icons) and the [icons guide](icons.md)), or empty for none. | None. |
| `cork-suite` | Flag. The ES module build, which also exports `lit`, cork-app-utils, cork-app-state and the theme's utils (see [cork-suite](#cork-suite-your-own-elements-and-models)). | The standard bundle (a regular script). |
| `no-fonts` | Flag. Doesn't load the theme fonts (Proxima Nova and Ryman Eco). | Loads them. |
| `no-images` | Flag. Doesn't load the theme images, such as the header background. | Loads them. |
| `no-styles` | Flag. Doesn't add the global stylesheet, `style-ucdlib.css`, e.g. if the page links it itself. | Adds it. |
| `assets-url` | Where the fonts and images load from: a URL, or a path relative to the bundle's own URL, e.g. `.` for files next to it. | The docs site. |
| `download` | Flag. Sends the bundle as a file to save, set up to run from another site. See [Self-hosting](#self-hosting-and-ai-agent-pages). | Off. |

Other URLs:

- [/bundle/versions](/bundle/versions): the versions, newest first, each with its build date and the versions of the libraries it includes.
- `/bundle/assets?ver=1.2.0`: a zip of the version's `fonts/` and `images/` folders, for self-hosting.
- `/bundle/files/<version>/...`: the version's files as built, e.g. `style-ucdlib.css` on its own, and the source maps, which browser dev tools load for you.
- `/bundle/files/<version>/fonts.css`: the theme's fonts, for a page that can only link stylesheets, e.g. a CMS without the bundle script. Link it with `style-ucdlib.css`:

  ```html
  <link rel="stylesheet" href="https://cork-theme.library.ucdavis.edu/bundle/files/1.2.0/style-ucdlib.css">
  <link rel="stylesheet" href="https://cork-theme.library.ucdavis.edu/bundle/files/1.2.0/fonts.css">
  ```

  The `cork-*` elements need the bundle script; the stylesheets give the page campus's markup and classes only.

## Icons

The bundle includes one icon system, or none. [Icons](icons.md) compares them:

- **`cork`** (preferred): the cork-icon elements, e.g. `<cork-icon icon="fas.book">`. Icons are fetched from the docs site's icon API as they're shown.
- **`fa`**: Font Awesome's SVG+JS, e.g. `<i class="fa-solid fa-book"></i>`. It's large (about 2.4 MB minified), but needs nothing else.
- **`ucdlib`**: the legacy `ucdlib-icon` and its iconsets, only for pages moving from `@ucd-lib/theme-elements`.

## Versions and caching

Without `ver`, a page gets the newest version, which browsers recheck every few minutes: new versions arrive on their own. With an exact version, e.g. `ver=1.2.0`, browsers keep the bundle for a year without checking back, so it loads instantly after the first visit, and never changes under the page. Pin a version for a page that should stay as it is; move to a new one when you're ready.

## cork-suite: your own elements and models

The standard bundle keeps its libraries to itself. With `cork-suite`, you can import all the important parts of the UC Davis Library's front-end stack. A page can write its own Lit elements, models and routing with the same copies the theme's elements use, so the theme and your code find each other's models. For example, the header closes its menus when cork-app-state changes the page.

It exports:

- **lit:** `LitElement`, `html`, `css`, `svg`, `nothing`, `render`, `unsafeCSS`, and the directives `classMap`, `styleMap`, `ifDefined`, `ref`, `createRef`, `repeat`, `live`, `when`, `map`, `unsafeHTML` and `until`.
- **[cork-app-utils](/extensions/cork-app-utils):** everything, e.g. `BaseModel`, `BaseService`, `BaseStore`, `Registry`, `LitCorkUtils`, `Mixin`, `getLogger`, `LruStore`.
- **[cork-app-state](/extensions/cork-app-state):** `AppStateModel` and `AppStateStore`.
- **The theme's utils:** its [controllers](../reference/utils/controllers/readme.md), [assets](../reference/utils/assets.md), [slots](../reference/utils/slots.md) and [registry](../reference/utils/registry.md) functions, and `MainDomElementMixin`.
- **`bundleSettings`:** the bundle's settings, also on `window.corkThemeBundle`.

A whole page, with a model and an element that uses it:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Reading List</title>
  <script type="module">
    import { LitElement, html, BaseModel, Mixin, LitCorkUtils }
      from 'https://cork-theme.library.ucdavis.edu/bundle?cork-suite&icon=cork&ver=1';

    // a model holds the data; elements get it by name
    class ReadingListModel extends BaseModel {
      constructor() {
        super();
        this.books = ['Leave It to Psmith', 'Right Ho, Jeeves'];
        // elements get a handler call for each event the model declares here
        this.events = { READING_LIST_UPDATE: 'reading-list-update' };
        this.register('ReadingListModel');
      }
      add(title) {
        this.books = [...this.books, title];
        this.emit(this.events.READING_LIST_UPDATE, { books: this.books });
      }
    }
    new ReadingListModel();

    class ReadingList extends Mixin(LitElement).with(LitCorkUtils) {
      static properties = { books: { state: true } };

      constructor() {
        super();
        this._injectModel('ReadingListModel');
        this.books = this.ReadingListModel.books;
      }

      // render in the page, so the global stylesheet's classes apply
      createRenderRoot() { return this; }

      // LitCorkUtils calls this for the model's 'reading-list-update' event (declared in its this.events)
      _onReadingListUpdate(e) { this.books = e.books; }

      render() {
        return html`
          <ul class="list--arrow">${this.books.map(book => html`<li>${book}</li>`)}</ul>
          <button class="btn btn--primary" @click=${() => this.ReadingListModel.add('Summer Lightning')}>
            <cork-icon icon="fas.plus"></cork-icon> Add Summer Lightning
          </button>
        `;
      }
    }
    customElements.define('reading-list', ReadingList);
  </script>
</head>
<body>
  <cork-header>
    <cork-primary-nav>
      <a href="/">Home</a>
    </cork-primary-nav>
    <cork-branding-bar site-name="Reading List"></cork-branding-bar>
  </cork-header>
  <main class="l-main">
    <div class="l-container">
      <h1 class="page-title">Reading List</h1>
      <reading-list></reading-list>
    </div>
  </main>
</body>
</html>
```

For views and links within the page, subclass cork-app-state's `AppStateModel` and register it, as an SPA would; see its [reference](/extensions/cork-app-state). Import everything from the one bundle URL: importing `lit` or a cork library from anywhere else would load a second copy, which the theme's elements wouldn't share.

## Self-hosting, and AI agent pages

A page that can only load its own files, such as an AI agent's Artifact page, or a site that hosts its own copy, can save a bundle with `download`. The downloaded file is set up to run from anywhere: it keeps the settings it was downloaded with, and loads the theme's fonts and images from the docs site, or from `assets-url`.

To host everything yourself, next to the bundle:

```bash
# the bundle: an exact version, so the copy matches it
curl -o cork-suite.js "https://cork-theme.library.ucdavis.edu/bundle?cork-suite&icon=fa&ver=1.2.0&download&assets-url=."

# the fonts and images, unzipped next to it, as fonts/ and images/
curl -o assets.zip "https://cork-theme.library.ucdavis.edu/bundle/assets?ver=1.2.0"
unzip assets.zip
```

```html
<script type="module">
  import { LitElement, html } from './cork-suite.js';
</script>
```

Or, to self-host the standard bundle with a regular `<script>` tag: `curl -o cork-theme.js "...bundle?icon=fa&ver=1.2.0&download&assets-url=."` and `<script src="cork-theme.js"></script>`.

For AI agents building a page that can only load its own files, such as an Artifact (a page that can load remote scripts can use the bundle URL as usual):

- Use `cork-suite` for your own elements and models, and `icon=fa` for icons. Font Awesome needs nothing more; cork-icon fetches each icon from the docs site's icon API, which a page restricted to its own files may not be allowed to reach.
- Fetch an exact `ver`, and the assets zip for the same version, and ship the files with the page. Without the assets, add `no-fonts no-images`: the page falls back to system fonts and plain header backgrounds.
- Everything else works from the one file: every `cork-*` element and the global stylesheet's classes (`btn`, `l-container`, `panel`, `list--arrow`, ...). The [Elements](/elements) pages and [`/llms.txt`](/llms.txt) document them.
