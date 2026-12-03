import { html, css } from 'lit';
import { live } from 'lit/directives/live.js';

import formsCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_forms.css.js';
import waSelectCss from '@ucd-lib/cork-theme/styles/js/4_component/_wa-select.css.js';
import webAwesomeTokensCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_web-awesome-tokens.css.js';

export function styles() {
  const elementStyles = css`
    /* No asterisk after the menu's hidden label when required: the label gives the menu its name, so screen readers would read "star".
    They announce required from the control itself */
    :host {
      display: block;
      --wa-form-control-required-content: "";
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root */
    *, ::before, ::after {
      box-sizing: inherit;
    }

    /* The menu's own label gives it its name for screen readers, from the page's label for the select,
    which is what's shown. So it's only visually hidden */
    wa-select::part(form-control-label) {
      position: absolute !important;
      clip: rect(1px, 1px, 1px, 1px);
      overflow: hidden;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }
    wa-select::part(form-control) {
      margin: 0;
    }

    /* Option group headings, as in campus's markup */
    small {
      display: block;
      padding: var(--wa-space-xs) var(--wa-space-s) var(--wa-space-2xs);
      color: var(--wa-color-text-quiet);
      font-size: var(--wa-font-size-s);
      font-weight: 700;
    }
  `;

  return [
    webAwesomeTokensCss,
    formsCss,
    waSelectCss,
    elementStyles
  ];
}

export function render() {
  const { multiple, disabled, required, emptyText } = this._selectState;
  const renderOption = (option, groupDisabled) => html`
    <wa-option value=${option.key} ?disabled=${option.disabled || groupDisabled}>${option.text}</wa-option>`;
  return html`
    <wa-select
      label=${this._label}
      placeholder=${this.placeholder || emptyText}
      max-options-visible=${this.maxOptionsVisible}
      ?multiple=${multiple}
      ?disabled=${disabled}
      ?required=${required}
      ?with-clear=${this.withClear}
      .value=${live(this._getMenuValue())}
      @change=${this._onMenuChange}
      @input=${this._onMenuInput}>
      ${this._items.map((item, i) => item.group === undefined ? renderOption(item) : html`
        ${i > 0 ? html`<wa-divider></wa-divider>` : ''}
        ${item.group ? html`<small>${item.group}</small>` : ''}
        ${item.options.map(option => renderOption(option, item.disabled))}
      `)}
    </wa-select>
    <slot hidden></slot>
  `;
}
