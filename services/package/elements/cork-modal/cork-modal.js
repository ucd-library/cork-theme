import { LitElement } from 'lit';
import { render, styles } from "./cork-modal.tpl.js";

import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';

// How many modals are open, so the page's scrolling is restored only when the last one closes
let openCount = 0;
let pageOverflow = '';

/**
 * @description A modal dialog: a box over the page, with a title, scrolling content and a row of buttons.
 * It's a native dialog, opened with showModal(), so the browser keeps focus inside it, puts it above everything else on the page,
 * and returns focus to where it was when it closes. The page doesn't scroll while it's open.
 *
 * The content and the buttons are slotted, so they keep the page's styles.
 * The dialog closes from its close button, the Escape key, a click on an element with the data-cork-modal-close attribute, or code.
 * @property {Boolean} open - Whether the dialog is showing. Setting it opens or closes the dialog. Attribute: open (reflected).
 * @property {String} heading - The title shown at the top, which also names the dialog for screen readers. Attribute: heading.
 * For markup, use the heading slot instead.
 * @property {Boolean} fullWidth - Makes the dialog 95% of the window's width at every size. Otherwise it's 95% on small screens,
 * 75% from 768px, and fits its content from 992px, up to --cork-modal-max-width. Attribute: full-width.
 * @property {Boolean} noCloseButton - Hides the close button. The Escape key still closes the dialog, unless cork-modal-close-request
 * is prevented. Attribute: no-close-button.
 * @slot - The content. It scrolls when it's taller than the window allows.
 * @slot heading - Markup for the title, instead of the heading attribute, e.g. an h2 with an id that a form in the content can be labelled by.
 * The first direct child h1-h6 is put here automatically, unless it has a slot attribute, the heading attribute is set,
 * or another element has this slot. It keeps the page's styles for that element, so use a campus class such as h4 to match the
 * heading attribute's size.
 * @slot actions - Buttons, shown in a row at the bottom, aligned right. The row is hidden when the slot is empty.
 * Direct child buttons are put here automatically, unless they have a slot attribute. Buttons inside other elements, e.g. a form,
 * stay in the content, so wrap the content in a div to keep its buttons there.
 * A button here can submit a form in the content: give it type="submit" and form="<the form's id>".
 * To color a campus .btn--primary or .btn--invert button, give it, an element around it, or the modal a category brand class,
 * e.g. class="category-brand--rec-pool", as in campus's alignable promo buttons. This needs the theme's global stylesheet.
 * @event cork-modal-close-request - Fired when the close button or the Escape key would close the dialog. Cancelable: call
 * preventDefault() to keep it open. detail.reason: 'close-button' or 'escape'. Bubbles and is composed.
 * @event cork-modal-open - Fired when the dialog opens. Bubbles and is composed.
 * @event cork-modal-close - Fired when the dialog closes. detail.reason: 'close-button', 'escape', a data-cork-modal-close attribute's
 * value ('close-attribute' if it has none), or the reason given to close(), 'method' by default (including when open is set to false).
 * Bubbles and is composed.
 * @cssprop --cork-modal-max-width - The widest the dialog grows to fit its content. Not applied with full-width. Default: 50rem
 * @cssprop --cork-modal-backdrop - The color over the page behind the dialog. Default: rgb(0 0 0 / 50%)
 * @cssprop --cork-modal-border-radius - The dialog's corner radius. Default: 1rem
 * @cssprop --cork-modal-divider - The color of the lines under the title and above the buttons. Default: var(--black-10)
 * @csspart dialog - The dialog.
 * @csspart header - The row with the title and the close button.
 * @csspart heading - The title.
 * @csspart close-button - The close button.
 * @csspart content - The scrolling area around the content.
 * @csspart footer - The row of buttons.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-modal';
 *
 * // or the class only, without registering the element:
 * import CorkModal from '@ucd-lib/cork-theme/elements/cork-modal/cork-modal.js';
 *
 * @example <caption>A message with buttons</caption>
 * <cork-modal id="renew-modal" heading="Renew your books?">
 *   <p>Right Ho, Jeeves and two other books will be due in three weeks.</p>
 *   <!-- direct child buttons go in the actions slot -->
 *   <button type="button" class="btn btn--invert" data-cork-modal-close>Cancel</button>
 *   <button type="button" class="btn btn--primary" onclick="renewBooks()">Renew</button>
 * </cork-modal>
 *
 * @example <caption>A form, submitted by a button in the actions slot</caption>
 * <!-- The h2 goes in the heading slot, so the form can be labelled by it. Its h4 class sizes it like the heading attribute's title.
 *   The submit button is in the actions slot, outside the form, and joined to it by its form attribute:
 *   it's still the form's submit button, so Enter in a field submits, and required fields are checked first.
 *   Don't use <form method="dialog">: the form isn't inside the dialog (which is in the shadow DOM), so it can't close it. -->
 * <cork-modal id="suggest-modal">
 *   <h2 id="suggest-heading" class="h4">Suggest a book</h2>
 *   <form id="suggest-form" aria-labelledby="suggest-heading">
 *     <div class="field-container">
 *       <label for="suggest-title">Title</label>
 *       <input id="suggest-title" name="title" type="text" required autofocus>
 *     </div>
 *     <div class="field-container">
 *       <label for="suggest-author">Author</label>
 *       <input id="suggest-author" name="author" type="text">
 *     </div>
 *   </form>
 *   <button type="button" class="btn btn--invert" data-cork-modal-close>Cancel</button>
 *   <button type="submit" form="suggest-form" class="btn btn--primary">Suggest</button>
 * </cork-modal>
 *
 * <script>
 *   document.querySelector('#suggest-form').addEventListener('submit', e => {
 *     e.preventDefault();
 *     const values = Object.fromEntries(new FormData(e.target));
 *     // ...send the suggestion, then close
 *     document.querySelector('#suggest-modal').close({ reason: 'submit' });
 *     e.target.reset();
 *   });
 * </script>
 *
 * @example <caption>In a Lit template</caption>
 * html`
 *   <button type="button" class="btn btn--primary" @click=${() => this.confirmOpen = true}>Delete</button>
 *   <cork-modal
 *     heading="Delete this list?"
 *     ?open=${this.confirmOpen}
 *     @cork-modal-close=${() => this.confirmOpen = false}>
 *     <p>This can't be undone.</p>
 *     <button type="button" class="btn btn--invert" @click=${() => this.confirmOpen = false}>Cancel</button>
 *     <button type="button" class="btn btn--primary" @click=${this._deleteList}>Delete</button>
 *   </cork-modal>
 * `
 *
 * @example <caption>A button in the content</caption>
 * <cork-modal heading="Your list">
 *   <!-- only direct child buttons go in the actions slot, so wrapping the content keeps its buttons there -->
 *   <div>
 *     <p>Right Ho, Jeeves</p>
 *     <button type="button" class="btn btn--sm">Remove</button>
 *   </div>
 *   <button type="button" class="btn btn--primary" data-cork-modal-close>Done</button>
 * </cork-modal>
 *
 * @example <caption>Closing from a button</caption>
 * <!-- a click on an element with data-cork-modal-close closes the modal; its value is cork-modal-close's detail.reason -->
 * <cork-modal heading="Overdue">
 *   <p>Right Ho, Jeeves was due last week.</p>
 *   <button type="button" class="btn btn--invert" data-cork-modal-close="later">Later</button>
 *   <!-- only buttons go in the actions slot by themselves, so a link needs the slot attribute -->
 *   <a slot="actions" class="btn btn--primary" href="/account" data-cork-modal-close>Renew it</a>
 * </cork-modal>
 *
 * @example <caption>Brand colored buttons</caption>
 * <cork-modal heading="Pool hours">
 *   <p>The pool is open until 9pm.</p>
 *   <button type="button" class="btn btn--invert category-brand--rec-pool" data-cork-modal-close>Close</button>
 *   <button type="button" class="btn btn--primary category-brand--rec-pool">Book a lane</button>
 * </cork-modal>
 *
 * <!-- or on the modal, for all its buttons -->
 * <cork-modal class="category-brand--rec-pool" heading="Pool hours">...</cork-modal>
 *
 * @example <caption>Keeping it open</caption>
 * // e.g. while a form has unsaved changes
 * modal.addEventListener('cork-modal-close-request', e => {
 *   if ( form.dataset.changed ) e.preventDefault();
 * });
 *
 * @example <caption>Listening for open and close</caption>
 * modal.addEventListener('cork-modal-close', e => console.log('closed by', e.detail.reason));
 */
