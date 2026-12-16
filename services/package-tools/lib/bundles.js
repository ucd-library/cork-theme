import fs from 'fs/promises';
import { createWriteStream } from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import webpack from 'webpack';
import archiver from 'archiver';
import { dist } from '@ucd-lib/cork-app-build';

import { copyImages, copyFonts } from '../../package/utils/assets/copy.js';
import fontFaces from '../../package/styles/font-faces.js';

const SERVICES_DIR = fileURLToPath(new URL('../../', import.meta.url));
const PACKAGE_DIR = path.join(SERVICES_DIR, 'package');
const ELEMENTS_DIR = path.join(PACKAGE_DIR, 'elements');
const NODE_MODULES_DIR = path.join(SERVICES_DIR, 'node_modules');
const RUNTIME_DIR = fileURLToPath(new URL('./bundles/', import.meta.url));

/**
 * @description Where built bundles go, a folder per version, which the docs site serves at /bundle (client/controllers/bundles.js).
 * Gitignored: versions are built here, uploaded to the bucket, and downloaded into the image.
 */
export const BUNDLES_DIR = path.join(SERVICES_DIR, 'client', 'bundles');

// The bucket the bundles are uploaded to, in the digital-ucdavis-edu project, under BUCKET_PREFIX/<version>/
const BUCKET = process.env.CORK_THEME_BUNDLES_BUCKET || 'cork-theme';
const BUCKET_PREFIX = 'bundles';

// Icon systems, by their icon param, with what each build imports for them
const ICON_IMPORTS = {
  none: [],
  cork: ['@ucd-lib/cork-icon'],
  ucdlib: [
    '@ucd-lib/cork-theme/elements/ucdlib-icons',
    '@ucd-lib/cork-theme/elements/ucdlib-icons/academic.js',
    '@ucd-lib/cork-theme/elements/ucdlib-icons/editor.js',
    '@ucd-lib/cork-theme/elements/ucdlib-icons/sitefarm.js'
  ],
  fa: [
    '@fortawesome/fontawesome-free/js/fontawesome.js',
    '@fortawesome/fontawesome-free/js/solid.js',
    '@fortawesome/fontawesome-free/js/regular.js',
    '@fortawesome/fontawesome-free/js/brands.js'
  ]
};

// The legacy icon elements, only in the ucdlib builds (which import them with their iconsets)
const UCDLIB_ICON_ELEMENTS = ['ucdlib-icon', 'ucdlib-iconset', 'ucdlib-icons'];

// Kinds of bundle: a classic script, and the cork-suite ES module, which also exports lit, cork-app-utils, cork-app-state and utils
const KINDS = {
  theme: { file: 'cork-theme.js', module: false },
  suite: { file: 'cork-suite.js', module: true }
};

// Packages whose versions are recorded in each version's manifest.json
const MANIFEST_PACKAGES = ['lit', '@ucd-lib/cork-icon', '@ucd-lib/cork-app-utils', '@ucd-lib/cork-app-state', '@fortawesome/fontawesome-free'];

/**
 * @description Builds, uploads and downloads the prebuilt bundles the docs site serves at /bundle: cork-theme's elements, with an
 * icon system, for pages without a build. Each version has 8 builds, one per kind (the classic script, and the cork-suite ES
 * module) and icon system (none, cork, ucdlib, fa), in client/bundles/<version>/<kind>-<icon>/, plus:
 * - styles.js: adds the global stylesheet, which the endpoint appends to a bundle unless no-styles is set;
 * - style-ucdlib.css: the global stylesheet as is;
 * - fonts.css: the theme's @font-face rules, for pages that link the stylesheet without the bundle script;
 * - assets.zip: the fonts and images folders, for self-hosting with assets-url;
 * - manifest.json: the version, build date, builds and dependency versions.
 *
 * Run from the package-tools CLI: `./devops/cmds/run-package-tool.sh bundles build`. See docs/getting-started/bundles.md.
 */
class Bundles {

  /**
   * @description The names of every build, e.g. 'theme-cork' and 'suite-none'.
   * @returns {String[]}
   */
  get buildNames() {
    return Object.keys(KINDS).flatMap(kind => Object.keys(ICON_IMPORTS).map(icon => `${kind}-${icon}`));
  }

