import { LitElement } from 'lit';
import { render, styles } from "./cork-nav-footer.tpl.js";
import { up, down } from 'slide-element';

import { NavController, HeadingController, MediaQueryController } from '@ucd-lib/cork-theme/utils/controllers';
import { mediaQueries } from '@ucd-lib/cork-theme/styles/breakpoints.js';

// Campus's classes for a title that's only for screen readers. A footer nav with one doesn't collapse
const HIDDEN_TITLE_CLASSES = ['visually-hidden', 'u-hidden--visually'];

/**
 * @description A footer menu: a flat list of links, with an optional title above it, for the page footer's blue background.
 *
 * On screens narrower than 768px, a footer nav with a title collapses: the title becomes a button that shows and hides the links.
 * Escape closes it, from anywhere in the nav. A footer nav without a title, or with a visually hidden one, never collapses.
 * Only top-level items are shown: sub menus and fields are ignored.
 * @property {String} navAriaLabel - Label for the nav. Default: the title's text, or 'Footer' if there's no title. Attribute: nav-aria-label.
 * @property {Boolean} open - Whether the links are showing on narrow screens, when the nav is collapsed. Has no effect on wider screens,
 * and goes back to false when the screen crosses 768px. Attribute: open (reflected).
 * @property {Boolean} noCollapse - Keeps the nav expanded on narrow screens, with a plain title. Attribute: no-collapse.
 * @slot - Title and links. Not an actual slot, but rather parsed and rendered into the shadow DOM by controllers.
 * The title is an h1-h6, or a div/span with the data-heading attribute, optionally wrapping a link. See {@link HeadingController}.
 * Give it campus's visually-hidden (or u-hidden--visually) class to hide it from view, but not from screen readers.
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
 *   <div data-heading='h2'>Using the Library></div>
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
 *   <h2 class="visually-hidden">Library policies</h2>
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
export default class CorkNavFooter extends LitElement {

  static get properties() {
    return {
      navAriaLabel: { type: String, attribute: 'nav-aria-label' },
      open: { type: Boolean, reflect: true },
      noCollapse: { type: Boolean, attribute: 'no-collapse' },
      _collapsible: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.navAriaLabel = '';
    this.open = false;
    this.noCollapse = false;

    this.ctl = {
      nav: new NavController(this),
      heading: new HeadingController(this),
      // Below campus's narrow breakpoint (768px), a footer nav with a visible title collapses
      narrowUp: new MediaQueryController(this, mediaQueries.narrowUp)
    }

    this.addEventListener('cork-heading-click', this._onHeadingClick.bind(this));
    this.addEventListener('keydown', this._onKeydown.bind(this));
  }

  /**
   * @description The shadow DOM list of links, which slides open and closed.
   * @returns {HTMLElement|null}
   */
  get menuEle(){
    return this.renderRoot?.querySelector?.('.nav-footer__menu') || null;
  }

  /**
   * @description Whether the title is only for screen readers, with campus's visually-hidden or u-hidden--visually class.
   * @returns {Boolean}
   */
  get _titleHidden(){
    const headingEle = this.ctl.heading.heading?.headingEle;
    return !!headingEle && HIDDEN_TITLE_CLASSES.some(c => headingEle.classList.contains(c));
  }

  /**
   * @description Works out whether the nav is collapsible: a narrow screen, a visible title, and no noCollapse.
   * When that changes after the first render, closes the nav, as campus does.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props){
    const collapsible = !this.ctl.narrowUp.matches && !!this.ctl.heading.heading && !this._titleHidden && !this.noCollapse;
    if ( collapsible !== this._collapsible ) {
      if ( this._collapsible !== undefined ) this.open = false;
      this._collapsible = collapsible;
    }
  }

  /**
   * @description When the nav becomes collapsible or not, resets the list without animating: hidden if collapsed and closed, otherwise shown.
   * Marks the host with data-collapsible for the global stylesheet's border between collapsed footer navs.
   * Otherwise, slides the list open or closed when open changes.
   * @param {Map} props - Changed properties, with their previous values.
   */
  updated(props){
    const menu = this.menuEle;
    if ( !menu ) return;
    if ( props.has('_collapsible') ) {
      this.toggleAttribute('data-collapsible', this._collapsible);
      menu.removeAttribute('style');
      if ( this._collapsible && !this.open ) menu.style.display = 'none';
      return;
    }
    if ( !props.has('open') || !this._collapsible ) return;
    if ( this.open ) {
      down(menu);
    } else {
      up(menu);
    }
  }

  /**
   * @description Opens or closes the nav when its title button is clicked, if it's collapsible.
   * @param {CustomEvent} e - cork-heading-click event
   */
  _onHeadingClick(e){
    if ( e.target !== this || !this._collapsible ) return;
    this._toggle();
  }

  /**
   * @description Closes the open nav on Escape, and moves focus to its title button.
   * @param {KeyboardEvent} e - The keydown event.
   */
  _onKeydown(e){
    if ( e.key !== 'Escape' || !this._collapsible || !this.open ) return;
    this._toggle();
    this.ctl.heading.heading?.renderedEles.item?.focus();
  }

  /**
   * @description Opens or closes the nav, and fires cork-nav-footer-toggle.
   */
  _toggle(){
    this.open = !this.open;
    this.dispatchEvent(new CustomEvent('cork-nav-footer-toggle', {
      detail: { open: this.open },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-nav-footer'
   */
  static define(tagName='cork-nav-footer'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
