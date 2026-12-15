/**
 * @file Utility functions for managing theme assets, such as images and fonts.
 */

import imageProperties from '../../styles/image-properties.js';
import fontFaces from '../../styles/font-faces.js';

/**
 * @description Wraps a URL in a CSS url() value, escaping double quotes.
 * @param {String} url - Image URL or data URI.
 * @returns {String} e.g. 'url("/images/bar.webp")'
 */
export function cssUrl(url) {
  return `url("${url.replace(/"/g, '%22')}")`;
}

/**
 * @description Value for an element-level --cork-image-* override, for use with Lit's styleMap. Images come from those
 * custom properties (see setImageCssCustomProperties); an unset override returns undefined, which styleMap leaves out,
 * so the document's value applies.
 * @param {String} url - Override image URL, if any.
 * @returns {String|undefined} e.g. 'url("/images/bar.webp")', or undefined if no URL.
 */
export function optionalCssUrl(url) {
  return url ? cssUrl(url) : undefined;
}

// Campus's quick links tray accent (nav-tray-quicklinks-bg1.svg) is its toggle icon, scaled up and cropped off the top left.
// These are its viewBox and stroke, as fractions of the (rotated) icon's bounds, so any icon gets the same treatment.
// Campus's bolt is a long diagonal, which crosses the strips the tray's links leave uncovered; most icons are compact, so they're
// turned to do the same.
const ACCENT_CROP = { x: .12, y: .25, width: .82 };
const ACCENT_ASPECT = 274 / 372;
const ACCENT_STROKE_WIDTH = 2.5;
const ACCENT_ROTATE = -25;

/**
 * @description Gets an icon element's SVG, for use as an image, e.g. with svgToDataUri(). Reads:
 * - an svg element, including the one Font Awesome's SVG+JS mode swaps an <i class="fa-…"> for;
 * - a cork-icon, via its getIconData() method, whatever its fetch-strategy, so it works for an icon that's never shown.
 *   cork-theme doesn't import cork-icon: the element is duck-typed, and waited for if it isn't defined yet;
 * - any element with an svg in its shadow root, e.g. ucdlib-icon. An icon that draws its svg later, e.g. a ucdlib-icon whose
 *   iconset hasn't loaded yet, is waited for, up to opts.timeout.
 *
 * A Font Awesome <i> that hasn't been swapped yet (or webfont Font Awesome, which never is) has no SVG, and returns null.
 * @param {Element} ele - The icon element.
 * @param {Object} opts - Options.
 * @param {Number} opts.timeout - How long to wait, in ms, for a custom element to be defined and draw its svg. Default: 3000
 * @returns {Promise<String|null>} The SVG markup, or null if there isn't one.
 * @example
 * import { getIconSvg } from '@ucd-lib/cork-theme/utils/assets';
 *
 * const svg = await getIconSvg(document.querySelector('cork-icon[icon="fas.book"]'));
 */
export async function getIconSvg(ele, opts={}) {
  if ( !ele ) return null;
  if ( ele instanceof SVGSVGElement ) return new XMLSerializer().serializeToString(ele);
  if ( ele.localName === 'cork-icon' ) {
    await customElements.whenDefined('cork-icon');
    if ( typeof ele.getIconData !== 'function' ) return null;
    const data = await ele.getIconData();
    return data?.contents || null;
  }
  const shadowSvg = await _waitForShadowSvg(ele, opts.timeout ?? 3000);
  return shadowSvg ? new XMLSerializer().serializeToString(shadowSvg) : null;
}

/**
 * @description Waits for a custom element to be defined and to have an svg in its shadow root, e.g. a ucdlib-icon once its
 * iconset loads. Returns at once for an element that isn't custom, or already has one.
 * @param {Element} ele - The element.
 * @param {Number} timeout - The longest to wait, in ms.
 * @returns {Promise<SVGSVGElement|null>} The svg, or null if none appeared in time.
 */
async function _waitForShadowSvg(ele, timeout) {
  const find = () => ele.shadowRoot?.querySelector('svg') || null;
  if ( find() || !ele.localName.includes('-') || timeout <= 0 ) return find();

  const deadline = Date.now() + timeout;
  const timer = ms => new Promise(resolve => setTimeout(resolve, ms));
  if ( !customElements.get(ele.localName) ) {
    await Promise.race([customElements.whenDefined(ele.localName), timer(timeout)]);
  }
  if ( find() || !ele.shadowRoot ) return find();

  return new Promise(resolve => {
    const observer = new MutationObserver(() => {
      if ( !find() ) return;
      observer.disconnect();
      resolve(find());
    });
    observer.observe(ele.shadowRoot, { childList: true, subtree: true });
    timer(Math.max(0, deadline - Date.now())).then(() => {
      observer.disconnect();
      resolve(find());
    });
  });
}

