import { LitElement } from 'lit';
import {render, styles} from "./cork-theme-page-styles.tpl.js";

import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

import { MarkdownController } from '../../controllers/index.js';

/**
 * @description The styles pages, from docs/styles/: how to use campus's markup. /styles shows its readme.md (the index), and
 * /styles/<category>/<page> a page's <category>/<page>.md. A category on its own, e.g. /styles/content, shows the index.
 * @property {String} pageId - The app page this element is shown for. Attribute: page-id.
 */
export default class CorkThemePageStyles extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      pageId: {type: String, attribute: 'page-id'},
      _category: {state: true},
      _page: {state: true}
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this._category = '';
    this._page = '';

    this.ctl = {
      markdown: new MarkdownController(this, e => this._docPath(e.location.path))
    }
  }

  /**
   * @description Gets the doc for a styles page, and notes its category and page, for the breadcrumbs.
   * @param {String[]} path - The location path, e.g. ['styles', 'content', 'buttons'].
   * @returns {String} Doc path, e.g. 'styles/content/buttons.md', or 'styles/readme.md' for the index.
   */
  _docPath(path=[]){
    this._category = path[1] || '';
    this._page = path[2] || '';
    if ( this._category && this._page ) return `styles/${this._category}/${this._page}.md`;
    return 'styles/readme.md';
  }

  /**
   * @description A category's title for the breadcrumbs, from its folder name, e.g. 'content' gives 'Content'.
   * @param {String} slug - The category's folder name.
   * @returns {String}
   */
  _categoryTitle(slug=''){
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

}

customElements.define('cork-theme-page-styles', CorkThemePageStyles);
