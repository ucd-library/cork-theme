# With a Build: Setting Up an App

The UC Davis Library builds its web apps from one stack: cork-theme for the look, and a few small packages for the rest. This guide sets up a new app with all of them, file by file, and shows how the pieces fit together. Each part links to its full documentation.

## The stack

| Package | Runs in | Does |
| --- | --- | --- |
| `@ucd-lib/cork-theme` | Browser | The brand: the global stylesheet, Lit elements (`cork-header`, `cork-pages`, ...) and utils. |
| [`@ucd-lib/cork-app-utils`](/extensions/cork-app-utils) | Browser | Your app's data: models, services and stores, and `LitCorkUtils`, which connects elements to them. |
| [`@ucd-lib/cork-app-state`](/extensions/cork-app-state) | Browser | Routing: which page shows, for each URL, without reloading. |
| [`@ucd-lib/cork-icon`](/extensions/cork-icon) | Both | Icons, served by your app and loaded as the page needs them. See [Icons](icons.md). |
| [`@ucd-lib/spa-router-middleware`](/extensions/spa-router-middleware) | Server | Serves the app's page for each of its routes, with config for the browser and a loader. |
| [`@ucd-lib/cork-app-build`](/extensions/cork-app-build) | Build | The webpack configs that bundle the browser code. |

They're built on [Lit](https://lit.dev) in the browser and [Express](https://expressjs.com) on the server.

## The app

A small app, "The Reading Room", laid out like this:

```
reading-room/
├── server.js                 # Express: the icon API and the app's pages
├── package.json
├── Dockerfile
├── build/                    # webpack configs
│   ├── webpack-utils.js
│   ├── webpack-watch.config.js
│   └── webpack-dist.config.js
├── public/
│   └── index.html            # the page, filled in by spa-router-middleware
└── src/
    ├── icons.js              # the iconsets the app uses
    ├── styles.js             # the global stylesheet, fonts and images
    ├── models/AppStateModel.js
    ├── stores/AppStateStore.js
    └── elements/
        ├── reading-room-app.js      # the main element: header, pages, routing
        └── pages/reading-room-home.js
```

### 1. Install

```bash
npm install @ucd-lib/cork-theme @ucd-lib/cork-app-utils @ucd-lib/cork-app-state @ucd-lib/cork-icon @ucd-lib/spa-router-middleware lit express
npm install --save-dev @ucd-lib/cork-app-build webpack webpack-cli
```

A few elements are built on [Web Awesome](https://webawesome.com): `cork-select`, `cork-slideshow` and `cork-range-slider`. If you use them, also `npm install @awesome.me/webawesome`.

The packages, and the server and build files below, are ES modules, so set the app's `package.json` to match:

```json
"type": "module"
```

### 2. The server

The server serves the icon API, and the app's page for each of its routes. The page is the same HTML for every route; the app works out which page to show from the URL.

```js
// src/icons.js: the iconsets, for the server and for `npx cork-icon download`
export default [
  { name: 'fontawesome-7.0-solid', aliases: ['fas'], preload: ['book-open'] },
  { name: 'fontawesome-7.0-brands', aliases: ['fab'] },
  'ucdlib-core'
];
```

```js
// server.js
import path from 'path';
import express from 'express';
import { spaMiddleware } from '@ucd-lib/spa-router-middleware';
import { iconApiMiddleware, preload } from '@ucd-lib/cork-icon';
import iconsets from './src/icons.js';

const app = express();
const publicDir = path.join(import.meta.dirname, 'public');

// the first part of each of the app's paths: /book/..., /about
const appRoutes = ['book', 'about'];

app.use('/icon', iconApiMiddleware({ iconsets }));
const preloadedIcons = preload();

const bundle = process.env.APP_ENV === 'dev' ? '/js/dev/reading-room.js' : '/js/dist/reading-room.js';

app.use(spaMiddleware({
  htmlFile: path.join(publicDir, 'index.html'),
  isRoot: true,
  appRoutes,
  static: { dir: publicDir },
  loader: true,
  // window.APP_CONFIG in the browser
  getConfig: () => ({ appRoutes }),
  // {{...}} values in index.html
  template: () => ({ title: 'The Reading Room', bundle, preloadedIcons })
}));

app.listen(3000);
```

```html
<!-- public/index.html -->
<!doctype html>
<html lang="en">
  <head>
    <title>{{title}}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    {{config}}
    {{preloadedIcons}}
    <script src="{{bundle}}" defer></script>
  </head>
  <body>
    {{loader}}
    <reading-room-app style="display: none;"></reading-room-app>
  </body>
</html>
```

The loader fills the window until the app's main element has loaded, and hides itself. See [spa-router-middleware](/extensions/spa-router-middleware) and [cork-icon's setup](/extensions/cork-icon).

