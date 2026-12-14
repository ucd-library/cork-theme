import { LitElement } from 'lit';

import { Mixin, MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';
import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';

/**
 * @description Legacy: a set of svg icons, for ucdlib-icon's icon attribute. Kept for upgrading from @ucd-lib/theme-elements,
 * and will be retired: use cork-icon for new work.
 *
 * Each icon is a g element with an id (its name) in the set's svg. The set must be in the document head, which renderIconSet()
 * (elements/ucdlib-icons/utils.js) does for you. It renders nothing itself, and fires ucdlib-iconset-added when its name or icons
 * change, so ucdlib-icons waiting for it render.
 * @property {String} name - The set's name, as in <ucdlib-icon icon="{name}:{icon}">. Attribute: name.
 * @property {Number} size - The icons' size, for their viewBox, unless a g has its own viewBox. Icons must be square. Default: 24. Attribute: size.
 * @property {String} label - A friendly name for the set. Default: the name, with spaces for dashes (see getLabel). Attribute: label.
 * @property {Boolean} suppressWarnings - Stops the console warning when the set has no icons. Attribute: suppress-warnings.
 * @event ucdlib-iconset-added - Fired from the set, and bubbling to the window, when its name is set or its icons change.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/ucdlib-iconset';
 *
 * // or ucdlib-icon, ucdlib-iconset and the default ucdlib set together:
 * import '@ucd-lib/cork-theme/elements/ucdlib-icons';
 *
 * @example <caption>A set, in the document head</caption>
 * <ucdlib-iconset name="arrows">
 *   <svg>
 *     <defs>
 *       <g id="back"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"></path></g>
 *       <g id="downward"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></g>
 *     </defs>
 *   </svg>
 * </ucdlib-iconset>
 *
 * <ucdlib-icon icon="arrows:back"></ucdlib-icon>
 */
export default class UcdlibIconset extends Mixin(LitElement)
  .with(MainDomElementMixin) {

  static get properties() {
    return {
      name: {type: String},
      size: {type: Number},
      label: {type: String},
      suppressWarnings: {type: Boolean, attribute: 'suppress-warnings'}
    };
  }

  constructor() {
    super();
    this.ctl = {
      mutationObserver: new MutationObserverController(this, {subtree: true, childList: true})
    };

    this.name = '';
    this.label = '';
    this.size = 24;
    // not reactive: the set renders nothing, and re-rendering into its light DOM would fight with whatever fills it
    this._iconMap = {};
    this.suppressWarnings = false;
  }

  /**
   * @description Lit lifecycle method. Fires ucdlib-iconset-added when the name is set.
   * @param {Map} props - Changed properties.
   */
  updated( props ){
    if ( props.has('name') && this.name ) {
      this.dispatchLoadEvent();
    }
  }

  /**
   * @description Lit lifecycle method. Hides the set, whose svg is only a source of icons.
   */
  firstUpdated(){
    this.style.display = 'none';
  }

  /**
   * @description Fires ucdlib-iconset-added, so ucdlib-icon elements waiting for this set render.
   */
  dispatchLoadEvent(){
    this.dispatchEvent(
      new CustomEvent('ucdlib-iconset-added', {bubbles: true, composed: true})
    );
  }

  /**
   * @description The names of the set's icons.
   * @returns {String[]}
   */
  getIconNames(){
    return Object.keys(this._iconMap);
  }

  /**
   * @description The set's friendly name: its label, or its name with spaces for dashes.
   * @returns {String}
   */
  getLabel(){
    if ( this.label ) return this.label;
    return this.name.replace(/-/g, ' ');
  }

  /**
   * @description Puts an icon from the set in a ucdlib-icon, replacing any icon it has.
   * @param {Element} element - A ucdlib-icon element.
   * @param {String} iconName - The icon's name: its g's id.
   * @returns {SVGElement|null} The svg added, or null if the set has no such icon.
   */
  applyIcon(element, iconName){
    this.removeIcon(element);
    const svg = this._cloneIcon(iconName);
    if ( svg ) {
      const eleRoot = this._getElementRoot(element);
      eleRoot.insertBefore(svg, eleRoot.childNodes[0]);
      return element._svgIcon = svg;
    }
    return null;
  }

  /**
   * @description Removes the icon applyIcon put in an element.
   * @param {Element} element - The element.
   */
  removeIcon(element){
    if ( element._svgIcon ) {
      element._svgIcon.remove();
      element._svgIcon = null;
    }
  }

  /**
   * @description Makes an svg of one of the set's icons, sized to fill the element it's put in, and hidden from screen readers,
   * since it's decorative.
   * @param {String} id - The icon's name: its g's id.
   * @returns {SVGElement|null} The svg, or null if the set has no such icon.
   */
  _cloneIcon(id){
    if ( !this._iconMap[id] ) return null;
    const content = this._iconMap[id].cloneNode(true);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const viewBox = content.getAttribute('viewBox') || `0 0 ${this.size} ${this.size}`;
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'pointer-events: none; display: block; width: 100%; height: 100%;';
    svg.appendChild(content).removeAttribute('id');
    return svg;
  }

  /**
   * @description The element's shadow root, if it has one, for the icon to go in.
   * @param {Element} element - The element.
   * @returns {Element|ShadowRoot}
   */
  _getElementRoot(element){
    return element.renderRoot || element.shadowRoot || element;
  }

  /**
   * @description Callback for MutationObserverController, which also runs when the set connects. Reads the icons, and fires
   * ucdlib-iconset-added if the set has a name, so icons waiting for a set filled in after it was named render too.
   */
  _onChildListMutation(){
    this._updateIconMap();
    if ( this.name ) this.dispatchLoadEvent();
  }

  /**
   * @description Reads the set's icons into _iconMap: { name: g element }.
   */
  _updateIconMap(){
    const iconMap = {};
    this.querySelectorAll('g[id]').forEach(icon => {
      iconMap[icon.id] = icon;
    });

    if ( !Object.keys(iconMap).length && !this.suppressWarnings ) {
      console.warn(`ucdlib-iconset "${this.name}" has no icons: no g elements with an id attribute found.`);
    }
    this._iconMap = iconMap;
  }

  /**
   * @description Registers the element.
   * @param {String} tagName - The tag name. Default: 'ucdlib-iconset'
   */
  static define(tagName='ucdlib-iconset'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
