import { LitElement } from 'lit';
import { render, styles } from './cork-nav-icons.tpl.js';

import { NavController } from '@ucd-lib/cork-theme/utils/controllers';

/**
 * @description Icon-only links or buttons, shown in the cork-header bar, e.g. for an account or a basket. Add it as a child of the
 * {@link cork-header} element, which puts them between the inline menu and the UC Davis logo, with a divider.
 *
 * Each link or button needs an icon: a cork-icon, a Font Awesome icon (in its SVG+JS mode, which swaps it for an svg), or an svg.
 * Items without one aren't shown. Only the icon is shown: the link's text becomes its accessible name, so write it as you'd want it read.
 * @property {String} headerComponentLabel - Label for the links, used as the nav's aria-label. Default: 'Header links'.
 * Attribute: header-component-label.
 * @property {Boolean} hasIcons - Read only. Whether any item has an icon, and so is shown. cork-header hides the links' divider without any.
 * @slot - Links: a/button elements, or a ul/ol of li elements, each with an icon. Not an actual slot, but rather parsed and rendered
 * into the shadow DOM by {@link NavController}. See its examples for the markup formats, including icons.
 * @event cork-nav-item-click - Fired when a rendered link or button is clicked, with the clicked item in detail.navItem. See {@link NavController}.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-nav-icons';
 *
 * // or the class only, without registering the element:
 * import CorkNavIcons from '@ucd-lib/cork-theme/elements/cork-nav-icons/cork-nav-icons.js';
 *
 * @example <caption>Use</caption>
 * <cork-header>
 *   <cork-nav-icons>
 *     <a href="/account"><cork-icon icon="fas.user"></cork-icon>My library account</a>
 *     <a href="/reading-list"><i class="fa-solid fa-book-bookmark"></i>Reading list: Summer Lightning</a>
 *     <button><svg viewBox="0 0 24 24"><path d="M3 4h18v14H3z"/></svg>Chat with a librarian</button>
 *   </cork-nav-icons>
 *   <cork-primary-nav>…</cork-primary-nav>
 * </cork-header>
 */
export default class CorkNavIcons extends LitElement {

  static get properties() {
    return {
      headerComponentLabel: { type: String, attribute: 'header-component-label' }
    };
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this.headerComponentLabel = 'Header links';

    this.ctl = {
      nav: new NavController(this)
    };
  }

  /**
   * @description Whether any item has an icon, and so is shown.
   * @returns {Boolean}
   */
  get hasIcons() {
    return this.ctl.nav.navItems.some(navItem => navItem.icon?.image);
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-nav-icons'
   */
  static define(tagName='cork-nav-icons'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
