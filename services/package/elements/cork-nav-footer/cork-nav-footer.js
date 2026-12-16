import { render, styles } from "./cork-nav-footer.tpl.js";

import CorkFooterCollapse from '@ucd-lib/cork-theme/elements/cork-footer-collapse/cork-footer-collapse.js';
import { NavController } from '@ucd-lib/cork-theme/utils/controllers';

/**
 * @description A footer menu: a flat list of links, with an optional title above it, for the page footer's blue background.
 *
 * On screens narrower than 768px, a footer nav with a title collapses: the title becomes a button that shows and hides the links.
 * Escape closes it, from anywhere in the nav. A footer nav without a title, or with a visually hidden one, never collapses.
 * The collapse is inherited from {@link cork-footer-collapse}, which is the same footer collapse with any content in place of links.
 * Only top-level items are shown: sub menus and fields are ignored.
 * @property {String} navAriaLabel - Label for the nav. Default: the title's text, or 'Footer' if there's no title. Attribute: nav-aria-label.
 * @property {Boolean} open - Whether the links are showing on narrow screens, when the nav is collapsed. Has no effect on wider screens,
 * and goes back to false when the screen crosses 768px. Attribute: open (reflected).
 * @property {Boolean} noCollapse - Keeps the nav expanded on narrow screens, with a plain title. Attribute: no-collapse.
 * @slot - Title and links. Not an actual slot, but rather parsed and rendered into the shadow DOM by controllers.
 * The title is an h1-h6, or a div/span with the data-heading attribute, optionally wrapping a link. See {@link HeadingController}.
 * Give it campus's u-hidden--visually class to hide it from view, but not from screen readers (visually-hidden also works).
 * The links are a/button elements, or a ul/ol of li elements. See {@link NavController} for the markup formats.
 * @event cork-nav-footer-toggle - Fired when the title button or Escape opens or closes the nav on narrow screens. Not fired when open is set from code.
 * detail.open: whether the links are now showing. Bubbles and is composed.
 * @event cork-nav-item-click - Fired when a rendered link or button is clicked, with the clicked item in detail.navItem. See {@link NavController}.
 * @event cork-heading-click - Fired when the title's link or button is clicked, with the title in detail.heading. See {@link HeadingController}.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-nav-footer';
 *
 * // or the class only, without registering the element:
 * import CorkNavFooter from '@ucd-lib/cork-theme/elements/cork-nav-footer/cork-nav-footer.js';
 *
 * @example <caption>With a title</caption>
 * <cork-nav-footer>
 *   <h2>Using the Library</h2>
 *   <ul>
 *     <li><a href="/hours">Hours</a></li>
 *     <li><a href="/borrow">Borrowing</a></li>
 *     <li><a href="/study-spaces">Study Spaces</a></li>
 *   </ul>
 * </cork-nav-footer>
 * 
 * @example <caption>With a title that isn't actually a heading</caption>
 * <cork-nav-footer>
 *   <div data-heading='h2'>Using the Library</div>
 *   <ul>
 *     <li><a href="/hours">Hours</a></li>
 *     <li><a href="/borrow">Borrowing</a></li>
 *     <li><a href="/study-spaces">Study Spaces</a></li>
 *   </ul>
 * </cork-nav-footer>
 *
 * @example <caption>Without a title, or with one only for screen readers</caption>
 * <cork-nav-footer nav-aria-label="Library policies">
 *   <a href="/accessibility">Accessibility</a>
 *   <a href="/privacy">Privacy</a>
 * </cork-nav-footer>
 *
 * <cork-nav-footer>
 *   <h2 class="u-hidden--visually">Library policies</h2>
 *   <a href="/accessibility">Accessibility</a>
 *   <a href="/privacy">Privacy</a>
 * </cork-nav-footer>
 *
 * @example <caption>Never collapsed</caption>
 * <cork-nav-footer no-collapse>
 *   <h2>Contact</h2>
 *   <a href="/ask">Ask a Librarian</a>
 * </cork-nav-footer>
 */
export default class CorkNavFooter extends CorkFooterCollapse {

  static get properties() {
    return {
      navAriaLabel: { type: String, attribute: 'nav-aria-label' }
    }
  }

  static get styles() {
    return styles();
  }

  /**
   * @description Name of the event fired when the user opens or closes the nav.
   * @returns {String}
   */
  static get toggleEventName() {
    return 'cork-nav-footer-toggle';
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.navAriaLabel = '';
    this.ctl.nav = new NavController(this);
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-nav-footer'
   */
  static define(tagName='cork-nav-footer'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
