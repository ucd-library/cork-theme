import { LitElement } from 'lit';
import { render, styles, HISTOGRAM_HEIGHT } from "./cork-range-slider.tpl.js";

import '@awesome.me/webawesome/dist/components/slider/slider.js';

import { ScriptPropsController } from '@ucd-lib/cork-theme/utils/controllers';

// Histogram bars: the narrowest a bar can be, and the gap between them, in px. Each bar is centered in its stats' space
const MIN_BAR_WIDTH = 6;
const BAR_GAP = 2;

// Space above the histogram's tallest bar, in px
const BAR_TOP_SPACE = 20;

// With fewer stats than this, the histogram is hidden, unless noAutoHideHistogram is set
const AUTO_HIDE_BELOW = 5;

/**
 * @description An accessible range slider for choosing a span of numbers, such as years, with a histogram of counts above it.
 *
 * Built on Web Awesome's range slider (wa-slider).Web Awesome is an optional peer dependency of this package: apps that use cork-range-slider must install it, with npm install @awesome.me/webawesome.
 *
 * Set data from a JSON script tag inside the element (any public property can be set that way, see {@link ScriptPropsController}),
 * or as a property. Each item is a stat, a whole number such as a year, and its count. Stats with no item count as 0.
 *
 * Each bar covers one stat, or a group of stats when there are more than fit: at most maxBars, each at least 6px wide.
 * @property {Object[]} data - The histogram's data: [{ stat, value }], where stat is a whole number, e.g. a year, and value is its count.
 * In any order. Items without a numeric stat and value are left out. Default: []. Set it as a property, or from a JSON script tag.
 * @property {Number} min - The lowest stat that can be chosen. Default: the lowest stat in data. Attribute: min.
 * @property {Number} max - The highest stat that can be chosen. Default: the highest stat in data. Attribute: max.
 * @property {Number} minValue - The selected minimum value. Kept within min and maxValue. Default: min. Attribute: min-value.
 * Set by the user's changes, and reflected to the attribute. Set it to null to go back to min.
 * @property {Number} maxValue - The selected maximum value. Kept within minValue and max. Default: max. Attribute: max-value.
 * Set by the user's changes, and reflected to the attribute. Set it to null to go back to max.
 * @property {Boolean} excludeUnknown - Unchecks the "Include unknown/unspecified" checkbox. Set by the user's changes, and reflected to the attribute.
 * Attribute: exclude-unknown.
 * @property {Boolean} hideUnknown - Removes the "Include unknown/unspecified" checkbox. Attribute: hide-unknown.
 * @property {String} unknownLabel - The checkbox's label. Default: 'Include unknown/unspecified'. Attribute: unknown-label.
 * @property {String} label - A name for the slider and number inputs, read by screen readers but not shown. Default: 'Range'.
 * The thumbs are read as "Range (minimum value)" and "Range (maximum value)", and the inputs as "Range minimum" and "Range maximum". Attribute: label.
 * @property {Number} maxBars - The most bars the histogram shows. Stats are grouped to fit. Default: 50. Attribute: max-bars.
 * @property {Boolean} hideHistogram - Hides the histogram. Attribute: hide-histogram.
 * @property {Boolean} noAutoHideHistogram - Shows the histogram with fewer than 5 stats in data, which otherwise hides it. Attribute: no-auto-hide-histogram.
 * @property {Boolean} hideSliderLabels - Hides the lowest and highest stats, shown under the ends of the slider. Attribute: hide-slider-labels.
 * @cssprop [--cork-range-slider-light=var(--ucd-blue-50)] - Bars outside the selection, and the slider's track.
 * @cssprop [--cork-range-slider-medium=var(--ucd-blue-70)] - Bars partly inside the selection.
 * @cssprop [--cork-range-slider-dark=var(--ucd-blue-80)] - Bars inside the selection, the selected part of the track, and the thumbs.
 * @event cork-range-slider-change - Fired when the user changes the selection or the checkbox: when a thumb is let go or moved with the keyboard,
 * a number input is changed, or the checkbox is clicked. Not fired by changes from code, or reset().
 * detail: { min, max, includeUnknown }, where min and max are the selection, and includeUnknown is whether the checkbox is checked. Bubbles and is composed.
 * @example <caption>Import</caption>
 * // first, in your app: npm install @awesome.me/webawesome
 * import '@ucd-lib/cork-theme/elements/cork-range-slider';
 *
 * // or the class only, without registering the element:
 * import CorkRangeSlider from '@ucd-lib/cork-theme/elements/cork-range-slider/cork-range-slider.js';
 *
 * @example <caption>Data from a JSON script tag</caption>
 * <cork-range-slider label="Publication year">
 *   <script type="application/json">
 *     {
 *       "data": [
 *         { "stat": 2018, "value": 42 },
 *         { "stat": 2019, "value": 52 },
 *         { "stat": 2020, "value": 32 },
 *         { "stat": 2021, "value": 62 },
 *         { "stat": 2022, "value": 22 },
 *         { "stat": 2023, "value": 24 }
 *       ]
 *     }
 *   </script>
 * </cork-range-slider>
 *
 * @example <caption>A starting selection, and no checkbox</caption>
 * <cork-range-slider label="Publication year" min-value="2019" max-value="2022" hide-unknown>
 *   <script type="application/json">
 *     { "data": [{ "stat": 2018, "value": 42 }, { "stat": 2019, "value": 52 }, { "stat": 2020, "value": 32 }] }
 *   </script>
 * </cork-range-slider>
 *
 * @example <caption>Other colors</caption>
 * <cork-range-slider style="--cork-range-slider-light: var(--ucd-gold-40); --cork-range-slider-medium: var(--ucd-gold-70); --cork-range-slider-dark: var(--ucd-gold);">
 * </cork-range-slider>
 *
 * @example <caption>In a Lit template, listening for changes</caption>
 * html`
 *   <cork-range-slider
 *     label="Publication year"
 *     .data=${this.yearCounts}
 *     .minValue=${this.yearStart}
 *     .maxValue=${this.yearEnd}
 *     @cork-range-slider-change=${e => this.search(e.detail.min, e.detail.max, e.detail.includeUnknown)}>
 *   </cork-range-slider>
 * `
 */