  /**
   * @description Builds a version's bundles into client/bundles/<version>/, replacing any already built there.
   * @param {Object} opts - Options.
   * @param {String} opts.ver - The version. Default: the package's, from package.json.
   * @param {String[]} opts.builds - Only these builds, e.g. ['theme-cork'], for a quicker check. The version's other files are
   * still written, and other builds already there are kept. Default: all.
   * @returns {Promise<String>} The version's folder.
   */
  async build(opts={}) {
    const version = opts.ver || await this._packageVersion();
    const outDir = path.join(BUNDLES_DIR, version);
    const builds = opts.builds?.length ? opts.builds : this.buildNames;
    for ( const build of builds ) {
      if ( !this.buildNames.includes(build) ) throw new Error(`Unknown build '${build}'. Builds: ${this.buildNames.join(', ')}`);
    }

    if ( !opts.builds?.length ) await fs.rm(outDir, { recursive: true, force: true });
    await fs.mkdir(outDir, { recursive: true });

    const elements = await this._elementNames();
    const entryDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cork-bundles-'));
    try {
      const configs = [];
      for ( const build of builds ) {
        const [kind, icon] = build.split('-');
        const entry = path.join(entryDir, `${build}.js`);
        await fs.writeFile(entry, this._entrySource({ kind, icon, elements }));
        configs.push(this._webpackConfig({ version, build, kind, icon, entry, outDir: path.join(outDir, build) }));
      }
      console.log(`Building ${version}: ${builds.join(', ')}`);
      await this._runWebpack(configs);
    } finally {
      await fs.rm(entryDir, { recursive: true, force: true });
    }

    await this._writeStyles(outDir);
    await this._writeFontsCss(outDir);
    await this._writeAssetsZip(outDir);
    await this._writeManifest(outDir, version);
    console.log(`Wrote ${path.relative(SERVICES_DIR, outDir)}`);
    return outDir;
  }

  /**
   * @description Uploads a built version to the bucket, at bundles/<version>/, and updates bundles/versions.json there.
   * Refuses to replace a version that's already uploaded, unless opts.force: browsers keep a version's files for a year
   * (see client/controllers/bundles.js), so a fix belongs in a new version.
   * @param {String} ver - The version. Default: the package's.
   * @param {Object} opts - Options.
   * @param {Boolean} opts.force - Replace the version if it's already uploaded.
   * @returns {Promise<String[]>} The uploaded object names.
   */
  async upload(ver, opts={}) {
    const version = ver || await this._packageVersion();
    const localDir = path.join(BUNDLES_DIR, version);
    try {
      await fs.access(path.join(localDir, 'manifest.json'));
    } catch (e) {
      throw new Error(`${version} isn't built. Run: bundles build --ver ${version}`);
    }

    const bucket = await this._bucket();
    const prefix = `${BUCKET_PREFIX}/${version}/`;
    const [existing] = await bucket.getFiles({ prefix, maxResults: 1 });
    if ( existing.length ) {
      if ( !opts.force ) throw new Error(`${version} is already uploaded. Bump the version, or use --force to replace it`);
      console.log(`Replacing ${version}`);
      await bucket.deleteFiles({ prefix });
    }

    const uploaded = [];
    for ( const file of await this._listFiles(localDir) ) {
      const destination = prefix + path.relative(localDir, file).split(path.sep).join('/');
      await bucket.upload(file, { destination });
      uploaded.push(destination);
    }
    console.log(`Uploaded ${uploaded.length} files to gs://${BUCKET}/${prefix}`);
    await this._writeVersionsFile(bucket);
    return uploaded;
  }

  /**
   * @description Downloads versions from the bucket into client/bundles/, replacing any local copy, e.g. in the image build.
   * @param {String[]} vers - Versions to download.
   * @param {Object} opts - Options.
   * @param {Boolean} opts.all - Download every version in the bucket, instead of vers.
   * @returns {Promise<String[]>} The versions downloaded.
   */
  async download(vers=[], opts={}) {
    const bucket = await this._bucket();
    const versions = opts.all ? await this._remoteVersions(bucket) : vers;
    if ( !versions.length ) throw new Error('No versions given. Name them, or use --all');

    for ( const version of versions ) {
      const prefix = `${BUCKET_PREFIX}/${version}/`;
      const [files] = await bucket.getFiles({ prefix });
      if ( !files.length ) throw new Error(`${version} isn't in gs://${BUCKET}/${BUCKET_PREFIX}/`);
      const localDir = path.join(BUNDLES_DIR, version);
      await fs.rm(localDir, { recursive: true, force: true });
      for ( const file of files ) {
        const destination = path.join(localDir, file.name.slice(prefix.length));
        await fs.mkdir(path.dirname(destination), { recursive: true });
        await file.download({ destination });
      }
      console.log(`Downloaded ${version} (${files.length} files)`);
    }
    return versions;
  }