/**
 * @description Converts SVG markup to a base64 data URI, for a CSS url(), e.g. with cssUrl().
 * The svg gets the SVG namespace, which an image needs, if the markup doesn't have it.
 * @param {String|SVGSVGElement} svg - SVG markup or element.
 * @returns {String} e.g. 'data:image/svg+xml;base64,PHN2Zy…'
 * @example
 * import { cssUrl, getIconSvg, svgToDataUri } from '@ucd-lib/cork-theme/utils/assets';
 *
 * const svg = await getIconSvg(iconElement);
 * element.style.setProperty('--my-icon', cssUrl(svgToDataUri(svg)));
 */
export function svgToDataUri(svg) {
  const markup = new XMLSerializer().serializeToString(_toSvgElement(svg));
  return `data:image/svg+xml;base64,${_base64(markup)}`;
}

/**
 * @description Makes the quick links tray's accent image from an icon's SVG, as campus does with its lightning bolt:
 * the icon, in white and faint, turned, scaled up and cropped off the top left. Any fill or stroke colours in the icon are replaced.
 * The defaults suit most compact icons; each icon's shape differs, so tune it with the options below until enough of it shows around the tray's links.
 * @param {String|SVGSVGElement} svg - The icon's SVG markup or element. Needs a viewBox, which icons have.
 * @param {Object} opts - Options.
 * @param {String} opts.style - 'outline' (the default: the icon's edges, like campus's) or 'fill' (the solid icon).
 * @param {String} opts.color - The colour. Default: 'white'.
 * @param {Number} opts.opacity - The opacity. Default: .3 for outline, .12 for fill.
 * @param {Number} opts.rotate - Degrees to turn the icon, clockwise, so a compact icon sweeps across the tray's corner as campus's
 * diagonal bolt does. Default: -25. 0 leaves it upright.
 * @param {Number} opts.scale - How much bigger to draw the icon, growing from the top left corner, e.g. 1.5. Default: 1.
 * @param {Number} opts.x - Moves the icon right (or left, if negative), as a percentage of the accent's width. Default: 0.
 * @param {Number} opts.y - Moves the icon down (or up, if negative), as a percentage of the accent's height. Default: 0.
 * @param {Number} opts.strokeWidth - The outline's width, as a percentage of the icon's size. Default: 2.5. Ignored for 'fill'.
 * @returns {String} The accent's SVG markup.
 * @example
 * import { cssUrl, svgToAccent, svgToDataUri } from '@ucd-lib/cork-theme/utils/assets';
 *
 * const accent = cssUrl(svgToDataUri(svgToAccent(svg, { style: 'fill' })));
 *
 * // smaller, and nudged right and down into view
 * const bookAccent = svgToAccent(svg, { scale: .8, x: 10, y: 10 });
 */
export function svgToAccent(svg, opts={}) {
  const style = opts.style === 'fill' ? 'fill' : 'outline';
  const color = opts.color || 'white';
  const opacity = opts.opacity ?? (style === 'fill' ? .12 : .3);
  const ele = _toSvgElement(svg);

  for ( const child of ele.querySelectorAll('*') ) {
    ['fill', 'stroke', 'stroke-width', 'style', 'class', 'opacity'].forEach(attr => child.removeAttribute(attr));
  }
  for ( const attr of ['class', 'style', 'role', 'aria-hidden', 'focusable', 'data-prefix', 'data-icon'] ) {
    ele.removeAttribute(attr);
  }

  // turn the icon about its centre, and crop from the bounds of the turned viewBox
  const [x, y, w, h] = _viewBox(ele);
  const rotate = opts.rotate ?? ACCENT_ROTATE;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rad = rotate * Math.PI / 180;
  const boundsWidth = Math.abs(w * Math.cos(rad)) + Math.abs(h * Math.sin(rad));
  const boundsHeight = Math.abs(w * Math.sin(rad)) + Math.abs(h * Math.cos(rad));
  if ( rotate ) {
    const group = ele.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('transform', `rotate(${rotate} ${cx} ${cy})`);
    group.append(...ele.childNodes);
    ele.append(group);
  }

  // a smaller viewBox from the same top left corner draws the icon bigger; moving the viewBox moves the icon the other way
  const scale = opts.scale > 0 ? opts.scale : 1;
  const width = boundsWidth * ACCENT_CROP.width / scale;
  const height = width * ACCENT_ASPECT;
  ele.setAttribute('viewBox', [
    cx - boundsWidth / 2 + boundsWidth * ACCENT_CROP.x - width * (opts.x || 0) / 100,
    cy - boundsHeight / 2 + boundsHeight * ACCENT_CROP.y - height * (opts.y || 0) / 100,
    width,
    height
  ].join(' '));
  ele.setAttribute('width', 372);
  ele.setAttribute('height', 274);
  ele.setAttribute('opacity', opacity);
  if ( style === 'fill' ) {
    ele.setAttribute('fill', color);
  } else {
    ele.setAttribute('fill', 'none');
    ele.setAttribute('stroke', color);
    ele.setAttribute('stroke-width', Math.max(w, h) * (opts.strokeWidth ?? ACCENT_STROKE_WIDTH) / 100);
    ele.setAttribute('stroke-linejoin', 'round');
  }
  return new XMLSerializer().serializeToString(ele);
}

