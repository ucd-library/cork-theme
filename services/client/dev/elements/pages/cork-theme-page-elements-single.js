import { LitElement } from 'lit';
import { render, styles } from "./cork-theme-page-elements-single.tpl.js";

import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

import { MarkdownController } from '../../controllers/index.js';
import '../components/cork-theme-element-demo.js';
import DEMOS from '../../demos/index.js';
import manifest from '@ucd-lib/cork-theme/custom-elements.json';
import { manifests as extensionManifests, elements as extensionElements } from '../../extensions.generated.js';

/**
 * @description The page for one element, at /elements/<tag>: its intro, live demo and reference. Serves cork-theme's elements, and
 * extensions' elements (see extensions.generated.js), whose manifests are merged with cork-theme's and whose docs are in the extension's
 * folder in docs/reference.
 * @property {String} pageId - The app state page id this element shows for.
 * @property {String} elementTag - The element shown, from the URL.
 */
export default class CorkThemePageElementsSingle extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      pageId: {type: String, attribute: 'page-id'},
      elementTag: {state: true}
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this.elementTag = '';
    this.manifest = {
      ...manifest,
      modules: [...manifest.modules, ...extensionManifests.flatMap(m => m.modules)]
    };
    this.demos = DEMOS;

    this.ctl = {
      markdown: new MarkdownController(this, e => this._docPath(e.location.path?.[1]))
    }

    this._injectModel('AppStateModel');
  }

  /**
   * @description The doc for an element: an extension element's page in its extension's folder, or cork-theme's.
   * @param {String} tag - The element's tag, from the URL.
   * @returns {String} Path under docs/, e.g. 'reference/elements/cork-modal.md'.
   */
  _docPath(tag) {
    if ( !tag ) return '';
    return extensionElements[tag]?.doc || `reference/elements/${tag}.md`;
  }

  /**
   * @description Sets the element shown from the URL, when this page is active.
   * @param {Object} e - The app state.
   */
  _onAppStateUpdate(e) {
    if ( e.page !== this.pageId ) return;

    let elementTag = e.location.path?.[1] ? e.location.path[1] : '';
    this.elementTag = elementTag;
  }

}

customElements.define('cork-theme-page-elements-single', CorkThemePageElementsSingle);