import { html, svg, css } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';

// Font Awesome's check and circle-exclamation, for the success and error types
const ICONS = {
  success: { viewBox: '0 0 448 512', path: 'M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z' },
  error: { viewBox: '0 0 512 512', path: 'M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z' }
};

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
      --cork-toast-background: var(--ucd-blue-40, #dbeaf7);
      --cork-toast-max-width: 600px;
      --cork-toast-offset: 2rem;
      --cork-toast-transition-duration: 300ms;
      --cork-toast-icon-color: currentColor;
    }
    :host([type="success"]) {
      --cork-toast-icon-color: var(--quad, #3dae2b);
    }
    :host([type="error"]) {
      --cork-toast-icon-color: var(--double-decker, #c10230);
    }
    [hidden] {
      display: none !important;
    }
    .visually-hidden {
      position: absolute !important;
      clip: rect(1px, 1px, 1px, 1px);
      overflow: hidden;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }

    /* A manual popover, in the browser's top layer, so it shows above everything, including an open modal.
    The browser centers popovers, so it's moved to the bottom left */
    .toast {
      position: fixed;
      inset: auto auto var(--cork-toast-offset) var(--cork-toast-offset);
      box-sizing: border-box;
      width: fit-content;
      max-width: min(var(--cork-toast-max-width), calc(100vw - 2 * var(--cork-toast-offset)));
      margin: 0;
      padding: 1rem 1.5rem;
      overflow: visible;
      border: 0;
      border-radius: 5rem;
      background-color: var(--cork-toast-background);
      box-shadow: 0 3px 8px 0 rgb(0 0 0 / 20%);
      color: var(--black-80, #333);
      font-size: 1rem;
      opacity: 0;
      translate: 0 1rem;
      transition: opacity var(--cork-toast-transition-duration) ease-in-out, translate var(--cork-toast-transition-duration) ease-in-out,
        overlay var(--cork-toast-transition-duration) allow-discrete, display var(--cork-toast-transition-duration) allow-discrete;
    }
    :host([position="bottom-right"]) .toast {
      inset: auto var(--cork-toast-offset) var(--cork-toast-offset) auto;
    }
    /* fit-content width between 0 and 0, with auto margins, centers it, leaving translate free for the slide */
    :host([position="bottom-center"]) .toast {
      inset: auto 0 var(--cork-toast-offset) 0;
      margin: 0 auto;
    }
    .toast:popover-open {
      opacity: 1;
      translate: 0 0;
    }
    @starting-style {
      .toast:popover-open {
        opacity: 0;
        translate: 0 1rem;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .toast {
        transition: none;
      }
    }

    .row {
      display: flex;
      align-items: center;
      gap: .5rem;
    }
    .icon {
      display: flex;
      flex: none;
      align-self: flex-start;
      align-items: center;
      height: 1.5em;
      color: var(--cork-toast-icon-color);
    }
    .icon svg {
      width: 1em;
      height: 1em;
      fill: currentColor;
    }
    .message {
      flex: 1 1 auto;
      min-width: 0;
    }
    .message ::slotted(a) {
      display: block;
      font-size: .875rem;
    }
    .close {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 1.75rem;
      height: 1.75rem;
      margin: -0.25rem -0.75rem -0.25rem 0.25rem;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: none;
      color: var(--black-60, #666);
      cursor: pointer;
    }
    .close:hover {
      color: var(--ucd-blue, #022851);
    }
    .close:focus-visible {
      outline: 2px solid var(--ucd-blue, #022851);
      outline-offset: 2px;
    }
    .close svg {
      width: 1rem;
      height: 1rem;
      fill: currentColor;
    }
  `;

  return [elementStyles];
}

export function render() {
  const icon = ICONS[this.type];
  const hasIcon = this._hasIconSlot || !!icon;
  const iconStyle = this.color ? { '--cork-toast-icon-color': `var(--${this.color})` } : {};
  return html`
    <div class="visually-hidden" role=${this._isAlert ? 'alert' : 'status'}>${this._announcement}</div>
    <div
      class="toast"
      part="toast"
      popover="manual"
      @mouseenter=${this._pause}
      @mouseleave=${this._resume}
      @focusin=${this._pause}
      @focusout=${this._onFocusOut}>
      <div class="row">
        <span class="icon" part="icon" style=${styleMap(iconStyle)} ?hidden=${!hasIcon}>
          <slot name="icon" @slotchange=${this._onIconSlotChange}>
            ${icon ? svg`<svg viewBox=${icon.viewBox} aria-hidden="true" focusable="false"><path d=${icon.path}/></svg>` : ''}
          </slot>
        </span>
        <div class="message" part="message">
          <slot @slotchange=${this._onMessageSlotChange}></slot>
        </div>
        ${this.noCloseButton ? '' : html`
          <button class="close" part="close-button" type="button" aria-label="Close" @click=${this._onCloseButtonClick}>
            <svg viewBox="0 0 384 512" aria-hidden="true" focusable="false">
              <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
            </svg>
          </button>
        `}
      </div>
    </div>
  `;
}
