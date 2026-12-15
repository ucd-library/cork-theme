/**
 * @file The /bundle/test page (see bundles.js): a page outside the docs SPA, which already defines every element, that loads one
 * bundle and shows enough of the theme to see it working: the header, elements, global-stylesheet markup, the chosen icon system,
 * fonts and images. With cork-suite, it also defines a small element and model against the bundle's exports.
 */

// Icons for each icon system: the header's quick links and nav icons, and the content
const ICON_MARKUP = {
  cork: name => `<cork-icon icon="fas.${name}"></cork-icon>`,
  ucdlib: name => `<ucdlib-icon icon="${UCDLIB_ICONS[name] || name}"></ucdlib-icon>`,
  fa: name => `<i class="fa-solid fa-${name}"></i>`,
  '': () => ''
};
// The default ucdlib set's nearest icons to the Font Awesome names used here
const UCDLIB_ICONS = {
  'puzzle-piece': 'apps',
  user: 'account-circle',
  'cart-shopping': 'add-shopping-cart',
  'book-open': 'book-open',
  feather: 'lightbulb',
  'calendar-days': 'alarm'
};

/**
 * @description Renders the test page.
 * @param {Object} opts - The page's params (see readParams in bundles.js), and:
 * @param {String[]} opts.versions - The versions available, newest first.
 * @param {String|null} opts.version - The version the params resolve to.
 * @param {Object|null} opts.manifest - Its manifest.json.
 * @param {String[]} opts.icons - The icon param's values.
 * @returns {String} The HTML.
 */
export default function renderTestPage(opts={}) {
  const icon = ICON_MARKUP[opts.icon] || ICON_MARKUP[''];
  const bundleUrl = `/bundle?${bundleQuery(opts)}`;
  const script = !opts.version ? '' : opts.suite ?
    `<script type="module">${suiteDemo(bundleUrl)}</script>` :
    `<script src="${escape(bundleUrl)}"></script>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bundle test</title>
  <link rel="icon" href="/img/site-icon.png">
  ${script}
  <style>
    .bundle-test-form { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; align-items: center; padding: 1rem; background: #eee;
      font: 14px/1.4 system-ui, sans-serif; color: #000; }
    .bundle-test-form fieldset { display: contents; }
    .bundle-test-form code { font-size: 12px; }
  </style>
</head>
<body>
  ${renderForm(opts)}
  ${opts.version ? renderContent(opts, icon) : '<p style="padding:1rem">No bundles are built yet. Run: <code>./devops/cmds/run-package-tool.sh bundles build</code></p>'}
</body>
</html>`;
}

/**
 * @description The form that changes the page's params. Plain HTML, styled inline, so it works whether or not the bundle loads.
 * @param {Object} opts - See renderTestPage.
 * @returns {String} The HTML.
 */
function renderForm(opts) {
  const option = (value, label, selected) => `<option value="${escape(value)}"${selected ? ' selected' : ''}>${escape(label)}</option>`;
  const check = (name, checked) => `<label><input type="checkbox" name="${name}"${checked ? ' checked' : ''}> ${name}</label>`;
  const manifest = opts.manifest ?
    `Served: <code>${escape(`/bundle?${bundleQuery(opts)}`)}</code> &middot; built ${escape(opts.manifest.built)} &middot;
     ${Object.entries(opts.manifest.packages || {}).map(([name, version]) => `${escape(name)} ${escape(version)}`).join(', ')}` : '';
  return `<form class="bundle-test-form" method="get" action="/bundle/test">
    <fieldset>
      <label>Version
        <select name="ver">
          ${option('', `newest${opts.versions[0] ? ` (${opts.versions[0]})` : ''}`, !opts.ver)}
          ${opts.versions.map(version => option(version, version, opts.ver === version)).join('')}
        </select>
      </label>
      <label>Icons
        <select name="icon">
          ${opts.icons.map(value => option(value, value || 'none', opts.icon === value)).join('')}
        </select>
      </label>
      ${check('cork-suite', opts.suite)}
      ${check('no-fonts', opts.noFonts)}
      ${check('no-images', opts.noImages)}
      ${check('no-styles', opts.noStyles)}
      <button type="submit">Load</button>
      <a href="/bundle/versions">versions</a>
    </fieldset>
    <div style="flex-basis:100%">${manifest}</div>
  </form>`;
}

/**
 * @description The page's sample content.
 * @param {Object} opts - See renderTestPage.
 * @param {Function} icon - Makes an icon's markup for the chosen icon system, from a Font Awesome name.
 * @returns {String} The HTML.
 */
