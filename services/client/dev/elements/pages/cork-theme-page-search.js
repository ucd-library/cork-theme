import { LitElement } from 'lit';
import { render, styles } from './cork-theme-page-search.tpl.js';

import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { AppComponentController, QueryStringController, ScrollController } from '@ucd-lib/cork-app-state/controllers';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

import '@ucd-lib/cork-theme/elements/cork-pager';
import '@ucd-lib/cork-theme/elements/cork-panel-mobile-collapse';

/**
 * @description The docs search results page, /search: a search form, the results with a pager, and a sidebar of sections to
 * filter by, with their counts. The search is in the URL (e.g. /search?q=pager&section=elements&page=2), so it can be linked
 * to, and back and forward work. The header's search form comes here (see cork-theme-app). Results come from DocModel.search,
 * which calls the docs search API (/api/search). With no search text, it lists every page, by section.
 * @property {String} pageId - The app page this element is shown for. Attribute: page-id.
 */
export default class CorkThemePageSearch extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      pageId: {type: String, attribute: 'page-id'},
      _search: {state: true}
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this.perPage = 10;
    // the DocModel's store state for the shown search: { state, payload, error }
    this._search = null;

    this.ctl = {
      appComponent: new AppComponentController(this),
      qs: new QueryStringController(this, { types: { section: 'array', page: 'number' } }),
      scroll: new ScrollController(this)
    };

    this._injectModel('AppStateModel', 'DocModel');
  }

  /**
   * @description Runs the search in the URL, whenever the page is shown or its query changes. Once the results have rendered,
   * restores the scroll position: where you were after back, forward or reload (e.g. back from a result), or the top for a
   * new search. A change to the filters or page (same search text) stays put; the pager scrolls to the results itself.
   */
  async _onAppStateUpdate() {
    if ( !this.ctl.appComponent.isOnActivePage ) return;
    await this.ctl.qs.updateComplete;
    const { q='', section=[], page=1 } = this.ctl.qs.query;
    this._search = await this.DocModel.search({ q, section, page, perPage: this.perPage });
    await this.updateComplete;

    // only the filters or page changed: stay where they are. A new search, or back, forward or reload: restore()
    const { type, from, to } = this.ctl.scroll.navigation || {};
    if ( type === 'push' && from?.pathname === to?.pathname && from?.query?.q === to?.query?.q ) return;
    this.ctl.scroll.restore();
  }

  /**
   * @description The shown search's results, or null while it loads, or if it failed.
   * @returns {Object|null} The search API's response: { q, total, results, facets, ... }.
   */
  get results() {
    return this._search?.state === 'loaded' ? this._search.payload : null;
  }

  /**
   * @description The number of pages of results.
   * @returns {Number}
   */
  get maxPage() {
    return Math.max(1, Math.ceil((this.results?.total || 0) / this.perPage));
  }

  /**
   * @description Search form listener: searches for the new text, from page 1, keeping the chosen sections.
   * @param {CustomEvent} e - cork-search, with detail.query.
   */
  _onSearch(e) {
    this.ctl.qs.setParam('q', e.detail.query.trim());
  }

  /**
   * @description Section checkbox listener: adds the section to the filter, or removes it.
   * @param {Event} e - The change event.
   * @param {String} section - The section's value, e.g. 'styles'.
   */
  _onSectionChange(e, section) {
    if ( e.target.checked ) this.ctl.qs.addArrayValue('section', section);
    else this.ctl.qs.removeArrayValue('section', section);
  }

  /**
   * @description Pager listener: goes to the page, and back to the top of the results, below the header's sticky bar.
   * @param {CustomEvent} e - cork-pager-item-click, with detail.page.
   */
  _onPageClick(e) {
    this.ctl.qs.setPage(e.detail.page);
    const findings = this.querySelector('.search-findings');
    if ( findings ) this.ctl.scroll.scrollToElement(findings);
  }

}

customElements.define('cork-theme-page-search', CorkThemePageSearch);
