import { LitElement } from 'lit';
import { render, styles } from "./cork-percentage-counter.tpl.js";

import { AppStateController, IntersectionObserverController, MediaQueryController } from '@ucd-lib/cork-theme/utils/controllers';

// How long the arc and number take to count up, in ms
const DURATION = 1000;

/**
 * @description A percentage shown as a ring that fills to it, with a title below.
 *
 * The ring and number count up from 0 when the ring is 75% in view, and from the old value to the new one when percent changes.
 * Users who prefer reduced motion, and the no-animation attribute, get the final value straight away.
 * Screen readers hear the percent once, with the title, e.g. "32% Applicants admitted", rather than the number counting up.
 *
 * To alter its color, add a category brand class to the element, e.g. class="category-brand--rec-pool".
 * @property {Number} percent - The percentage, from 0 to 100. Values outside are clamped, and the number is rounded. Default: 0. Attribute: percent.
 * @property {Boolean} noAnimation - Shows the final value straight away, without counting up. Attribute: no-animation.
 * @property {Boolean} resetOnAppStateUpdate - In an SPA using @ucd-lib/cork-app-state, calls reset() when the app state's location changes,
 * so the counter counts up again when the user navigates back to it. Other app state updates are ignored. Attribute: reset-on-app-state-update.
 * @slot - The title, shown below the ring.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-percentage-counter';
 *
 * // or the class only, without registering the element:
 * import CorkPercentageCounter from '@ucd-lib/cork-theme/elements/cork-percentage-counter/cork-percentage-counter.js';
 *
 * @example <caption>Basic</caption>
 * <cork-percentage-counter percent="87">Of students use the library each quarter</cork-percentage-counter>
 *
 * @example <caption>Brand color, without the animation</caption>
 * <cork-percentage-counter class="category-brand--rec-pool" percent="42" no-animation>Of the collection is online</cork-percentage-counter>
 *
 * @example <caption>Count up again</caption>
 * counter.reset();                    // from 0, now if it's in view, or when it scrolls into view
 * counter.reset({ animate: false });  // stays at 0 until the next reset()
 */
export default class CorkPercentageCounter extends LitElement {

  static get properties() {
    return {
      percent: { type: Number },
      noAnimation: { type: Boolean, attribute: 'no-animation' },
      resetOnAppStateUpdate: { type: Boolean, attribute: 'reset-on-app-state-update' },
      _value: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.percent = 0;
    this.noAnimation = false;
    this.resetOnAppStateUpdate = false;
    this._value = 0;
    this._seen = false;
    this._frame = null;
    this._lastFullpath = undefined;

    this.ctl = {
      intersection: new IntersectionObserverController(this, {
        target: () => this.renderRoot.querySelector('.percentage-counter__circle'),
        observerOptions: { threshold: .75 },
        once: true,
        callback: this._onIntersection
      }),
      reducedMotion: new MediaQueryController(this, '(prefers-reduced-motion: reduce)'),
      appState: new AppStateController(this, { callback: this._onAppStateUpdate, shouldInit: () => this.resetOnAppStateUpdate })
    };
  }

  /**
   * @description The percent, clamped to 0-100.
   * @returns {Number}
   */
  get _target(){
    const percent = Number(this.percent) || 0;
    return Math.min(100, Math.max(0, percent));
  }

  /**
   * @description Whether to show the final value without animating: with no-animation, or when the user prefers reduced motion.
   * @returns {Boolean}
   */
  get _static(){
    return this.noAnimation || this.ctl.reducedMotion.matches;
  }

  /**
   * @description Records the current location, if following the app state, so only a later location change resets the counter.
   */
  connectedCallback(){
    super.connectedCallback();
    this._recordLocation();
  }

  /**
   * @description Finishes any count in progress when the element is removed, so it isn't left part way if it's added back.
   */
  disconnectedCallback(){
    if ( this._frame !== null ) {
      this._stopAnimation();
      this._value = this._target;
    }
    super.disconnectedCallback();
  }

  /**
   * @description Shows the final value when animation is off. Otherwise, counts to a new percent if the counter has already been seen.
   * Starts or stops following the app state when resetOnAppStateUpdate changes.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props){
    if ( props.has('resetOnAppStateUpdate') && props.get('resetOnAppStateUpdate') !== undefined ) {
      this.resetOnAppStateUpdate ? this.ctl.appState.init() : this.ctl.appState.destroy();
      this._recordLocation();
    }
    if ( this._static ) {
      this._stopAnimation();
      this._value = this._target;
      return;
    }
    if ( props.has('percent') && this._seen ) this._animate();
  }

  /**
   * @description Callback for the intersection controller: counts up the first time the ring is 75% in view.
   * @param {IntersectionObserverEntry[]} entries - The entries.
   */
  _onIntersection(entries){
    if ( !entries.some(entry => entry.isIntersecting) || this._static ) return;
    this._seen = true;
    this._animate();
  }

  /**
   * @description Counts the ring and number from the value shown now to the percent, with an ease-out.
   */
  _animate(){
    this._stopAnimation();
    const from = this._value;
    const to = this._target;
    if ( from === to ) return;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - (1 - progress) ** 3;
      this._value = from + (to - from) * eased;
      this._frame = progress < 1 ? requestAnimationFrame(step) : null;
    };
    this._frame = requestAnimationFrame(step);
  }

  /**
   * @description Cancels the count in progress, if any.
   */
  _stopAnimation(){
    cancelAnimationFrame(this._frame);
    this._frame = null;
  }

  /**
   * @description Records the app state's current location, when following the app state, to compare later updates to.
   */
  _recordLocation(){
    if ( !this.ctl.appState.isInitialized() ) return;
    this._lastFullpath = this.ctl.appState.getAppStateModel()?.location?.fullpath;
  }

  /**
   * @description Callback for the AppStateController, when resetOnAppStateUpdate is set. Resets the counter when the location changes.
   * @param {Object} state - The cork-app-state app state.
   */
  _onAppStateUpdate(state){
    const fullpath = state?.location?.fullpath;
    if ( fullpath === this._lastFullpath ) return;
    this._lastFullpath = fullpath;
    this.reset();
  }

  /**
   * @description Sets the counter back to 0, and counts up again: right away if the ring is 75% in view, or else when it scrolls into view.
   * Does nothing with no-animation, or when the user prefers reduced motion.
   * @param {Object} opts - Options.
   * @param {Boolean} opts.animate - Counts up again. With false, the counter stays at 0 until the next reset(). Default: true
   */
  reset(opts={}){
    if ( this._static ) return;
    this._stopAnimation();
    this._value = 0;
    this._seen = false;
    if ( opts.animate === false ) {
      this.ctl.intersection.disconnect();
      return;
    }
    this.ctl.intersection.observe();
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-percentage-counter'
   */
  static define(tagName='cork-percentage-counter'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