### 3. The build

cork-app-build makes the webpack configs: one that rebuilds as you work, and one for production.

```js
// build/webpack-utils.js
import path from 'path';

const root = import.meta.dirname;

export default {
  root,
  entry: '../src/elements/reading-room-app.js',
  filename: 'reading-room.js',
  outputDir: isDist => path.join(root, '../public/js', isDist ? 'dist' : 'dev')
};
```

```js
// build/webpack-watch.config.js
import { watch } from '@ucd-lib/cork-app-build';
import webpackUtils from './webpack-utils.js';

export default watch({
  root: webpackUtils.root,
  entry: webpackUtils.entry,
  filename: webpackUtils.filename,
  outputDir: webpackUtils.outputDir(false),
  clean: true,
  cssUrls: false
});
```

`build/webpack-dist.config.js` is the same with `dist` and `outputDir(true)`. `cssUrls: false` leaves the theme's stylesheet as it is: its images and fonts are set up in the browser instead (step 4).

```json
"scripts": {
  "start": "node server.js",
  "watch": "cd build && webpack --config webpack-watch.config.js --watch",
  "dist": "cd build && webpack --config webpack-dist.config.js"
}
```

See [cork-app-build](/extensions/cork-app-build) for its options, and for splitting the bundle by page.

### 4. Styles, fonts and images

The global stylesheet styles the page's own markup: layouts, headings, buttons, lists and so on. The elements bring their own styles. Add the stylesheet to the page, and point the theme at its fonts and images:

```js
// src/styles.js
import styles from '@ucd-lib/cork-theme/styles/css/style-ucdlib.css';
import { setImageCssCustomProperties, setFontFaces } from '@ucd-lib/cork-theme/utils/assets';

// cork-app-build imports CSS as a string
const style = document.createElement('style');
style.textContent = styles;
document.head.prepend(style);

// copied into public/ by the commands in step 8 (run them once in development too)
setImageCssCustomProperties('/images/cork-theme');
setFontFaces('/fonts/cork-theme');
```

See [Images and Fonts](assets.md) for the other ways to load them.

The stylesheet is large, about 300 KB before compression, and this puts it inside the app's bundle: one request, but every release of the app makes users download it again. An app that releases often can link it instead, so browsers cache it separately: copy it into `public/` with the images and fonts (in the Dockerfile, `cp node_modules/@ucd-lib/cork-theme/package/styles/css/style-ucdlib.css public/css/`), link it from `public/index.html` with `<link rel="stylesheet" href="/css/style-ucdlib.css">`, and drop the import from `src/styles.js`.

### 5. App state

cork-app-state handles the app's links and the back button, and works out which page to show. Subclass its model and store, to say how a URL becomes a page:

```js
// src/stores/AppStateStore.js
import { AppStateStore } from '@ucd-lib/cork-app-state';

class AppStateStoreImpl extends AppStateStore {}

const store = new AppStateStoreImpl();
export default store;
```

```js
// src/models/AppStateModel.js
import { AppStateModel } from '@ucd-lib/cork-app-state';
import AppStateStore from '../stores/AppStateStore.js';

class AppStateModelImpl extends AppStateModel {

  constructor() {
    super();
    this.store = AppStateStore;
  }

  // e.g. /book/right-ho-jeeves shows the 'book' page, and / the 'home' page
  set(update) {
    if ( update.location ) {
      update.page = update.location.path[0] || 'home';
    }
    return super.set(update);
  }
}

const model = new AppStateModelImpl();
export default model;
```

The model registers itself as `AppStateModel`, so elements get it by name. See [cork-app-state](/extensions/cork-app-state).

### 6. The main element

The main element is the bundle's entry. It imports what the app uses, draws the header, and shows the page for the current URL:

