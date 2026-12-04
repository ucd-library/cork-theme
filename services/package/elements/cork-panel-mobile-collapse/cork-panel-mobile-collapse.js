import { ReactiveElement } from 'lit';
import { up, down } from 'slide-element';

import { Mixin, MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';
import { MediaQueryController, MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';
import { mediaQueries } from '@ucd-lib/cork-theme/styles/breakpoints.js';

// Campus's classes for the panel, which the element adds to itself
const HOST_CLASSES = ['panel', 'panel--mobile-collapse'];

// For content ids, when the content has none
let contentCount = 0;

/**
 * @description A campus panel whose content collapses behind its title on screens narrower than 992px. On wider screens it's an ordinary panel.
 *
 * Unlike most cork-theme elements, it has no shadow DOM, so every panel modifier class works on it, e.g. panel--intro
 *
 * When collapsed, the title's contents are moved into a button, which shows and hides the content. On wide screens they're moved back.
 * 
 * @property {Boolean} open - Whether the content is showing on narrow screens, when the panel is collapsed. Has no effect on wider screens,
 * and goes back to false when the screen crosses 992px. Attribute: open (reflected).
 * @slot - Title and content, as direct children. Not an actual slot: the element has no shadow DOM.
 * The title is the first child with the 'panel__title' class, or else the first h1-h6.
 * The content is the element right after the title: wrap content of more than one element, e.g. in a section.
 * @event cork-panel-mobile-collapse-toggle - Fired when the title button opens or closes the panel. Not fired when open is set from code.
 * detail.open: whether the content is now showing. Bubbles and is composed.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-panel-mobile-collapse';
 *
 * // or the class only, without registering the element:
 * import CorkPanelMobileCollapse from '@ucd-lib/cork-theme/elements/cork-panel-mobile-collapse/cork-panel-mobile-collapse.js';
 *
 * @example <caption>Basic</caption>
 * <cork-panel-mobile-collapse>
 *   <h2>Library Hours</h2>
 *   <section>
 *     <p>Shields Library is open 7:30am to midnight on weekdays.</p>
 *   </section>
 * </cork-panel-mobile-collapse>
 *
 * @example <caption>A title that isn't a heading, in a box</caption>
 * <cork-panel-mobile-collapse class="o-box">
 *   <div class="panel__title">Library Hours</div>
 *   <section>
 *     <p>Shields Library is open 7:30am to midnight on weekdays.</p>
 *   </section>
 * </cork-panel-mobile-collapse>
 *
 * @example <caption>From campus's markup: rename the div. Panel modifier classes can stay</caption>
 * <!-- Before -->
 * <div class="panel panel--mobile-collapse panel--intro">
 *   <h2 class="panel__title">Library Hours</h2>
 *   <section class="panel__content">…</section>
 * </div>
 *
 * <!-- After -->
 * <cork-panel-mobile-collapse class="panel--intro">
 *   <h2 class="panel__title">Library Hours</h2>
 *   <section class="panel__content">…</section>
 * </cork-panel-mobile-collapse>
 *
 * @example <caption>Listening for toggles</caption>
 * panel.addEventListener('cork-panel-mobile-collapse-toggle', e => {
 *   console.log(e.detail.open);
 * });
 *
 * @example <caption>In a Lit template, listening for toggles</caption>
 * html`
 *   <cork-panel-mobile-collapse
 *     @cork-panel-mobile-collapse-toggle=${e => console.log(e.detail.open)}>
 *     <h2>Library Hours</h2>
 *     <section>
 *       <p>Shields Library is open 7:30am to midnight on weekdays.</p>
 *     </section>
 *   </cork-panel-mobile-collapse>
 * `
 */
export default class CorkPanelMobileCollapse extends Mixin(ReactiveElement)
  .with(MainDomElementMixin) {

  static get properties() {
    return {
      open: { type: Boolean, reflect: true },
      _collapsed: { state: true }
    }
  }

  /**
   * @description Adds class to the observed attributes, so the panel classes can be restored if they're overwritten.
   * @returns {String[]}
   */
  static get observedAttributes() {
    return [...super.observedAttributes, 'class'];
  }

  constructor() {
    super();
    this.open = false;
    this._title = null;
    this._content = null;
    this._button = null;
    this._needsReset = false;
    this._onButtonClick = this._onButtonClick.bind(this);

    this.ctl = {
      mediumUp: new MediaQueryController(this, mediaQueries.mediumUp),
      mutationObserver: new MutationObserverController(this, {childList: true}, this._onChildListMutation)
    };
  }

  /**
   * @description Adds the panel classes when the element is attached.
   */
  connectedCallback(){
    super.connectedCallback();
    this._ensureHostClasses();
  }

  /**
   * @description Moves the title's contents back out of the button, so a removed element leaves its markup as it was.
   */
  disconnectedCallback(){
    this._unwrapTitle();
    super.disconnectedCallback();
  }

  /**
   * @description Restores the panel classes when the class attribute changes, e.g. className is overwritten.
   * @param {String} name - Attribute name.
   * @param {String|null} oldValue - Previous value.
   * @param {String|null} value - New value.
   */
  attributeChangedCallback(name, oldValue, value){
    super.attributeChangedCallback(name, oldValue, value);
    if ( name === 'class' ) this._ensureHostClasses();
  }

  /**
   * @description Adds campus's panel and panel--mobile-collapse classes to the element if they're missing.
   */
  _ensureHostClasses(){
    const missing = HOST_CLASSES.filter(c => !this.classList.contains(c));
    if ( missing.length ) this.classList.add(...missing);
  }

  /**
   * @description Callback for MutationObserverController. Also runs when the host connects.
   * Finds the title and content again, in case they were added, removed or replaced, e.g. by a template re-render.
   */
  _onChildListMutation(){
    this._findParts();
  }

  /**
   * @description Finds the title and content, and adds campus's classes and a content id if they're missing.
   * If either changed, puts the old title's contents back, clears the old content's display, and requests an update.
   */
  _findParts(){
    const title = this.querySelector(':scope > .panel__title') || this.querySelector(':scope > :is(h1, h2, h3, h4, h5, h6)');
    const content = title?.nextElementSibling || null;
    if ( title === this._title && content === this._content ) return;

    if ( this._title && this._title !== title ) this._unwrapTitle();
    if ( this._content && this._content !== content ) this._clearDisplay(this._content);

    if ( title ) title.classList.add('panel__title');
    if ( content ) {
      content.classList.add('panel__content');
      if ( !content.id ) content.id = `cork-panel-mobile-collapse-content-${++contentCount}`;
    }
    this._title = title;
    this._content = content;
    this._needsReset = true;
    this.requestUpdate();
  }

  /**
   * @description Works out whether the panel is collapsed: a narrow screen, with a title and content.
   * When that changes after the first update, closes the panel.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props){
    const collapsed = !this.ctl.mediumUp.matches && !!this._title && !!this._content;
    if ( collapsed !== this._collapsed ) {
      if ( this._collapsed !== undefined ) this.open = false;
      this._collapsed = collapsed;
      this._needsReset = true;
    }
  }

  /**
   * @description Wraps or unwraps the title. When the panel becomes collapsed or not, or its parts change, sets the content's display
   * without animating: hidden if collapsed and closed, otherwise shown. Otherwise, slides the content open or closed when open changes.
   * @param {Map} props - Changed properties.
   */
  updated(props){
    if ( this._collapsed ) {
      this._wrapTitle();
    } else {
      this._unwrapTitle();
    }

    const content = this._content;
    if ( !content ) return;
    if ( this._needsReset ) {
      this._needsReset = false;
      this._clearDisplay(content);
      if ( this._collapsed && !this.open ) content.style.display = 'none';
      return;
    }
    if ( !props.has('open') || !this._collapsed ) return;
    if ( this.open ) {
      down(content);
    } else {
      up(content);
    }
  }

  /**
   * @description Removes the inline display the element or the slide set on the content, and the style attribute if that leaves it empty.
   * Other inline styles the author set are kept.
   * @param {HTMLElement} content - The content element.
   */
  _clearDisplay(content){
    content.style.removeProperty('display');
    if ( !content.getAttribute('style') ) content.removeAttribute('style');
  }

  /**
   * @description Moves the title's contents into its toggle button, creating the button the first time, and updates the button's attributes.
   */
  _wrapTitle(){
    const title = this._title;
    if ( !title ) return;
    if ( !this._button ) {
      this._button = document.createElement('button');
      this._button.type = 'button';
      this._button.className = 'panel__toggle';
      this._button.addEventListener('click', this._onButtonClick);
    }
    const button = this._button;
    if ( button.parentNode !== title ) {
      button.append(...title.childNodes);
      title.append(button);
    }
    button.setAttribute('aria-expanded', String(this.open));
    button.setAttribute('aria-controls', this._content?.id || '');
  }

  /**
   * @description Moves the toggle button's contents back into the title, and removes the button.
   */
  _unwrapTitle(){
    const button = this._button;
    if ( !button?.parentNode ) return;
    button.replaceWith(...button.childNodes);
  }

  /**
   * @description Opens or closes the panel, and fires cork-panel-mobile-collapse-toggle.
   */
  _onButtonClick(){
    this.open = !this.open;
    this.dispatchEvent(new CustomEvent('cork-panel-mobile-collapse-toggle', {
      detail: { open: this.open },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-panel-mobile-collapse'
   */
  static define(tagName='cork-panel-mobile-collapse'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
