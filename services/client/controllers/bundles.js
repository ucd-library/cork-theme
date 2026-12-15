import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';

import logger from '../dev/lib/logger.js';
import config from '../dev/lib/config.js';
import renderTestPage from './bundle-test-page.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @description Where the built bundles are, a folder per version (see package-tools/lib/bundles.js).
 */
const BUNDLES_DIR = path.join(__dirname, '../bundles');

// The icon param's values, and the build each kind of bundle uses for them
export const ICONS = ['', 'cork', 'ucdlib', 'fa'];
const FILES = { theme: 'cork-theme.js', suite: 'cork-suite.js' };

// Browsers keep an exact version for a year without checking back: versions are never replaced (see package-tools bundles upload).
// The newest version, or a version prefix, can change, so it's only kept briefly. In local dev, nothing is cached.
const CACHE_VERSION = 'public, max-age=31536000, immutable';
const CACHE_LATEST = 'public, max-age=300';
const CACHE_NONE = 'no-cache';

const SOURCE_MAP_COMMENT = /\n?\/\/# sourceMappingURL=\S+\s*$/;

/**
 * @description The /bundle routes: prebuilt cork-theme bundles for pages without a build. See docs/getting-started/bundles.md.
 * - GET /bundle: a bundle, chosen by query params (ver, icon, cork-suite, no-fonts, no-images, no-styles, assets-url, download).
 * - GET /bundle/versions: the versions, newest first, with their manifests, and the options.
 * - GET /bundle/assets?ver=: a version's fonts and images, as a zip, for self-hosting with assets-url.
 * - GET /bundle/files/<version>/...: a version's files as built, e.g. source maps and style-ucdlib.css.
 * - GET /bundle/test: a page that loads a bundle, with a form to change its params.
 * @type {import('express').Router}
 */
const router = express.Router();
logger.info(`Serving bundles from ${BUNDLES_DIR}`);

router.get('/bundle', async (req, res) => {
  const opts = readParams(req.query);
  if ( !ICONS.includes(opts.icon) ) {
    return res.status(400).type('text/plain').send(`Unknown icon '${opts.icon}'. Use one of: cork, ucdlib, fa, or leave it empty`);
  }
  const version = await resolveVersion(opts.ver);
  if ( !version ) return notFound(res, `No bundle version matches '${opts.ver || 'newest'}'`);

  const kind = opts.suite ? 'suite' : 'theme';
  const build = `${kind}-${opts.icon || 'none'}`;
  const file = FILES[kind];
  let main;
  let styles = '';
  try {
    main = await fs.readFile(path.join(BUNDLES_DIR, version, build, file), 'utf8');
    if ( !opts.noStyles ) styles = await fs.readFile(path.join(BUNDLES_DIR, version, 'styles.js'), 'utf8');
  } catch (e) {
    return notFound(res, `Version ${version} has no ${build} build`);
  }
  main = main.replace(SOURCE_MAP_COMMENT, '');

  const parts = [];
  if ( opts.download ) {
    // a self-hosted copy can't read its settings from the docs site's URL, so they're set before it runs
    const preset = { origin: requestOrigin(req), fonts: !opts.noFonts, images: !opts.noImages };
    if ( opts.assetsUrl ) preset.assetsUrl = opts.assetsUrl;
    parts.push(`window.CORK_THEME_BUNDLE = ${JSON.stringify(preset)};`, main, styles);
    const name = `${opts.suite ? 'cork-suite' : 'cork-theme'}-${version}${opts.icon ? `-${opts.icon}` : ''}.js`;
    res.attachment(name);
  } else {
    // the styles go after the bundle, so the bundle's lines (and its source map) are unchanged
    parts.push(main, styles, `//# sourceMappingURL=/bundle/files/${version}/${build}/${file}.map`);
  }

  res.set('Cache-Control', cacheControl(opts.ver, version));
  res.set('X-Cork-Theme-Bundle', `${version} ${build}`);
  res.type('application/javascript; charset=utf-8').send(parts.filter(Boolean).join('\n') + '\n');
});

router.get('/bundle/versions', async (req, res) => {
  const versions = [];
  for ( const version of await listVersions() ) {
    versions.push(await readManifest(version));
  }
  res.set('Cache-Control', config.app.isDevEnv ? CACHE_NONE : CACHE_LATEST);
  res.json({
    newest: versions[0]?.version || null,
    versions,
    params: {
      ver: 'A version, e.g. 1.2.0, or a prefix, e.g. 1, for the newest match. Default: newest',
      icon: ICONS.filter(Boolean),
      flags: ['cork-suite', 'no-fonts', 'no-images', 'no-styles', 'download'],
      'assets-url': 'Where fonts and images load from: a URL, or a path relative to the bundle'
    }
  });
});

router.get('/bundle/assets', async (req, res) => {
  const version = await resolveVersion(req.query.ver);
  if ( !version ) return notFound(res, `No bundle version matches '${req.query.ver || 'newest'}'`);
  res.set('Cache-Control', cacheControl(req.query.ver, version));
  res.download(path.join(BUNDLES_DIR, version, 'assets.zip'), `cork-theme-assets-${version}.zip`, err => {
    if ( err && !res.headersSent ) notFound(res, `Version ${version} has no assets.zip`);
  });
});

