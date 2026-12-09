import { LitElement } from 'lit';
import { render, styles } from "./cork-toast.tpl.js";

import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';
import { ICON_SELECTOR, assignSlot } from '@ucd-lib/cork-theme/utils/slots';

/**
 * @description A toast: a short message that appears at the bottom of the window (left, center or right), and hides itself after a few seconds.
 * It's a popover in the browser's top layer, so it shows above everything on the page.
 *
 * Screen readers announce its text when it shows, through a live region that's always on the page: politely, or straight away
 * for errors (and the alert attribute). Its timer pauses while the pointer is over it or focus is in it, so there's time to read it
 * and reach a link in it.
 *
 * While a modal dialog (e.g. cork-modal) is open, the browser makes everything outside it inert, including the toast: it still
 * shows above the modal, but its link and close button can't be used, and screen readers aren't told. 
 * So it's best practice to show a toast after closing the modal.
 *
 * For an app-wide queue of toasts, shown one after another, use cork-app-utils' cork-app-toast, which is built on this element.
 * @property {Boolean} open - Whether the toast is showing. Setting it shows or hides it. Attribute: open (reflected).
 * @property {String} type - 'basic' (the default, with no icon), 'success' (a green check) or 'error' (a red exclamation, announced
 * straight away). Attribute: type.
 * @property {String} color - A brand color name for the icon, e.g. 'redwood', which uses var(--redwood). Overrides the type's color.
 * Attribute: color.
 * @property {Boolean} alert - Makes screen readers announce the toast straight away, interrupting them, as errors are. Attribute: alert.
 * @property {String} position - Where it appears: 'bottom-left' (the default), 'bottom-center' or 'bottom-right'.
 * Attribute: position (reflected).
 * @property {Number} duration - Milliseconds before the toast hides itself. 0 keeps it until it's closed. Default: 5000.
 * Attribute: duration.
 * @property {Boolean} noCloseButton - Hides the close button. Attribute: no-close-button.
 * @slot - The message, e.g. text and a link. A direct child link is shown on its own line, under the text.
 * @slot icon - An icon, instead of the type's. A direct child cork-icon, ucdlib-icon, Font Awesome icon (e.g. <i class="fa-solid fa-book"></i>)
 * or svg is put here automatically, unless it has a slot attribute or another element has this slot.
 * @event cork-toast-open - Fired when the toast shows. Bubbles and is composed.
 * @event cork-toast-close - Fired when the toast hides. detail.reason: 'timeout', 'close-button', or the reason given to hide(),
 * 'method' by default (including when open is set to false). Bubbles and is composed.
 * @cssprop --cork-toast-background - The toast's background. Default: var(--ucd-blue-40)
 * @cssprop --cork-toast-max-width - The widest the toast grows. Default: 600px
 * @cssprop --cork-toast-offset - The distance from the bottom of the window, and from its left or right side. Default: 2rem
 * @cssprop --cork-toast-transition-duration - How long it takes to slide in and out. Default: 300ms
 * @cssprop --cork-toast-icon-color - The icon's color. Default: the type's color
 * @csspart toast - The toast.
 * @csspart icon - The icon.
 * @csspart message - Around the message.
 * @csspart close-button - The close button.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-toast';
 *
 * // or the class only, without registering the element:
 * import CorkToast from '@ucd-lib/cork-theme/elements/cork-toast/cork-toast.js';
 *
 * @example <caption>A message</caption>
 * <cork-toast id="saved-toast" type="success">Right Ho, Jeeves was added to your list.</cork-toast>
 *
 * <script>
 *   document.querySelector('#saved-toast').show();
 * </script>
 *
 * @example <caption>With a call-to-action link, kept until it's closed</caption>
 * <cork-toast type="error" duration="0">
 *   Right Ho, Jeeves couldn't be renewed.
 *   <a href="/account/holds">See your holds</a>
 * </cork-toast>
 *
 * @example <caption>A custom icon and color</caption>
 * <!-- a direct child cork-icon, ucdlib-icon, Font Awesome icon or svg goes in the icon slot -->
 * <cork-toast color="redwood">
 *   <cork-icon icon="fas.book"></cork-icon>
 *   Right Ho, Jeeves is due tomorrow.
 * </cork-toast>
 *
 * @example <caption>Bottom center</caption>
 * <cork-toast position="bottom-center">Right Ho, Jeeves is on its way to the library.</cork-toast>
 *
 * @example <caption>Waiting for it to close</caption>
 * // show() resolves when the toast hides, with the reason
 * const reason = await toast.show();
 *
 * @example <caption>In a Lit template</caption>
 * html`
 *   <cork-toast type="success" ?open=${this.saved} @cork-toast-close=${() => this.saved = false}>
 *     Your list was saved.
 *   </cork-toast>
 * `
 */
export default class CorkToast extends LitElement {

