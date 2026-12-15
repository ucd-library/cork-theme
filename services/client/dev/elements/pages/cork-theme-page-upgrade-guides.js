import { LitElement } from 'lit';
import {render, styles} from "./cork-theme-page-upgrade-guides.tpl.js";

import { LitCorkUtils, Mixin } from '@ucd-lib/cork-app-utils';
import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

import { MarkdownController } from '../../controllers/index.js';

/**
 * @description The upgrade guide pages, from docs/upgrade-guides/: /upgrade-guides shows its readme.md (the list of guides),
 * /upgrade-guides/<guide> a guide's readme.md (its topics), and /upgrade-guides/<guide>/<topic> a topic's <topic>.md.
 * @property {String} pageId - The app page this element is shown for. Attribute: page-id.
 */
export default class CorkThemePageUpgradeGuides extends Mixin(LitElement)
  .with(LitCorkUtils, MainDomElementMixin) {

  static get properties() {
    return {
      pageId: {type: String, attribute: 'page-id'},
      _guide: {state: true},
      _topic: {state: true}
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this._guide = '';
    this._topic = '';

    this.ctl = {
      markdown: new MarkdownController(this, e => this._docPath(e.location.path))
    }
  }

  /**
   * @description Gets the doc for an upgrade guide page, and notes the guide and topic, for the breadcrumbs.
   * @param {String[]} path - The location path, e.g. ['upgrade-guides', 'initial-cork-theme-upgrade', 'header'].
   * @returns {String} Doc path, e.g. 'upgrade-guides/initial-cork-theme-upgrade/header.md'.
   */
  _docPath(path=[]){
    this._guide = path[1] || '';
    this._topic = path[2] || '';
    if ( this._topic ) return `upgrade-guides/${this._guide}/${this._topic}.md`;
    if ( this._guide ) return `upgrade-guides/${this._guide}/readme.md`;
    return 'upgrade-guides/readme.md';
  }

  /**
   * @description A guide's title for the breadcrumbs, from its folder name, e.g. 'initial-cork-theme-upgrade' gives
   * 'Initial Cork Theme Upgrade'.
   * @param {String} slug - The guide's folder name.
   * @returns {String}
   */
  _guideTitle(slug=''){
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

}

customElements.define('cork-theme-page-upgrade-guides', CorkThemePageUpgradeGuides);