export default class CorkRangeSlider extends LitElement {

  static get properties() {
    return {
      data: { type: Array, attribute: false },
      min: { type: Number },
      max: { type: Number },
      minValue: { type: Number, attribute: 'min-value', reflect: true },
      maxValue: { type: Number, attribute: 'max-value', reflect: true },
      excludeUnknown: { type: Boolean, attribute: 'exclude-unknown', reflect: true },
      hideUnknown: { type: Boolean, attribute: 'hide-unknown' },
      unknownLabel: { type: String, attribute: 'unknown-label' },
      label: { type: String },
      maxBars: { type: Number, attribute: 'max-bars' },
      hideHistogram: { type: Boolean, attribute: 'hide-histogram' },
      noAutoHideHistogram: { type: Boolean, attribute: 'no-auto-hide-histogram' },
      hideSliderLabels: { type: Boolean, attribute: 'hide-slider-labels' },
      _width: { state: true },
      _moving: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.data = [];
    this.min = undefined;
    this.max = undefined;
    this.minValue = undefined;
    this.maxValue = undefined;
    this.excludeUnknown = false;
    this.hideUnknown = false;
    this.unknownLabel = 'Include unknown/unspecified';
    this.label = 'Range';
    this.maxBars = 50;
    this.hideHistogram = false;
    this.noAutoHideHistogram = false;
    this.hideSliderLabels = false;

    this._width = 0;
    this._moving = '';
    this._stats = [];
    this._resizeObserver = new ResizeObserver(entries => {
      this._width = entries[entries.length - 1].contentRect.width;
    });

    this.ctl = {
      scriptProps: new ScriptPropsController(this)
    };
  }

  /**
   * @description Starts watching the element's width, which decides how many histogram bars fit.
   */
  connectedCallback(){
    super.connectedCallback();
    this._resizeObserver.observe(this);
  }

  /**
   * @description Stops watching the element's width.
   */
  disconnectedCallback(){
    this._resizeObserver.disconnect();
    super.disconnectedCallback();
  }

  /**
   * @description Sorts and checks data when it changes.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props){
    if ( props.has('data') ) {
      this._stats = (Array.isArray(this.data) ? this.data : [])
        .filter(d => Number.isFinite(Number(d?.stat)) && Number.isFinite(Number(d?.value)))
        .map(d => ({ stat: Number(d.stat), value: Number(d.value) }))
        .sort((a, b) => a.stat - b.stat);
    }
  }

  /**
   * @description Goes back to the whole range, with the checkbox checked. Doesn't fire cork-range-slider-change.
   */
  reset(){
    this.minValue = null;
    this.maxValue = null;
    this.excludeUnknown = false;
  }

  /**
   * @description The lowest stat that can be chosen: min, or the lowest stat in data.
   * @returns {Number}
   */
  get _rangeMin(){
    if ( Number.isFinite(this.min) ) return this.min;
    return this._stats[0]?.stat ?? 0;
  }

  /**
   * @description The highest stat that can be chosen: max, or the highest stat in data. Never below _rangeMin.
   * @returns {Number}
   */
  get _rangeMax(){
    const max = Number.isFinite(this.max) ? this.max : (this._stats[this._stats.length - 1]?.stat ?? 0);
    return Math.max(max, this._rangeMin);
  }

  /**
   * @description The start of the selection: minValue, kept within the range.
   * @returns {Number}
   */
  get _selectedMin(){
    const value = Number.isFinite(this.minValue) ? this.minValue : this._rangeMin;
    return Math.min(Math.max(value, this._rangeMin), this._rangeMax);
  }

  /**
   * @description The end of the selection: maxValue, kept between the start of the selection and the end of the range.
   * @returns {Number}
   */
  get _selectedMax(){
    const value = Number.isFinite(this.maxValue) ? this.maxValue : this._rangeMax;
    return Math.min(Math.max(value, this._selectedMin), this._rangeMax);
  }

  /**
   * @description Whether the histogram is shown: not hidden, with enough stats, and the element has a width.
   * @returns {Boolean}
   */
  get _showHistogram(){
    if ( this.hideHistogram ) return false;
    const fewest = this.noAutoHideHistogram ? 1 : AUTO_HIDE_BELOW;
    return this._stats.length >= fewest;
  }

  /**
   * @description The histogram's bars, for the element's current width. Each covers a group of stats, as many as needed for the bars to fit:
   * at most maxBars, each at least 6px wide. A bar's count is the total of its stats' values. Groups with no count get no bar.
   * Positions are by stat: each stat has an equal slot across the width, and the thumbs sit on the edges of the slots, so the min thumb
   * is at the left edge of its stat's bar, and the max thumb at the right edge.
   * @returns {Object[]} Each { x, width, height, start, end, value, selection }, in px within the histogram,
   * where start and end are the bar's first and last stats, and selection is 'in', 'out' or 'partial'.
   */
  get _bars(){
    const width = this._width;
    const height = HISTOGRAM_HEIGHT;
    const rangeMin = this._rangeMin;
    const slots = this._rangeMax - rangeMin + 1;
    if ( !width || !this._stats.length ) return [];

    const maxBars = Number.isFinite(this.maxBars) && this.maxBars > 0 ? Math.floor(this.maxBars) : 50;
    const fit = Math.max(1, Math.floor((width + BAR_GAP) / (MIN_BAR_WIDTH + BAR_GAP)));
    const perBar = Math.ceil(slots / Math.min(maxBars, fit));

    const totals = new Map();
    for ( const { stat, value } of this._stats ) {
      if ( stat < rangeMin || stat > this._rangeMax ) continue;
      const group = Math.floor((stat - rangeMin) / perBar);
      totals.set(group, (totals.get(group) || 0) + value);
    }
    const tallest = Math.max(0, ...totals.values());
    if ( !tallest ) return [];

    const slotWidth = width / slots;
    const selectedMin = this._selectedMin;
    const selectedMax = this._selectedMax;
    const bars = [];
    for ( const [group, value] of [...totals].sort((a, b) => a[0] - b[0]) ) {
      if ( value <= 0 ) continue;
      const start = rangeMin + group * perBar;
      const end = Math.min(start + perBar - 1, this._rangeMax);
      let selection = 'partial';
      if ( start >= selectedMin && end <= selectedMax ) selection = 'in';
      else if ( end < selectedMin || start > selectedMax ) selection = 'out';
      const barHeight = value / tallest * (height - BAR_TOP_SPACE);
      bars.push({
        x: group * perBar * slotWidth + BAR_GAP / 2,
        width: Math.max(1, (end - start + 1) * slotWidth - BAR_GAP),
        height: barHeight,
        start,
        end,
        value,
        selection
      });
    }
    return bars;
  }

  /**
   * @description Notes which thumb the user pressed, so it can grow while it's dragged. A press on the track leaves it to _onSliderInput.
   * @param {PointerEvent} e - The slider's pointerdown event.
   */
  _onSliderPointerDown(e){
    const id = e.composedPath()[0]?.id;
    if ( id === 'thumb-min' ) this._moving = 'min';
    else if ( id === 'thumb-max' ) this._moving = 'max';
  }

  /**
   * @description Follows the slider's thumbs as they move, by drag or keyboard. The slider's own input event doesn't leave the element.
   * @param {InputEvent} e - The slider's input event.
   */
  _onSliderInput(e){
    e.stopPropagation();
    const slider = e.currentTarget;
    if ( slider.minValue !== this._selectedMin ) this._moving = 'min';
    else if ( slider.maxValue !== this._selectedMax ) this._moving = 'max';
    this._setFromSlider(slider);
  }

  /**
   * @description Fires cork-range-slider-change when a thumb is let go, or moved with the keyboard.
   * The slider only fires change when its value changed. Its own change event doesn't leave the element.
   * @param {Event} e - The slider's change event.
   */
  _onSliderChange(e){
    e.stopPropagation();
    this._setFromSlider(e.currentTarget);
    this._dispatchChange();
  }

  /**
   * @description Sets minValue and maxValue from the slider's thumbs. Only an end that moved is set, so an unset end keeps following the range.
   * @param {HTMLElement} slider - The wa-slider.
   */
  _setFromSlider(slider){
    if ( slider.minValue !== this._selectedMin ) this.minValue = slider.minValue;
    if ( slider.maxValue !== this._selectedMax ) this.maxValue = slider.maxValue;
  }

  /**
   * @description Sets the selection from a number input, kept within the range and the other end of the selection.
   * An empty or invalid entry goes back to the current value. Fires cork-range-slider-change if the selection changed.
   * @param {Event} e - The input's change event.
   */
  _onInputChange(e){
    e.stopPropagation();
    const input = e.currentTarget;
    const isMin = input.dataset.end === 'min';
    const before = isMin ? this._selectedMin : this._selectedMax;
    let value = input.value.trim() === '' ? NaN : Math.round(Number(input.value));
    if ( !Number.isFinite(value) ) value = before;
    if ( isMin ) value = Math.min(Math.max(value, this._rangeMin), this._selectedMax);
    else value = Math.min(Math.max(value, this._selectedMin), this._rangeMax);

    input.value = value;
    if ( value === before ) return;
    if ( isMin ) this.minValue = value;
    else this.maxValue = value;
    this._dispatchChange();
  }

  /**
   * @description Sets excludeUnknown from the checkbox, and fires cork-range-slider-change.
   * @param {Event} e - The checkbox's change event.
   */
  _onUnknownChange(e){
    e.stopPropagation();
    this.excludeUnknown = !e.currentTarget.checked;
    this._dispatchChange();
  }

  /**
   * @description Fires cork-range-slider-change with the current selection.
   */
  _dispatchChange(){
    this.dispatchEvent(new CustomEvent('cork-range-slider-change', {
      detail: {
        min: this._selectedMin,
        max: this._selectedMax,
        includeUnknown: !this.excludeUnknown
      },
      bubbles: true,
      composed: true
    }));
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-range-slider'
   */
  static define(tagName='cork-range-slider'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
