import { LitElement } from 'lit';
import { render } from './cork-theme-code-example.tpl.js';

import { MainDomElementMixin } from '@ucd-lib/cork-theme/utils/mixins';

// A stand-in for an example image that doesn't load: the docs' examples use made-up paths, e.g. /images/books/right-ho-jeeves.jpg
const PLACEHOLDER_COLOR = '%23dbeaf7';
const PLACEHOLDER_SIZE = { width: 640, height: 480 };

/**
 * @description An HTML example from the docs, with buttons to show it rendered and to edit it, for code blocks tagged
 * `html preview` in markdown (see MarkdownController). The example renders in the page, not a shadow root, so the global
 * stylesheet styles it, and cork-* elements in it work, as they would in an app. Images that don't load are swapped for
 * placeholders of their size, as are background images set in inline styles, e.g. a section's --layout-section-bg-url.
 * @property {String} code - The example's HTML, as written in the docs.
 * @property {Boolean} showing - Whether the rendered example is shown. Attribute: showing.
 * @property {Boolean} editing - Whether the code is editable. Editing also shows the example. Attribute: editing.
 * @fires cork-theme-code-example-toggle - When the example is shown or hidden. detail: {showing}.
 * @example
 * const example = document.createElement('cork-theme-code-example');
 * example.code = '<a href="#" class="btn btn--primary">Renew Right Ho, Jeeves</a>';
 * pre.replaceWith(example);
 */
export default class CorkThemeCodeExample extends MainDomElementMixin(LitElement) {

  static get properties() {
    return {
      code: { type: String },
      showing: { type: Boolean, reflect: true },
      editing: { type: Boolean, reflect: true },
      _draft: { state: true }
    };
  }

  constructor() {
    super();
    this.render = render.bind(this);
    this.code = '';
    this.showing = false;
    this.editing = false;
    this._draft = '';
    this._onPreviewError = this._onPreviewError.bind(this);
  }

  /**
   * @description Lit lifecycle method. Starts the draft from the code, when the code is set.
   * @param {Map} props - Changed properties.
   */
  willUpdate(props) {
    if ( props.has('code') ) this._draft = this.code;
  }

  /**
   * @description Lit lifecycle method. Fires cork-theme-code-example-toggle when the example is shown or hidden (MarkdownController
   * counts them, for a show or hide all button). Swaps any example images that didn't load for placeholders. Images that fail later
   * are caught by the preview's error listener; background images in inline styles are checked by loading them.
   * @param {Map} props - Changed properties.
   */
  updated(props) {
    if ( props.has('showing') && props.get('showing') !== undefined ) {
      this.dispatchEvent(new CustomEvent('cork-theme-code-example-toggle', {
        bubbles: true,
        composed: true,
        detail: { showing: this.showing }
      }));
    }
    const preview = this.querySelector('.code-example__preview');
    if ( !preview ) return;
    if ( !preview._corkErrorListener ) {
      preview.addEventListener('error', this._onPreviewError, true);
      preview._corkErrorListener = true;
    }
    for ( const img of preview.querySelectorAll('img') ) {
      if ( img.complete && !img.naturalWidth ) this._usePlaceholder(img);
    }
    for ( const ele of preview.querySelectorAll('[style*="url("]') ) this._checkStyleImages(ele);
  }

  /**
   * @description Whether the example has been edited.
   * @returns {Boolean}
   */
  get changed() {
    return this._draft !== this.code;
  }

  /**
   * @description Shows or hides the rendered example.
   */
  toggleShowing() {
    this.showing = !this.showing;
  }

  /**
   * @description Starts or stops editing. Editing shows the example, so changes appear as they're typed.
   */
  toggleEditing() {
    this.editing = !this.editing;
    if ( this.editing ) this.showing = true;
  }

  /**
   * @description Puts the example back as the docs have it.
   */
  reset() {
    this._draft = this.code;
  }

  /**
   * @description Input listener for the editor: updates the example.
   * @param {InputEvent} e - The event.
   */
  _onInput(e) {
    this._draft = e.target.value;
  }

  /**
   * @description Capturing error listener on the preview: swaps an image that fails to load for a placeholder.
   * @param {Event} e - The event.
   */
  _onPreviewError(e) {
    if ( e.target instanceof HTMLImageElement ) this._usePlaceholder(e.target);
  }

  /**
   * @description Replaces an image with a plain placeholder of its width and height, so the example's layout still shows.
   * @param {HTMLImageElement} img - The image.
   */
  _usePlaceholder(img) {
    if ( img.dataset.placeholder ) return;
    const width = img.getAttribute('width') || PLACEHOLDER_SIZE.width;
    const height = img.getAttribute('height') || PLACEHOLDER_SIZE.height;
    img.dataset.placeholder = img.getAttribute('src') || '';
    img.src = this._placeholderSrc(width, height);
  }

  /**
   * @description Swaps the images an element's inline style points to, e.g. a section's --layout-section-bg-url, for placeholders,
   * if they don't load.
   * @param {Element} ele - An element in the preview with url(...) in its style attribute.
   */
  _checkStyleImages(ele) {
    const style = ele.getAttribute('style');
    if ( ele.dataset.placeholderStyle === style ) return;
    ele.dataset.placeholderStyle = style;
    for ( const [match, src] of style.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g) ) {
      if ( src.startsWith('data:') ) continue;
      const img = new Image();
      img.onerror = () => {
        const current = ele.getAttribute('style') || '';
        if ( !current.includes(match) ) return;
        const updated = current.replace(match, `url("${this._placeholderSrc(PLACEHOLDER_SIZE.width, PLACEHOLDER_SIZE.height)}")`);
        ele.dataset.placeholderStyle = updated;
        ele.setAttribute('style', updated);
      };
      img.src = src;
    }
  }

  /**
   * @description A placeholder image: a plain rectangle in a light brand blue.
   * @param {Number|String} width - Its width.
   * @param {Number|String} height - Its height.
   * @returns {String} A data URI.
   */
  _placeholderSrc(width, height) {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='100%25' height='100%25' fill='${PLACEHOLDER_COLOR}'/%3E%3C/svg%3E`;
  }

}

customElements.define('cork-theme-code-example', CorkThemeCodeExample);
