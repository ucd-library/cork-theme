import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { parse } from 'comment-parser';

const PACKAGE_DIR = fileURLToPath(new URL('../../package/', import.meta.url));
const ELEMENTS_DIR = path.join(PACKAGE_DIR, 'elements');
const UTILS_DIR = path.join(PACKAGE_DIR, 'utils');
const DOCS_DIR = fileURLToPath(new URL('../../../docs/', import.meta.url));
const REFERENCE_DIR = path.join(DOCS_DIR, 'reference');
const SERVICES_DIR = path.dirname(PACKAGE_DIR.replace(/\/$/, ''));

// Extensions: the packages documented alongside the theme (see extensions()), and cork-theme's own hand-written docs about them
const EXTENSIONS_CONFIG = fileURLToPath(new URL('../extensions.json', import.meta.url));
const THEME_EXTENSION_DOCS_DIR = path.join(DOCS_DIR, 'extensions');

// Written by docs extensions for the docs site: the extensions' element manifests, element doc paths and demos (see _writeClientExtensions)
const CLIENT_EXTENSIONS_MODULE = path.join(SERVICES_DIR, 'client', 'dev', 'extensions.generated.js');

// The published docs site. An extension's guides can link to it, e.g. from its README for people on GitHub; when a guide is copied in,
// those links become relative links to the generated pages, so they work on any host (see _siteLinkToDoc)
const DOCS_SITE_URL = 'https://cork-theme.library.ucdavis.edu';
// Maintainer pages in docs/ that llms.txt, an index for people and agents using the theme, leaves out
const LLMS_EXCLUDE = ['upstream-styles-bugs.md', 'upstream-styles-log.md'];

// Marks text in a guide that's only for its own repository, e.g. a link to the docs site, which is left out when the guide is copied in
const GUIDE_SKIP = /<!--\s*cork-theme:skip\s*-->[\s\S]*?<!--\s*\/cork-theme:skip\s*-->/g;

// How an extension's generated index page records the version it documents, e.g. '**Documented version:** 6.6.0'
const VERSION_STAMP = /^\*\*Documented version:\*\* (\S+)/m;
const CEM_CONFIG = fileURLToPath(new URL('./cem/custom-elements-manifest.config.js', import.meta.url));

// How apps import the package, via its exports
const IMPORT_PATH = '@ucd-lib/cork-theme';

// Template functions every element binds the same way (standard Lit), so they aren't followed from *.tpl.js
const TPL_EXCLUDED = ['render', 'styles'];

// A comment line that starts with an event binding in an example, e.g. `@click=${...}` in a Lit template. comment-parser starts a new tag
// at any line beginning with @name, but a tag is never followed by =. The @ is swapped for a marker while parsing, then put back
const BINDING_LINE = /^(\s*\*\s*)@(?=[\w-]+=)/gm;
const BINDING_MARKER = '\u0000at\u0000';

/**
 * @description Parses a file's JSDoc comments with comment-parser, keeping lines that start with an event binding (e.g. @click=)
 * in the text they belong to, such as an example, instead of reading them as tags.
 * @param {String} source - The file's source.
 * @returns {Object[]} comment-parser blocks.
 */
function parseComments(source) {
  const blocks = parse(source.replace(BINDING_LINE, `$1${BINDING_MARKER}`), { spacing: 'preserve' });
  return restoreBindings(blocks);
}

/**
 * @description Puts back the @ that parseComments swapped for a marker, in every string of comment-parser's output.
 * @param {*} value - A comment-parser block, or part of one.
 * @returns {*} The value, with the marker replaced.
 */
function restoreBindings(value) {
  if ( typeof value === 'string' ) return value.split(BINDING_MARKER).join('@');
  if ( Array.isArray(value) ) return value.map(restoreBindings);
  if ( value && typeof value === 'object' ) {
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, restoreBindings(v)]));
  }
  return value;
}

// Tags whose whole text is the content, rather than a name, type and description
const ALIASES = { classdesc: 'description', examples: 'example', cssproperty: 'cssprop' };

// Lit and custom element lifecycle callbacks: called by the browser or Lit, not by apps, so left out of Methods.
// Only for classes that extend another (elements), since a controller's render, for example, is called by apps
const ELEMENT_LIFECYCLE = [
  'connectedCallback', 'disconnectedCallback', 'adoptedCallback', 'attributeChangedCallback',
  'shouldUpdate', 'willUpdate', 'update', 'render', 'firstUpdated', 'updated'
];

// Lit reactive controller lifecycle callbacks, left out of Methods for any class
const CONTROLLER_LIFECYCLE = ['hostConnected', 'hostDisconnected', 'hostUpdate', 'hostUpdated'];

// Static members left out of Methods: custom element registration, which every element has, Lit's shadow root options,
// and the custom element's observed attributes, which the browser reads (e.g. when an element also watches class)
const STATIC_EXCLUDED = ['define', 'shadowRootOptions', 'observedAttributes'];

// Util folders that get a page per source file, plus an index page, instead of one page for the whole folder
const SPLIT_UTILS = ['controllers'];

// Words that look like a method declaration on the line after a doc block, but aren't
const NOT_METHODS = ['if', 'for', 'while', 'switch', 'return', 'catch', 'function'];

/**
 * @description Commands for generating documentation from the package source.
 */
class Docs {

  /**
   * @description Runs every docs build: extension pages, then the package's reference pages (whose index lists the extensions),
   * the Custom Elements Manifest, and docs/llms.txt (which lists every page). Add new builds here as they are created.
   * @param {Object} opts - Command options, passed to each build.
   * @returns {Promise<void>}
   */
  async runAll(opts={}) {
    await this.extensions([], opts);
    await this.jsdoc([], opts);
    await this.cem(opts);
    await this.llms(opts);
  }