function renderContent(opts, icon) {
  return `
  <cork-header no-sticky>
    <cork-primary-nav>
      <ul>
        <li>
          <a href="#">Collections</a>
          <ul>
            <li><a href="#">Leave It to Psmith</a></li>
            <li><a href="#">Right Ho, Jeeves</a></li>
          </ul>
        </li>
        <li><a href="#">Services</a></li>
        <li><a href="#">About</a></li>
      </ul>
    </cork-primary-nav>
    <cork-search-form placeholder="Search the library"></cork-search-form>
    <cork-quick-links highlight home-site>
      ${icon('puzzle-piece')}
      <a href="#">${icon('book-open')}Reading Room</a>
      <a href="#">${icon('feather')}Write to the editor</a>
      <a href="#">Hours</a>
    </cork-quick-links>
    <cork-nav-icons>
      <a href="#">${icon('user')}My library account</a>
      <a href="#">${icon('cart-shopping')}Basket</a>
    </cork-nav-icons>
    <cork-branding-bar site-name="Bundle Test" slogan="cork-theme ${escape(opts.version)}"></cork-branding-bar>
  </cork-header>

  <main class="l-main">
    <div class="l-container">
      <h1 class="page-title">Bundle test</h1>
      <p>Fonts: ${opts.noFonts ? 'off' : 'on'} &middot; images: ${opts.noImages ? 'off' : 'on'} &middot;
        global styles: ${opts.noStyles ? 'off' : 'on'} &middot; icons: ${escape(opts.icon || 'none')}${opts.suite ? ' &middot; cork-suite' : ''}</p>

      ${opts.suite ? `
      <section class="panel o-box">
        <h2 class="panel__title">cork-suite: a model and element from the bundle's exports</h2>
        <p id="suite-check">Checking the registry...</p>
        <bundle-test-reading-list></bundle-test-reading-list>
      </section>` : ''}

      <section class="panel o-box">
        <h2 class="panel__title">Focal links and a factoid</h2>
        <a class="focal-link" href="#">
          <div class="focal-link__figure focal-link__icon">${icon('book-open')}</div>
          <div class="focal-link__body"><strong>Leave It to Psmith</strong><br>New on the shelf</div>
        </a>
        <a class="focal-link" href="#">
          <div class="focal-link__figure focal-link__icon">${icon('calendar-days')}</div>
          <div class="focal-link__body"><strong>Events</strong><br>Readings and talks</div>
        </a>
        <div class="factoid" style="max-width: 20rem">
          <div class="factoid__figure factoid__icon">${icon('book-open')}</div>
          <div class="factoid__body"><h2 class="factoid__big-text">5 million</h2><p class="factoid__small-text">books on the shelves</p></div>
        </div>
      </section>

      <section class="panel o-box">
        <h2 class="panel__title">Elements</h2>
        <cork-accordion>
          <div>How do I renew Right Ho, Jeeves?</div>
          <div>Sign in to your library account and choose Renew.</div>
          <div>When is the library open?</div>
          <div>See our hours.</div>
        </cork-accordion>
        <p><button class="btn btn--primary" onclick="document.getElementById('bundle-test-toast').show()">Show a toast</button></p>
        <cork-toast id="bundle-test-toast" type="success">Right Ho, Jeeves was added to your list.</cork-toast>
        <cork-pager base-path="/bundle/test" current-page="3" max-page="12"></cork-pager>
      </section>

      <section class="panel o-box">
        <h2 class="panel__title">Global stylesheet</h2>
        <p><a class="btn btn--primary" href="#">Primary</a> <a class="btn btn--alt" href="#">Alt</a> <a class="btn btn--invert" href="#">Invert</a></p>
        <ul class="list--arrow"><li>Leave It to Psmith</li><li>Summer Lightning</li><li>Right Ho, Jeeves</li></ul>
      </section>
    </div>
  </main>`;
}

/**
 * @description The module script for cork-suite: imports from the bundle, registers a model, and defines an element that uses it,
 * as a page without a build would, and checks that the page and the theme share one registry.
 * @param {String} bundleUrl - The bundle's URL.
 * @returns {String} The script.
 */
function suiteDemo(bundleUrl) {
  return `
    import { LitElement, html, BaseModel, Mixin, LitCorkUtils, Registry, getRegistry } from ${JSON.stringify(bundleUrl)};

    class ReadingListModel extends BaseModel {
      constructor() {
        super();
        this.books = ['Leave It to Psmith', 'Right Ho, Jeeves'];
        // LitCorkUtils calls an element's handler for each event a model declares here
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
      createRenderRoot() { return this; }
      _onReadingListUpdate(e) { this.books = e.books; }
      render() {
        return html\`
          <ul class="list--arrow">\${this.books.map(book => html\`<li>\${book}</li>\`)}</ul>
          <button class="btn btn--primary" @click=\${() => this.ReadingListModel.add('Summer Lightning')}>Add Summer Lightning</button>\`;
      }
    }
    customElements.define('bundle-test-reading-list', ReadingList);

    document.getElementById('suite-check').textContent = getRegistry() === Registry ?
      'One registry: the page and the theme share cork-app-utils.' : 'Two registries: the page and the theme have separate copies!';
  `;
}

/**
 * @description The /bundle query string for the page's params.
 * @param {Object} opts - See renderTestPage.
 * @returns {String} e.g. 'ver=1.0.0&icon=cork&no-fonts'
 */
function bundleQuery(opts) {
  const parts = [];
  if ( opts.ver ) parts.push(`ver=${encodeURIComponent(opts.ver)}`);
  if ( opts.icon ) parts.push(`icon=${encodeURIComponent(opts.icon)}`);
  for ( const [flag, on] of [['cork-suite', opts.suite], ['no-fonts', opts.noFonts], ['no-images', opts.noImages], ['no-styles', opts.noStyles]] ) {
    if ( on ) parts.push(flag);
  }
  return parts.join('&');
}

/**
 * @description Escapes text for HTML.
 * @param {*} value - The text.
 * @returns {String}
 */
function escape(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}