```js
// src/elements/reading-room-app.js
import { LitElement, html } from 'lit';
import { Registry, LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

import '../styles.js';

// the theme's elements this app uses
import '@ucd-lib/cork-theme/elements/cork-header';
import '@ucd-lib/cork-theme/elements/cork-primary-nav';
import '@ucd-lib/cork-theme/elements/cork-branding-bar';
import '@ucd-lib/cork-theme/elements/cork-pages';
import '@ucd-lib/cork-icon';

// models, then the pages
import '../models/AppStateModel.js';
import './pages/reading-room-home.js';
Registry.ready();

export default class ReadingRoomApp extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      page: { state: true }
    };
  }

  constructor() {
    super();
    this.page = '';
    this._injectModel('AppStateModel');
  }

  firstUpdated() {
    this.AppStateModel.init(window.APP_CONFIG.appRoutes);
    document.querySelector('#cork-site-loader')?.remove();
    this.style.display = '';
  }

  // the AppStateModel's 'app-state-update' event, bound by LitCorkUtils
  _onAppStateUpdate(e) {
    this.page = e.page;
  }

  render() {
    return html`
      <cork-header>
        <cork-primary-nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
        </cork-primary-nav>
        <cork-branding-bar site-name="The Reading Room" slogan="Leave It to Psmith, and more"></cork-branding-bar>
      </cork-header>
      <main class="l-main">
        <cork-pages selected=${this.page} attr-for-selected="page-id" fallback-selection="home">
          <reading-room-home page-id="home"></reading-room-home>
        </cork-pages>
      </main>
    `;
  }
}

customElements.define('reading-room-app', ReadingRoomApp);
```

A few things to know:

- **`MainDomElementMixin`** renders the element into the page rather than a shadow root, so the global stylesheet reaches its markup. Use it for the main element and pages. Its own styles apply to the whole page, so use its tag name instead of `:host`, and start every rule with it, e.g. `reading-room-home .summary`. Smaller, self-contained elements can use a shadow root, and import the stylesheet partials they need as Lit styles, e.g. `@ucd-lib/cork-theme/styles/js/2_base_class/_buttons.css.js`.
- **Import each element you use** by its folder, e.g. `@ucd-lib/cork-theme/elements/cork-header`, so the bundle holds only those. The [Elements](/elements) pages list them.
- **`Registry.ready()`** goes after the models are imported, so models that use each other can find them.

A page is an element like any other:

```js
// src/elements/pages/reading-room-home.js
import { LitElement, html } from 'lit';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

class ReadingRoomHome extends MainDomElementMixin(LitElement) {
  render() {
    return html`
      <div class="l-container">
        <h1 class="page-title"><cork-icon icon="fas.book-open"></cork-icon> The Reading Room</h1>
        <p>Right Ho, Jeeves is back on the shelf.</p>
        <a class="btn btn--primary" href="/book/right-ho-jeeves">Borrow it</a>
      </div>
    `;
  }
}

customElements.define('reading-room-home', ReadingRoomHome);
```

### 7. Your data

Each kind of data the app loads, such as books, has three parts from cork-app-utils:

- **a store:** the cached results;
- **a service:** the requests, which keep the store up to date;
- **a model:** what elements call.

Elements inject the model, call it, and use what it returns.

For example, to show a book at `/book/right-ho-jeeves`, first give the server an API route, before `spaMiddleware`:

```js
// server.js
const books = {
  'right-ho-jeeves': { title: 'Right Ho, Jeeves', author: 'P. G. Wodehouse', year: 1934 }
};
app.get('/api/book/:id', (req, res) => {
  const book = books[req.params.id];
  if ( !book ) return res.status(404).json({ error: 'Not found' });
  res.json({ id: req.params.id, ...book });
});
```

Then the store, service and model:

```js
// src/stores/BookStore.js
import { BaseStore, LruStore } from '@ucd-lib/cork-app-utils';

class BookStore extends BaseStore {
  constructor() {
    super();
    this.data = {
      // its updates are the 'book-get-update' event
      get: new LruStore({ name: 'book.get' })
    };
    this.events = {};
  }
}

const store = new BookStore();
export default store;
```

