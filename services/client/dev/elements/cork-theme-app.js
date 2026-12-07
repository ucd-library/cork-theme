import { LitElement } from 'lit';
import { render, styles } from "./cork-theme-app.tpl.js";

// global css
import '../css/index.js';

import { Registry, LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

// theme elements for site functionality
import '@ucd-lib/cork-theme/elements/cork-header';
import '@ucd-lib/cork-theme/elements/cork-quick-links';
import '@ucd-lib/cork-theme/elements/cork-primary-nav';
import '@ucd-lib/cork-theme/elements/cork-nav-lite';
import '@ucd-lib/cork-theme/elements/cork-search-form';
import '@ucd-lib/cork-theme/elements/cork-search-tray';
import '@ucd-lib/cork-theme/elements/cork-search-common';
import '@ucd-lib/cork-theme/elements/cork-branding-bar';
import '@ucd-lib/cork-theme/elements/cork-pages';
import '@ucd-lib/cork-theme/elements/cork-nav-footer';
import '@ucd-lib/cork-theme/elements/cork-footer-collapse';

// page elements
import './pages/cork-theme-page-elements.js';
import './pages/cork-theme-page-elements-single.js';
import './pages/cork-theme-page-utils.js';
import './pages/cork-theme-page-utils-single.js';
import './pages/cork-theme-page-controllers-single.js';
import './pages/cork-theme-page-extensions-single.js';
import './pages/cork-theme-page-home.js';

// icon elements and model
import '@ucd-lib/cork-icon';

// Font Awesome's SVG+JS mode, for demos with Font Awesome icon markup.
import '@fortawesome/fontawesome-free/js/fontawesome.js';
import '@fortawesome/fontawesome-free/js/solid.js';

// cork models
import '../lib/cork/models/AppStateModel.js';
import '../lib/cork/models/DocModel.js';
Registry.ready();

export default class CorkThemeApp extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      page: {type: String},
      _firstAppStateUpdate : { state: true },
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.page = '';
    this._firstAppStateUpdate = false;

    this._injectModel('AppStateModel');
  }

  /**
   * @description Called after the element's first render. Triggers an AppStateModel refresh
   * to load the initial page state.
   */
  firstUpdated(){
    this.AppStateModel.refresh();
  }

  /**
   * @description Handles app-state updates. Hides the full-site loader on first call,
   * closes the nav, loads any required JS bundle for the new page, and updates the
   * active page property.
   * @param {Object} e - App-state event object containing page and location
   */
  async _onAppStateUpdate(e) {
    this.logger.info('appStateUpdate', e);
    if ( !this._firstAppStateUpdate ) {
      this._firstAppStateUpdate = true;
      this.hideFullSiteLoader();
    }
    const { page, location } = e;

    // const bundleLoadedForFirstTime = await bundleLoader.loadForPage(page);
    // if ( bundleLoadedForFirstTime ) {
    //   this.AppStateModel.refresh();
    //   return;
    // }

    if ( page !== this.page ) {
      // todo: replace with scroll controller
      window.scrollTo(0, 0);
    }
    this.page = page;
  }

  /**
   * @description Hide the full site loader after a timeout
   * @param {*} timeout
   */
  async hideFullSiteLoader(timeout=300){
    await new Promise(resolve => setTimeout(resolve, timeout));
    document.querySelector('#site-loader').style.display = 'none';
    this.style.display = 'block';
  }

}

customElements.define('cork-theme-app', CorkThemeApp);