export default class CorkModal extends LitElement {

  static get properties() {
    return {
      open: { type: Boolean, reflect: true },
      heading: { type: String },
      fullWidth: { type: Boolean, attribute: 'full-width' },
      noCloseButton: { type: Boolean, attribute: 'no-close-button' },
      _hasHeadingSlot: { state: true },
      _hasActions: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.open = false;
    this.heading = '';
    this.fullWidth = false;
    this.noCloseButton = false;
    this._hasHeadingSlot = false;
    this._hasActions = false;

    // why the dialog is closing, for cork-modal-close
    this._closeReason = '';
    this._lockedScroll = false;

    this.ctl = {
      mutationObserver: new MutationObserverController(this, { childList: true }, this._assignSlots)
    };

    this.addEventListener('click', this._onClick.bind(this));
  }

  /**
   * @description Closes the dialog when a click is on, or inside, an element in it with the data-cork-modal-close attribute.
   * The attribute's value is the close reason, 'close-attribute' if it has none. Clicks in a modal nested in this one are left to it.
   * Unlike the close button, it doesn't fire cork-modal-close-request, since the author chose to close.
   * @param {MouseEvent} e - click event
   */
  _onClick(e){
    const path = e.composedPath();
    // the click belongs to the nearest modal around it
    if ( path.find(el => el instanceof CorkModal) !== this ) return;
    const trigger = path.slice(0, path.indexOf(this)).find(el => el.hasAttribute?.('data-cork-modal-close'));
    if ( trigger ) this.close({ reason: trigger.getAttribute('data-cork-modal-close') || 'close-attribute' });
  }

  /**
   * @description Callback for MutationObserverController, which also runs when the host connects. Puts the first direct child
   * h1-h6 in the heading slot, and direct child buttons in the actions slot, unless they have a slot attribute (see the slots).
   * Only adds slot attributes, so the mutations it causes don't loop.
   */
  _assignSlots(){
    const hasHeading = this.heading || this.querySelector(':scope > [slot="heading"]');
    if ( !hasHeading ) {
      const heading = [...this.querySelectorAll(':scope > :is(h1, h2, h3, h4, h5, h6)')].find(el => !el.hasAttribute('slot'));
      if ( heading ) heading.setAttribute('slot', 'heading');
    }
    for ( const button of this.querySelectorAll(':scope > button:not([slot])') ) {
      button.setAttribute('slot', 'actions');
    }
  }

  /**
   * @description The native dialog in the shadow DOM.
   * @returns {HTMLDialogElement|null}
   */
  get dialogEle(){
    return this.renderRoot?.querySelector?.('dialog') || null;
  }

  /**
   * @description Opens the dialog.
   */
  show(){
    this.open = true;
  }

  /**
   * @description Closes the dialog. The native dialog closes straight away, and open follows when it has, so nothing that sets open
   * in between (e.g. a framework re-rendering from its own state) can keep it open.
   * @param {Object} opts - Options.
   * @param {String} opts.reason - Passed on as cork-modal-close's detail.reason, e.g. 'submit'. Default: 'method'
   */
  close(opts={}){
    if ( !this.open ) return;
    this._closeReason = opts.reason || 'method';
    const dialog = this.dialogEle;
    if ( dialog?.open ) {
      dialog.close();
    } else {
      this.open = false;
    }
  }

  /**
   * @description Opens or closes the native dialog when open changes.
   * @param {Map} props - Changed properties, with their previous values.
   */
  updated(props){
    if ( !props.has('open') ) return;
    const dialog = this.dialogEle;
    if ( this.open && !dialog.open ) {
      if ( !this.isConnected ) return;
      dialog.showModal();
      this.renderRoot.querySelector('.content').scrollTop = 0;
      this._lockScroll();
      this.dispatchEvent(new CustomEvent('cork-modal-open', { bubbles: true, composed: true }));
    } else if ( !this.open && dialog.open ) {
      if ( !this._closeReason ) this._closeReason = 'method';
      dialog.close();
    }
  }

  /**
   * @description Lit lifecycle method. Closes the dialog, and restores the page's scrolling, if the element is removed while it's open.
   */
  disconnectedCallback(){
    super.disconnectedCallback();
    if ( this.dialogEle?.open ) this.dialogEle.close();
    this._unlockScroll();
  }

  /**
   * @description Asks to close, with a cancelable cork-modal-close-request event.
   * @param {String} reason - 'close-button' or 'escape'.
   * @returns {Boolean} Whether the request was allowed.
   */
  _requestClose(reason){
    const event = new CustomEvent('cork-modal-close-request', {
      detail: { reason },
      bubbles: true,
      composed: true,
      cancelable: true
    });
    return this.dispatchEvent(event);
  }

  /**
   * @description Closes the dialog from its close button, unless cork-modal-close-request is prevented.
   */
  _onCloseButtonClick(){
    if ( this._requestClose('close-button') ) this.close({ reason: 'close-button' });
  }

  /**
   * @description Handles the Escape key (the dialog's cancel event): keeps the dialog open if cork-modal-close-request is prevented.
   * Otherwise the browser closes it.
   * @param {Event} e - The dialog's cancel event.
   */
  _onCancel(e){
    if ( !this._requestClose('escape') ) {
      e.preventDefault();
      return;
    }
    this._closeReason = 'escape';
  }

  /**
   * @description Syncs open after the native dialog closes, restores the page's scrolling, and fires cork-modal-close.
   */
  _onDialogClose(){
    const reason = this._closeReason || 'method';
    this._closeReason = '';
    this.open = false;
    this._unlockScroll();
    this.dispatchEvent(new CustomEvent('cork-modal-close', {
      detail: { reason },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Turns off the page's scrolling, remembering its overflow style for when the last open modal closes.
   */
  _lockScroll(){
    if ( this._lockedScroll ) return;
    this._lockedScroll = true;
    if ( openCount === 0 ) {
      pageOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
    }
    openCount++;
  }

  /**
   * @description Restores the page's scrolling, once no modal is open.
   */
  _unlockScroll(){
    if ( !this._lockedScroll ) return;
    this._lockedScroll = false;
    openCount = Math.max(0, openCount - 1);
    if ( openCount === 0 ) document.documentElement.style.overflow = pageOverflow;
  }

  /**
   * @description Notes whether the heading slot has content, which shows the header and names the dialog.
   * @param {Event} e - slotchange event
   */
  _onHeadingSlotChange(e){
    this._hasHeadingSlot = e.target.assignedNodes().some(node => node.nodeType === Node.ELEMENT_NODE || node.textContent.trim());
  }

  /**
   * @description Notes whether the actions slot has buttons, which shows the footer.
   * @param {Event} e - slotchange event
   */
  _onActionsSlotChange(e){
    this._hasActions = e.target.assignedElements().length > 0;
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-modal'
   */
  static define(tagName='cork-modal'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
