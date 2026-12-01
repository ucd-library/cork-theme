/**
 * @class MediaQueryController
 * @classdesc Lit controller that tracks whether a CSS media query matches, e.g. whether the window is at least 768px wide,
 * and re-renders its host when that changes. It uses window.matchMedia, which only reports when the answer flips, not on every resize.
 *
 * Media queries describe the window and device, such as its width, the user's motion or color scheme preferences, or whether it can hover.
 * For campus's breakpoints, use the queries in @ucd-lib/cork-theme/styles/breakpoints.js, which are built from campus's Sass.
 *
 * @property {LitElement} host - 'this' from a Lit element
 * @property {String} query - The media query, e.g. '(min-width: 768px)'
 * @property {Boolean} matches - Whether the query matches. Read when the host connects, and kept current while it's connected.
 * @property {Function} onChange - Called with the new matches value, with the host as 'this', when it changes (including while the host was disconnected, on reconnection), after the host update is requested. Optional.
 *
 * @example <caption>A campus breakpoint</caption>
 * import { MediaQueryController } from '@ucd-lib/cork-theme/utils/controllers';
 * import { mediaQueries } from '@ucd-lib/cork-theme/styles/breakpoints.js';
 *
 * // in the host element's constructor
 * this.ctl = { narrowUp: new MediaQueryController(this, mediaQueries.narrowUp) };
 *
 * // in render, willUpdate, etc.
 * const isMobile = !this.ctl.narrowUp.matches;
 *
 * @example <caption>Any media query</caption>
 * this.ctl = { 
 *   reducedMotion: new MediaQueryController(this, '(prefers-reduced-motion: reduce)'),
 *   freakingHuge: new MediaQueryController(this, '(min-width: 2000px)')
 * };
 *
 * @example <caption>Reacting to changes</caption>
 * this.ctl = {
 *   narrowUp: new MediaQueryController(this, mediaQueries.narrowUp, {
 *     onChange: matches => { if ( matches ) this.open = false; }
 *   })
 * };
 */
export default class MediaQueryController {

  /**
   * @param {LitElement} host - 'this' from a Lit element
   * @param {String} query - The media query, e.g. '(min-width: 768px)'
   * @param {Object} opts - Options.
   * @param {Function} opts.onChange - Called with the new matches value when it changes. Optional.
   */
  constructor(host, query, opts={}){
    this.host = host;
    this.query = query;
    this.onChange = opts.onChange || null;
    this._mediaQueryList = window.matchMedia(query);
    this.matches = this._mediaQueryList.matches;
    this._onMediaChange = this._onMediaChange.bind(this);
    host.addController(this);
  }

  /**
   * @description Starts listening for changes, and catches up on a change made while the host was disconnected.
   */
  hostConnected(){
    this._mediaQueryList.addEventListener('change', this._onMediaChange);
    if ( this.matches !== this._mediaQueryList.matches ) this._setMatches(this._mediaQueryList.matches);
  }

  /**
   * @description Stops listening for changes.
   */
  hostDisconnected(){
    this._mediaQueryList.removeEventListener('change', this._onMediaChange);
  }

  /**
   * @description Listener for the media query list's change event.
   * @param {MediaQueryListEvent} e - The change event.
   */
  _onMediaChange(e){
    this._setMatches(e.matches);
  }

  /**
   * @description Sets matches, requests a host update, and calls onChange, with the host as 'this'.
   * @param {Boolean} matches - Whether the query now matches.
   */
  _setMatches(matches){
    this.matches = matches;
    this.host.requestUpdate();
    if ( this.onChange ) this.onChange.call(this.host, this.matches);
  }
}
