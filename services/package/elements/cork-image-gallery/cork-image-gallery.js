import { LitElement } from 'lit';
import { render, styles } from "./cork-image-gallery.tpl.js";

import PhotoSwipe from 'photoswipe';
import PhotoSwipeLightbox from 'photoswipe/lightbox';
import PhotoSwipeDynamicCaption from 'photoswipe-dynamic-caption-plugin';

import { HeadingController, MutationObserverController } from '@ucd-lib/cork-theme/utils/controllers';
import photoswipeCss from '@ucd-lib/cork-theme/styles/js/ucdlib-sass/_photoswipe.css.js';

// Full size image dimensions measured when an item had none, by URL, shared by every gallery on the page
const measuredSizes = new Map();

// Measurements in progress, by URL
const measuring = new Map();

/**
 * @description Adds PhotoSwipe's styles to the document, once. Its lightbox is appended to document.body, outside any shadow DOM.
 */
function adoptPhotoswipeCss(){
  const sheet = photoswipeCss.styleSheet;
  if ( !sheet || document.adoptedStyleSheets.includes(sheet) ) return;
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
}

/**
 * @description A grid of image thumbnails that open full size in a lightbox (PhotoSwipe), with zoom, swipe and captions.
 *
 * Each image can be passed in one of two ways:
 * - a link to the full size image, wrapping its thumbnail
 * - just an img, which opens its own src.
 *
 * It's preferrable to give each link the full size image's width and height (data-pswp-width and data-pswp-height): the lightbox then opens smoothly from the thumbnail.
 * Without them, the element measures the image when its slide opens, so it may take a moment to settle the first time.
 *
 * @property {Boolean} poster - Shows only the first image, full width, with the title below it. Attribute: poster.
 * @property {String} groupLabel - The gallery's name for screen readers, which announce the images as a group with this name.
 * Use it to name a gallery without a title, since a title is only shown on a poster. Default: the title's text, or 'Image gallery'. Attribute: group-label.
 * @slot - The title and images. The title is an h1-h6, or an element with the data-heading attribute (see {@link HeadingController}),
 * rendered in the shadow DOM: shown below a poster, and otherwise only the gallery's name for screen readers, as campus does.
 * Each image is an a tag wrapping an img, with an href to the full size image, data-pswp-width and data-pswp-height, and a title for its caption; or an img.
 * @event cork-image-gallery-open - Fired when the lightbox opens. detail.index: the index of the image it opened at. Bubbles and is composed.
 * @event cork-image-gallery-close - Fired when the lightbox closes. Bubbles and is composed.
 * @example <caption>Import</caption>
 * import '@ucd-lib/cork-theme/elements/cork-image-gallery';
 *
 * // or the class only, without registering the element:
 * import CorkImageGallery from '@ucd-lib/cork-theme/elements/cork-image-gallery/cork-image-gallery.js';
 *
 * @example <caption>Basic</caption>
 * <cork-image-gallery group-label="Shields Library Reading Room">
 *   <a href="reading-room.jpg" data-pswp-width="2000" data-pswp-height="1333" title="The reading room after its renovation">
 *     <img src="reading-room-thumb.jpg" alt="Long wooden tables under tall windows">
 *   </a>
 *   <a href="stacks.jpg" data-pswp-width="2000" data-pswp-height="3000">
 *     <img src="stacks-thumb.jpg" alt="Rows of shelves">
 *   </a>
 * </cork-image-gallery>
 *
 * @example <caption>A poster, and an image without a link or dimensions</caption>
 * <cork-image-gallery poster>
 *   <h2>Shields Library Reading Room</h2>
 *   <img src="reading-room.jpg" alt="Long wooden tables under tall windows">
 * </cork-image-gallery>
 *
 * @example <caption>Opening from code</caption>
 * gallery.open(2);
 */
export default class CorkImageGallery extends LitElement {

  static get properties() {
    return {
      poster: { type: Boolean },
      groupLabel: { type: String, attribute: 'group-label' },
      _items: { state: true }
    }
  }

  static get styles() {
    return styles();
  }

