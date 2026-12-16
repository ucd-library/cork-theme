import { LitElement } from 'lit';
import { render, styles } from "./cork-footer-collapse.tpl.js";
import { up, down } from 'slide-element';

import { HeadingController, MediaQueryController } from '@ucd-lib/cork-theme/utils/controllers';
import { mediaQueries } from '@ucd-lib/cork-theme/styles/breakpoints.js';

// Campus's classes for a title that's only for screen readers. A footer collapse with one doesn't collapse
const HIDDEN_TITLE_CLASSES = ['visually-hidden', 'u-hidden--visually'];

/**
 * @description Content for the page footer, with an optional title above it, that collapses on narrow screens like {@link cork-nav-footer}.
 * Use it for footer content that isn't a menu of links. For a mobile collapse anywhere else, use {@link cork-panel-mobile-collapse}.
 *
 * On screens narrower than 768px, a footer collapse with a title collapses: the title becomes a button that shows and hides the content.
 * Escape closes it, from anywhere in the element. Without a title, or with a visually hidden one, it never collapses.
 *
 * The content's text, link and heading colors come from campus's footer (the footer class on an ancestor), as for any footer content.
 * @property {Boolean} open - Whether the content is showing on narrow screens, when it's collapsed. Has no effect on wider screens,
 * and goes back to false when the screen crosses 768px. Attribute: open (reflected).
 * @property {Boolean} noCollapse - Keeps the content expanded on narrow screens, with a plain title. Attribute: no-collapse.
 * @slot - The title and content. The title is an h1-h6, or a div/span with the data-heading attribute (see {@link HeadingController}).
 * It's rendered in the shadow DOM, and moved out of the content into an unrendered slot. Give it campus's u-hidden--visually class
 * to hide it from view, but not from screen readers (visually-hidden also works). Everything else is the content.
 * @event cork-footer-collapse-toggle - Fired when the title button or Escape opens or closes the content on narrow screens. Not fired when open is set from code.
 * detail.open: whether the content is now showing. Bubbles and is composed.
 * @event cork-heading-click - Fired when the title's button is clicked, with the title in detail.heading. See {@link HeadingController}.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-footer-collapse';
 *
 * // or the class only, without registering the element:
 * import CorkFooterCollapse from '@ucd-lib/cork-theme/elements/cork-footer-collapse/cork-footer-collapse.js';
 *
 * @example <caption>In campus's footer</caption>
 * <footer class="footer">
 *   <cork-footer-collapse>
 *     <h2>Contact Us</h2>
 *     <p>Shields Library<br>100 NW Quad<br>Davis, CA 95616</p>
 *     <p><a href="/ask">Ask a Librarian</a></p>
 *   </cork-footer-collapse>
 * </footer>
 *
 * @example <caption>Never collapsed</caption>
 * <cork-footer-collapse no-collapse>
 *   <h2>Hours</h2>
 *   <p>Open 7:30am to midnight on weekdays.</p>
 * </cork-footer-collapse>
 *
 * @example <caption>Listening for toggles</caption>
 * ele.addEventListener('cork-footer-collapse-toggle', e => {
 *   console.log(e.detail.open);
 * });
 *
 * @example <caption>In a Lit template, listening for toggles</caption>
 * html`
 *   <cork-footer-collapse
 *     @cork-footer-collapse-toggle=${e => console.log(e.detail.open)}>
 *     <h2>Hours</h2>
 *     <p>Open 7:30am to midnight on weekdays.</p>
 *   </cork-footer-collapse>
 * `
 */
export default class CorkFooterCollapse extends LitElement {

  static get properties() {
    return {
      open: { type: Boolean, reflect: true },
      noCollapse: { type: Boolean, attribute: 'no-collapse' },
      _collapsible: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  /**
   * @description Name of the event fired when the user opens or closes the element. Subclasses override it, e.g. cork-nav-footer-toggle.
   * @returns {String}
   */
  static get toggleEventName() {
    return 'cork-footer-collapse-toggle';
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.open = false;
    this.noCollapse = false;
    this._headingEle = null;

    this.ctl = {
      heading: new HeadingController(this),
      // Below campus's narrow breakpoint (768px), an element with a visible title collapses
      narrowUp: new MediaQueryController(this, mediaQueries.narrowUp)
    }

    this.addEventListener('cork-heading-update', this._onHeadingUpdate.bind(this));
    this.addEventListener('cork-heading-click', this._onHeadingClick.bind(this));
    this.addEventListener('keydown', this._onKeydown.bind(this));
  }

  /**
   * @description The shadow DOM element that slides open and closed: the one with id="content" in the template.
   * @returns {HTMLElement|null}
   */
  get contentEle(){
    return this.renderRoot?.querySelector?.('#content') || null;
  }

  /**
   * @description Whether the title is only for screen readers, with campus's u-hidden--visually class, or visually-hidden.
   * @returns {Boolean}
   */
  get _titleHidden(){
    const headingEle = this.ctl.heading.heading?.headingEle;
    return !!headingEle && HIDDEN_TITLE_CLASSES.some(c => headingEle.classList.contains(c));
  }

  /**
   * @description Works out whether the element is collapsible: a narrow screen, a visible title, and no noCollapse.
   * When that changes after the first render, closes it, as campus does.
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
   * @description When the element becomes collapsible or not, resets the content without animating: hidden if collapsed and closed, otherwise shown.
   * Marks the host with data-collapsible for the global stylesheet's border between collapsed footer elements.
   * Otherwise, slides the content open or closed when open changes.
   * @param {Map} props - Changed properties, with their previous values.
   */
  updated(props){
    const content = this.contentEle;
    if ( !content ) return;
    if ( props.has('_collapsible') ) {
      this.toggleAttribute('data-collapsible', this._collapsible);
      content.removeAttribute('style');
      if ( this._collapsible && !this.open ) content.style.display = 'none';
      return;
    }
    if ( !props.has('open') || !this._collapsible ) return;
    if ( this.open ) {
      down(content);
    } else {
      up(content);
    }
  }

  /**
   * @description Moves the light DOM title out of the default slot, into an unrendered one, when the HeadingController parses it,
   * since it's rendered in the shadow DOM. Ignores events from elements nested in the content.
   * @param {CustomEvent} e - cork-heading-update event
   */
  _onHeadingUpdate(e){
    const headingSlot = 'heading';
    if ( e.target !== this ) return;
    const headingEle = e.detail.heading?.headingEle || null;
    if ( this._headingEle && this._headingEle !== headingEle && this._headingEle.slot === headingSlot ) {
      this._headingEle.removeAttribute('slot');
    }
    if ( headingEle ) headingEle.slot = headingSlot;
    this._headingEle = headingEle;
  }

  /**
   * @description Opens or closes the content when the title button is clicked, if it's collapsible.
   * @param {CustomEvent} e - cork-heading-click event
   */
  _onHeadingClick(e){
    if ( e.target !== this || !this._collapsible ) return;
    this._toggle();
  }

  /**
   * @description Closes the open content on Escape, and moves focus to the title button.
   * @param {KeyboardEvent} e - The keydown event.
   */
  _onKeydown(e){
    if ( e.key !== 'Escape' || !this._collapsible || !this.open ) return;
    this._toggle();
    this.ctl.heading.heading?.renderedEles.item?.focus();
  }

  /**
   * @description Opens or closes the content, and fires the class's toggleEventName event.
   */
  _toggle(){
    this.open = !this.open;
    this.dispatchEvent(new CustomEvent(this.constructor.toggleEventName, {
      detail: { open: this.open },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-footer-collapse'
   */
  static define(tagName='cork-footer-collapse'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
