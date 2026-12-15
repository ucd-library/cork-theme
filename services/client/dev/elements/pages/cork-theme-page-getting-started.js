import { LitElement } from 'lit';
import {render, styles} from "./cork-theme-page-getting-started.tpl.js";

import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

import { MarkdownController } from '../../controllers/index.js';

/**
 * @description The Getting Started pages: overviews for developers and AI agents, from docs/getting-started/. /getting-started shows
 * its readme.md, and /getting-started/<guide> the guide's <guide>.md.
 * @property {String} pageId - The app page this element is shown for. Attribute: page-id.
 */
export default class CorkThemePageGettingStarted extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      pageId: {type: String, attribute: 'page-id'},
      _guide: {state: true}
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this._guide = '';

    this.ctl = {
      markdown: new MarkdownController(this, e => this._docPath(e.location.path))
    }
  }

  /**
   * @description Gets the doc for a Getting Started page, and notes which guide it is, for the breadcrumbs.
   * @param {String[]} path - The location path, e.g. ['getting-started', 'bundles'].
   * @returns {String} Doc path, e.g. 'getting-started/bundles.md', or 'getting-started/readme.md' for the section's index.
   */
  _docPath(path=[]){
    this._guide = path[1] || '';
    return this._guide ? `getting-started/${this._guide}.md` : 'getting-started/readme.md';
  }

}

customElements.define('cork-theme-page-getting-started', CorkThemePageGettingStarted);