  /**
   * @description Lists the versions built locally and, if the bucket can be reached, the uploaded ones.
   * @param {Object} opts - Options.
   * @param {Boolean} opts.local - Only the local versions, without contacting the bucket.
   * @returns {Promise<Object>} { local, remote }, each a list of versions, newest first. remote is null if not checked.
   */
  async list(opts={}) {
    const local = await this.localVersions();
    let remote = null;
    if ( !opts.local ) {
      remote = sortVersions(await this._remoteVersions(await this._bucket()));
    }
    console.log(`Local: ${local.join(', ') || 'none'}`);
    if ( remote ) console.log(`Bucket (gs://${BUCKET}/${BUCKET_PREFIX}/): ${remote.join(', ') || 'none'}`);
    return { local, remote };
  }

  /**
   * @description The versions built or downloaded into client/bundles/, newest first.
   * @returns {Promise<String[]>}
   */
  async localVersions() {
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
   * @description The source of a build's entry module: the setup module first (so cork-icon's settings are in place before it loads),
   * every element, the build's icons, the fonts and images, and for cork-suite, the exports.
   * @param {Object} opts - Options.
   * @param {String} opts.kind - 'theme' or 'suite'.
   * @param {String} opts.icon - 'none', 'cork', 'ucdlib' or 'fa'.
   * @param {String[]} opts.elements - The element folders to import.
   * @returns {String} The module source.
   */
  _entrySource(opts={}) {
    const lines = [
      '// Generated by package-tools bundles build',
      `import settings from ${JSON.stringify(path.join(RUNTIME_DIR, 'setup.js'))};`,
      "import { setFontFaces, setImageCssCustomProperties } from '@ucd-lib/cork-theme/utils/assets';",
      ...opts.elements.map(name => `import '@ucd-lib/cork-theme/elements/${name}';`),
      ...ICON_IMPORTS[opts.icon].map(spec => `import '${spec}';`),
      '',
      'if ( settings.fonts ) setFontFaces(`${settings.assetsUrl}/fonts`);',
      'if ( settings.images ) setImageCssCustomProperties(`${settings.assetsUrl}/images`);'
    ];
    if ( opts.kind === 'suite' ) {
      lines.push(
        '',
        `export * from ${JSON.stringify(path.join(RUNTIME_DIR, 'suite-exports.js'))};`,
        'export { settings as bundleSettings };'
      );
    }
    return lines.join('\n') + '\n';
  }