  /**
   * @description Builds package/custom-elements.json, the Custom Elements Manifest for package/elements, with the
   * @custom-elements-manifest/analyzer CLI and the config and plugins in lib/cem. The plugins get tag names from each element's
   * static define(), use @description tags, read the Mixin().with() pattern, and drop members starting with _.
   * @param {Object} opts - Command options (none yet).
   * @returns {Promise<void>} Rejects if the analyzer fails.
   */
  async cem(opts={}) {
    const cli = path.join(SERVICES_DIR, 'node_modules', '@custom-elements-manifest', 'analyzer', 'cem.js');
    await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [cli, 'analyze', '--config', CEM_CONFIG, '--quiet'], { cwd: SERVICES_DIR, stdio: 'inherit' });
      child.on('error', reject);
      child.on('close', code => code === 0 ? resolve() : reject(new Error(`cem analyze exited with code ${code}`)));
    });
    console.log('Wrote package/custom-elements.json');
  }

  /**
   * @description Builds the reference pages for the extensions listed in extensions.json, into docs/reference/extensions/<slug>/,
   * from the version installed in node_modules (or the extension's local checkout, when linked with devops/cmds/link-extension.sh).
   *
   * What's documented comes from the corkTheme field in the extension's package.json, or the entry's fallback if it has none:
   * - title: the extension's name on its pages.
   * - docs: globs of the source files to document, relative to the package. Each file with documented exports gets a page.
   * - guides: markdown files to copy in, e.g. README.md (the default when there's no guides list).
   * - elements: globs of the extension's element files, e.g. elements/<tag>/<tag>.js. Each gets an element page, at elements/<tag>.md, named by
   *   its folder, with a line under its title saying which extension it's from, and they're analyzed into the extension's custom-elements.json, for the docs site's element pages and demos.
   * - demos: globs of demo modules for the docs site, named by tag, e.g. demos/cork-app-modal.js. They export what cork-theme's own
   *   demo modules do (see services/client/dev/demos/index.js).
   *
   * The extension's index page has its version, then cork-theme's own notes about it, from docs/extensions/<slug>/readme.md if there is one,
   * then its guides, any other pages in docs/extensions/<slug>/, its elements, and its reference pages. The folder is cleared first.
   * Then services/client/dev/extensions.generated.js is rewritten for every extension (see _writeClientExtensions).
   * @param {String[]} slugs - Extensions to build, by slug (e.g. 'cork-app-utils'). Empty builds all.
   * @param {Object} opts - Command options.
   * @param {Boolean} opts.check - Only check that each extension's pages document its installed version, without building.
   * @returns {Promise<void>}
   */
  async extensions(slugs=[], opts={}) {
    const extensions = await this._loadExtensions();
    const unknown = slugs.filter(slug => !extensions.some(ext => ext.slug === slug));
    if ( unknown.length ) {
      console.error(`Unknown extension: ${unknown.join(', ')}. Listed in package-tools/extensions.json:\n  ${extensions.map(ext => ext.slug).join('\n  ')}`);
      process.exitCode = 1;
      return;
    }

    for ( const ext of extensions ) {
      if ( slugs.length && !slugs.includes(ext.slug) ) continue;
      if ( opts.check ) {
        await this._checkExtensionVersion(ext);
        continue;
      }
      await this._buildExtension(ext);
    }
    if ( !opts.check ) await this._writeClientExtensions(extensions);
  }

  /**
   * @description Writes docs/llms.txt: an index of every markdown page in docs/, with its title and URL on the docs site,
   * so a person or an AI agent can find any page from one file. Pages are grouped by their top folder. Maintainer pages
   * (LLMS_EXCLUDE) are left out: the index is for people and agents using the theme.
   * @param {Object} opts - Command options (none yet).
   * @returns {Promise<void>}
   */
  async llms(opts={}) {
    const files = (await this._listMarkdown(DOCS_DIR)).sort();
    const groups = new Map();
    for ( const file of files ) {
      const rel = path.relative(DOCS_DIR, file).split(path.sep).join('/');
      if ( LLMS_EXCLUDE.includes(rel) ) continue;
      const group = rel.includes('/') ? rel.split('/')[0] : '';
      const markdown = await fs.readFile(file, 'utf8');
      const title = markdown.match(/^# (.+)$/m)?.[1].trim() || rel;
      if ( !groups.has(group) ) groups.set(group, []);
      groups.get(group).push(`- [${title}](/docs/${rel})`);
    }

    // Known groups first, in this order, then any others
    const headings = { '': 'Overview', 'getting-started': 'Getting started', styles: 'Styles (campus markup)', reference: 'Reference', 'upgrade-guides': 'Upgrade guides', extensions: 'Extension notes (also shown on each extension\'s reference page)' };
    const order = Object.keys(headings);
    const sorted = [...groups].sort(([a], [b]) => (order.indexOf(a) + 1 || order.length + 1) - (order.indexOf(b) + 1 || order.length + 1));
    const out = [
      '# Cork Theme',
      '',
      '> @ucd-lib/cork-theme: the UC Davis Library\'s brand theme for web applications. Styles, Lit web components and JS utilities,',
      '> built on the official UC Davis styles. Every page below is markdown. Extensions (packages that work with the theme) are under Reference.',
      ''
    ];
    for ( const [group, lines] of sorted ) {
      out.push(`## ${headings[group] || this._capitalize(group)}`, '', ...lines, '');
    }
    await fs.writeFile(path.join(DOCS_DIR, 'llms.txt'), out.join('\n'));
    console.log('Wrote docs/llms.txt');
  }

  /**
   * @description Lists the markdown files in a folder and its subfolders.
   * @param {String} dir - Absolute path.
   * @returns {Promise<String[]>} Absolute paths.
   */
  async _listMarkdown(dir) {
    const out = [];
    for ( const entry of await fs.readdir(dir, { withFileTypes: true }) ) {
      const full = path.join(dir, entry.name);
      if ( entry.isDirectory() ) out.push(...await this._listMarkdown(full));
      else if ( entry.name.endsWith('.md') ) out.push(full);
    }
    return out;
  }

  /**
   * @description Reads the extension list, package-tools/extensions.json.
   * @returns {Promise<Object[]>} Each { name, slug, repo, fallback }: the package name, the folder its pages go in,
   * its sibling checkout's folder name (for link-extension.sh), and what to document if its package.json has no corkTheme field.
   */
  async _loadExtensions() {
    return JSON.parse(await fs.readFile(EXTENSIONS_CONFIG, 'utf8'));
  }

  /**
   * @description Reads an installed extension's package.json, and what to document from its corkTheme field (or the list's fallback).
   * @param {Object} ext - An entry from extensions.json.
   * @param {Object} opts - Options.
   * @param {Boolean} opts.quiet - Doesn't log that the fallback is used.
   * @returns {Promise<Object>} { dir, pkg, version, manifest, repoUrl }, where dir is the package's folder,
   * and repoUrl its repository's web address (or '' if its package.json has none).
   * @throws {Error} If the extension isn't installed, or has nothing to document.
   */
  async _extensionInfo(ext, opts={}) {
    const dir = path.join(SERVICES_DIR, 'node_modules', ext.name);
    let pkg;
    try {
      pkg = JSON.parse(await fs.readFile(path.join(dir, 'package.json'), 'utf8'));
    } catch (e) {
      throw new Error(`${ext.name} isn't installed. Install it with ./devops/cmds/run-npm.sh install --save-dev ${ext.name}`);
    }
    const manifest = pkg.corkTheme || ext.fallback;
    if ( !manifest ) throw new Error(`${ext.name} has no corkTheme field in its package.json, and no fallback in extensions.json`);
    if ( !pkg.corkTheme && !opts.quiet ) console.log(`${ext.name} ${pkg.version} has no corkTheme field: using the fallback in extensions.json`);

    let repoUrl = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url || '';
    repoUrl = repoUrl.replace(/^git\+/, '').replace(/^git:\/\//, 'https://').replace(/\.git$/, '').replace(/^github:/, 'https://github.com/');
    if ( /^[\w-]+\/[\w.-]+$/.test(repoUrl) ) repoUrl = `https://github.com/${repoUrl}`;
    return { dir, pkg, version: pkg.version, manifest, repoUrl };
  }

  /**
   * @description Warns if an extension's generated pages document a different version than the one installed.
   * @param {Object} ext - An entry from extensions.json.
   * @returns {Promise<Boolean>} Whether they match. False if the extension or its pages are missing.
   */
  async _checkExtensionVersion(ext) {
    let info, index;
    try {
      info = await this._extensionInfo(ext, { quiet: true });
      index = await fs.readFile(path.join(REFERENCE_DIR, 'extensions', ext.slug, 'readme.md'), 'utf8');
    } catch (e) {
      console.warn(`${ext.slug}: ${e.code === 'ENOENT' ? 'no generated pages' : e.message}. Run ./devops/cmds/run-package-tool.sh docs extensions ${ext.slug}`);
      return false;
    }
    const documented = index.match(VERSION_STAMP)?.[1];
    if ( documented === info.version ) return true;
    console.warn(`${ext.slug}: the pages document ${documented || 'an unknown version'}, but ${info.version} is installed. Run ./devops/cmds/run-package-tool.sh docs extensions ${ext.slug}`);
    return false;
  }

  /**
   * @description Builds one extension's pages. See extensions().
   * @param {Object} ext - An entry from extensions.json.
   * @returns {Promise<void>}
   */
  async _buildExtension(ext) {
    const info = await this._extensionInfo(ext);
    const destDir = `extensions/${ext.slug}`;
    const outDir = path.join(REFERENCE_DIR, destDir);
    const title = info.manifest.title || ext.slug;

    // Source pages: one per documented file
    const files = await this._globPackage(info.dir, info.manifest.docs || []);
    const counts = {};
    files.forEach(file => counts[path.basename(file, '.js')] = (counts[path.basename(file, '.js')] || 0) + 1);
    let pages = files.map(file => {
      const rel = path.relative(info.dir, file).split(path.sep).join('/');
      const base = path.basename(file, '.js');
      // A file name used twice keeps its folders, e.g. lib/index.md
      const name = counts[base] > 1 ? rel.replace(/\.js$/, '') : base;
      return { name, kind: 'util-file', files: [file], dest: `${destDir}/${name}.md`, rel };
    });
    for ( const page of pages ) {
      page.symbols = [];
      for ( const file of page.files ) page.symbols.push(...await this._parseFile(file));
      await this._readPageIntro(page);
    }
    pages = pages.filter(page => page.symbols.length);

    // Symbols take the names the package's entries export them as, e.g. lib/Registry.js's default export, registery, is Registry.
    // A page with a default export is named after it, e.g. lib/lru-store.js is LruStore
    const mainExports = await this._packageExports(info);
    for ( const page of pages ) {
      for ( const symbol of page.symbols ) {
        const exported = mainExports.find(e => e.file === page.rel && (symbol.isDefault ? e.imported === 'default' : e.imported === symbol.name));
        if ( exported ) symbol.name = exported.name;
      }
      const main = page.symbols.find(symbol => symbol.isDefault);
      if ( main && counts[path.basename(page.rel, '.js')] === 1 ) {
        page.name = main.name;
        page.dest = `${destDir}/${main.name}.md`;
      }
    }
    pages.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
    for ( const page of pages ) page.imports = await this._extensionImportLines(page, ext, { ...info, mainExports });

    // Element pages: one per element file, named by its folder, which is its tag, e.g. elements/cork-app-modal/cork-app-modal.js
    const elementFiles = await this._globPackage(info.dir, info.manifest.elements || []);
    const elementPages = [];
    for ( const file of elementFiles ) {
      const symbols = await this._parseFile(file);
      if ( !symbols.some(symbol => symbol.kind === 'class') ) continue;
      const tag = path.basename(path.dirname(file));
      const rel = path.relative(info.dir, file).split(path.sep).join('/');
      elementPages.push({ name: tag, kind: 'element', files: [file], dest: `${destDir}/elements/${tag}.md`, rel, symbols });
    }

    // Clear the old pages, but keep custom-elements.json until it's replaced, so it's only rewritten when it changes (see _extensionManifest)
    await this._clearDir(outDir, { keep: ['custom-elements.json'] });
    if ( !elementPages.length ) await fs.rm(path.join(outDir, 'custom-elements.json'), { force: true });

    // {@link} targets: the extension's own pages, then cork-theme's, e.g. {@link cork-modal} from an extension element
    const previousLinks = this._links;
    this._links = { ...await this._themeLinks(), ...this._buildLinks([...pages, ...elementPages]) };
    for ( const page of [...pages, ...elementPages] ) {
      this._linkPrefix = '../'.repeat(page.dest.split('/').length - 1);
      let markdown = await this._renderPage(page);
      // An extension's element is shown with cork-theme's, so say where it comes from, under its title
      if ( page.kind === 'element' ) {
        const note = `**From the [${title}](${path.relative(path.dirname(page.dest), destDir) || '.'}/readme.md) extension:** install \`${ext.name}\` separately, as it isn't part of cork-theme.`;
        markdown = markdown.replace(/^(# .+\n)/, `$1\n${note}\n`);
      }
      await this._write(page.dest, markdown, { sources: [`${ext.name}/${page.rel}`], command: 'docs extensions' });
    }
    this._linkPrefix = '';

    // Guides, copied in, with their local images
    const guidePaths = info.manifest.guides || ['README.md'];
    const guides = [];
    for ( const guidePath of guidePaths ) {
      const source = path.join(info.dir, guidePath);
      let markdown;
      try {
        markdown = await fs.readFile(source, 'utf8');
      } catch (e) {
        if ( info.manifest.guides ) console.warn(`${ext.slug}: guide ${guidePath} not found`);
        continue;
      }
      const fileName = path.basename(guidePath).toLowerCase();
      const dest = `${destDir}/guides/${fileName}`;
      markdown = await this._localizeGuide(markdown, { sourceDir: path.dirname(source), packageDir: info.dir, outDir: path.join(outDir, 'guides'), repoUrl: info.repoUrl });
      await this._write(dest, markdown, { sources: [`${ext.name}/${guidePath}`], command: 'docs extensions' });
      const guideTitle = fileName === 'readme.md' ? 'Overview' : (markdown.match(/^# (.+)$/m)?.[1].trim() || fileName);
      guides.push({ title: guideTitle, href: `guides/${fileName}` });
    }

    if ( elementPages.length ) await this._extensionManifest(info, elementPages.map(page => page.files[0]), outDir);

    // the index's summaries can hold {@link} tags too
    this._linkPrefix = '../'.repeat(`${destDir}/readme.md`.split('/').length - 1);
    const index = await this._renderExtensionIndex({ ext, info, title, pages, elementPages, guides });
    this._linkPrefix = '';
    this._links = previousLinks;
    await this._write(`${destDir}/readme.md`, index, { sources: [ext.name, `docs/extensions/${ext.slug}`], command: 'docs extensions' });
  }

  /**
   * @description The {@link} targets for cork-theme's own pages (see _buildLinks), for extension pages to link to. Worked out once per run.
   * @returns {Promise<Object>}
   */
  async _themeLinks() {
    if ( this._themeLinksCache ) return this._themeLinksCache;
    const pages = await this._listPages();
    for ( const page of pages ) {
      page.symbols = [];
      for ( const file of page.files ) page.symbols.push(...await this._parseFile(file));
      await this._readPageIntro(page);
    }
    this._themeLinksCache = this._buildLinks(pages);
    return this._themeLinksCache;
  }

  /**
   * @description Empties a folder, creating it if it's missing.
   * @param {String} dir - The folder.
   * @param {Object} opts - Options.
   * @param {String[]} opts.keep - Names of files at the top of the folder to leave in place.
   * @returns {Promise<void>}
   */
  async _clearDir(dir, opts={}) {
    const keep = opts.keep || [];
    await fs.mkdir(dir, { recursive: true });
    for ( const name of await fs.readdir(dir) ) {
      if ( keep.includes(name) ) continue;
      await fs.rm(path.join(dir, name), { recursive: true, force: true });
    }
  }

  /**
   * @description Writes an extension's Custom Elements Manifest, custom-elements.json, to its folder in docs/reference, by running the
   * manifest analyzer on its element files, with cork-theme's config and plugins (see cem()). Run from the extension's folder, so module
   * paths are relative to the package, e.g. elements/cork-app-modal/cork-app-modal.js.
   * @param {Object} info - From _extensionInfo.
   * @param {String[]} files - The element files, absolute paths.
   * @param {String} outDir - The extension's folder in docs/reference.
   * @returns {Promise<void>}
   */
  async _extensionManifest(info, files, outDir) {
    const cli = path.join(SERVICES_DIR, 'node_modules', '@custom-elements-manifest', 'analyzer', 'cem.js');
    const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'cork-theme-cem-'));
    try {
      const globs = files.map(file => path.relative(info.dir, file).split(path.sep).join('/'));
      // the analyzer joins its output folder to its working folder, so it's given relative to the package
      const args = [cli, 'analyze', '--config', CEM_CONFIG, '--globs', ...globs, '--outdir', path.relative(info.dir, tmp), '--quiet'];
      await new Promise((resolve, reject) => {
        const child = spawn(process.execPath, args, { cwd: info.dir, stdio: 'inherit' });
        child.on('error', reject);
        child.on('close', code => code === 0 ? resolve() : reject(new Error(`cem analyze exited with code ${code}`)));
      });
      // Only written when it changes. The docs site gets it through extensions.generated.js (see _writeClientExtensions)
      await fs.mkdir(outDir, { recursive: true });
      const dest = path.join(outDir, 'custom-elements.json');
      const content = await fs.readFile(path.join(tmp, 'custom-elements.json'), 'utf8');
      let current = '';
      try {
        current = await fs.readFile(dest, 'utf8');
      } catch (e) {}
      if ( current === content ) return;
      await fs.writeFile(dest, content);
      console.log(`Wrote ${path.relative(DOCS_DIR, path.join(outDir, 'custom-elements.json'))}`);
    } finally {
      await fs.rm(tmp, { recursive: true, force: true });
    }
  }

  /**
   * @description Writes services/client/dev/extensions.generated.js, which gives the docs site what it needs to show extension elements:
   * - manifests: each extension's custom-elements.json, from its folder in docs/reference, copied in, and merged with cork-theme's on element pages;
   * - elements: each extension element's doc path, by tag, so /elements/<tag> loads the extension's page;
   * - demos: each extension's demo modules, by tag, imported from the installed package.
   * It's rebuilt from every listed extension, from the pages already generated, so building one extension keeps the others.
   * @param {Object[]} extensions - Every entry from extensions.json.
   * @returns {Promise<void>}
   */
  async _writeClientExtensions(extensions) {
    const imports = [];
    const manifests = [];
    const elements = {};
    const demos = {};

    for ( const [i, ext] of extensions.entries() ) {
      const refDir = path.join(REFERENCE_DIR, 'extensions', ext.slug);
      const manifestFile = path.join(refDir, 'custom-elements.json');
      // inlined rather than imported from docs/, which the dev container mounts separately: the watch build doesn't see changes
      // there, so an imported manifest would go stale
      try {
        manifests.push(JSON.stringify(JSON.parse(await fs.readFile(manifestFile, 'utf8'))));
      } catch (e) {}

      try {
        for ( const file of (await fs.readdir(path.join(refDir, 'elements'))).filter(file => file.endsWith('.md')).sort() ) {
          elements[file.replace(/\.md$/, '')] = { extension: ext.slug, doc: `reference/extensions/${ext.slug}/elements/${file}` };
        }
      } catch (e) {}

      let info;
      try {
        info = await this._extensionInfo(ext, { quiet: true });
      } catch (e) {
        continue;
      }
      for ( const file of await this._globPackage(info.dir, info.manifest.demos || []) ) {
        const tag = path.basename(file, '.js');
        const name = `demo${Object.keys(demos).length}`;
        imports.push(`import * as ${name} from '${ext.name}/${path.relative(info.dir, file).split(path.sep).join('/')}';`);
        demos[tag] = name;
      }
    }

    const out = [
      '// Autogenerated by `package-tools docs extensions`. Do not edit by hand.',
      '// The extensions\' element manifests, element doc paths and demos, for the docs site. See package-tools/lib/docs.js _writeClientExtensions.',
      ...imports,
      '',
      `export const manifests = [${manifests.join(',\n')}];`,
      '',
      `export const elements = ${JSON.stringify(elements, null, 2)};`,
      '',
      `export const demos = {${Object.entries(demos).map(([tag, name]) => `\n  '${tag}': ${name}`).join(',')}${Object.keys(demos).length ? '\n' : ''}};`,
      ''
    ];
    // only when it changes, so a docs run doesn't set off a watch rebuild for nothing
    const content = out.join('\n');
    let current = '';
    try {
      current = await fs.readFile(CLIENT_EXTENSIONS_MODULE, 'utf8');
    } catch (e) {}
    if ( current === content ) return;
    await fs.writeFile(CLIENT_EXTENSIONS_MODULE, content);
    console.log(`Wrote ${path.relative(SERVICES_DIR, CLIENT_EXTENSIONS_MODULE)}`);
  }

  /**
   * @description Finds the files in a package matching any of a list of globs, leaving out node_modules.
   * @param {String} dir - The package's folder.
   * @param {String[]} globs - Globs relative to the package, e.g. 'lib/*.js'. A glob starting with ! leaves out the files it matches,
   * e.g. '!lib/globals.js'.
   * @returns {Promise<String[]>} Absolute paths, sorted, without duplicates.
   */
  async _globPackage(dir, globs) {
    const found = new Set();
    const exclude = ['node_modules/**', '**/node_modules/**', ...globs.filter(g => g.startsWith('!')).map(g => g.slice(1))];
    for ( const pattern of globs.filter(g => !g.startsWith('!')) ) {
      for await ( const file of fs.glob(pattern, { cwd: dir, exclude }) ) {
        found.add(path.join(dir, file));
      }
    }
    return [...found].sort();
  }

  /**
   * @description The import statements for an extension page's symbols. A symbol one of the package's entries exports is imported by
   * name from that entry: the package itself, or a subpath such as '@ucd-lib/cork-app-state/controllers'. Any other symbol is
   * imported from its own file, e.g. '@ucd-lib/cork-app-utils/lib/Mixin.js'.
   * @param {Object} page - An extension page, with its symbols and rel (the file's path in the package).
   * @param {Object} ext - Its entry from extensions.json.
   * @param {Object} info - From _extensionInfo, plus mainExports (from _packageExports).
   * @returns {Promise<String[]>} Import statements, one per import path.
   */
  async _extensionImportLines(page, ext, info) {
    const byPath = new Map();
    for ( const symbol of page.symbols.filter(symbol => symbol.file && symbol.kind !== 'typedef') ) {
      // the main entry's exports come first, so it wins over a subpath that exports the same name
      const exported = info.mainExports.find(e => e.name === symbol.name);
      const importPath = exported ? exported.importPath : `${ext.name}/${page.rel}`;
      const names = byPath.get(importPath) || { named: [], default: null };
      if ( !exported && symbol.isDefault ) names.default = symbol.name;
      else names.named.push(symbol.name);
      byPath.set(importPath, names);
    }
    return [...byPath].map(([importPath, names]) => {
      const parts = [names.default, names.named.length ? `{ ${names.named.join(', ')} }` : ''].filter(Boolean);
      return `import ${parts.join(', ')} from '${importPath}';`;
    });
  }

  /**
   * @description Lists what an extension exports by name from its main entry and from each named subpath in its package.json exports,
   * e.g. "./controllers": "./controllers/index.js". Wildcard subpaths, e.g. "./*", are left out. Each export has the import path
   * to use: the package name, or the package name and subpath, e.g. '@ucd-lib/cork-app-state/controllers'. The main entry's come first.
   * A main entry with conditions, e.g. "." : { "node": "./node.js", "browser": "./browser.js" }, has each condition's file read,
   * so a name exported from any of them imports from the package name.
   * @param {Object} info - From _extensionInfo.
   * @returns {Promise<Object[]>} Exports, as from _mainExports, each with importPath.
   */
  async _packageExports(info) {
    const dot = info.pkg.exports?.['.'];
    let out = [];
    if ( dot && typeof dot === 'object' ) {
      for ( const file of new Set(Object.values(dot).filter(target => typeof target === 'string')) ) {
        for ( const e of await this._mainExports(info, { file }) ) {
          if ( !out.some(o => o.name === e.name) ) out.push({ ...e, importPath: info.pkg.name });
        }
      }
    } else {
      out = (await this._mainExports(info)).map(e => ({ ...e, importPath: info.pkg.name }));
    }
    const exportsField = info.pkg.exports;
    if ( !exportsField || typeof exportsField !== 'object' ) return out;
    for ( const [subpath, target] of Object.entries(exportsField) ) {
      if ( subpath === '.' || !subpath.startsWith('./') || subpath.includes('*') ) continue;
      // a plain path, or conditions such as { import, default }
      const file = typeof target === 'string' ? target : (target?.import || target?.default);
      if ( typeof file !== 'string' || !file.endsWith('.js') ) continue;
      const entryExports = await this._mainExports(info, { file });
      out.push(...entryExports.map(e => ({ ...e, importPath: `${info.pkg.name}/${subpath.slice(2)}` })));
    }
    return out;
  }

  /**
   * @description Lists what an extension's main entry exports by name, and where each comes from, by following its imports:
   * e.g. import Registry from './lib/Registry.js' with export { Registry } is { name: 'Registry', imported: 'default', file: 'lib/Registry.js' }.
   * Handles default and named imports, export { ... } lists (with as), export { ... } from, and functions, classes and variables
   * declared with export in the entry itself (their file is the entry's).
   * @param {Object} info - From _extensionInfo.
   * @param {Object} opts - Options.
   * @param {String} opts.file - Another entry file to read instead, e.g. './controllers/index.js' (see _packageExports).
   * @returns {Promise<Object[]>} Exports, each with name (as exported), imported (the name in its source file, or 'default'),
   * and file (the source file's path in the package, or null if it's declared in the main entry).
   */
  async _mainExports(info, opts={}) {
    const mainFile = opts.file || (typeof info.pkg.exports === 'string' ? info.pkg.exports : (info.pkg.exports?.['.'] || info.pkg.main || 'index.js'));
    const mainPath = path.join(info.dir, typeof mainFile === 'string' ? mainFile : 'index.js');
    let main = '';
    try {
      main = await fs.readFile(mainPath, 'utf8');
    } catch (e) {
      return [];
    }
    const relFile = spec => path.relative(info.dir, path.resolve(path.dirname(mainPath), spec)).split(path.sep).join('/');
    const splitList = list => list.split(',').map(item => item.trim()).filter(Boolean).map(item => {
      const [from, as] = item.split(/\s+as\s+/);
      return { from, as: as || from };
    });

    // Local names, from imports
    const locals = {};
    for ( const [, defaultName, list, spec] of main.matchAll(/^import\s+(?:([\w$]+)\s*,?\s*)?(?:\{([^}]*)\}\s*)?from\s*['"]([^'"]+)['"]/gm) ) {
      if ( !spec.startsWith('.') ) continue;
      if ( defaultName ) locals[defaultName] = { imported: 'default', file: relFile(spec) };
      if ( list ) splitList(list).forEach(item => locals[item.as] = { imported: item.from, file: relFile(spec) });
    }

    const out = [];
    for ( const [, list, spec] of main.matchAll(/^export\s*\{([^}]*)\}(?:\s*from\s*['"]([^'"]+)['"])?/gm) ) {
      for ( const item of splitList(list) ) {
        if ( spec ) out.push({ name: item.as, imported: item.from, file: spec.startsWith('.') ? relFile(spec) : null });
        else out.push({ name: item.as, imported: locals[item.from]?.imported ?? item.from, file: locals[item.from]?.file ?? null });
      }
    }
    // declared and exported in the entry itself, e.g. export function readBuildInfo() in a subpath entry's own file
    const declared = /^export\s+(?:async\s+)?(?:function\*?|class|const|let|var)\s+([\w$]+)/gm;
    for ( const [, name] of main.matchAll(declared) ) {
      if ( !out.some(e => e.name === name) ) out.push({ name, imported: name, file: relFile(path.basename(mainPath)) });
    }
    return out;
  }

  /**
   * @description Prepares a guide for copying in. Text between <!-- cork-theme:skip --> and <!-- /cork-theme:skip --> is left out.
   * Images inside the package are copied next to the guide. Links to the docs site (DOCS_SITE_URL) become relative links to the generated
   * page (see _siteLinkToDoc). Other relative links point to the file in the extension's repository, or become plain text if it has none.
   * Other absolute links, and anchors, are kept.
   * @param {String} markdown - The guide.
   * @param {Object} opts - Options.
   * @param {String} opts.sourceDir - The guide's folder in the package.
   * @param {String} opts.packageDir - The package's folder.
   * @param {String} opts.outDir - Where the guide is written.
   * @param {String} opts.repoUrl - The repository's web address, or ''.
   * @returns {Promise<String>} The guide, with its links fixed.
   */
  async _localizeGuide(markdown, opts={}) {
    markdown = markdown.replace(GUIDE_SKIP, '').replace(/\n{3,}/g, '\n\n');

    // Docs site links, worked out first, since the replace callback below can't wait
    const siteLinks = {};
    for ( const [, href] of markdown.matchAll(/\]\(([^)\s]+)/g) ) {
      if ( href.startsWith(DOCS_SITE_URL) ) siteLinks[href] = await this._siteLinkToDoc(href, opts.outDir);
    }

    const copies = [];
    const fixed = markdown.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)([^)]*)\)/g, (match, bang, text, href, rest) => {
      if ( siteLinks[href] ) return `${bang}[${text}](${siteLinks[href]}${rest})`;
      if ( /^([a-z]+:|#|\/)/i.test(href) ) return match;
      const [file, hash = ''] = href.split('#');
      const source = path.resolve(opts.sourceDir, file);
      const rel = path.relative(opts.packageDir, source).split(path.sep).join('/');
      if ( rel.startsWith('..') ) return bang ? match : text;
      if ( bang ) {
        const name = path.basename(source);
        copies.push({ source, dest: path.join(opts.outDir, name) });
        return `![${text}](${name}${rest})`;
      }
      if ( !opts.repoUrl ) return text;
      return `[${text}](${opts.repoUrl}/blob/HEAD/${rel}${hash ? `#${hash}` : ''}${rest})`;
    });
    for ( const copy of copies ) {
      try {
        await fs.mkdir(path.dirname(copy.dest), { recursive: true });
        await fs.copyFile(copy.source, copy.dest);
      } catch (e) {
        console.warn(`Guide image not found: ${copy.source}`);
      }
    }
    return fixed;
  }

  /**
   * @description Turns a docs site link into a relative link to the markdown page it shows, from a folder in docs/reference,
   * e.g. https://cork-theme.library.ucdavis.edu/extensions/cork-app-utils/BaseModel#methods from its guides folder is ../BaseModel.md#methods.
   * The docs site turns relative links to .md files into its own routes, so the link works on any host, e.g. localhost.
   * Site paths are mapped as the site's routes are (see DOC_ROUTES in the client's MarkdownController), to the first file that exists.
   * A path with no file (e.g. a page that hasn't been generated yet) becomes a link from the site root, e.g. /elements/cork-header.
   * @param {String} href - The link, starting with DOCS_SITE_URL.
   * @param {String} fromDir - The folder of the page the link is on.
   * @returns {Promise<String>}
   */
  async _siteLinkToDoc(href, fromDir) {
    const url = new URL(href);
    const sitePath = url.pathname.replace(/\/+$/, '') || '/';
    const parts = sitePath.split('/').filter(Boolean);
    const candidates = [];
    if ( parts[0] === 'elements' && parts.length === 2 ) {
      candidates.push(`reference/elements/${parts[1]}.md`);
      // or an extension's element
      try {
        for ( const slug of await fs.readdir(path.join(REFERENCE_DIR, 'extensions')) ) candidates.push(`reference/extensions/${slug}/elements/${parts[1]}.md`);
      } catch (e) {}
    }
    if ( parts[0] === 'utils' && parts.length === 2 ) candidates.push(`reference/utils/${parts[1]}.md`, `reference/utils/${parts[1]}/readme.md`);
    if ( parts[0] === 'utils' && parts.length === 3 ) candidates.push(`reference/utils/${parts[1]}/${parts[2]}.md`);
    if ( parts[0] === 'extensions' && parts.length === 2 ) candidates.push(`reference/extensions/${parts[1]}/readme.md`);
    if ( parts[0] === 'extensions' && parts[2] === 'notes' && parts.length === 4 ) candidates.push(`extensions/${parts[1]}/${parts[3]}.md`);
    if ( parts[0] === 'extensions' && parts.length > 2 ) candidates.push(`reference/extensions/${parts[1]}/${parts.slice(2).join('/')}.md`);

    for ( const candidate of candidates ) {
      const file = path.join(DOCS_DIR, candidate);
      try {
        await fs.access(file);
      } catch (e) {
        continue;
      }
      return path.relative(fromDir, file).split(path.sep).join('/') + url.hash;
    }
    return sitePath + url.search + url.hash;
  }

  /**
   * @description Moves a markdown file's relative links from its own folder to another, so it can be shown from there,
   * e.g. cork-theme's notes about an extension, shown on the extension's generated index page.
   * @param {String} markdown - The markdown.
   * @param {String} fromDir - The file's folder.
   * @param {String} toDir - The folder of the page it's shown on.
   * @returns {String}
   */
  _rebaseLinks(markdown, fromDir, toDir) {
    return markdown.replace(/(!?\[[^\]]*\]\()([^)\s]+)/g, (match, start, href) => {
      if ( /^([a-z]+:|#|\/)/i.test(href) ) return match;
      const rel = path.relative(toDir, path.resolve(fromDir, href)).split(path.sep).join('/');
      return start + rel;
    });
  }

  /**
   * @description Renders an extension's index page: its title, package and version, cork-theme's notes about it (from
   * docs/extensions/<slug>/readme.md, under "With cork-theme", with its own title left out and its headings moved down a level),
   * then its guides, cork-theme's other pages about it, and its reference pages.
   * @param {Object} opts - Options.
   * @param {Object} opts.ext - Its entry from extensions.json.
   * @param {Object} opts.info - From _extensionInfo.
   * @param {String} opts.title - Its title.
   * @param {Object[]} opts.pages - Its reference pages, with their symbols.
   * @param {Object[]} opts.guides - Its guides, each { title, href }.
   * @returns {Promise<String>} Markdown.
   */
  async _renderExtensionIndex(opts={}) {
    const { ext, info, title, pages, guides } = opts;
    const elementPages = opts.elementPages || [];
    const pageDir = path.join(REFERENCE_DIR, 'extensions', ext.slug);
    const themeDir = path.join(THEME_EXTENSION_DOCS_DIR, ext.slug);
    const out = [`# ${title}`, ''];
    if ( info.pkg.description ) out.push(this._escape(info.pkg.description), '');
    out.push(`**Package:** \`${ext.name}\`${info.repoUrl ? ` ([repository](${info.repoUrl}))` : ''}`, '');
    out.push(`**Documented version:** ${info.version}`, '');
    out.push('An extension: it works with cork-theme, but isn\'t part of it. Install it separately:', '');
    out.push('```bash', `npm install ${ext.name}`, '```', '');

    let themePages = [];
    try {
      themePages = (await fs.readdir(themeDir)).filter(file => file.endsWith('.md')).sort();
    } catch (e) {}

    if ( themePages.includes('readme.md') ) {
      let note = await fs.readFile(path.join(themeDir, 'readme.md'), 'utf8');
      note = note.replace(/^# .+\n+/, '').replace(/^(#{1,5}) /gm, '#$1 ');
      out.push('## With cork-theme', '', this._rebaseLinks(note.trim(), themeDir, pageDir), '');
    }

    if ( guides.length ) {
      out.push('## Guides', '');
      guides.forEach(guide => out.push(`- [${guide.title}](${guide.href})`));
      out.push('');
    }

    const others = themePages.filter(file => file !== 'readme.md');
    if ( others.length ) {
      out.push('## From cork-theme', '');
      for ( const file of others ) {
        const markdown = await fs.readFile(path.join(themeDir, file), 'utf8');
        const pageTitle = markdown.match(/^# (.+)$/m)?.[1].trim() || file;
        out.push(`- [${pageTitle}](${path.relative(pageDir, path.join(themeDir, file)).split(path.sep).join('/')})`);
      }
      out.push('');
    }

    if ( elementPages.length ) {
      out.push('## Elements', '');
      for ( const page of elementPages ) {
        const description = this._mainSymbol(page)?.doc.description || '';
        out.push(`- [${page.name}](${page.dest.slice(`extensions/${ext.slug}/`.length)}): ${this._escape(this._firstSentence(description))}`);
      }
      out.push('');
    }

    out.push('## Reference', '');
    if ( !pages.length ) out.push('No documented exports yet.');
    for ( const page of pages ) {
      const description = this._pageSummary(page);
      out.push(`- [${page.name}](${page.dest.slice(`extensions/${ext.slug}/`.length)}): ${this._escape(this._firstSentence(description))}`);
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  /**
   * @description Builds markdown reference pages from the JSDoc in package/elements and package/utils, into docs/reference.
   * One page per element, and one per util folder, except the folders in SPLIT_UTILS, which get a page per source file and an index page.
   * Only the public API is documented: names starting with _ (unless tagged @protected), blocks tagged @private,
   * lifecycle callbacks (see ELEMENT_LIFECYCLE and CONTROLLER_LIFECYCLE), static define(), shadowRootOptions and observedAttributes (see STATIC_EXCLUDED), and top-level functions that aren't exported are left out.
   * The indexes (docs/reference/readme.md, and each split folder's readme.md) are always rebuilt from every source.
   * @param {String[]} names - Pages to build: element names (e.g. 'cork-header'), util folders (e.g. 'controllers', which for a split folder
   * builds all of its pages), or a split folder's files (e.g. 'NavController'). Empty builds all, and first clears the old pages.
   * @param {Object} opts - Command options (none yet).
   * @returns {Promise<void>}
   */
  async jsdoc(names=[], opts={}) {
    const pages = await this._listPages();
    const unknown = names.filter(name => !pages.some(page => page.name === name));
    if ( unknown.length ) {
      console.error(`Unknown: ${unknown.join(', ')}. Valid names:\n  ${pages.map(page => page.name).join('\n  ')}`);
      process.exitCode = 1;
      return;
    }

    for ( const page of pages ) {
      page.symbols = [];
      for ( const file of page.files ) page.symbols.push(...await this._parseFile(file));
      await this._readPageIntro(page);
    }

    this._links = this._buildLinks(pages);

    if ( !names.length ) {
      for ( const dir of ['elements', 'utils'] ) {
        await fs.rm(path.join(REFERENCE_DIR, dir), { recursive: true, force: true });
      }
    }

    for ( const page of pages ) {
      const selected = !names.length || names.includes(page.name) || names.includes(page.folder) || page.kind === 'util-index';
      if ( !selected ) continue;
      // {@link} targets are relative to docs/reference, so step up out of the page's folder
      this._linkPrefix = '../'.repeat(page.dest.split('/').length - 1);
      const markdown = page.kind === 'util-index' ? await this._renderUtilIndex(page) : await this._renderPage(page);
      await this._write(page.dest, markdown, { sources: page.kind === 'util-index' ? [`package/utils/${page.folder}`] : page.files });
    }
    this._linkPrefix = '';
    const extensions = await this._extensionIndexEntries();
    await this._write('readme.md', this._renderIndex(pages, { extensions }), { sources: ['package/elements', 'package/utils', 'package-tools/extensions.json'] });
  }

  /**
   * @description The extensions for the reference index: each listed extension that has generated pages, with its title and description
   * from its index page. Also warns if any extension's pages document a different version than the one installed (see _checkExtensionVersion).
   * @returns {Promise<Object[]>} Each { slug, title, description }.
   */
  async _extensionIndexEntries() {
    const entries = [];
    for ( const ext of await this._loadExtensions() ) {
      let index;
      try {
        index = await fs.readFile(path.join(REFERENCE_DIR, 'extensions', ext.slug, 'readme.md'), 'utf8');
      } catch (e) {
        console.warn(`${ext.slug}: no generated pages. Run ./devops/cmds/run-package-tool.sh docs extensions ${ext.slug}`);
        continue;
      }
      await this._checkExtensionVersion(ext);
      const body = index.replace(/^<!--[\s\S]*?-->\s*/, '');
      const title = body.match(/^# (.+)$/m)?.[1].trim() || ext.slug;
      const description = body.split('\n').slice(1).find(line => line.trim() && !line.startsWith('**') && !line.startsWith('#'))?.trim() || '';
      entries.push({ slug: ext.slug, title, description });
    }
    return entries;
  }

  /**
   * @description Builds the targets that {@link} tags can point to (see _renderLinks), from every page:
   * - An element's tag name (cork-header) and class name (CorkHeader), to its page.
   * - A util's class, function, const or typedef name (NavController, NavItem), to its heading on the util page,
   *   or to the page itself if it's a split folder file's main symbol (see _mainSymbol).
   * - A member, as Name#member (NavController#parse, CorkSearchTray#focus, cork-search-tray#focus), to its heading.
   * @param {Object[]} pages - Every page from _listPages, with its symbols.
   * @returns {Object} Targets keyed by name, each with dest (relative to docs/reference) and anchor (empty for a whole page).
   */
  _buildLinks(pages) {
    const links = {};
    const addMembers = (names, symbol, dest) => {
      for ( const member of [...symbol.members, ...symbol.tplFunctions] ) {
        const anchor = this._slug(this._title({ ...member, members: [], tplFunctions: [] }));
        names.forEach(name => links[`${name}#${member.name}`] = { dest, anchor });
      }
    };

    for ( const page of pages ) {
      if ( page.kind === 'util-index' ) continue;
      const main = this._mainSymbol(page);
      if ( main ) {
        const names = [page.name, main.name].filter((name, i, all) => all.indexOf(name) === i);
        names.forEach(name => links[name] = { dest: page.dest, anchor: '' });
        addMembers(names, main, page.dest);
      } else if ( page.intro ) {
        links[page.name] = { dest: page.dest, anchor: '' };
      }
      if ( page.kind === 'element' ) continue;
      for ( const symbol of page.symbols ) {
        if ( symbol === main ) continue;
        links[symbol.name] = { dest: page.dest, anchor: this._slug(this._title(symbol)) };
        addMembers([symbol.name], symbol, page.dest);
      }
    }
    return links;
  }

  /**
   * @description Turns {@link} tags in prose into markdown links, using the targets from _buildLinks.
   * Supports {@link name}, {@link name|text} and {@link name text}. With no text, the name is shown in code.
   * An unknown name is shown in code, and a warning is logged.
   * @param {String} text - Prose, already escaped.
   * @returns {String}
   */
  _renderLinks(text) {
    return text.replace(/\{@link(?:code|plain)?\s+([^\s|}]+)(?:\s*\|\s*|\s+)?([^}]*)\}/g, (match, name, label) => {
      const target = this._links?.[name];
      label = label.trim();
      if ( !target ) {
        console.warn(`Unknown {@link ${name}}`);
        return label || `\`${name}\``;
      }
      const href = this._linkPrefix + target.dest + (target.anchor ? `#${target.anchor}` : '');
      return `[${label || `\`${name}\``}](${href})`;
    });
  }

  /**
   * @description A page's main symbol, which its page is headed by: an element's class, or the symbol named after a split folder file
   * or extension file (else its first symbol that isn't a typedef). Null for a util folder page, and for a file page with an @file intro
   * (see _readPageIntro), which has no main symbol: each of its symbols gets its own section.
   * @param {Object} page - A page from _listPages, with its symbols.
   * @returns {Object|null}
   */
  _mainSymbol(page) {
    if ( page.kind === 'element' ) return page.symbols.find(symbol => symbol.kind === 'class') || null;
    if ( page.kind !== 'util-file' || page.intro?.lines.length ) return null;
    return page.symbols.find(symbol => symbol.name === page.name) || page.symbols.find(symbol => symbol.kind !== 'typedef') || null;
  }

  /**
   * @description Reads a file page's @file block (see _fileIntro) into page.intro, for a split folder file or extension file. A file
   * with several functions of equal standing, and none named after the file (e.g. spa-router-middleware's lib/buildInfo.js), uses one,
   * so the page has an intro of its own rather than taking one function's description as the page's (see _mainSymbol).
   * @param {Object} page - A page from _listPages or _buildExtension.
   * @returns {Promise<Object|null>} page.intro: { lines, hasExamples, text }, or null if the page isn't a file page or has no block.
   */
  async _readPageIntro(page) {
    page.intro = null;
    if ( page.kind !== 'util-file' ) return null;
    const intro = await this._fileIntro(page.files[0]);
    if ( intro.lines.length ) page.intro = intro;
    return page.intro;
  }

  /**
   * @description The text a page is summarized by in lists, e.g. an extension's index: its main symbol's description, or its @file intro.
   * @param {Object} page - A page, with its symbols (and intro, see _readPageIntro).
   * @returns {String} The description, unescaped, or ''.
   */
  _pageSummary(page) {
    return this._mainSymbol(page)?.doc.description || page.intro?.text || '';
  }

  /**
   * @description Lists the reference pages and their source files.
   * - Elements: elements/<name>/<name>.js.
   * - Utils: every .js file in utils/<folder>, except *.tpl.js, with index.js first.
   * - Split utils (see SPLIT_UTILS): a page per .js file in the folder, except index.js and *.tpl.js, and an index page.
   * @returns {Promise<Object[]>} Pages, each with name, kind ('element', 'util', 'util-file' or 'util-index'), files (absolute paths),
   * and dest (relative to docs/reference). Util pages also have folder, and an index page has children (its file pages).
   */
  async _listPages() {
    const pages = [];

    for ( const name of await this._listDirs(ELEMENTS_DIR) ) {
      const file = path.join(ELEMENTS_DIR, name, `${name}.js`);
      try {
        await fs.access(file);
      } catch (e) {
        continue;
      }
      pages.push({ name, kind: 'element', files: [file], dest: `elements/${name}.md` });
    }

    for ( const name of await this._listDirs(UTILS_DIR) ) {
      const dir = path.join(UTILS_DIR, name);
      const files = (await fs.readdir(dir))
        .filter(file => file.endsWith('.js') && !file.endsWith('.tpl.js'))
        .sort((a, b) => (b === 'index.js') - (a === 'index.js') || a.localeCompare(b))
        .map(file => path.join(dir, file));

      if ( !SPLIT_UTILS.includes(name) ) {
        pages.push({ name, kind: 'util', folder: name, files, dest: `utils/${name}.md` });
        continue;
      }
      const children = files.filter(file => path.basename(file) !== 'index.js').map(file => {
        const fileName = path.basename(file, '.js');
        return { name: fileName, kind: 'util-file', folder: name, files: [file], dest: `utils/${name}/${fileName}.md` };
      });
      pages.push(...children, { name, kind: 'util-index', folder: name, files: children.flatMap(child => child.files), dest: `utils/${name}/readme.md`, children });
    }

    return pages;
  }

  /**
   * @description Lists the subdirectories of a directory, sorted.
   * @param {String} dir - Absolute path.
   * @returns {Promise<String[]>} Directory names.
   */
  async _listDirs(dir) {
    return (await fs.readdir(dir, { withFileTypes: true }))
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort();
  }

  /**
   * @description Parses a source file's doc blocks into the symbols it documents.
   * A block's symbol is found from the first code line after it, skipping // comments (see _identify). An indented method belongs to the class or const above it.
   * Names starting with _ are left out, unless tagged @protected.
   * A class that isn't exported, but whose instance is (e.g. let registry = new Registry(); export default registry), has its methods
   * documented on the instance.
   * Functions imported from a sibling *.tpl.js file are followed, and their JSDoc added to the file's class (see _followTplImports).
   * @param {String} file - Absolute path.
   * @returns {Promise<Object[]>} Symbols, each with kind ('class', 'function', 'const' or 'typedef'), name, doc (see _normalizeDoc),
   * members, and tplFunctions.
   */
  async _parseFile(file) {
    const source = await fs.readFile(file, 'utf8');
    const lines = source.split('\n');
    const symbols = [];
    // Classes that aren't exported, whose members may belong to an exported instance
    const hiddenClasses = [];
    let container = null;

    for ( const block of parseComments(source) ) {
      const doc = this._normalizeDoc(block);
      if ( doc.private ) continue;

      if ( doc.typedef ) {
        symbols.push({ kind: 'typedef', name: doc.typedef.name, doc, members: [], tplFunctions: [] });
        continue;
      }

      const end = block.source.at(-1).number;
      // the code after the block, skipping blank lines and // comments
      const next = lines.slice(end + 1).filter(line => line.trim() && !line.trim().startsWith('//'));
      const line = next[0];
      const id = line ? this._identify(line) : null;
      if ( !id || (id.name.startsWith('_') && !doc.protected) ) continue;

      if ( id.kind === 'method' ) {
        const excluded = CONTROLLER_LIFECYCLE.includes(id.name)
          || (container?.isSubclass && ELEMENT_LIFECYCLE.includes(id.name))
          || (id.isStatic && STATIC_EXCLUDED.includes(id.name));
        if ( container && !excluded ) container.members.push({ ...id, doc });
        continue;
      }

      // A subclass, or a mixin, e.g. const MyMixin = superclass => class extends superclass {, possibly over two lines
      const isSubclass = (id.kind === 'class' && /\bextends\b/.test(line))
        || (id.kind === 'const' && /=>\s*class\b[^{]*\bextends\b/.test(next.slice(0, 2).join(' ')));
      container = { ...id, doc, members: [], tplFunctions: [], file, isSubclass };

      if ( !this._isExported(source, id.name) ) {
        if ( id.kind === 'class' ) hiddenClasses.push(container);
        else container = null;
        continue;
      }
      container.isDefault = this._isDefaultExport(source, id.name);
      symbols.push(container);
    }

    for ( const symbol of symbols.filter(symbol => symbol.kind === 'const') ) {
      // e.g. registry = new Registry(), or model = Registry.models.Name || new Name()
      const cls = hiddenClasses.find(cls => new RegExp(`\\b${symbol.name}\\s*=[^;]*\\bnew\\s+${cls.name}\\s*\\(`).test(source));
      if ( cls ) symbol.members.push(...cls.members);
    }

    await this._followTplImports(source, file, symbols);
    return symbols;
  }

  /**
   * @description Works out what a doc block documents from the first code line after it.
   * @param {String} line - The code line.
   * @returns {Object|null} kind ('class', 'function', 'const' or 'method') and name. Methods also have isStatic, isGetter and isSetter.
   * Null if the line isn't a declaration, e.g. a property assignment in a constructor.
   */
  _identify(line) {
    let match = line.match(/^(?:export\s+)?(?:default\s+)?class\s+([\w$]+)/);
    if ( match ) return { kind: 'class', name: match[1] };

    match = line.match(/^(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*([\w$]+)/);
    if ( match ) return { kind: 'function', name: match[1] };

    match = line.match(/^(?:export\s+)?(?:const|let)\s+([\w$]+)\s*=/);
    if ( match ) return { kind: 'const', name: match[1] };

    match = line.match(/^\s+(static\s+)?(?:async\s+)?(get\s+|set\s+)?([\w$]+)\s*\(/);
    if ( match && !NOT_METHODS.includes(match[3]) ) {
      return { kind: 'method', name: match[3], isStatic: !!match[1], isGetter: match[2]?.trim() === 'get', isSetter: match[2]?.trim() === 'set' };
    }
    return null;
  }

  /**
   * @description Whether a top-level name is exported from a source file.
   * @param {String} source - The file's source.
   * @param {String} name - The class, function, or const name.
   * @returns {Boolean}
   */
  _isExported(source, name) {
    const declared = new RegExp(`^export\\s+(default\\s+)?(async\\s+)?(class|function|const|let)\\s+${name}\\b`, 'm');
    const byName = new RegExp(`^export\\s+default\\s+${name}\\s*;?\\s*$`, 'm');
    const inList = new RegExp(`^export\\s*\\{[^}]*\\b${name}\\b[^}]*\\}`, 'm');
    return declared.test(source) || byName.test(source) || inList.test(source);
  }

  /**
   * @description Whether a top-level name is a source file's default export.
   * @param {String} source - The file's source.
   * @param {String} name - The class, function, or const name.
   * @returns {Boolean}
   */
  _isDefaultExport(source, name) {
    return new RegExp(`^export\\s+default\\s+((async\\s+)?(class|function)\\s+)?${name}\\b`, 'm').test(source);
  }

  /**
   * @description The import statements for a util page's symbols. A symbol in the folder's index.js, or in a file the index.js
   * imports from, is imported by name from the folder. Any other file's symbols are imported from the file itself.
   * @param {Object} page - A util page from _listPages (any util kind), with its symbols.
   * @returns {Promise<String[]>} Import statements, one per import path.
   */
  async _importLines(page) {
    const dir = path.join(UTILS_DIR, page.folder);
    const folderPath = `${IMPORT_PATH}/utils/${page.folder}`;
    let index = '';
    try {
      index = await fs.readFile(path.join(dir, 'index.js'), 'utf8');
    } catch (e) {}

    const byPath = new Map();
    for ( const symbol of page.symbols.filter(symbol => symbol.file) ) {
      const file = path.basename(symbol.file);
      const viaIndex = file === 'index.js' || index.includes(`'./${file}'`) || index.includes(`"./${file}"`);
      const importPath = viaIndex ? folderPath : `${folderPath}/${file}`;
      const names = byPath.get(importPath) || { named: [], default: null };
      if ( !viaIndex && symbol.isDefault ) names.default = symbol.name;
      else names.named.push(symbol.name);
      byPath.set(importPath, names);
    }

    return [...byPath].map(([importPath, names]) => {
      const parts = [names.default, names.named.length ? `{ ${names.named.join(', ')} }` : ''].filter(Boolean);
      return `import ${parts.join(', ')} from '${importPath}';`;
    });
  }

  /**
   * @description Follows functions imported from a sibling *.tpl.js file, and adds their JSDoc to the file's (first) class.
   * this.<name> = <fn>.bind(this) becomes a method, and a static getter that returns <fn>(...) becomes that getter.
   * Any other imported function goes in the class's tplFunctions, under its own name. render and styles are skipped (see TPL_EXCLUDED).
   * @param {String} source - The importing file's source.
   * @param {String} file - The importing file's absolute path.
   * @param {Object[]} symbols - The file's symbols, from _parseFile. Modified in place.
   * @returns {Promise<void>}
   */
  async _followTplImports(source, file, symbols) {
    const cls = symbols.find(symbol => symbol.kind === 'class');
    if ( !cls ) return;

    for ( const [, list, tplPath] of source.matchAll(/^import\s*\{([^}]+)\}\s*from\s*['"](\.\/[^'"]+\.tpl\.js)['"]/gm) ) {
      const imported = list.split(',').map(name => name.trim()).filter(name => name && !TPL_EXCLUDED.includes(name));
      if ( !imported.length ) continue;

      const tplSymbols = await this._parseFile(path.join(path.dirname(file), tplPath));
      for ( const fn of imported ) {
        const tplSymbol = tplSymbols.find(symbol => symbol.kind === 'function' && symbol.name === fn);
        if ( !tplSymbol ) continue;

        const bound = source.match(new RegExp(`this\\.([\\w$]+)\\s*=\\s*${fn}\\.bind\\(this\\)`));
        const getter = source.match(new RegExp(`static\\s+get\\s+([\\w$]+)\\s*\\(\\)\\s*\\{\\s*return\\s+${fn}\\(`));
        const member = bound ? { name: bound[1], isStatic: false, isGetter: false } :
          getter ? { name: getter[1], isStatic: true, isGetter: true } : null;

        if ( !member ) {
          cls.tplFunctions.push({ kind: 'function', name: fn, doc: tplSymbol.doc });
          continue;
        }
        if ( TPL_EXCLUDED.includes(member.name) || cls.members.some(m => m.name === member.name) ) continue;
        cls.members.push({ kind: 'method', ...member, doc: tplSymbol.doc });
      }
    }
  }

  /**
   * @description Turns a comment-parser block into the fields the pages use. Normalizes our mixed tag styles:
   * @classdesc and the untagged description become the description, and @examples becomes @example.
   * @class, @method, @function and @type are ignored; names come from the code.
   * @param {Object} block - A comment-parser block.
   * @returns {Object} description, params, returns, properties, slots, cssParts, cssProperties, events, examples (see _parseExample), see (@see texts), typedef,
   * private, and protected (@protected: documented even if its name starts with _, e.g. a mixin method apps call or override).
   */
  _normalizeDoc(block) {
    const doc = {
      protected: false,
      description: block.description.trim(),
      params: [],
      returns: null,
      properties: [],
      slots: [],
      cssParts: [],
      cssProperties: [],
      events: [],
      examples: [],
      see: [],
      typedef: null,
      private: false
    };

    for ( const tag of block.tags ) {
      const name = ALIASES[tag.tag] || tag.tag;
      const entry = { name: tag.name, type: tag.type, optional: tag.optional, default: tag.default, description: this._stripDash(tag.description) };

      if ( name === 'description' ) doc.description = [doc.description, this._tagText(tag)].filter(Boolean).join('\n');
      else if ( name === 'example' ) doc.examples.push(this._parseExample(this._tagText(tag)));
      // comment-parser reads a leading {@link ...} as the tag's type, so put it back
      else if ( name === 'see' ) doc.see.push([tag.type ? `{${tag.type}}` : '', this._tagText(tag)].filter(Boolean).join(' '));
      else if ( name === 'param' ) doc.params.push(entry);
      else if ( name === 'property' ) doc.properties.push(entry);
      else if ( name === 'slot' ) doc.slots.push({ ...entry, name: entry.name === '-' ? '' : entry.name });
      else if ( name === 'csspart' ) doc.cssParts.push(entry);
      else if ( name === 'cssprop' ) doc.cssProperties.push(entry);
      else if ( name === 'event' || name === 'fires' ) doc.events.push(entry);
      else if ( name === 'returns' || name === 'return' ) doc.returns = { type: tag.type, description: this._stripDash(this._tagText(tag)) };
      else if ( name === 'typedef' ) doc.typedef = { name: tag.name, type: tag.type };
      else if ( name === 'private' ) doc.private = true;
      else if ( name === 'protected' ) doc.protected = true;
    }
    return doc;
  }

  /**
   * @description A tag's full text after its type, keeping line breaks and indentation, for tags whose content isn't a name
   * (e.g. @description, @example, @returns). comment-parser otherwise takes the first word as the name.
   * @param {Object} tag - A comment-parser tag.
   * @returns {String}
   */
  _tagText(tag) {
    const lines = tag.source
      .filter(line => !line.tokens.end)
      .map((line, i) => {
        const t = line.tokens;
        return i === 0 ? t.name + t.postName + t.description : t.postDelimiter.slice(1) + t.description;
      });
    return lines.join('\n').trim();
  }

  /**
   * @description Splits an @example's text into its optional caption and its code, and works out the code's language.
   * A caption is standard JSDoc: <caption>…</caption> at the start of the example, e.g. @example <caption>Rendering</caption>.
   * If the code has its own ``` fences, they're kept as written, so an example can set its language (```html) or hold several blocks.
   * VS Code hovers render fenced examples the same way. Otherwise the language is detected (see _exampleLang).
   * @param {String} text - The example's text, from _tagText.
   * @returns {Object} caption (String, empty if none), code (String), fenced (Boolean), and lang ('html' or 'js', if not fenced).
   */
  _parseExample(text) {
    const match = text.match(/^<caption>([\s\S]*?)<\/caption>/);
    const caption = match ? match[1].trim() : '';
    const code = match ? text.slice(match[0].length).replace(/^[ \t]*\n/, '') : text;
    const fenced = /^\s*```/m.test(code);
    return { caption, code, fenced, lang: fenced ? '' : this._exampleLang(code) };
  }

  /**
   * @description Detects an unfenced example's language: html if its first non-blank line starts with <, otherwise js.
   * e.g. element markup (including tags whose attributes span several lines) is html, and imports are js.
   * For anything else, fence the example yourself.
   * @param {String} code - The example's code.
   * @returns {String} 'html' or 'js'.
   */
  _exampleLang(code) {
    const first = code.split('\n').map(line => line.trim()).find(Boolean);
    return first?.startsWith('<') ? 'html' : 'js';
  }

  /**
   * @description Capitalizes the first letter of a name, e.g. for a util folder's page title.
   * @param {String} name - The name, e.g. 'controllers'.
   * @returns {String} e.g. 'Controllers'.
   */
  _capitalize(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  /**
   * @description Removes the leading '- ' that separates a tag's name from its description.
   * @param {String} text - The description.
   * @returns {String}
   */
  _stripDash(text) {
    return text.replace(/^\s*-\s*/, '').trim();
  }

  /**
   * @description Renders a reference page.
   * - Element and split folder file pages are headed by the page name, with their main symbol's sections (see _mainSymbol) at level 2,
   *   then any typedefs and other symbols. A file page with an @file block (see _readPageIntro) has it as its intro, above its import
   *   statements, and no main symbol.
   * - Util pages are headed by the capitalized page name (e.g. Assets), then an intro from the @file block in the folder's index.js, if any
   *   (see _fileIntro), and their import statements (see _importLines), unless the intro has examples. A util folder page then has a level 2 section per class,
   *   function, const, or typedef. Both get a table of contents (see _toc) above their first heading.
   * @param {Object} page - A page from _listPages, with its symbols.
   * @returns {Promise<String>} Markdown.
   */
  async _renderPage(page) {
    const out = [`# ${page.kind === 'util' ? this._capitalize(page.name) : page.name}`, ''];
    const body = [];
    let tocLevels = [2, 4];

    if ( page.kind === 'util' ) {
      body.push(...page.symbols.flatMap(symbol => this._renderSymbol(symbol, 2)));
    } else {
      const main = this._mainSymbol(page);
      if ( main ) body.push(...this._renderSymbol(main, 2, { noHeading: true }));
      const typedefs = page.symbols.filter(symbol => symbol.kind === 'typedef');
      if ( typedefs.length ) {
        body.push('## Typedefs', '');
        typedefs.forEach(symbol => body.push(...this._renderSymbol(symbol, 3)));
      }
      page.symbols.filter(symbol => symbol !== main && symbol.kind !== 'typedef')
        .forEach(symbol => body.push(...this._renderSymbol(symbol, 2)));
      tocLevels = [2, 3];
    }

    if ( page.kind === 'element' ) {
      out.push(...body);
    } else {
      const intro = page.kind === 'util' ? await this._fileIntro(path.join(UTILS_DIR, page.folder, 'index.js')) : (page.intro || { lines: [] });
      out.push(...intro.lines);
      const imports = intro.hasExamples ? [] : (page.imports || await this._importLines(page));
      if ( imports.length ) out.push('```js', ...imports, '```', '');
      // The contents go just above the first heading, i.e. after a main symbol's description
      const firstHeading = Math.max(0, body.findIndex(line => /^#{2,6} /.test(line)));
      body.splice(firstHeading, 0, ...this._toc(body, { levels: tocLevels }));
      out.push(...body);
    }

    return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
  }

  /**
   * @description Renders a split util folder's index page: a capitalized title (e.g. Controllers), an intro from the @file block in the folder's
   * index.js, if any (see _fileIntro), its import statement (unless the intro has examples), and each of its files' pages with the first sentence of the main symbol's description.
   * @param {Object} page - A util-index page from _listPages.
   * @returns {Promise<String>} Markdown.
   */
  async _renderUtilIndex(page) {
    const out = [`# ${this._capitalize(page.name)}`, ''];
    const intro = await this._fileIntro(path.join(UTILS_DIR, page.folder, 'index.js'));
    out.push(...intro.lines);
    const imports = intro.hasExamples ? [] : await this._importLines({ ...page, symbols: page.children.flatMap(child => child.symbols) });
    if ( imports.length ) out.push('```js', ...imports, '```', '');
    for ( const child of page.children ) {
      const description = this._pageSummary(child);
      out.push(`- [${child.name}](${path.basename(child.dest)}): ${this._escape(this._firstSentence(description))}`);
    }
    return out.join('\n') + '\n';
  }

  /**
   * @description Renders a file's @file block (or @fileoverview, @overview), e.g. a folder's intro at the top of its index.js:
   * its text, then any @example tags in the block, rendered as in other symbols but without an Examples heading.
   * Markdown and {@link} work as in other descriptions.
   * @param {String} file - Absolute path. A missing file is treated as having no block.
   * @returns {Promise<Object>} lines (String[], markdown lines, empty if there's no block), hasExamples (Boolean), and text (the
   * block's text, unescaped, or '').
   * A page skips its generated import statement when hasExamples, since the examples are expected to show the imports.
   */
  async _fileIntro(file) {
    let source;
    try {
      source = await fs.readFile(file, 'utf8');
    } catch (e) {
      return { lines: [], hasExamples: false };
    }
    for ( const block of parseComments(source) ) {
      const tag = block.tags.find(tag => ['file', 'fileoverview', 'overview'].includes(tag.tag));
      if ( !tag ) continue;
      const out = [];
      const text = [block.description.trim(), this._tagText(tag)].filter(Boolean).join('\n');
      if ( text ) out.push(this._escape(text), '');
      const examples = this._normalizeDoc(block).examples;
      out.push(...this._renderExamples(examples));
      return { lines: out, hasExamples: examples.length > 0, text };
    }
    return { lines: [], hasExamples: false, text: '' };
  }

  /**
   * @description Builds a table of contents for a page: a link to each top-level heading, with its sub-level headings nested below it.
   * e.g. on a util folder page, classes and functions (level 2) with their methods and template functions (level 4);
   * on a split folder file page, sections such as Methods (level 2) with each method (level 3).
   * Anchors are slugged as GitHub and VS Code do (see _slug), counting every heading so repeated ones get the same -1, -2 suffixes.
   * @param {String[]} lines - The page body's markdown lines, from _renderSymbol.
   * @param {Object} opts - Options.
   * @param {Number[]} opts.levels - The top and nested heading levels. Default: [2, 4].
   * @returns {String[]} Markdown lines, ending with a blank line. Empty if the body has no headings.
   */
  _toc(lines, opts={}) {
    const [top, nested] = opts.levels || [2, 4];
    const seen = Object.create(null); // no prototype, so a heading such as constructor() isn't mistaken for a seen one
    const out = [];
    let inFence = false;

    for ( const line of lines ) {
      if ( line.startsWith('```') ) inFence = !inFence;
      const match = !inFence && line.match(/^(#{2,6}) (.+)$/);
      if ( !match ) continue;

      let slug = this._slug(match[2]);
      if ( seen[slug] !== undefined ) slug = `${slug}-${++seen[slug]}`;
      else seen[slug] = 0;

      const level = match[1].length;
      if ( level === top ) out.push(`- [${match[2]}](#${slug})`);
      else if ( level === nested ) out.push(`  - [${match[2]}](#${slug})`);
    }
    return out.length ? ['## Contents', '', ...out, ''] : [];
  }

  /**
   * @description Turns heading text into its anchor, as GitHub and VS Code do: lowercased, punctuation removed, spaces to hyphens.
   * Doesn't add the suffix for repeated headings; see _toc.
   * @param {String} text - The heading text, e.g. 'renderItem(item, opts)'.
   * @returns {String} e.g. 'renderitemitem-opts'
   */
  _slug(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
  }

  /**
   * @description Renders a symbol: its heading, description, tables, members, template functions, examples, and @see tags as See also. Empty sections are left out.
   * @param {Object} symbol - A symbol from _parseFile, or a member.
   * @param {Number} level - Heading level of the symbol. Its sections are one level lower.
   * @param {Object} opts - Options.
   * @param {Boolean} opts.noHeading - Leaves out the symbol's own heading, e.g. on an element page, which is headed by the element name.
   * @returns {String[]} Markdown lines.
   */
  _renderSymbol(symbol, level, opts={}) {
    const { doc } = symbol;
    const h = '#'.repeat(level);
    const sub = '#'.repeat(level + 1);
    const out = [];

    if ( !opts.noHeading ) out.push(`${h} ${this._title(symbol)}`, '');
    if ( symbol.kind === 'typedef' ) out.push(`Typedef: \`${doc.typedef.type || 'Object'}\``, '');
    if ( doc.description ) out.push(this._escape(doc.description), '');

    if ( doc.params.length ) {
      out.push(...this._table(['Param', 'Type', 'Description'], doc.params.map(p => [this._paramName(p), this._code(p.type), p.description])));
    }
    if ( doc.returns ) {
      out.push(`**Returns:** ${[this._code(doc.returns.type), this._escape(doc.returns.description)].filter(Boolean).join(' - ')}`, '');
    }

    const sections = opts.noHeading ? h : sub;
    if ( doc.properties.length ) {
      out.push(`${sections} Properties`, '');
      out.push(...this._table(['Name', 'Type', 'Description'], doc.properties.map(p => [this._paramName(p), this._code(p.type), p.description])));
    }
    if ( doc.slots.length ) {
      out.push(`${sections} Slots`, '');
      out.push(...this._table(['Name', 'Description'], doc.slots.map(s => [s.name ? this._code(s.name) : '(default)', s.description])));
    }
    if ( doc.cssParts.length ) {
      out.push(`${sections} CSS Parts`, '');
      out.push(...this._table(['Name', 'Description'], doc.cssParts.map(p => [this._code(p.name), p.description])));
    }
    if ( doc.cssProperties.length ) {
      out.push(`${sections} CSS Custom Properties`, '');
      out.push(...this._table(['Name', 'Default', 'Description'], doc.cssProperties.map(p => [this._code(p.name), this._code(p.default), p.description])));
    }
    if ( doc.events.length ) {
      out.push(`${sections} Events`, '');
      out.push(...this._table(['Name', 'Description'], doc.events.map(e => [this._code(e.name), e.description])));
    }
    if ( symbol.members.length ) {
      out.push(`${sections} Methods`, '');
      symbol.members.forEach(member => out.push(...this._renderSymbol({ ...member, members: [], tplFunctions: [] }, sections.length + 1)));
    }
    if ( symbol.tplFunctions.length ) {
      out.push(`${sections} Template functions`, '');
      symbol.tplFunctions.forEach(fn => out.push(...this._renderSymbol({ ...fn, members: [], tplFunctions: [] }, sections.length + 1)));
    }
    if ( doc.examples.length ) {
      out.push(`${sections} Examples`, '');
      out.push(...this._renderExamples(doc.examples));
    }
    // @see: a bare name is linked, e.g. @see CorkModalModel; anything else is prose, which can hold {@link} tags
    if ( doc.see.length ) {
      out.push(`${sections} See also`, '');
      doc.see.forEach(text => out.push(`- ${this._escape(/^[\w$#.-]+$/.test(text) ? `{@link ${text}}` : text)}`));
      out.push('');
    }
    return out;
  }

  /**
   * @description Renders examples: each one's caption in bold, if any, then its code in a fenced block (see _parseExample).
   * @param {Object[]} examples - Examples from _parseExample.
   * @returns {String[]} Markdown lines.
   */
  _renderExamples(examples) {
    return examples.flatMap(example => [
      ...(example.caption ? [`**${this._escape(example.caption)}**`, ''] : []),
      ...(example.fenced ? [example.code] : ['```' + example.lang, example.code, '```']),
      ''
    ]);
  }

  /**
   * @description A symbol's heading text, e.g. 'NavController', 'focus(opts)', 'static define(tagName)', 'static get drillDownStyles'
   * or 'set value'.
   * @param {Object} symbol - A symbol or member.
   * @returns {String}
   */
  _title(symbol) {
    if ( symbol.kind === 'class' || symbol.kind === 'typedef' ) return symbol.name;
    const prefix = (symbol.isStatic ? 'static ' : '') + (symbol.isGetter ? 'get ' : '') + (symbol.isSetter ? 'set ' : '');
    if ( symbol.isGetter || symbol.isSetter ) return prefix + symbol.name;
    const args = symbol.doc.params.filter(p => !p.name.includes('.')).map(p => p.name);
    if ( symbol.kind === 'const' && !args.length ) return symbol.name;
    return `${prefix}${symbol.name}(${args.join(', ')})`;
  }

  /**
   * @description A param or property name for a table: in code, with (optional) and the default value if given.
   * @param {Object} entry - A param or property.
   * @returns {String}
   */
  _paramName(entry) {
    let name = this._code(entry.name);
    if ( entry.optional ) name += ' (optional)';
    if ( entry.default !== undefined ) name += ` Default: ${this._code(entry.default)}`;
    return name;
  }

  /**
   * @description Renders a markdown table. The last column is prose: it's escaped (see _escape), | is escaped,
   * and its line breaks are kept as HTML, since a table cell can't hold paragraphs or lists:
   * a blank line becomes <br><br>, a '- ' list item starts a new line with a bullet, and any other line break becomes a space.
   * Other columns are already in code (from _code), and only have their line breaks flattened.
   * @param {String[]} headers - Column headers.
   * @param {String[][]} rows - Cell text, one array per row.
   * @returns {String[]} Markdown lines, ending with a blank line.
   */
  _table(headers, rows) {
    const flat = text => (text || '').replace(/\s*\n\s*/g, ' ');
    const prose = text => this._escape(text)
      .replace(/\n[ \t]*-[ \t]+/g, '\n• ')
      .replace(/[ \t]*\n[ \t]*\n\s*/g, '<br><br>')
      .replace(/[ \t]*\n(?=• )/g, '<br>')
      .replace(/\s*\n\s*/g, ' ')
      .replace(/\|/g, '\\|');
    return [
      `| ${headers.join(' | ')} |`,
      `| ${headers.map(() => '---').join(' | ')} |`,
      ...rows.map(row => `| ${row.map((text, i) => i === row.length - 1 ? prose(text) : flat(text)).join(' | ')} |`),
      ''
    ];
  }

  /**
   * @description Wraps text in a markdown code span, escaping | for use in tables.
   * @param {String} text - The text, e.g. a type like 'String|String[]'.
   * @returns {String} Empty if no text.
   */
  _code(text) {
    return text ? `\`${text.replace(/\|/g, '\\|')}\`` : '';
  }

  /**
   * @description Escapes prose for markdown, so that element names like <cork-header> aren't read as HTML,
   * and the $ in template expressions like ${item.render()} isn't read as inline math (VS Code and GitHub render $…$ as KaTeX).
   * Then turns {@link} tags into links (see _renderLinks).
   * @param {String} text - The text.
   * @returns {String}
   */
  _escape(text) {
    return this._renderLinks((text || '').replace(/</g, '&lt;').replace(/\$/g, '\\$'));
  }

  /**
   * @description Renders docs/reference/readme.md: each element with the first sentence of its description, and each util folder
   * with the names it documents. A split folder links to its index page, with its file pages nested below it, each with the first sentence
   * of its main symbol's description. Then each extension with generated pages (see extensions()).
   * @param {Object[]} pages - Every page from _listPages, with its symbols.
   * @param {Object} opts - Options.
   * @param {Object[]} opts.extensions - Extensions to list, from _extensionIndexEntries.
   * @returns {String} Markdown.
   */
  _renderIndex(pages, opts={}) {
    const out = [
      '# Reference',
      '',
      'Generated from the JSDoc in the package source. To rebuild, run `./devops/cmds/run-package-tool.sh docs jsdoc`,',
      'or `docs jsdoc <name>` for one page.',
      '',
      '## Elements',
      ''
    ];
    for ( const page of pages.filter(page => page.kind === 'element') ) {
      const description = page.symbols.find(symbol => symbol.kind === 'class')?.doc.description || '';
      out.push(`- [${page.name}](${page.dest}): ${this._escape(this._firstSentence(description))}`);
    }
    out.push('', '## Utils', '');
    const names = symbols => symbols.filter(symbol => symbol.kind !== 'typedef').map(symbol => `\`${symbol.name}\``).join(', ');
    for ( const page of pages.filter(page => page.kind === 'util' || page.kind === 'util-index') ) {
      if ( page.kind === 'util' ) {
        out.push(`- [${page.name}](${page.dest}): ${names(page.symbols)}`);
        continue;
      }
      out.push(`- [${page.name}](${page.dest})`);
      page.children.forEach(child => {
        const description = this._pageSummary(child);
        out.push(`  - [${child.name}](${child.dest}): ${this._escape(this._firstSentence(description))}`);
      });
    }
    const extensions = opts.extensions || [];
    if ( extensions.length ) {
      out.push('', '## Extensions', '', 'Packages that work with cork-theme, installed separately.', '');
      extensions.forEach(ext => out.push(`- [${ext.title}](extensions/${ext.slug}/readme.md)${ext.description ? `: ${this._firstSentence(ext.description)}` : ''}`));
    }
    return out.join('\n') + '\n';
  }

  /**
   * @description The first sentence of a description, on one line. The dots in e.g. and i.e. don't end it.
   * @param {String} text - The description.
   * @returns {String}
   */
  _firstSentence(text) {
    const flat = text.replace(/\s+/g, ' ').trim();
    const match = flat.match(/^.*?(?<!\b(?:e\.g|i\.e))[.!?](?=\s|$)/);
    return match ? match[0] : flat;
  }

  /**
   * @description Writes a page to docs/reference, with a header comment saying it's generated.
   * @param {String} dest - Path relative to docs/reference.
   * @param {String} markdown - The page.
   * @param {Object} opts - Options.
   * @param {String[]} opts.sources - Source files or folders, absolute or relative to services/. Listed in the header comment.
   * @param {Boolean} opts.quiet - Don't log the write.
   * @param {String} opts.command - The package-tools command named in the header comment. Default: 'docs jsdoc'.
   * @returns {Promise<void>}
   */
  async _write(dest, markdown, opts={}) {
    const sources = (opts.sources || []).map(source => path.isAbsolute(source) ? path.relative(SERVICES_DIR, source) : source);
    const header = `<!-- Autogenerated by \`package-tools ${opts.command || 'docs jsdoc'}\` from ${sources.join(', ')}. Do not edit by hand. -->`;

    const destPath = path.join(REFERENCE_DIR, dest);
    await fs.mkdir(path.dirname(destPath), { recursive: true });
    await fs.writeFile(destPath, header + '\n\n' + markdown);
    if ( !opts.quiet ) console.log(`Wrote docs/reference/${dest}`);
  }

}

export default new Docs();