```js
// src/services/BookService.js
import { BaseService } from '@ucd-lib/cork-app-utils';
import BookStore from '../stores/BookStore.js';

class BookService extends BaseService {
  constructor() {
    super();
    this.store = BookStore;
  }

  async get(id) {
    const store = this.store.data.get;
    // only one request per book, even if several elements ask at once
    await this.checkRequesting(
      id, store,
      () => this.request({
        url: `/api/book/${id}`,
        // a book already loaded comes from the store, without a request
        checkCached: () => store.get(id),
        // sets the book's entry: loading, then loaded or error
        onUpdate: resp => this.store.set({ ...resp, id }, store)
      })
    );
    return store.get(id);
  }
}

const service = new BookService();
export default service;
```

```js
// src/models/BookModel.js
import { BaseModel } from '@ucd-lib/cork-app-utils';
import BookService from '../services/BookService.js';
import BookStore from '../stores/BookStore.js';

class BookModel extends BaseModel {
  constructor() {
    super();
    this.store = BookStore;
    this.service = BookService;
    this.register('BookModel');
  }

  // resolves with the book's entry: { id, state, payload, error }
  get(id) {
    return this.service.get(id);
  }
}

const model = new BookModel();
export default model;
```

And a page that shows it:

```js
// src/elements/pages/reading-room-book.js
import { LitElement, html } from 'lit';
import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { AppComponentController } from '@ucd-lib/cork-app-state/controllers';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

class ReadingRoomBook extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      bookId: { state: true },
      book: { state: true },
      loading: { state: true }
    };
  }

  constructor() {
    super();
    // knows whether this page (its page-id, "book") is the one showing
    this.ctl = { appComponent: new AppComponentController(this) };
    this._injectModel('AppStateModel', 'BookModel');
  }

  // runs on every app state change, so only load while this page is showing, e.g. /book/right-ho-jeeves
  async _onAppStateUpdate(e) {
    if ( !this.ctl.appComponent.isOnActivePage ) return;
    const bookId = e.location.path[1];
    this.bookId = bookId;
    this.loading = true;

    // resolves with the book's entry: { id, state, payload, error }
    const res = await this.BookModel.get(bookId);
    this.loading = false;
    this.book = res.state === 'loaded' ? res.payload : null;
  }

  render() {
    if ( this.loading ) return html`<div class="l-container"><p>Loading...</p></div>`;
    if ( !this.book ) return html`<div class="l-container"><p>No such book.</p></div>`;
    return html`
      <div class="l-container">
        <h1 class="page-title">${this.book.title}</h1>
        <p>${this.book.author}, ${this.book.year}</p>
      </div>
    `;
  }
}

customElements.define('reading-room-book', ReadingRoomBook);
```

In the main element, import the model and the page with the others, before `Registry.ready()`, and add the page to `cork-pages`:

```js
import '../models/BookModel.js';
import './pages/reading-room-book.js';
```

```html
<reading-room-book page-id="book"></reading-room-book>
```

The next time any element asks for the same book, the model resolves with the stored entry, without another request.

The page handles what the model returns, rather than a callback for the store's events, which suits a simple request like this. See [Handling a response, or a callback](../reference/extensions/cork-app-utils/guides/readme.md#handling-a-response-or-a-callback) for when each fits.

See [cork-app-utils](/extensions/cork-app-utils) for searches, ids made from several parameters, clearing the cache, and its CLI, which writes a new model, service and store for you.

### 8. Running it

In development, run the server and the watch side by side:

```bash
APP_ENV=dev npm start
npm run watch
```

For production, the Dockerfile downloads the iconsets, copies the theme's images and fonts, and builds the bundle:

```dockerfile
FROM node:22
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install
COPY . .
RUN npx cork-icon download --from ./src/icons.js
RUN npx cork-theme copy-images ./public/images/cork-theme
RUN npx cork-theme copy-fonts ./public/fonts/cork-theme
RUN npm run dist
CMD ["node", "server.js"]
```

The iconsets, images and fonts come from the installed packages, so they're redone on every build, and always match the installed versions. In development, run the same three commands once after `npm install`.

## Next

- [Elements](/elements) and [Utils](/utils): everything the theme has, with live demos.
- [Icons](icons.md) and [Images and Fonts](assets.md): the other ways to set them up.
- [Upgrade guides](/upgrade-guides): for apps moving from `@ucd-lib/theme-sass` and `@ucd-lib/theme-elements`.
