import { html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import brandTextboxCss from '@ucd-lib/cork-theme/styles/js/4_component/_brand-textbox.css.js';

export function styles() {
  const elementStyles = css`
    /* Without a brand class, campus's box is blue with white text, but leaves --category-brand-contrast-color unset,
    so content that falls back to blue for it (e.g. a blockquote) is invisible. A brand class on the host overrides this */
    :host {
      display: block;
      --category-brand-contrast-color: var(--white);
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root.
    The closed bar's height includes its padding */
    *, ::before, ::after {
      box-sizing: inherit;
    }

    .brand-textbox__button {
      cursor: pointer;
    }
    /* Campus's icons, with empty alt text, so the glyph isn't read as part of the button's name */
    .brand-textbox__button::before {
      content: "\\f00d" / "";
    }
    .brand-textbox--closed .brand-textbox__button::before {
      content: "\\f078" / "";
    }
    .brand-textbox__button:focus-visible {
      outline: 2px solid var(--category-brand-bg-text, var(--white));
      outline-offset: 2px;
    }

    /* The button's name for screen readers. Campus pushes its text below the icon instead,
    which a long button-label could still show through */
    .brand-textbox__label {
      position: absolute;
      clip: rect(1px, 1px, 1px, 1px);
      overflow: hidden;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }
  `;

  return [
    brandTextboxCss,
    elementStyles
  ];
}

export function render() {
  const closed = this.collapsible && this.collapsed;
  const classes = {
    'brand-textbox': true,
    'brand-textbox--collapsible': this.collapsible,
    'brand-textbox--closed': closed
  };
  return html`
    <section class=${classMap(classes)}>
      ${this.collapsible ? html`
        <button
          type="button"
          class="brand-textbox__button"
          aria-expanded=${String(!closed)}
          aria-controls="content"
          @click=${this._onButtonClick}
        ><span class="brand-textbox__label">${this.buttonLabel}</span></button>
      ` : ''}
      <div id="content" class="brand-textbox__content">
        <slot></slot>
      </div>
    </section>
  `;
}
