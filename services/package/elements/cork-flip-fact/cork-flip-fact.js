import { LitElement } from 'lit';
import { render, styles } from "./cork-flip-fact.tpl.js";
import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';

// Slots whose text content sets a property. Key is the slot name, value is the property.
const TEXT_SLOTS = {
  'stat': 'stat',
  'label': 'label',
  'back-label': 'backLabel'
};

// Direct children that are put in the icon slot automatically: cork-icon, ucdlib-icon and Font Awesome.
// svg.svg-inline--fa is what Font Awesome's SVG+JS mode replaces an <i class="fa-solid ..."> with.
const ICON_SELECTOR = [
  'cork-icon', 'ucdlib-icon', 'svg.svg-inline--fa',
  '.fa-solid', '.fa-regular', '.fa-brands', '.fa-light', '.fa-thin', '.fa-duotone', '.fa-sharp',
  '.fa', '.fas', '.far', '.fab'
].join(', ');

// Marks the copy of the icon the element puts in the back-icon slot.
const CLONE_ATTRIBUTE = 'data-cork-flip-fact-clone';

// Clicks on these, in the back face's content, don't flip the card.
const INTERACTIVE_SELECTOR = 'a[href], button, input, select, textarea, summary, label, [contenteditable]';

/**
 * @description A square card with a stat and icon on the front, that flips to show more about it on the back.
 *
 * The flip button in the bottom corner flips the card, and is what keyboard and screen reader users use. 
 * A click anywhere else on the card also flips it, unless it's on a link or form control in the back's content, or ends a text selection. 
 * The face that's turned away can't be focused or read by screen readers, so the back's content can hold links.
 *
 * To alter its colors, add a category brand class to the element, e.g. class="category-brand--rec-pool". This requires the theme's global stylesheet be loaded.
 * @property {String} stat - The big number or phrase on the front. Attribute: stat. Can be set via the slot 'stat'.
 * @property {String} label - The text under the stat. Attribute: label. Can be set via the slot 'label'.
 * @property {String} backLabel - The heading on the back, beside the icon. Attribute: back-label. Can be set via the slot 'back-label'.
 * @property {Boolean} flipped - Whether the back is showing. Attribute: flipped (reflected).
 * @property {String} buttonLabel - The flip button's name for screen readers, which also announce whether it's expanded.
 * Default: "More about" followed by backLabel, or label if there's no backLabel. Attribute: button-label.
 * @property {Boolean} plainIcon - Shows the icon in the text color of its face, rather than gold (or the category brand color). Attribute: plain-icon.
 * @slot - The content on the back, under the back label.
 * @slot icon - The front's icon. A direct child cork-icon, ucdlib-icon or Font Awesome icon (e.g. <i class="fa-solid fa-book"></i>) is put here automatically, unless it has a slot attribute.
 * @slot back-icon - The back's icon. A copy of the front's icon is automatically put here, unless an element is given this slot.
 * @slot stat - Text that sets stat property. Not actually slotted.
 * @slot label - Text that sets label property. Not actually slotted.
 * @slot back-label - Text that sets backLabel property. Not actually slotted.
 * @csspart icon - The front's icon wrapper.
 * @csspart stat - The front's stat.
 * @csspart label - The front's label.
 * @csspart back-label - The back's heading, with its icon.
 * @csspart body - The back's content wrapper.
 * @csspart button - The flip button.
 * @event cork-flip-fact-toggle - Fired when the card is flipped by a click, or the flip button. Not fired when flipped is set from code.
 * detail.flipped: whether the back is now showing. Bubbles and is composed.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-flip-fact';
 *
 * // or the class only, without registering the element:
 * import CorkFlipFact from '@ucd-lib/cork-theme/elements/cork-flip-fact/cork-flip-fact.js';
 *
 * @example <caption>Basic</caption>
 * <cork-flip-fact stat="5 million" label="Books and Journals" back-label="Our Collections">
 *   <cork-icon icon="fas.book"></cork-icon>
 *   <p>Find print and online titles in <a href="/search">the library catalog</a>.</p>
 * </cork-flip-fact>
 *
 * @example <caption>Font Awesome icon, with a category brand color</caption>
 * <cork-flip-fact class="category-brand--rec-pool" stat="300" label="Laptops to Borrow" back-label="Laptop Lending">
 *   <i class="fa-solid fa-laptop"></i>
 *   <p>Content.</p>
 * </cork-flip-fact>
 *
 * @example <caption>Text from slots</caption>
 * <cork-flip-fact>
 *   <span slot="stat">30</span>
 *   <span slot="label">Subject Librarians</span>
 *   <span slot="back-label">Research Help</span>
 *   <cork-icon icon="fas.user-graduate"></cork-icon>
 *   <p>Content.</p>
 * </cork-flip-fact>
 *
 * @example <caption>A different icon on the back</caption>
 * <cork-flip-fact stat="24/7" label="Study Space" back-label="Shields Library">
 *   <cork-icon icon="fas.book"></cork-icon>
 *   <cork-icon slot="back-icon" icon="fas.clock"></cork-icon>
 *   <p>Content.</p>
 * </cork-flip-fact>
 *
 * @example <caption>Listening for flips</caption>
 * card.addEventListener('cork-flip-fact-toggle', e => {
 *   console.log(e.detail.flipped);
 * });
 *
 * @example <caption>In a Lit template, listening for flips</caption>
 * html`
 *   <cork-flip-fact
 *     stat=${this.bookCount}
 *     label="Books and Journals"
 *     back-label="Our Collections"
 *     @cork-flip-fact-toggle=${e => console.log(e.detail.flipped)}>
 *     <p>Find print and online titles in the library catalog.</p>
 *   </cork-flip-fact>
 * `
 */