  static get properties() {
    return {
      open: { type: Boolean, reflect: true },
      type: { type: String, reflect: true },
      position: { type: String, reflect: true },
      color: { type: String },
      alert: { type: Boolean },
      duration: { type: Number },
      noCloseButton: { type: Boolean, attribute: 'no-close-button' },
      _announcement: { state: true },
      _hasIconSlot: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.open = false;
    this.type = 'basic';
    this.position = 'bottom-left';
    this.color = '';
    this.alert = false;
    this.duration = 5000;
    this.noCloseButton = false;
    this._announcement = '';
    this._hasIconSlot = false;

    this._closeReason = '';
    this._timer = null;
    this._remaining = 0;
    this._timerStart = 0;
    this._closed = null;
    this._resolveClosed = null;

    this.ctl = {
      mutationObserver: new MutationObserverController(this, { childList: true }, this._assignSlots)
    };
  }

  /**
   * @description Callback for MutationObserverController, which also runs when the host connects. Puts the first direct child
   * icon or svg in the icon slot (see the slot).
   */
  _assignSlots(){
    assignSlot(this, `${ICON_SELECTOR}, svg`, 'icon');
  }

  /**
   * @description The popover in the shadow DOM.
   * @returns {HTMLElement|null}
   */
  get toastEle(){
    return this.renderRoot?.querySelector?.('.toast') || null;
  }

  /**
   * @description Whether the live region announces straight away: with alert, or for the error type.
   * @returns {Boolean}
   */
  get _isAlert(){
    return this.alert || this.type === 'error';
  }

  /**
   * @description Shows the toast.
   * @returns {Promise<String>} Resolves when the toast hides, with the reason (see cork-toast-close).
   */
  show(){
    if ( !this._closed ) this._closed = new Promise(resolve => this._resolveClosed = resolve);
    this.open = true;
    return this._closed;
  }

  /**
   * @description Hides the toast. The popover hides straight away, and open follows, so nothing that sets open in between can keep it open.
   * @param {Object} opts - Options.
   * @param {String} opts.reason - Passed on as cork-toast-close's detail.reason. Default: 'method'
   */
  hide(opts={}){
    if ( !this.open ) return;
    this._closeReason = opts.reason || 'method';
    if ( this.toastEle?.matches(':popover-open') ) this.toastEle.hidePopover();
    this._onHidden();
  }

  /**
   * @description Shows or hides the popover when open changes.
   * @param {Map} props - Changed properties, with their previous values.
   */
  updated(props){
    if ( !props.has('open') ) return;
    const toast = this.toastEle;
    const showing = toast.matches(':popover-open');
    if ( this.open && !showing ) {
      if ( !this.isConnected ) return;
      if ( !this._closed ) this._closed = new Promise(resolve => this._resolveClosed = resolve);
      toast.showPopover();
      this._announce();
      this._startTimer(this.duration);
      this.dispatchEvent(new CustomEvent('cork-toast-open', { bubbles: true, composed: true }));
    } else if ( !this.open && showing ) {
      if ( !this._closeReason ) this._closeReason = 'method';
      toast.hidePopover();
      this._onHidden();
    }
  }

  /**
   * @description Lit lifecycle method. Stops the timer if the element is removed.
   */
  disconnectedCallback(){
    super.disconnectedCallback();
    this._stopTimer();
  }

  /**
   * @description Tidies up once the popover has hidden: stops the timer, clears the live region, syncs open,
   * fires cork-toast-close, and resolves show()'s promise.
   */
  _onHidden(){
    if ( !this._closeReason ) return;
    const reason = this._closeReason;
    this._closeReason = '';
    this._stopTimer();
    this._announcement = '';
    this.open = false;
    this.dispatchEvent(new CustomEvent('cork-toast-close', {
      detail: { reason },
      bubbles: true,
      composed: true
    }));
    const resolve = this._resolveClosed;
    this._closed = null;
    this._resolveClosed = null;
    if ( resolve ) resolve(reason);
  }

  /**
   * @description Puts the message's text in the live region. It's cleared first, and set a moment later, so the same text twice in a
   * row is still announced.
   */
  _announce(){
    this._announcement = '';
    const text = this.textContent.replace(/\s+/g, ' ').trim();
    setTimeout(() => {
      if ( this.open ) this._announcement = text;
    }, 100);
  }

  /**
   * @description Starts the timer that hides the toast. Does nothing for a duration of 0.
   * @param {Number} ms - Milliseconds until it hides.
   */
  _startTimer(ms){
    this._stopTimer();
    if ( !(ms > 0) ) return;
    this._remaining = ms;
    this._timerStart = Date.now();
    this._timer = setTimeout(() => this.hide({ reason: 'timeout' }), ms);
  }

  /**
   * @description Stops the timer.
   */
  _stopTimer(){
    clearTimeout(this._timer);
    this._timer = null;
  }

  /**
   * @description Pauses the timer while the pointer is over the toast, or focus is in it, keeping the time left.
   */
  _pause(){
    if ( !this._timer ) return;
    this._stopTimer();
    this._remaining = Math.max(0, this._remaining - (Date.now() - this._timerStart));
  }

  /**
   * @description Restarts the timer with the time left, once the pointer has left and focus isn't in the toast.
   */
  _resume(){
    if ( this.matches(':focus-within') ) return;
    if ( !this.open || !(this.duration > 0) ) return;
    // give at least a second, so it doesn't vanish the moment the pointer leaves
    this._startTimer(Math.max(this._remaining, 1000));
  }

  /**
   * @description Resumes the timer when focus leaves the toast, unless it moved to something else in it.
   * @param {FocusEvent} e - focusout event
   */
  _onFocusOut(e){
    if ( e.relatedTarget && (this.contains(e.relatedTarget) || this.renderRoot.contains(e.relatedTarget)) ) return;
    if ( this.toastEle?.matches(':hover') ) return;
    this._resume();
  }

  /**
   * @description Hides the toast from its close button.
   */
  _onCloseButtonClick(){
    this.hide({ reason: 'close-button' });
  }

  /**
   * @description Notes whether the icon slot has content, which replaces the type's icon.
   * @param {Event} e - slotchange event
   */
  _onIconSlotChange(e){
    this._hasIconSlot = e.target.assignedElements().length > 0;
  }

  /**
   * @description Updates the live region if the message changes while the toast is showing.
   */
  _onMessageSlotChange(){
    if ( this.open ) this._announce();
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-toast'
   */
  static define(tagName='cork-toast'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