  constructor() {
    super();
    this.render = render.bind(this);

    this.poster = false;
    this.groupLabel = '';
    this._items = [];
    this._headingEle = null;
    this._lightbox = null;

    this.ctl = {
      heading: new HeadingController(this),
      mutationObserver: new MutationObserverController(this, {childList: true, subtree: true, attributes: true}, this._onChildListMutation)
    };

    this.addEventListener('cork-heading-update', this._onHeadingUpdate.bind(this));
    this.addEventListener('click', this._onClick.bind(this));
  }

  /**
   * @description Adds PhotoSwipe's styles to the document, if they aren't already.
   */
  connectedCallback(){
    super.connectedCallback();
    adoptPhotoswipeCss();
  }

  /**
   * @description Closes and removes the lightbox.
   */
  disconnectedCallback(){
    this._lightbox?.destroy();
    this._lightbox = null;
    super.disconnectedCallback();
  }

  /**
   * @description Callback for MutationObserverController. Also runs when the host connects.
   * Reads the images from the direct children, and puts each in its own slot. Children that aren't images lose their item slot.
   */
  _onChildListMutation(){
    const items = [];
    for ( const child of Array.from(this.children) ) {
      if ( child === this._headingEle ) continue;
      const item = this._parseItem(child);
      if ( !item ) {
        if ( child.slot?.startsWith('item-') ) child.removeAttribute('slot');
        continue;
      }
      const slot = `item-${items.length}`;
      if ( child.slot !== slot ) child.slot = slot;
      items.push({ ...item, slot });
    }
    if ( !this._sameItems(items, this._items) ) this._items = items;
  }

  /**
   * @description Reads an image item from a direct child: an a wrapping an img, or an img.
   * @param {Element} child - A direct child.
   * @returns {Object|null} The item: src, width, height, caption, alt, thumbSrc, element (the child), linked; or null if it isn't an image.
   */
  _parseItem(child){
    if ( child.localName === 'a' ) {
      const img = child.querySelector('img');
      if ( !img || !child.getAttribute('href') ) return null;
      return {
        src: child.getAttribute('href'),
        width: Number(child.dataset.pswpWidth) || 0,
        height: Number(child.dataset.pswpHeight) || 0,
        caption: child.getAttribute('title') || '',
        alt: img.getAttribute('alt') || '',
        thumbSrc: img.currentSrc || img.getAttribute('src'),
        element: child,
        linked: true
      };
    }
    if ( child.localName === 'img' && child.getAttribute('src') ) {
      return {
        src: child.getAttribute('src'),
        width: 0,
        height: 0,
        caption: child.getAttribute('title') || '',
        alt: child.getAttribute('alt') || '',
        thumbSrc: child.currentSrc || child.getAttribute('src'),
        element: child,
        linked: false
      };
    }
    return null;
  }

  /**
   * @description Whether two item lists are the same, so the template only updates when the images change.
   * @param {Object[]} a - Items.
   * @param {Object[]} b - Items.
   * @returns {Boolean}
   */
  _sameItems(a, b){
    if ( a.length !== b.length ) return false;
    const keys = ['src', 'width', 'height', 'caption', 'alt', 'thumbSrc', 'element', 'linked', 'slot'];
    return a.every((item, i) => keys.every(key => item[key] === b[i][key]));
  }

  /**
   * @description Moves the light DOM title out of the item list, into an unrendered slot, when the HeadingController parses it,
   * since it's rendered in the shadow DOM. Ignores events from elements in the images.
   * @param {CustomEvent} e - cork-heading-update event
   */
  _onHeadingUpdate(e){
    if ( e.target !== this ) return;
    const headingEle = e.detail.heading?.headingEle || null;
    if ( this._headingEle && this._headingEle !== headingEle && this._headingEle.slot === 'heading' ) {
      this._headingEle.removeAttribute('slot');
    }
    if ( headingEle ) headingEle.slot = 'heading';
    this._headingEle = headingEle;
    this._onChildListMutation();
  }

  /**
   * @description Opens the lightbox at the clicked image. Clicks with a modifier key or a button other than the main one are left alone,
   * so the link can still open in a new tab.
   * @param {MouseEvent} e - The click event.
   */
  _onClick(e){
    if ( e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ) return;
    const path = e.composedPath();
    // A linked image is clicked in the light DOM; an img's link is in the shadow DOM, and carries its index
    const shadowLink = path.find(ele => ele instanceof Element && ele.hasAttribute?.('data-item-index'));
    const index = shadowLink ? Number(shadowLink.dataset.itemIndex) : this._items.findIndex(item => path.includes(item.element));
    if ( index < 0 ) return;
    e.preventDefault();
    this.open(index);
  }