/**
 * @description Copies SVG markup or an element into a new, detached svg element, which can be changed freely.
 * Markup is parsed as HTML, so it doesn't need the SVG namespace. A slot attribute, which only matters on the page, is removed.
 * @param {String|SVGSVGElement} svg - SVG markup or element.
 * @returns {SVGSVGElement}
 */
function _toSvgElement(svg) {
  const ele = svg instanceof SVGSVGElement ?
    svg.cloneNode(true) :
    new DOMParser().parseFromString(svg, 'text/html').querySelector('svg');
  if ( !ele ) throw new Error('No svg element in the markup');
  ele.removeAttribute('slot');
  return ele;
}

/**
 * @description Reads an svg's viewBox, falling back to its width and height.
 * @param {SVGSVGElement} ele - The svg.
 * @returns {Number[]} [x, y, width, height]
 */
function _viewBox(ele) {
  const viewBox = (ele.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  if ( viewBox.length === 4 && viewBox.every(Number.isFinite) ) return viewBox;
  return [0, 0, parseFloat(ele.getAttribute('width')) || 24, parseFloat(ele.getAttribute('height')) || 24];
}

/**
 * @description Base64-encodes a string as UTF-8, which btoa() alone can't do for characters outside Latin-1.
 * @param {String} str - The string.
 * @returns {String}
 */
function _base64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for ( let i = 0; i < bytes.length; i += 0x8000 ) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

/**
 * @description Points the theme's large images at a host or directory, by setting each --cork-image-* custom css property.
 * @param {String} host - Base URL of the images, e.g. '/images/cork-theme' or 'https://cdn.example.edu/images'.
 * Holds the files copied by `npx cork-theme copy-images`.
 * @param {Object} opts - Options.
 * @param {Document|ShadowRoot} opts.root - Where to add the style tag. Default: document.
 * @param {String} opts.selector - Selector the properties are set on. Default: ':root', or ':host' if opts.root is a shadow root.
 * @returns {Object} The properties set, keyed by name.
 */
export function setImageCssCustomProperties(host, opts={}) {
  const root = opts.root || document;
  const isShadowRoot = root instanceof ShadowRoot;
  const selector = opts.selector || (isShadowRoot ? ':host' : ':root');
  const base = host.replace(/\/+$/, '');
  const set = {};
  for ( const { property, file } of imageProperties ) {
    set[property] = cssUrl(`${base}/${file}`);
  }

  const id = 'cork-theme-image-properties';
  let style = root.getElementById(id);
  if ( !style ) {
    style = document.createElement('style');
    style.id = id;
    ( isShadowRoot ? root : root.head ).prepend(style);
  }
  const declarations = Object.entries(set).map(([property, value]) => `  ${property}: ${value};`).join('\n');
  style.textContent = `${selector} {\n${declarations}\n}`;

  return set;
}

/**
 * @description Loads the theme fonts from a host using the FontFace API.
 * @param {String} host - Base URL of the fonts, e.g. '/fonts/cork-theme'. 
 * Holds the files copied by `npx cork-theme copy-fonts`.
 * @param {Object} opts - Options.
 * @param {FontFaceSet} opts.fontFaceSet - Where to add the faces. Default: document.fonts.
 * @returns {FontFace[]} The faces added. Each loads when the page first uses it.
 */
export function setFontFaces(host, opts={}) {
  const fontFaceSet = opts.fontFaceSet || document.fonts;
  const base = host.replace(/\/+$/, '');
  return fontFaces.map(({ family, src, ...descriptors }) => {
    const source = src.map(({ path, format }) => `${cssUrl(`${base}/${path}`)} format("${format}")`).join(', ');
    const face = new FontFace(family, source, descriptors);
    fontFaceSet.add(face);
    return face;
  });
}