export default class CorkFlipFact extends LitElement {

  static get properties() {
    return {
      stat: { type: String },
      label: { type: String },
      backLabel: { type: String, attribute: 'back-label' },
      flipped: { type: Boolean, reflect: true },
      buttonLabel: { type: String, attribute: 'button-label' },
      plainIcon: { type: Boolean, attribute: 'plain-icon' }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.stat = '';
    this.label = '';
    this.backLabel = '';
    this.flipped = false;
    this.buttonLabel = '';
    this.plainIcon = false;

    this._backIconClone = null;
    this._backIconSource = '';

    this.ctl = {
      mutationObserver: new MutationObserverController(
        this,
        {childList: true, subtree: true, characterData: true, attributes: true},
        this._onMutation
      )
    };

    this.addEventListener('click', this._onClick);
  }

  /**
   * @description The flip button's name for screen readers: buttonLabel, or one made from the back label or label.
   * @returns {String}
   */
  get _buttonName(){
    if ( this.buttonLabel ) return this.buttonLabel;
    const subject = this.backLabel || this.label;
    return subject ? `More about ${subject}` : 'More information';
  }

  /**
   * @description Callback for MutationObserverController. Also runs when the host connects.
   * Sets properties from the text slots, slots the icon, and keeps the back's copy of it up to date.
   * Each step only changes the DOM if it needs to, so the mutations it causes don't loop.
   */
  _onMutation(){
    this._syncSlottedText();
    this._slotIcon();
    this._cloneBackIcon();
  }

  /**
   * @description Sets stat, label and backLabel from the trimmed text of a direct child in their slots, if there is one.
   */
  _syncSlottedText(){
    for ( const [slot, prop] of Object.entries(TEXT_SLOTS) ) {
      const el = this.querySelector(`:scope > [slot="${slot}"]`);
      if ( !el ) continue;
      const text = el.textContent.trim();
      if ( this[prop] !== text ) this[prop] = text;
    }
  }

  /**
   * @description Puts the first direct child icon with no slot attribute in the icon slot, if the slot is empty.
   */
  _slotIcon(){
    if ( this.querySelector(':scope > [slot="icon"]') ) return;
    const icon = [...this.querySelectorAll(`:scope > :is(${ICON_SELECTOR})`)].find(el => !el.hasAttribute('slot'));
    if ( icon ) icon.setAttribute('slot', 'icon');
  }

  /**
   * @description Keeps a copy of the front's icon in the back-icon slot, unless the author has given an element that slot.
   * The copy is replaced when the front's icon changes, and removed if there's no icon.
   * The copy is in the light DOM, so Font Awesome's styles and script reach it, as they do the original.
   * Font Awesome's SVG+JS mode replaces the copy with an svg, which keeps its attributes, so the copy is found by its marker attribute.
   */
  _cloneBackIcon(){
    const backIcons = [...this.querySelectorAll(':scope > [slot="back-icon"]')];
    const clones = backIcons.filter(el => el.hasAttribute(CLONE_ATTRIBUTE));
    const authorIcon = backIcons.find(el => !el.hasAttribute(CLONE_ATTRIBUTE));
    const icon = this.querySelector(':scope > [slot="icon"]');

    if ( authorIcon || !icon ) {
      clones.forEach(el => el.remove());
      this._backIconClone = null;
      this._backIconSource = '';
      return;
    }

    const source = this._iconMarkup(icon);
    const current = clones.find(el => el === this._backIconClone) || clones[0];
    if ( current && source === this._backIconSource ) {
      this._backIconClone = current;
      clones.filter(el => el !== current).forEach(el => el.remove());
      return;
    }

    const clone = icon.cloneNode(true);
    clone.setAttribute('slot', 'back-icon');
    clone.setAttribute(CLONE_ATTRIBUTE, '');
    clones.forEach(el => el.remove());
    icon.after(clone);
    this._backIconClone = clone;
    this._backIconSource = source;
  }

  /**
   * @description An icon's markup without its slot attribute, for telling whether it has changed since it was copied.
   * @param {Element} icon - The front's icon.
   * @returns {String}
   */
  _iconMarkup(icon){
    const copy = icon.cloneNode(true);
    copy.removeAttribute('slot');
    return copy.outerHTML;
  }

  /**
   * @description Flips the card on a click on the flip button, or anywhere else on the card,
   * unless the click is on a link or form control in the content, or ends a text selection.
   * @param {MouseEvent} e - The click event.
   */
  _onClick(e){
    const path = e.composedPath();
    const hostIndex = path.indexOf(this);
    const inside = path.slice(0, hostIndex).filter(el => el instanceof Element);

    if ( inside.some(el => el.classList.contains('flip-fact__button')) ) {
      this._toggle();
      return;
    }
    if ( inside.some(el => el.matches(INTERACTIVE_SELECTOR)) ) return;
    if ( this._hasUserSelection() ) return;
    this._toggle();
  }

  /**
   * @description Whether the user has selected some text, so a click that ends a selection doesn't flip the card.
   * Only the selected text is checked: for a selection in the shadow DOM, Chrome reports the host as both ends, so isCollapsed is true.
   * @returns {Boolean}
   */
  _hasUserSelection(){
    const selection = window.getSelection?.();
    return !!selection && String(selection).trim().length > 0;
  }

  /**
   * @description Flips the card and fires cork-flip-fact-toggle.
   */
  _toggle(){
    this.flipped = !this.flipped;
    this.dispatchEvent(new CustomEvent('cork-flip-fact-toggle', {
      detail: { flipped: this.flipped },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-flip-fact'
   */
  static define(tagName='cork-flip-fact'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