  /**
   * @description Opens the lightbox.
   * @param {Number} index - Index of the image to open at. Default: 0
   */
  open(index=0){
    if ( !this._items.length ) return;
    adoptPhotoswipeCss();
    this._getLightbox().loadAndOpen(Math.min(Math.max(index, 0), this._items.length - 1), this._getDataSource());
  }

  /**
   * @description Closes the lightbox, if it's open.
   */
  close(){
    this._lightbox?.pswp?.close();
  }

  /**
   * @description The images as PhotoSwipe slide data. Sizes measured earlier are used for images without data-pswp-width and data-pswp-height.
   * @returns {Object[]}
   */
  _getDataSource(){
    return this._items.map(item => {
      const measured = measuredSizes.get(item.src);
      return {
        src: item.src,
        width: item.width || measured?.width || 0,
        height: item.height || measured?.height || 0,
        alt: item.alt,
        caption: item.caption,
        msrc: item.thumbSrc,
        element: item.element
      };
    });
  }

  /**
   * @description Creates the PhotoSwipe lightbox on first use, with campus's options, captions from each link's title,
   * and measuring of images without dimensions.
   * @returns {PhotoSwipeLightbox}
   */
  _getLightbox(){
    if ( this._lightbox ) return this._lightbox;
    const lightbox = new PhotoSwipeLightbox({
      pswpModule: PhotoSwipe,
      bgOpacity: .95,
      showHideOpacity: true,
      imageClickAction: 'zoom',
      paddingFn: () => ({ top: 30, bottom: 30, left: 70, right: 70 })
    });

    // Zoom from the thumbnail image, which is inside the link for linked items
    lightbox.addFilter('thumbEl', (thumbEl, itemData) => {
      const ele = itemData.element;
      return ele?.localName === 'img' ? ele : (ele?.querySelector('img') || thumbEl);
    });

    // An image without dimensions would show at no size. PhotoSwipe asks for each slide's data through this filter, whenever it builds
    // the slide, including preloaded ones: a measured size is used if there is one, otherwise the image is measured, and its slide rebuilt
    // once it has loaded, which asks for the data again
    lightbox.addFilter('itemData', (itemData, index) => {
      if ( itemData.width ) return itemData;
      const measured = measuredSizes.get(itemData.src);
      if ( measured ) return { ...itemData, ...measured };
      this._measure(itemData.src, () => lightbox.pswp?.refreshSlideContent(index));
      return itemData;
    });

    lightbox.on('afterInit', () => {
      this.dispatchEvent(new CustomEvent('cork-image-gallery-open', {
        detail: { index: lightbox.pswp.currIndex },
        bubbles: true,
        composed: true
      }));
    });
    lightbox.on('destroy', () => {
      this.dispatchEvent(new CustomEvent('cork-image-gallery-close', { bubbles: true, composed: true }));
    });

    new PhotoSwipeDynamicCaption(lightbox, {
      type: 'auto',
      captionContent: slide => slide.data.caption || ''
    });

    lightbox.init();
    this._lightbox = lightbox;
    return lightbox;
  }

  /**
   * @description Loads an image to record its natural size in measuredSizes, then calls back. Only one load runs per URL;
   * later calls for the same URL wait for it.
   * @param {String} src - The image's URL.
   * @param {Function} callback - Called once the size is recorded. Not called if the image fails to load.
   */
  _measure(src, callback){
    if ( !measuring.has(src) ) {
      measuring.set(src, new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          measuredSizes.set(src, { width: img.naturalWidth, height: img.naturalHeight });
          resolve();
        };
        img.onerror = reject;
        img.src = src;
      }).finally(() => measuring.delete(src)));
    }
    measuring.get(src).then(callback, () => {});
  }

  /**
   * @description Registers the element as a custom element.
   * @param {String} tagName - Tag name to register. Default: 'cork-image-gallery'
   */
  static define(tagName='cork-image-gallery'){
    if ( !customElements.get(tagName) ) customElements.define(tagName, this);
  }

}