  /**
   * @description The webpack config for one build: cork-app-build's dist() config, with the build's settings defined, and for
   * cork-suite, ES module output that keeps import.meta.url for the bundle's own URL.
   * @param {Object} opts - Options.
   * @param {String} opts.version - The version.
   * @param {String} opts.build - The build name, e.g. 'suite-cork'.
   * @param {String} opts.kind - 'theme' or 'suite'.
   * @param {String} opts.icon - The icon system.
   * @param {String} opts.entry - The entry file.
   * @param {String} opts.outDir - The build's output folder.
   * @returns {Object} The webpack config.
   */
  _webpackConfig(opts={}) {
    const kind = KINDS[opts.kind];
    const config = dist({
      root: SERVICES_DIR,
      entry: opts.entry,
      outputDir: opts.outDir,
      filename: kind.file,
      clean: true,
      cssUrls: false
    });
    config.name = opts.build;
    config.performance = { hints: false };
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'cork-bundle-own-url$': path.join(RUNTIME_DIR, kind.module ? 'own-url-module.js' : 'own-url-classic.js')
    };
    config.plugins = [
      ...(config.plugins || []),
      new webpack.DefinePlugin({
        __CORK_BUNDLE_VERSION__: JSON.stringify(opts.version),
        __CORK_BUNDLE_BUILD__: JSON.stringify(opts.build),
        __CORK_BUNDLE_ICON__: JSON.stringify(opts.icon === 'none' ? '' : opts.icon)
      })
    ];
    if ( kind.module ) {
      config.experiments = { ...(config.experiments || {}), outputModule: true };
      config.output.module = true;
      config.output.library = { type: 'module' };
      config.module.parser = { javascript: { importMeta: false } };
    }
    return config;
  }

  /**
   * @description Runs webpack on several configs at once, printing any warnings, and failing on errors.
   * @param {Object[]} configs - The webpack configs.
   * @returns {Promise<void>}
   */
  _runWebpack(configs) {
    return new Promise((resolve, reject) => {
      webpack(configs, (err, stats) => {
        if ( err ) return reject(err);
        const info = stats.toJson({ all: false, errors: true, warnings: true, children: true, assets: true });
        for ( const child of info.children ) {
          for ( const warning of child.warnings ) console.warn(`${child.name}: ${warning.message}`);
          for ( const error of child.errors ) console.error(`${child.name}: ${error.message}`);
          const main = child.assets.find(asset => asset.name.endsWith('.js'));
          if ( main ) console.log(`  ${child.name}: ${(main.size / 1024).toFixed(0)} KB`);
        }
        if ( stats.hasErrors() ) return reject(new Error('webpack build failed'));
        resolve();
      });
    });
  }

  /**
   * @description Writes the version's styles.js, which adds the global stylesheet in a <style> at the start of the head (so the page's
   * own styles come after it), once, and a copy of style-ucdlib.css. styles.js is valid in a classic script and in a module.
   * @param {String} outDir - The version's folder.
   * @returns {Promise<void>}
   */
  async _writeStyles(outDir) {
    const css = await fs.readFile(path.join(PACKAGE_DIR, 'styles', 'css', 'style-ucdlib.css'), 'utf8');
    await fs.writeFile(path.join(outDir, 'style-ucdlib.css'), css);
    const script = [
      '// cork-theme bundle: adds the global stylesheet (style-ucdlib.css)',
      '(() => {',
      "  if ( document.getElementById('cork-theme-bundle-styles') ) return;",
      "  const style = document.createElement('style');",
      "  style.id = 'cork-theme-bundle-styles';",
      `  style.textContent = ${JSON.stringify(css)};`,
      '  document.head.prepend(style);',
      '})();'
    ].join('\n');
    await fs.writeFile(path.join(outDir, 'styles.js'), script + '\n');
  }

  /**
   * @description Writes the version's fonts.css: the theme's @font-face rules (from styles/font-faces.js, as setFontFaces() uses
   * them), with root-relative URLs (/fonts/...). A stylesheet's URLs resolve against its own, so a page that links
   * /bundle/files/<version>/fonts.css from any site gets the fonts from whichever site serves the bundle.
   * @param {String} outDir - The version's folder.
   * @returns {Promise<void>}
   */
  async _writeFontsCss(outDir) {
    const toCss = name => name.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);
    const rules = fontFaces.map(({ family, src, unicodeRange, ...descriptors }) => {
      const lines = [`  font-family: "${family}";`];
      for ( const [name, value] of Object.entries(descriptors) ) lines.push(`  font-${toCss(name)}: ${value};`);
      if ( unicodeRange ) lines.push(`  unicode-range: ${unicodeRange};`);
      lines.push(`  src: ${src.map(({ path: file, format }) => `url("/fonts/${file}") format("${format}")`).join(', ')};`);
      return `@font-face {\n${lines.join('\n')}\n}`;
    });
    const header = '/* cork-theme bundle: the theme fonts. Link it with style-ucdlib.css on pages without the bundle script. */';
    await fs.writeFile(path.join(outDir, 'fonts.css'), [header, ...rules].join('\n') + '\n');
  }

  /**
   * @description Writes the version's assets.zip: the fonts and images folders that setFontFaces() and
   * setImageCssCustomProperties() load, as `npx cork-theme copy-fonts` / `copy-images` copy them, for self-hosting with assets-url.
   * @param {String} outDir - The version's folder.
   * @returns {Promise<void>}
   */
  async _writeAssetsZip(outDir) {
    const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'cork-bundle-assets-'));
    try {
      await copyFonts(path.join(tmp, 'fonts'));
      await copyImages(path.join(tmp, 'images'));
      await new Promise((resolve, reject) => {
        const output = createWriteStream(path.join(outDir, 'assets.zip'));
        const archive = archiver('zip', { zlib: { level: 9 } });
        output.on('close', resolve);
        archive.on('error', reject);
        archive.pipe(output);
        archive.directory(path.join(tmp, 'fonts'), 'fonts');
        archive.directory(path.join(tmp, 'images'), 'images');
        archive.finalize();
      });
    } finally {
      await fs.rm(tmp, { recursive: true, force: true });
    }
  }

  /**
   * @description Writes the version's manifest.json: the version, build date, builds there, and the versions of the packages bundled.
   * @param {String} outDir - The version's folder.
   * @param {String} version - The version.
   * @returns {Promise<void>}
   */
  async _writeManifest(outDir, version) {
    const builds = [];
    for ( const name of this.buildNames ) {
      try {
        await fs.access(path.join(outDir, name));
        builds.push(name);
      } catch (e) {}
    }
    const packages = {};
    for ( const name of MANIFEST_PACKAGES ) {
      try {
        packages[name] = JSON.parse(await fs.readFile(path.join(NODE_MODULES_DIR, name, 'package.json'), 'utf8')).version;
      } catch (e) {}
    }
    const manifest = { version, built: new Date().toISOString(), builds, packages };
    await fs.writeFile(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  }

  /**
   * @description The element folders every bundle imports: each folder in package/elements with an index.js, except the legacy
   * icon elements, which only the ucdlib builds import.
   * @returns {Promise<String[]>}
   */
  async _elementNames() {
    const names = [];
    for ( const entry of await fs.readdir(ELEMENTS_DIR, { withFileTypes: true }) ) {
      if ( !entry.isDirectory() || UCDLIB_ICON_ELEMENTS.includes(entry.name) ) continue;
      try {
        await fs.access(path.join(ELEMENTS_DIR, entry.name, 'index.js'));
        names.push(entry.name);
      } catch (e) {}
    }
    return names.sort();
  }

  /**
   * @description The package's version, from services/package.json.
   * @returns {Promise<String>}
   */
  async _packageVersion() {
    return JSON.parse(await fs.readFile(path.join(SERVICES_DIR, 'package.json'), 'utf8')).version;
  }

  /**
   * @description Every file under a folder.
   * @param {String} dir - The folder.
   * @returns {Promise<String[]>} Absolute paths.
   */
  async _listFiles(dir) {
    const entries = await fs.readdir(dir, { recursive: true, withFileTypes: true });
    return entries.filter(entry => entry.isFile()).map(entry => path.join(entry.parentPath, entry.name)).sort();
  }

  /**
   * @description The bucket, with credentials from GOOGLE_APPLICATION_CREDENTIALS (the key from devops/cmds/get-gc-key.sh).
   * @google-cloud/storage is loaded only when needed, since it's only for these commands.
   * @returns {Promise<Object>} A @google-cloud/storage Bucket.
   */
  async _bucket() {
    if ( !process.env.GOOGLE_APPLICATION_CREDENTIALS ) {
      throw new Error('Set GOOGLE_APPLICATION_CREDENTIALS to the bucket key (see devops/cmds/get-gc-key.sh)');
    }
    const { Storage } = await import('@google-cloud/storage');
    return new Storage().bucket(BUCKET);
  }

  /**
   * @description The versions uploaded to the bucket: the folders under bundles/.
   * @param {Object} bucket - The bucket.
   * @returns {Promise<String[]>}
   */
  async _remoteVersions(bucket) {
    const [, , response] = await bucket.getFiles({ prefix: `${BUCKET_PREFIX}/`, delimiter: '/', autoPaginate: false });
    return (response?.prefixes || []).map(prefix => prefix.slice(BUCKET_PREFIX.length + 1).replace(/\/$/, ''));
  }

  /**
   * @description Writes bundles/versions.json in the bucket: the uploaded versions, newest first.
   * @param {Object} bucket - The bucket.
   * @returns {Promise<void>}
   */
  async _writeVersionsFile(bucket) {
    const versions = sortVersions(await this._remoteVersions(bucket));
    await bucket.file(`${BUCKET_PREFIX}/versions.json`).save(JSON.stringify({ versions }, null, 2) + '\n', {
      contentType: 'application/json'
    });
    console.log(`Updated gs://${BUCKET}/${BUCKET_PREFIX}/versions.json`);
  }

}

/**
 * @description Sorts versions newest first, by their numeric parts; a prerelease (1.2.0-beta) comes before its release.
 * @param {String[]} versions - Versions, e.g. ['1.2.0', '1.10.0'].
 * @returns {String[]} A new, sorted array.
 */
export function sortVersions(versions) {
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

export default new Bundles();
