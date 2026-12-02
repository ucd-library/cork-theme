import { html, css } from 'lit';

import percentageCounterCss from '@ucd-lib/cork-theme/styles/js/4_component/_percentage-counter.css.js';

// Campus's ring: a circle of circumference 100 in a 36x36 viewBox, starting at the top, so a dash of N is N%
const RING_PATH = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831';

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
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
  `;

  return [
    percentageCounterCss,
    elementStyles
  ];
}

export function render() {
  const value = this._value;
  return html`
    <div class="percentage-counter">
      <svg viewBox="0 0 36 36" class="percentage-counter__circle" aria-hidden="true">
        <path class="percentage-counter__circle-back" d=${RING_PATH} />
        <path class="percentage-counter__circle-line" style="stroke-dasharray: ${value} 100" d=${RING_PATH} />
        <text x="18" y="21.75" class="percentage-counter__percent">${Math.round(value)}%</text>
      </svg>
      <div class="percentage-counter__title">
        <span class="visually-hidden">${`${Math.round(this._target)}%`}</span>
        <slot></slot>
      </div>
    </div>
  `;
}