router.get('/bundle/test', async (req, res) => {
  const opts = readParams(req.query);
  const versions = await listVersions();
  const version = await resolveVersion(opts.ver);
  const manifest = version ? await readManifest(version) : null;
  res.set('Cache-Control', CACHE_NONE);
  res.type('html').send(renderTestPage({ ...opts, versions, version, manifest, icons: ICONS }));
});

router.use('/bundle/files',
  express.static(BUNDLES_DIR, {
    index: false,
    setHeaders: res => res.set('Cache-Control', config.app.isDevEnv ? CACHE_NONE : CACHE_VERSION)
  }),
  (req, res) => notFound(res, 'Not found')
);

/**
 * @description Reads the /bundle query params. Flags count as set when present, with or without a value.
 * @param {Object} query - The request's query.
 * @returns {Object} ver, icon, suite, noFonts, noImages, noStyles, assetsUrl and download.
 */
export function readParams(query={}) {
  const flag = name => name in query && query[name] !== 'false';
  return {
    ver: typeof query.ver === 'string' ? query.ver.trim() : '',
    icon: typeof query.icon === 'string' ? query.icon.trim() : '',
    suite: flag('cork-suite'),
    noFonts: flag('no-fonts'),
    noImages: flag('no-images'),
    noStyles: flag('no-styles'),
    assetsUrl: typeof query['assets-url'] === 'string' ? query['assets-url'].trim() : '',
    download: flag('download')
  };
}

/**
 * @description The versions in the bundles folder with a manifest.json, newest first.
 * @returns {Promise<String[]>}
 */
async function listVersions() {
  let names = [];
  try {
    names = await fs.readdir(BUNDLES_DIR);
  } catch (e) {
    return [];
  }
  const versions = [];
  for ( const name of names ) {
    try {
      await fs.access(path.join(BUNDLES_DIR, name, 'manifest.json'));
      versions.push(name);
    } catch (e) {}
  }
  return sortVersions(versions);
}

/**
 * @description Finds the version a ver param asks for: the newest without one, an exact version, or the newest whose number
 * starts with it, e.g. '1' or '1.2'.
 * @param {String} ver - The ver param.
 * @returns {Promise<String|null>} The version, or null if none matches.
 */
async function resolveVersion(ver) {
  const versions = await listVersions();
  if ( !ver ) return versions[0] || null;
  if ( versions.includes(ver) ) return ver;
  return versions.find(version => version.startsWith(`${ver}.`)) || null;
}

/**
 * @description A version's manifest.json.
 * @param {String} version - The version.
 * @returns {Promise<Object>}
 */
async function readManifest(version) {
  return JSON.parse(await fs.readFile(path.join(BUNDLES_DIR, version, 'manifest.json'), 'utf8'));
}

/**
 * @description The Cache-Control for a version: a year when the request named the exact version, else five minutes. No caching in dev.
 * @param {String} ver - The ver param.
 * @param {String} version - The version served.
 * @returns {String}
 */
function cacheControl(ver, version) {
  if ( config.app.isDevEnv ) return CACHE_NONE;
  return ver === version ? CACHE_VERSION : CACHE_LATEST;
}

/**
 * @description The docs site's origin, as the request reached it, e.g. behind a proxy that terminates https.
 * @param {import('express').Request} req - The request.
 * @returns {String} e.g. 'https://cork-theme.library.ucdavis.edu'
 */
function requestOrigin(req) {
  const protocol = req.get('x-forwarded-proto')?.split(',')[0].trim() || req.protocol;
  return `${protocol}://${req.get('x-forwarded-host') || req.get('host')}`;
}

/**
 * @description Sends a plain text 404.
 * @param {import('express').Response} res - The response.
 * @param {String} message - The message.
 */
function notFound(res, message) {
  res.status(404).type('text/plain').send(message);
}

/**
 * @description Sorts versions newest first, by their numeric parts; a prerelease (1.2.0-beta) comes before its release.
 * The same as sortVersions in package-tools/lib/bundles.js, which the image doesn't import from.
 * @param {String[]} versions - Versions.
 * @returns {String[]} A new, sorted array.
 */
function sortVersions(versions) {
  const parse = version => {
    const [core, pre] = version.split('-');
    return { parts: core.split('.').map(Number), pre };
  };
  return [...versions].sort((a, b) => {
    const pa = parse(a);
    const pb = parse(b);
    for ( let i = 0; i < Math.max(pa.parts.length, pb.parts.length); i++ ) {
      const diff = (pb.parts[i] || 0) - (pa.parts[i] || 0);
      if ( diff ) return diff;
    }
    if ( pa.pre === pb.pre ) return 0;
    if ( !pa.pre ) return -1;
    if ( !pb.pre ) return 1;
    return pb.pre.localeCompare(pa.pre);
  });
}

export default router;
