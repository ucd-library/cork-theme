import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
      --cork-modal-backdrop: rgb(0 0 0 / 50%);
      --cork-modal-max-width: 50rem;
      --cork-modal-border-radius: 1rem;
      --cork-modal-divider: var(--black-10, #e5e5e5);
    }
    [hidden] {
      display: none !important;
    }

    /* The browser centers a modal dialog, and puts it in the top layer, above everything else on the page.
    The header and footer keep their height, and only the content scrolls, so they stay in view */
    dialog {
      box-sizing: border-box;
      width: 95%;
      max-width: var(--cork-modal-max-width);
      max-height: calc(100dvh - 2rem);
      padding: 0;
      border: 0;
      border-radius: var(--cork-modal-border-radius);
      background-color: var(--white, #fff);
      color: var(--black-80, #333);
      opacity: 0;
      transition: opacity 0.3s ease-out, overlay 0.3s ease-out allow-discrete, display 0.3s ease-out allow-discrete;
    }
    dialog[open] {
      display: flex;
      flex-direction: column;
      opacity: 1;
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
      }
    }
    dialog::backdrop {
      background-color: var(--cork-modal-backdrop);
      opacity: 0;
      transition: opacity 0.3s ease-out, overlay 0.3s ease-out allow-discrete, display 0.3s ease-out allow-discrete;
    }
    dialog[open]::backdrop {
      opacity: 1;
    }
    @starting-style {
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      dialog, dialog::backdrop {
        transition: none;
      }
    }
    @media (min-width: 768px) {
      dialog {
        width: 75%;
      }
    }
    @media (min-width: 992px) {
      dialog {
        width: auto;
        min-width: 30rem;
      }
    }
    dialog.full-width {
      width: 95%;
      max-width: none;
    }

    .header {
      display: flex;
      flex: none;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem;
      border-bottom: 1px solid var(--cork-modal-divider);
    }
    .heading {
      color: var(--ucd-blue, #022851);
      font-size: 1.2rem;
      font-weight: 700;
      line-height: 1.2;
    }
    .heading ::slotted(*) {
      margin: 0;
    }
    .close {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      margin: -0.25rem -0.25rem -0.25rem auto;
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
      width: 1.25rem;
      height: 1.25rem;
      fill: currentColor;
    }

    .content {
      flex: 1 1 auto;
      min-height: 0;
      padding: 1rem 1.5rem;
      overflow-y: auto;
    }

    /* The slot doesn't make a box, so the slotted buttons are the flex items */
    .footer {
      display: flex;
      flex: none;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 0.5rem;
      padding: 1rem;
      border-top: 1px solid var(--cork-modal-divider);
    }
  `;

  return [elementStyles];
}

export function render() {
  const hasHeading = !!this.heading || this._hasHeadingSlot;
  return html`
    <dialog
      part="dialog"
      class=${classMap({ 'full-width': this.fullWidth })}
      aria-labelledby=${ifDefined(hasHeading ? 'heading' : undefined)}
      @cancel=${this._onCancel}
      @close=${this._onDialogClose}>
      <div class="header" part="header" ?hidden=${!hasHeading && this.noCloseButton}>
        <div class="heading" id="heading" part="heading">
          <slot name="heading" @slotchange=${this._onHeadingSlotChange}>${this.heading}</slot>
        </div>
        ${this.noCloseButton ? '' : html`
          <button class="close" part="close-button" type="button" aria-label="Close" @click=${this._onCloseButtonClick}>
            <svg viewBox="0 0 384 512" aria-hidden="true" focusable="false">
              <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
            </svg>
          </button>
        `}
      </div>
      <div class="content" part="content">
        <slot></slot>
      </div>
      <div class="footer" part="footer" ?hidden=${!this._hasActions}>
        <slot name="actions" @slotchange=${this._onActionsSlotChange}></slot>
      </div>
    </dialog>
  `;
}
