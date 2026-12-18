import { LitElement } from 'lit';
import { render, styles } from "./cork-nav-tabs.tpl.js";

import { NavController } from '@ucd-lib/cork-theme/utils/controllers';

/**
 * @description A row of navigation tabs, for moving between related pages or views, e.g. the sections of a record.
 * The tab bar only: content below it is up to the page.
 * Only top-level items are shown: sub menus and fields are ignored.
 * The tab bar keeps its own light background on dark and category brand sections, as campus's does.
 * @property {String} navAriaLabel - Label for the nav. Default: 'Tabs'. Attribute: nav-aria-label.
 * @property {Boolean} secondary - Uses campus's secondary style: a transparent bar with a bottom border and smaller text. Attribute: secondary.
 * @slot - Tabs: a/button elements, or a ul/ol of li elements. Not an actual slot, but rather parsed and rendered into the shadow DOM by {@link NavController}.
 * See its examples for the markup formats. Mark the current tab with data-active, on its li or its link/button:
 * it's highlighted, and gets aria-current ('page' on links, 'true' on buttons).
 * Move data-active to change tabs, e.g. on a route change.
 * A tab can have an icon: a cork-icon, a Font Awesome icon (in its SVG+JS mode, which swaps it for an svg), or an svg, in its link/button
 * (or its li). It's drawn before the tab's text, in the tab's color.
 * @event cork-nav-item-click - Fired when a rendered link or button is clicked, with the clicked item in detail.navItem. See {@link NavController}.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-nav-tabs';
 *
 * // or the class only, without registering the element:
 * import CorkNavTabs from '@ucd-lib/cork-theme/elements/cork-nav-tabs/cork-nav-tabs.js';
 *
 * @example <caption>Links</caption>
 * <cork-nav-tabs>
 *   <ul>
 *     <li data-active><a href="/record/1">Overview</a></li>
 *     <li><a href="/record/1/holdings">Holdings</a></li>
 *     <li><a href="/record/1/citations">Citations</a></li>
 *   </ul>
 * </cork-nav-tabs>
 *
 * @example <caption>Buttons</caption>
 * <cork-nav-tabs nav-aria-label="Views">
 *   <button data-active>List</button>
 *   <button>Grid</button>
 * </cork-nav-tabs>
 *
 * @example <caption>Handling button clicks</caption>
 * tabs.addEventListener('cork-nav-item-click', e => {
 *   tabs.querySelector('[data-active]')?.removeAttribute('data-active');
 *   e.detail.navItem.ele.setAttribute('data-active', '');
 * });
 *
 * @example <caption>In a Lit template, handling button clicks</caption>
 * html`
 *   <cork-nav-tabs
 *     nav-aria-label="Views"
 *     @cork-nav-item-click=${e => this.view = e.detail.navItem.ele.dataset.view}>
 *     <button data-view="list" ?data-active=${this.view === 'list'}>List</button>
 *     <button data-view="grid" ?data-active=${this.view === 'grid'}>Grid</button>
 *   </cork-nav-tabs>
 * `
 *
 * @example <caption>Icons</caption>
 * <cork-nav-tabs>
 *   <ul>
 *     <li data-active><a href="/record/1"><cork-icon icon="fas.book"></cork-icon>Overview</a></li>
 *     <li><a href="/record/1/holdings"><cork-icon icon="fas.building-columns"></cork-icon>Holdings</a></li>
 *     <li><a href="/record/1/citations"><cork-icon icon="fas.quote-left"></cork-icon>Citations</a></li>
 *   </ul>
 * </cork-nav-tabs>
 *
 * @example <caption>Secondary</caption>
 * <cork-nav-tabs secondary>
 *   <a href="/record/1" data-active>Overview</a>
 *   <a href="/record/1/holdings">Holdings</a>
 * </cork-nav-tabs>
 *
 * @example <caption>In an app: the page and tab from the URL</caption>
 * // The app's AppStateModel (see Getting Started, Build an App) sets the tab in the app state, as it does the page.
 * // e.g. /book/right-ho-jeeves/holdings: the 'book' page, 'holdings' tab. /book/right-ho-jeeves: its 'overview' tab
 * set(update) {
 *   if ( update.location ) {
 *     update.page = update.location.path[0] || 'home';
 *     update.tab = update.page === 'book' ? (update.location.path[2] || 'overview') : null;
 *   }
 *   return super.set(update);
 * }
 *
 * @example <caption>In an app: the main element's pages</caption>
 * html`
 *   <cork-pages selected=${this.page} attr-for-selected="page-id">
 *     <reading-room-home page-id="home"></reading-room-home>
 *     <book-page page-id="book"></book-page>
 *   </cork-pages>
 * `
 *
 * @example <caption>In an app: a page with tabs, and its own cork-pages for the selected tab</caption>
 * import { LitElement, html } from 'lit';
 * import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
 * import { AppComponentController } from '@ucd-lib/cork-app-state/controllers';
 * import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';
 *
 * import '@ucd-lib/cork-theme/elements/cork-nav-tabs';
 * import '@ucd-lib/cork-theme/elements/cork-pages';
 * import './book-overview.js';
 * import './book-holdings.js';
 * import './book-citations.js';
 *
 * class BookPage extends Mixin(LitElement).with(LitCorkUtils, MainDomElementMixin) {
 *
 *   static get properties() {
 *     return {
 *       bookId: { state: true },
 *       tab: { state: true }
 *     };
 *   }
 *
 *   constructor() {
 *     super();
 *     this.ctl = { appComponent: new AppComponentController(this) };
 *     this._injectModel('AppStateModel');
 *   }
 *
 *   _onAppStateUpdate(e) {
 *     if ( !this.ctl.appComponent.isOnActivePage ) return;
 *     this.bookId = e.location.path[1];
 *     this.tab = e.tab;
 *   }
 *
 *   // the tabs are links, so cork-app-state handles their clicks, and the URL sets the tab
 *   render() {
 *     const base = `/book/${this.bookId}`;
 *     return html`
 *       <cork-nav-tabs nav-aria-label="Book">
 *         <ul>
 *           <li ?data-active=${this.tab === 'overview'}><a href=${base}>Overview</a></li>
 *           <li ?data-active=${this.tab === 'holdings'}><a href="${base}/holdings">Holdings</a></li>
 *           <li ?data-active=${this.tab === 'citations'}><a href="${base}/citations">Citations</a></li>
 *         </ul>
 *       </cork-nav-tabs>
 *       <cork-pages selected=${this.tab} attr-for-selected="tab-id">
 *         <book-overview tab-id="overview"></book-overview>
 *         <book-holdings tab-id="holdings"></book-holdings>
 *         <book-citations tab-id="citations"></book-citations>
 *       </cork-pages>
 *     `;
 *   }
 * }
 * customElements.define('book-page', BookPage);
 *
 * @example <caption>In an app: a tab that loads its data</caption>
 * import { LitElement, html } from 'lit';
 * import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
 * import { AppComponentController } from '@ucd-lib/cork-app-state/controllers';
 * import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';
 *
 * class BookHoldings extends Mixin(LitElement).with(LitCorkUtils, MainDomElementMixin) {
 *
 *   static get properties() {
 *     return {
 *       holdings: { state: true }
 *     };
 *   }
 *
 *   constructor() {
 *     super();
 *     this.holdings = [];
 *     // two controllers: one finds the nearest page-id ("book"), and the other the nearest tab-id ("holdings")
 *     this.ctl = {
 *       page: new AppComponentController(this),
 *       tab: new AppComponentController(this, { pageAttribute: 'tab-id', stateKey: 'tab' })
 *     };
 *     // BookModel: a cork-app-utils model, as in Getting Started, Build an App
 *     this._injectModel('AppStateModel', 'BookModel');
 *   }
 *
 *   // runs on every app state change: only load while the book page and this tab are both showing
 *   async _onAppStateUpdate(e) {
 *     if ( !this.ctl.page.isOnActivePage || !this.ctl.tab.isOnActivePage ) return;
 *     const res = await this.BookModel.getHoldings(e.location.path[1]);
 *     this.holdings = res.state === 'loaded' ? res.payload : [];
 *   }
 *
 *   render() {
 *     return html`
 *       <ul class="list--arrow">
 *         ${this.holdings.map(item => html`<li>${item.location}: ${item.callNumber}</li>`)}
 *       </ul>
 *     `;
 *   }
 * }
 * customElements.define('book-holdings', BookHoldings);
 */
export default class CorkNavTabs extends LitElement {

  static get properties() {
    return {
      navAriaLabel: { type: String, attribute: 'nav-aria-label' },
      secondary: { type: Boolean }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.navAriaLabel = 'Tabs';
    this.secondary = false;

    this.ctl = {
      nav: new NavController(this)
    }
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-nav-tabs'
   */
  static define(tagName='cork-nav-tabs'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
