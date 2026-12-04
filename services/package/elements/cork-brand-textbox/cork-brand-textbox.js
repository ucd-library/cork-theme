import { LitElement } from 'lit';
import { render, styles } from "./cork-brand-textbox.tpl.js";

// Campus's class for brand-colored backgrounds. Its descendant rules color the slotted content's links, headings, etc.
const BACKGROUND_CLASS = 'category-brand__background';

/**
 * @description A box with a brand color background, with an optional button that collapses it to a slim bar.
 *
 * The box is UC Davis blue by default. To alter its color, add a category brand class to the element, e.g. class="category-brand--rec-pool". This requires the theme's global stylesheet be loaded.
 * @property {Boolean} collapsible - Shows a button in the top right corner that collapses and expands the box. Attribute: collapsible.
 * @property {Boolean} collapsed - Whether the box is collapsed to a slim bar, hiding its content (including from screen readers).
 * Only has an effect when collapsible is set. Attribute: collapsed (reflected).
 * @property {String} buttonLabel - The collapse button's name for screen readers, which also announce whether it's expanded.
 * Describe the box, e.g. "Closure notice". Default: "Message". Attribute: button-label.
 * @slot - The box's content.
 * @event cork-brand-textbox-toggle - Fired when the collapse button is clicked. Not fired when collapsed is set from code.
 * detail.collapsed: whether it's now collapsed. Bubbles and is composed.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-brand-textbox';
 *
 * // or the class only, without registering the element:
 * import CorkBrandTextbox from '@ucd-lib/cork-theme/elements/cork-brand-textbox/cork-brand-textbox.js';
 *
 * @example <caption>Basic</caption>
 * <cork-brand-textbox>
 *   <h3>Finals week</h3>
 *   <p>The library is <a href="/hours">open 24 hours</a>.</p>
 * </cork-brand-textbox>
 *
 * @example <caption>Brand color</caption>
 * <cork-brand-textbox class="category-brand--rec-pool">
 *   <p>Content.</p>
 * </cork-brand-textbox>
 *
 * @example <caption>Collapsible, starting collapsed, with a custom button name for screen readers</caption>
 * <cork-brand-textbox collapsible collapsed button-label="Closure notice">
 *   <p>Shields Library is closed on Monday.</p>
 * </cork-brand-textbox>
 *
 * @example <caption>Listening for toggles</caption>
 * textbox.addEventListener('cork-brand-textbox-toggle', e => {
 *   console.log(e.detail.collapsed);
 * });
 *
 * @example <caption>In a Lit template, listening for toggles</caption>
 * html`
 *   <cork-brand-textbox
 *     collapsible
 *     ?collapsed=${this.noticeCollapsed}
 *     @cork-brand-textbox-toggle=${e => this.noticeCollapsed = e.detail.collapsed}>
 *     <p>The library is closed for the holiday.</p>
 *   </cork-brand-textbox>
 * `
 */
export default class CorkBrandTextbox extends LitElement {

  static get properties() {
    return {
      collapsible: { type: Boolean },
      collapsed: { type: Boolean, reflect: true },
      buttonLabel: { type: String, attribute: 'button-label' }
    }
  }

  static get styles() {
    return styles();
  }

  /**
   * @description Adds class to Lit's observed attributes, so the background class can be restored if it's overwritten.
   * @returns {String[]}
   */
  static get observedAttributes() {
    return [...super.observedAttributes, 'class'];
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.collapsible = false;
    this.collapsed = false;
    this.buttonLabel = 'Message';
  }

  /**
   * @description Adds the background class when the element is attached.
   */
  connectedCallback(){
    super.connectedCallback();
    this._ensureBackgroundClass();
  }

  /**
   * @description Restores the background class when the class attribute changes, e.g. className is overwritten.
   * @param {String} name - Attribute name.
   * @param {String|null} oldValue - Previous value.
   * @param {String|null} value - New value.
   */
  attributeChangedCallback(name, oldValue, value){
    super.attributeChangedCallback(name, oldValue, value);
    if ( name === 'class' ) this._ensureBackgroundClass();
  }

  /**
   * @description Adds campus's category-brand__background class to the host if it's missing.
   * On the host, its descendant rules reach the slotted content, which they can't from inside the shadow DOM.
   */
  _ensureBackgroundClass(){
    if ( !this.classList.contains(BACKGROUND_CLASS) ) this.classList.add(BACKGROUND_CLASS);
  }

  /**
   * @description Collapses or expands the box when the button is clicked, and fires cork-brand-textbox-toggle.
   */
  _onButtonClick(){
    this.collapsed = !this.collapsed;
    this.dispatchEvent(new CustomEvent('cork-brand-textbox-toggle', {
      detail: { collapsed: this.collapsed },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-brand-textbox'
   */
  static define(tagName='cork-brand-textbox'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
