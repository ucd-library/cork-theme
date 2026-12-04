import { LitElement } from 'lit';
import { render, styles } from "./cork-slideshow.tpl.js";

import '@awesome.me/webawesome/dist/components/carousel/carousel.js';
import '@awesome.me/webawesome/dist/components/carousel-item/carousel-item.js';

import { MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';

/**
 * @description A slideshow of images, with optional titles and captions, and an optional strip of thumbnails that jump to a slide.
 * It has previous and next buttons, dots, mouse dragging and touch swiping, and loops from the last slide to the first.
 *
 * Built on Web Awesome's carousel (wa-carousel), which this package lists as an optional peer dependency:
 * apps that use cork-slideshow must install it themselves, with npm install @awesome.me/webawesome.
 *
 * Each slide is a figure, with an img, an optional data-title, and an optional figcaption; or just an img.
 * A caption's text formatting (e.g. strong, em) is kept, but links are shown as plain text, so they don't interfere with dragging and swiping.
 * @property {Boolean} thumbnails - Shows a strip of thumbnails below the slideshow, which jump to their slide. Hidden on small screens, as campus does. Attribute: thumbnails.
 * @property {String} aspectRatio - The slides' shape, as a CSS aspect ratio, e.g. '4/3'. The thumbnails use it too. Default: '16/9'. Attribute: aspect-ratio.
 * @property {Boolean} contain - Shows each whole image, with black bars if its shape doesn't match, rather than cropping it to fill the slide.
 * @slot - The slides: figure elements, each with an img, an optional data-title attribute, and an optional figcaption; or img elements.
 * Not shown themselves: the element shows copies. An image's data-thumb-src (or its figure's) is used for its thumbnail, instead of its src.
 * @event cork-slideshow-change - Fired when the slideshow moves to another slide. detail.index: the new slide's index. Bubbles and is composed.
 * @example <caption>Import</caption>
 * // first, in your app: npm install @awesome.me/webawesome
 * import '@ucd-lib/cork-theme/elements/cork-slideshow';
 *
 * // or the class only, without registering the element:
 * import CorkSlideshow from '@ucd-lib/cork-theme/elements/cork-slideshow/cork-slideshow.js';
 *
 * @example <caption>Figures, and a bare img, with thumbnails</caption>
 * <cork-slideshow thumbnails>
 *   <figure data-title="Reading Room">
 *     <img src="reading-room.jpg" alt="Long tables under tall windows">
 *     <figcaption>Open <strong>24 hours</strong> during finals.</figcaption>
 *   </figure>
 *   <figure>
 *     <img src="lobby.jpg" alt="The main lobby">
 *     <figcaption>A caption without a title.</figcaption>
 *   </figure>
 *   <img src="stacks.jpg" alt="Rows of shelves" data-thumb-src="stacks-small.jpg">
 * </cork-slideshow>
 *
 * @example <caption>Another shape, with whole images</caption>
 * <cork-slideshow aspect-ratio="4/3" contain>
 *   <img src="map.jpg" alt="An 1850 map of Davis">
 *   <img src="letter.jpg" alt="A handwritten letter">
 * </cork-slideshow>
 *
 * @example <caption>Following and changing the slide</caption>
 * slideshow.addEventListener('cork-slideshow-change', e => console.log(e.detail.index));
 * slideshow.goToSlide(2);
 *
 * @example <caption>In a Lit template, following the slide</caption>
 * html`
 *   <cork-slideshow
 *     @cork-slideshow-change=${e => this.slideIndex = e.detail.index}>
 *     ${this.photos.map(photo => html`<img src=${photo.src} alt=${photo.alt}>`)}
 *   </cork-slideshow>
 * `
 */
export default class CorkSlideshow extends LitElement {

  static get properties() {
    return {
      thumbnails: { type: Boolean },
      aspectRatio: { type: String, attribute: 'aspect-ratio' },
      contain: { type: Boolean, reflect: true },
      _slides: { state: true },
      _active: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.thumbnails = false;
    this.aspectRatio = '16/9';
    this.contain = false;
    this._slides = [];
    this._active = 0;
    this._snapshot = '';

    this.ctl = {
      mutationObserver: new MutationObserverController(
        this,
        {childList: true, subtree: true, characterData: true, attributes: true},
        this._onChildListMutation
      )
    };
  }

  /**
   * @description The shadow DOM carousel.
   * @returns {HTMLElement|null}
   */
  get carouselEle(){
    return this.renderRoot?.querySelector?.('wa-carousel') || null;
  }

  /**
   * @description Callback for MutationObserverController. Also runs when the host connects.
   * Reads the slides from the direct children, and updates the slideshow if they changed.
   */
  _onChildListMutation(){
    const slides = Array.from(this.children).map(child => this._parseSlide(child)).filter(Boolean);
    const snapshot = JSON.stringify(slides.map(({ captionNodes, ...slide }) => slide));
    if ( snapshot === this._snapshot ) return;
    this._snapshot = snapshot;
    this._slides = slides;
    if ( this._active >= slides.length ) this._active = 0;
  }

  /**
   * @description Reads a slide from a direct child: a figure with an img, or an img.
   * @param {Element} child - A direct child.
   * @returns {Object|null} The slide: src, srcset, sizes, alt, width, height, thumbSrc, title, captionHtml, and captionNodes (a fragment of copies of the figcaption's contents); or null.
   */
  _parseSlide(child){
    const img = child.localName === 'img' ? child : (child.localName === 'figure' ? child.querySelector('img') : null);
    if ( !img?.getAttribute('src') ) return null;
    const figcaption = child.localName === 'figure' ? child.querySelector('figcaption') : null;
    const captionHtml = figcaption?.innerHTML.trim() || '';
    let captionNodes = null;
    if ( captionHtml ) {
      captionNodes = document.createDocumentFragment();
      figcaption.childNodes.forEach(node => captionNodes.append(node.cloneNode(true)));
      // The caption doesn't take clicks, so links are unwrapped to their text, rather than left reachable only by keyboard
      captionNodes.querySelectorAll('a').forEach(a => a.replaceWith(...a.childNodes));
    }
    return {
      src: img.getAttribute('src'),
      srcset: img.getAttribute('srcset') || '',
      sizes: img.getAttribute('sizes') || '',
      alt: img.getAttribute('alt') || '',
      width: img.getAttribute('width') || '',
      height: img.getAttribute('height') || '',
      thumbSrc: child.dataset.thumbSrc || img.dataset.thumbSrc || img.getAttribute('src'),
      title: child.localName === 'figure' ? (child.dataset.title || '').trim() : '',
      captionHtml,
      captionNodes
    };
  }

  /**
   * @description Follows the carousel's slide changes: highlights the thumbnail, scrolls it into view, and fires cork-slideshow-change.
   * @param {CustomEvent} e - The carousel's wa-slide-change event.
   */
  _onSlideChange(e){
    e.stopPropagation();
    this._active = e.detail.index;
    this.dispatchEvent(new CustomEvent('cork-slideshow-change', {
      detail: { index: this._active },
      bubbles: true,
      composed: true
    }));
    this.updateComplete.then(() => {
      this.renderRoot.querySelector('.slideshow-nav__thumb--active')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }

  /**
   * @description Moves the slideshow to a slide.
   * @param {Number} index - The slide's index.
   */
  goToSlide(index){
    this.carouselEle?.goToSlide(index);
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-slideshow'
   */
  static define(tagName='cork-slideshow'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
