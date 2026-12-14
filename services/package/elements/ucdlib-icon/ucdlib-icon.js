import { LitElement } from 'lit';
import { render, styles } from './ucdlib-icon.tpl.js';

/**
 * @description Legacy: an icon from a ucdlib-iconset, or an image file. Kept for upgrading from @ucd-lib/theme-elements,
 * and will be retired: use cork-icon for new work.
 *
 * The icon is decorative: it's hidden from screen readers, so give its button or link a name.
 * If its iconset isn't loaded yet, the icon appears once it is.
 * @property {String} icon - The icon: '{iconset}:{icon}', e.g. 'academic:zotero', or just the icon's name for the default ucdlib set,
 * e.g. 'book'. Attribute: icon.
 * @property {String} src - The URL of an image file to show instead, without an iconset. Used if icon isn't set. Attribute: src.
 * @cssprop [--ucdlib-icon-fill-color=currentcolor] - The icon's fill.
 * @cssprop [--ucdlib-icon-stroke-color=none] - The icon's stroke.
 * @cssprop [--ucdlib-icon-width=24px] - The icon's width.
 * @cssprop [--ucdlib-icon-height=24px] - The icon's height.
 * @example <caption>Import</caption>
 * // ucdlib-icon, ucdlib-iconset and the default ucdlib set:
 * import '@ucd-lib/cork-theme/elements/ucdlib-icons';
 *
 * // other sets, one at a time
 * import '@ucd-lib/cork-theme/elements/ucdlib-icons/academic.js';
 *
 * // or this element only:
 * import '@ucd-lib/cork-theme/elements/ucdlib-icon';
 *
 * @example <caption>Use</caption>
 * <ucdlib-icon icon="book"></ucdlib-icon>
 * <ucdlib-icon icon="academic:zotero" style="--ucdlib-icon-width: 32px; --ucdlib-icon-height: 32px;"></ucdlib-icon>
 * <ucdlib-icon src="/images/jeeves.svg"></ucdlib-icon>
 */
export default class UcdlibIcon extends LitElement {

  static get properties() {
    return {
      icon: {type: String},
      src: {type: String},
      _iconName: {type: String, state: true},
      _iconsetName: {type: String, state: true}
    };
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this.icon = '';
    this.src = '';

    this._iconName = '';
    this._iconsetName = '';
    this._defaultIconset = 'ucdlib';
    this._listening = false;
    this._onAddedIconset = this._onAddedIconset.bind(this);
  }

  /**
   * @description Standard custom element lifecycle method. Stops waiting for an iconset.
   */
  disconnectedCallback() {
    this._stopListening();
    super.disconnectedCallback();
  }

  /**
   * @description Standard custom element lifecycle method. Waits for the iconset again if the icon was moved before it loaded.
   */
  connectedCallback() {
    super.connectedCallback();
    if ( this.hasUpdated ) this._updateIcon();
  }

  /**
   * @description Lit lifecycle method. Reads the iconset and icon names from icon, and updates the icon.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props){
    if ( props.has('icon') || props.has('src') ){
      const parts = (this.icon || '').split(':');
      this._iconName = parts.pop();
      this._iconsetName = parts.pop() || this._defaultIconset;
      this._updateIcon();
    }
  }

  /**
   * @description Listener for ucdlib-iconset-added, fired by a ucdlib-iconset: tries the icon again.
   */
  _onAddedIconset(){
    this._updateIcon();
  }

  /**
   * @description Shows the icon: an svg from the iconset, or an img for src. With an icon whose set isn't loaded yet, or doesn't have
   * it yet, waits for ucdlib-iconset-added. With neither, removes the icon.
   */
  _updateIcon(){
    if ( this._usesIconSet() ) {
      if ( this._img ) this._img.remove();

      if ( !this._iconName ) {
        this._removeSvg();
        this._stopListening();
        return;
      }

      // wait for the set, or for its icons, until the icon is found
      this._iconset = this._getIconset();
      if ( this._iconset?.applyIcon && this._iconset.applyIcon(this, this._iconName) ) {
        this._stopListening();
      } else {
        this._startListening();
      }
      return;
    }

    this._removeSvg();
    this._stopListening();
    if ( !this._img ) {
      this._img = document.createElement('img');
      this._img.style.width = '100%';
      this._img.style.height = '100%';
      this._img.draggable = false;
      this._img.alt = '';
    }
    this._img.src = this.src;
    this.renderRoot.appendChild(this._img);
  }

  /**
   * @description Removes the svg an iconset added, if any.
   */
  _removeSvg(){
    if ( this._iconset ) {
      this._iconset.removeIcon(this);
    } else if ( this._svgIcon ) {
      this._svgIcon.remove();
      this._svgIcon = null;
    }
  }

  /**
   * @description Listens for ucdlib-iconset-added on the window, once.
   */
  _startListening(){
    if ( this._listening ) return;
    window.addEventListener('ucdlib-iconset-added', this._onAddedIconset);
    this._listening = true;
  }

  /**
   * @description Stops listening for ucdlib-iconset-added.
   */
  _stopListening(){
    if ( !this._listening ) return;
    window.removeEventListener('ucdlib-iconset-added', this._onAddedIconset);
    this._listening = false;
  }

  /**
   * @description Whether the element shows an iconset's icon, rather than src's image: if icon is set, or src isn't.
   * @returns {Boolean}
   */
  _usesIconSet(){
    return !!this.icon || !this.src;
  }

  /**
   * @description Finds the icon's ucdlib-iconset in the document head.
   * @returns {Element|null}
   */
  _getIconset(){
    return document.head.querySelector(`ucdlib-iconset[name="${CSS.escape(this._iconsetName)}"]`);
  }

  /**
   * @description Registers the element.
   * @param {String} tagName - The tag name. Default: 'ucdlib-icon'
   */
  static define(tagName='ucdlib-icon'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
