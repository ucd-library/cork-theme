import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import flipFactCss from '@ucd-lib/cork-theme/styles/js/4_component/_flip-fact.css.js';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root */
    *, ::before, ::after {
      box-sizing: inherit;
    }

    /* Each kind of icon is sized from the font size campus's icon classes set:
    Font Awesome inherits it, cork-icon reads --cork-icon-size, and ucdlib-icon is sized directly */
    .icon {
      display: flex;
      justify-content: center;
      line-height: 1;
      --cork-icon-size: 1em;
    }
    ::slotted(ucdlib-icon) {
      width: 1em;
      height: 1em;
    }

    /* The flip button. Campus's flipper is a decoration masked to its icon, which would also mask a focus outline,
    so the button holds the flipper and takes the outline. The outline is the color of the face's text */
    .flip-fact__button {
      position: absolute;
      z-index: 3;
      right: .75rem;
      bottom: .75rem;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
      --flip-fact-focus-color: var(--category-brand, var(--ucd-blue-80));
    }
    .flip-fact--flipped .flip-fact__button {
      --flip-fact-focus-color: var(--category-brand, var(--white));
    }
    .flip-fact__button:focus-visible {
      outline: 2px solid var(--flip-fact-focus-color);
      outline-offset: 2px;
    }
    .flip-fact__button .flip-fact__flipper {
      position: static;
      display: block;
    }
    /* Campus colors the flipper with --category-brand-contrast-color, which a category brand class also makes both faces' background,
    so it disappears. With a brand, it takes the brand color, the faces' text color. Without one, campus's colors are kept */
    .flip-fact__flipper {
      background-color: var(--category-brand, var(--ucd-blue-80));
    }
    .flip-fact--flipped .flip-fact__flipper {
      background-color: var(--category-brand, var(--ucd-blue-40));
    }

    .flip-fact__button-label {
      position: absolute;
      clip: rect(1px, 1px, 1px, 1px);
      overflow: hidden;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }

    /* Content slots that only set properties */
    .text-slots {
      display: none;
    }
  `;

  return [
    flipFactCss,
    elementStyles
  ];
}

export function render() {
  const iconColor = !this.plainIcon;
  return html`
    <div class=${classMap({'flip-fact': true, 'flip-fact--flipped': this.flipped})}>
      <div class="flip-fact__face flip-fact__front" ?inert=${this.flipped}>
        <div part="icon" class=${classMap({'icon': true, 'flip-fact__icon--large': true, 'flip-fact__icon--color': iconColor})}>
          <slot name="icon"></slot>
        </div>
        ${this.stat ? html`<div part="stat" class="flip-fact__title">${this.stat}</div>` : ''}
        ${this.label ? html`<div part="label" class="flip-fact__subtitle">${this.label}</div>` : ''}
      </div>
      <div id="back" class="flip-fact__face flip-fact__back" ?inert=${!this.flipped}>
        <div part="back-label" class="flip-fact__subtitle flip-fact__subtitle--light flip-fact__subtitle--narrow">
          <span class=${classMap({'icon': true, 'flip-fact__icon': true, 'flip-fact__icon--color': iconColor})}>
            <slot name="back-icon"></slot>
          </span>
          ${this.backLabel ? html`<div>${this.backLabel}</div>` : ''}
        </div>
        <div part="body" class="flip-fact__body">
          <slot></slot>
        </div>
      </div>
      <button
        part="button"
        type="button"
        class="flip-fact__button"
        aria-expanded=${String(this.flipped)}
        aria-controls="back"
      ><span class="flip-fact__flipper"></span><span class="flip-fact__button-label">${this._buttonName}</span></button>
      <div class="text-slots">
        <slot name="stat"></slot>
        <slot name="label"></slot>
        <slot name="back-label"></slot>
      </div>
    </div>
  `;
}
