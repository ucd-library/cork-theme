import { html, svg, css } from 'lit';
import { live } from 'lit/directives/live.js';
import { styleMap } from 'lit/directives/style-map.js';

import formsCss from '@ucd-lib/cork-theme/styles/js/1_base_html/_forms.css.js';
import webAwesomeTokensCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_web-awesome-tokens.css.js';

// The histogram's height, in px
export const HISTOGRAM_HEIGHT = 100;

export function styles() {
  const elementStyles = css`
    :host {
      display: block;
      --cork-range-slider-light: var(--ucd-blue-50, #cce0f3);
      --cork-range-slider-medium: var(--ucd-blue-70, #73abdd);
      --cork-range-slider-dark: var(--ucd-blue-80, #13639e);
    }

    /* Campus's border-box sizing reaches elements through inherit, which stops at the shadow root */
    *, ::before, ::after {
      box-sizing: inherit;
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

    .histogram {
      display: block;
      width: 100%;
      height: ${HISTOGRAM_HEIGHT}px;
    }
    .bar--out {
      fill: var(--cork-range-slider-light);
    }
    .bar--partial {
      fill: var(--cork-range-slider-medium);
    }
    .bar--in {
      fill: var(--cork-range-slider-dark);
    }

    /* Each stat has an equal slot across the element's width, under its bar. The slider is inset by half a slot on each side,
    so a value is at the middle of its slot. The thumbs are then moved half a slot outward (--half-slot), so the min thumb sits on the
    left edge of its stat's slot, and the max thumb on the right edge, and the selected part of the line runs between them */
    .slider {
      position: relative;
      padding-top: 8px;
    }
    /* The whole line, drawn here, since the slider's own track is inset */
    .slider__line {
      position: absolute;
      top: 13px;
      right: 0;
      left: 0;
      height: 3px;
      background-color: var(--cork-range-slider-light);
    }
    wa-slider {
      display: block;
      margin: 0 var(--slider-inset, 0);
      --track-size: 3px;
      --thumb-width: 15px;
      --thumb-height: 15px;
    }
    wa-slider::part(label) {
      position: absolute !important;
      clip: rect(1px, 1px, 1px, 1px);
      overflow: hidden;
      width: 1px;
      height: 1px;
      padding: 0;
      border: 0;
      white-space: nowrap;
    }
    wa-slider::part(slider) {
      margin: 0;
    }
    /* A thin line, with a taller transparent border to make it easier to press */
    wa-slider::part(track) {
      box-sizing: content-box;
      border-block: 5px solid transparent;
      border-radius: 0;
      background-color: transparent;
      cursor: pointer;
    }
    wa-slider::part(indicator) {
      margin-inline: calc(-1 * var(--half-slot, 0px));
      background-color: var(--cork-range-slider-dark);
    }
    wa-slider::part(thumb-min) {
      translate: calc(-1 * var(--half-slot, 0px)) 0;
    }
    wa-slider::part(thumb-max) {
      translate: var(--half-slot, 0px) 0;
    }
    wa-slider::part(thumb) {
      border: 0;
      background-color: var(--cork-range-slider-dark);
      transition: transform 150ms linear;
    }
    /* The thumb being dragged grows */
    wa-slider:state(dragging)[data-moving="min"]::part(thumb-min),
    wa-slider:state(dragging)[data-moving="max"]::part(thumb-max) {
      transform: scale(1.6667);
    }

    .labels {
      display: flex;
      justify-content: space-between;
      padding-top: 8px;
      color: var(--black-60, #666);
      font-size: .92rem;
    }

    .inputs {
      display: flex;
      align-items: center;
      padding: 1rem 0 .5rem;
    }
    .inputs .field-container {
      margin: 0 .5rem;
    }
    .inputs .field-container:first-child {
      margin-left: 0;
    }
    .inputs input {
      width: 6rem;
      height: 61px;
      padding: 0 1rem;
      border: 0;
      box-shadow: none;
      background: transparent;
      color: var(--ucd-blue-80, #13639e);
      font-size: inherit;
      text-align: center;
      appearance: textfield;
    }
    .inputs input::-webkit-inner-spin-button,
    .inputs input::-webkit-outer-spin-button {
      appearance: none;
      margin: 0;
    }

    .unknown {
      display: flex;
      align-items: center;
      padding-top: .5rem;
    }
    .unknown input {
      width: 1rem;
      height: 1rem;
      margin: 0;
    }
    .unknown label {
      padding: 0 0 0 5px;
      color: inherit;
      font-weight: normal;
    }
  `;

  return [
    formsCss,
    webAwesomeTokensCss,
    elementStyles
  ];
}

export function render() {
  const rangeMin = this._rangeMin;
  const rangeMax = this._rangeMax;
  const selectedMin = this._selectedMin;
  const selectedMax = this._selectedMax;
  const showHistogram = this._showHistogram;
  const slots = rangeMax - rangeMin + 1;

  return html`
    ${showHistogram ? html`
      <svg class="histogram" aria-hidden="true" viewBox="0 0 ${this._width || 1} ${HISTOGRAM_HEIGHT}" preserveAspectRatio="none">
        ${this._bars.map(bar => svg`
          <rect class="bar bar--${bar.selection}" x=${bar.x} y=${HISTOGRAM_HEIGHT - bar.height} width=${bar.width} height=${bar.height}></rect>
        `)}
      </svg>
    ` : ''}

    <div class="slider">
      <div class="slider__line"></div>
      <wa-slider
        range
        min=${rangeMin}
        max=${rangeMax}
        step="1"
        .minValue=${selectedMin}
        .maxValue=${selectedMax}
        label=${this.label}
        data-moving=${this._moving}
        style=${styleMap({ '--slider-inset': `calc(50% / ${slots})`, '--half-slot': `${(this._width || 0) / slots / 2}px` })}
        @pointerdown=${this._onSliderPointerDown}
        @input=${this._onSliderInput}
        @change=${this._onSliderChange}>
      </wa-slider>
    </div>

    ${this.hideSliderLabels ? '' : html`
      <div class="labels" aria-hidden="true">
        <span>${rangeMin}</span>
        <span>${rangeMax}</span>
      </div>
    `}

    <div class="inputs">
      <div class="field-container">
        <label class="visually-hidden" for="min-input">${this.label} minimum</label>
        <input id="min-input" type="number" data-end="min" step="1"
          min=${rangeMin} max=${selectedMax} .value=${live(String(selectedMin))} @change=${this._onInputChange}>
      </div>
      <span aria-hidden="true">-</span>
      <div class="field-container">
        <label class="visually-hidden" for="max-input">${this.label} maximum</label>
        <input id="max-input" type="number" data-end="max" step="1"
          min=${selectedMin} max=${rangeMax} .value=${live(String(selectedMax))} @change=${this._onInputChange}>
      </div>
    </div>

    ${this.hideUnknown ? '' : html`
      <div class="unknown">
        <input type="checkbox" id="unknown" .checked=${live(!this.excludeUnknown)} @change=${this._onUnknownChange}>
        <label for="unknown">${this.unknownLabel}</label>
      </div>
    `}
  `;
}
