/**
 * @file Runs first in every prebuilt bundle (see ../bundles.js): works out the bundle's settings, before any element or icon
 * module loads.
 *
 * Settings come from window.CORK_THEME_BUNDLE, which the /bundle endpoint prepends to downloaded bundles, or else from the query
 * string of the URL the bundle was loaded from, e.g. /bundle?icon=cork&no-fonts. The bundle's origin (the docs site, unless it's
 * self-hosted) is where it loads chunks, fonts and images from, and, in the cork-icon builds, where cork-icon's API is.
 *
 * __CORK_BUNDLE_VERSION__, __CORK_BUNDLE_BUILD__ and __CORK_BUNDLE_ICON__ are set at build time by webpack's DefinePlugin.
 */
import ownUrl from 'cork-bundle-own-url';

const preset = window.CORK_THEME_BUNDLE || {};
const url = ownUrl ? new URL(ownUrl, location.href) : null;
const params = url?.searchParams || new URLSearchParams();
const origin = preset.origin || url?.origin || location.origin;

/**
 * @description Resolves assets-url: an absolute URL, or a path relative to the bundle's own URL (e.g. '.' for files next to a
 * self-hosted bundle). Without one, assets load from the bundle's origin.
 * @param {String} value - The assets-url setting, if any.
 * @returns {String} The base URL, without a trailing slash.
 */
function resolveAssetsUrl(value) {
  if ( !value ) return origin;
  return new URL(value, url || location.href).href.replace(/\/+$/, '');
}

/**
 * @description The bundle's settings, also kept as window.corkThemeBundle for debugging.
 * @type {Object}
 * @property {String} version - The cork-theme version, e.g. '1.2.0'.
 * @property {String} build - The build, e.g. 'theme-cork' or 'suite-fa'.
 * @property {String} icon - The icon system: 'cork', 'ucdlib', 'fa', or '' for none.
 * @property {String} origin - Where the bundle was served from.
 * @property {Boolean} fonts - Whether to load the theme fonts (setFontFaces).
 * @property {Boolean} images - Whether to set the theme image properties (setImageCssCustomProperties).
 * @property {String} assetsUrl - The base URL of the fonts and images folders.
 */
const settings = {
  version: __CORK_BUNDLE_VERSION__,
  build: __CORK_BUNDLE_BUILD__,
  icon: __CORK_BUNDLE_ICON__,
  origin,
  fonts: preset.fonts ?? !params.has('no-fonts'),
  images: preset.images ?? !params.has('no-images'),
  assetsUrl: resolveAssetsUrl(preset.assetsUrl ?? params.get('assets-url'))
};

// any chunks load from the docs site's copy of this build
__webpack_public_path__ = `${origin}/bundle/files/${settings.version}/${settings.build}/`;

// cork-icon reads its settings when it loads: point its API at the bundle's origin, unless the page has set its own
if ( settings.icon === 'cork' ) {
  window.corkIconConfig = { apiDomain: origin, ...(window.corkIconConfig || {}) };
}

window.corkThemeBundle = settings;

export default settings;
