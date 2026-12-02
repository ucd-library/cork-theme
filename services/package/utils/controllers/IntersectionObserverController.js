/**
 * @class IntersectionObserverController
 * @classdesc Lit controller that watches when an element scrolls into or out of view (or of opts.observerOptions.root), with an IntersectionObserver.
 * It observes the host by default, or another element, such as one in the host's shadow DOM, given as opts.target.
 *
 * @property {LitElement} host - 'this' from a Lit element
 * @property {IntersectionObserver|null} observer - The observer, while the host is connected. Use it directly for anything the options don't cover.
 *
 * @example <caption>Watch the host</caption>
 * import { IntersectionObserverController } from '@ucd-lib/cork-theme/utils/controllers';
 *
 * // in the host element's constructor. Calls this._onIntersection(entries, observer)
 * this.ctl = { intersection: new IntersectionObserverController(this) };
 * 
 * @example <caption>Custom callback on element</caption>
 * this.ctl = { intersection: new IntersectionObserverController(this, {callback: this._customCallback}) };
 * 
 * @example <caption>Use from another controller</caption>
 * this.ctl = { intersection: new IntersectionObserverController(host, {callback: this._controllerCallback.bind(this)}) };
 *
 * @example <caption>Watch an element in the shadow DOM, once it's 75% in view</caption>
 * this.ctl = {
 *   intersection: new IntersectionObserverController(this, {
 *     target: () => this.renderRoot.querySelector('svg'),
 *     observerOptions: { threshold: .75 },
 *     once: true,
 *     callback: entries => { if ( entries.some(e => e.isIntersecting) ) this._animate(); }
 *   })
 * };
 *
 * @example <caption>Watch again, e.g. to replay an animation</caption>
 * this.ctl.intersection.observe();
 */
export default class IntersectionObserverController {

  /**
   * @param {LitElement} host - 'this' from a Lit element
   * @param {Object} opts - Options.
   * @param {String|Function} opts.callback - Called with the entries and the observer: the name of a host method, or a function, called with the host as 'this'.
   * Default: '_onIntersection'
   * @param {Object} opts.observerOptions - IntersectionObserver options, e.g. { threshold: .75, rootMargin: '0px' }. Default: {}
   * @param {Element|Function} opts.target - The element to observe, or a function that returns it, called after the host's first update,
   * so it can find an element in the host's shadow DOM. Default: the host.
   * @param {Boolean} opts.once - Stops observing the target after its first intersection. Call observe() to watch again. Default: false
   */
  constructor(host, opts={}){
    this.host = host;
    this.callback = opts.callback || '_onIntersection';
    this.observerOptions = opts.observerOptions || {};
    this.target = opts.target || null;
    this.once = !!opts.once;
    this.observer = null;
    this._observedTarget = null;
    this._done = false;
    host.addController(this);
  }

  /**
   * @description Creates the observer. The target is observed after the host's next update, when it's rendered.
   */
  hostConnected(){
    this.observer = new IntersectionObserver((entries, observer) => this._onIntersection(entries, observer), this.observerOptions);
    this._observedTarget = null;
    this.host.updateComplete.then(() => this._observeTarget());
  }

  /**
   * @description Disconnects the observer.
   */
  hostDisconnected(){
    this.disconnect();
    this.observer = null;
  }

  /**
   * @description Observes the target if it isn't already, e.g. because it rendered or changed. Runs after each host update.
   */
  hostUpdated(){
    this._observeTarget();
  }

  /**
   * @description Starts observing the target again: after a once observation finished, or after disconnect().
   * Fires right away if the target is already in view.
   */
  observe(){
    this._done = false;
    this.disconnect();
    this._observeTarget();
  }

  /**
   * @description Stops observing. The observer is kept, so observe() can start again.
   */
  disconnect(){
    this.observer?.disconnect();
    this._observedTarget = null;
  }

  /**
   * @description The element to observe: opts.target, or what it returns if it's a function, or the host.
   * @returns {Element|null}
   */
  getTarget(){
    if ( typeof this.target === 'function' ) return this.target.call(this.host) || null;
    return this.target || this.host;
  }

  /**
   * @description Observes the current target, switching from the previous one if it changed. Does nothing once a once observation is done.
   */
  _observeTarget(){
    if ( !this.observer || this._done ) return;
    const target = this.getTarget();
    if ( target === this._observedTarget ) return;
    if ( this._observedTarget ) this.observer.unobserve(this._observedTarget);
    this._observedTarget = target;
    if ( target ) this.observer.observe(target);
  }

  /**
   * @description Calls the callback. With once, stops observing after the first entry that's intersecting.
   * @param {IntersectionObserverEntry[]} entries - The entries.
   * @param {IntersectionObserver} observer - The observer.
   */
  _onIntersection(entries, observer){
    if ( this.once && entries.some(entry => entry.isIntersecting) ) {
      this._done = true;
      this.disconnect();
    }
    if ( typeof this.callback === 'function' ) {
      this.callback.call(this.host, entries, observer);
      return;
    }
    if ( !this.host[this.callback] ) {
      console.warn(`Element has no '${this.callback}' method. Either add this method, or change the 'callback' option.`);
      return;
    }
    this.host[this.callback](entries, observer);
  }
}
