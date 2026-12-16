import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const ROOT_DIR = fileURLToPath(new URL('../../../', import.meta.url));

/**
 * @description Where campus's Pattern Lab markup is synced to, and where it's rendered (see devops/cmds/lib/upstream-styles.sh).
 * Outside services/, so it's in neither the npm package nor the image.
 */
export const MARKUP_DIR = path.join(ROOT_DIR, 'upstream');
const STYLE_DOCS_DIR = path.join(ROOT_DIR, 'docs', 'styles');
const MAP_FILE = path.join(STYLE_DOCS_DIR, '_map.json');

// Pattern Lab's levels, by folder. A pattern's partial name is its level's name and its own, without their number prefixes,
// e.g. 01-molecules/components/05-focal-link.hbs is molecules-focal-link.
const LEVEL_PATTERN = /^\d+-/;

/**
 * @description Renders campus's Pattern Lab patterns to plain HTML, for the styles docs (docs/styles/), and checks the docs cover them.
 *
 * Campus's markup is Handlebars templates (upstream/patterns), which include each other as partials, filled in with data:
 * campus's defaults (upstream/data/data.json), the pattern's own .json, and for each variant, its ~variant.json. Campus's own
 * helpers (upstream/helpers/helpers.cjs) are registered too. Rendering them gives the exact HTML campus means, so the docs'
 * examples come from campus's markup rather than a reading of its templates.
 *
 * Run from the package-tools CLI: `./devops/cmds/run-package-tool.sh styles patterns`. See .claude/skills/campus-style-docs.
 */
class Patterns {

  /**
   * @description Renders every pattern and variant into upstream/rendered/, as <level>/<group>/<name>[~variant].html, with an
   * index.json listing each render: its id, source, output file and a hash of its HTML. Patterns that fail to render (e.g. a
   * helper Handlebars doesn't have) are listed, not fatal.
   * @param {Object} opts - Options.
   * @param {String} opts.markupDir - The markup folder, holding patterns/ and data/. Default: the repo's upstream/.
   * @param {String} opts.outDir - Where to write. Default: <markupDir>/rendered.
   * @returns {Promise<Object>} { renders, errors }: the index's entries, and { id, error } for each failure.
   */
  async render(opts={}) {
    const { default: Handlebars } = await import('handlebars');
    const markupDir = opts.markupDir || MARKUP_DIR;
    const patternsDir = path.join(markupDir, 'patterns');
    const outDir = opts.outDir || path.join(markupDir, 'rendered');

    const patterns = await this._listPatterns(patternsDir);
    const globalData = await this._readJson(path.join(markupDir, 'data', 'data.json'));
    const hbs = Handlebars.create();
    this._registerHelpers(hbs, markupDir);
    for ( const pattern of patterns ) {
      hbs.registerPartial(pattern.id, pattern.source);
      // Pattern Lab includes a variant by its pattern's name and the variant's, e.g. molecules-marketing-highlight-featured,
      // with the variant's data over the including template's
      for ( const variant of pattern.variants ) {
        const template = hbs.compile(pattern.source);
        hbs.registerPartial(`${pattern.id}-${variant.name}`, (context, options) => template(mergeData(context, variant.data), options));
      }
    }

    await fs.rm(outDir, { recursive: true, force: true });
    const renders = [];
    const errors = [];
    for ( const pattern of patterns ) {
      const data = mergeData(globalData, pattern.data);
      const variants = [{ name: '', data }, ...pattern.variants.map(variant => ({
        name: variant.name,
        data: mergeData(data, variant.data)
      }))];
      for ( const variant of variants ) {
        const id = variant.name ? `${pattern.id}~${variant.name}` : pattern.id;
        let html;
        try {
          html = hbs.compile(pattern.source)(variant.data).trim() + '\n';
        } catch (e) {
          errors.push({ id, error: e.message });
          continue;
        }
        const file = path.join(pattern.dir, `${pattern.file}${variant.name ? `~${variant.name}` : ''}.html`);
        await fs.mkdir(path.join(outDir, pattern.dir), { recursive: true });
        await fs.writeFile(path.join(outDir, file), html);
        renders.push({
          id,
          pattern: pattern.id,
          variant: variant.name || null,
          source: path.join('patterns', pattern.dir, `${pattern.file}.hbs`),
          file,
          hash: hash(html)
        });
      }
    }

    await fs.writeFile(path.join(outDir, 'index.json'), JSON.stringify({ renders, errors }, null, 2) + '\n');
    console.log(`Rendered ${renders.length} patterns and variants (${patterns.length} patterns) to ${path.relative(process.cwd(), outDir) || outDir}`);
    for ( const { id, error } of errors ) console.warn(`Couldn't render ${id}: ${error}`);
    return { renders, errors };
  }

  /**
   * @description Checks the styles docs against the rendered patterns, using the coverage map, docs/styles/_map.json. Reports:
   * - patterns the map doesn't mention, which need a place in the docs;
   * - pages the map names that don't exist in docs/styles/;
   * - patterns whose HTML has changed since their page was written (the map's hash differs), whose page needs updating.
   * Renders the patterns first.
   * @param {Object} opts - Options, as for render().
   * @returns {Promise<Object>} { unmapped, missingPages, changed }, each a list. All empty when the docs are up to date.
   */
  async check(opts={}) {
    const { renders } = await this.render(opts);
    const map = await this._readJson(MAP_FILE);
    const entries = map.patterns || {};

    const patternIds = [...new Set(renders.map(render => render.pattern))];
    const unmapped = patternIds.filter(id => !entries[id]);

    const pages = [...new Set(Object.values(entries).map(entry => entry.page).filter(Boolean))];
    const missingPages = [];
    for ( const page of pages ) {
      try {
        await fs.access(path.join(STYLE_DOCS_DIR, page));
      } catch (e) {
        missingPages.push(page);
      }
    }

    // a page's patterns, including their variants, changed since it was written
    const changed = [];
    for ( const id of patternIds ) {
      const entry = entries[id];
      if ( !entry?.page || !entry.hash ) continue;
      if ( entry.hash !== this._patternHash(id, renders) ) changed.push({ pattern: id, page: entry.page });
    }

    const report = (title, items, format=item => item) => {
      console.log(`\n${title}: ${items.length ? '' : 'none'}`);
      items.forEach(item => console.log(`  ${format(item)}`));
    };
    report('Patterns not in docs/styles/_map.json', unmapped);
    report('Pages in the map that don\'t exist', missingPages);
    report('Patterns that changed since their page was written', changed, item => `${item.pattern} (${item.page})`);
    return { unmapped, missingPages, changed };
  }

  /**
   * @description Sets the coverage map's hash for patterns, after their page has been written or updated, so check() stops
   * reporting them as changed. Renders the patterns first.
   * @param {String[]} ids - Pattern ids, e.g. ['atoms-primary']. Default: every pattern the map puts on a page.
   * @param {Object} opts - Options, as for render().
   * @returns {Promise<String[]>} The ids updated.
   */
  async stamp(ids=[], opts={}) {
    const { renders } = await this.render(opts);
    const map = await this._readJson(MAP_FILE);
    const entries = map.patterns || {};
    const targets = ids.length ? ids : Object.keys(entries).filter(id => entries[id].page);
    const updated = [];
    for ( const id of targets ) {
      if ( !entries[id] ) throw new Error(`${id} isn't in docs/styles/_map.json`);
      const patternHash = this._patternHash(id, renders);
      if ( !patternHash ) throw new Error(`${id} isn't a rendered pattern`);
      entries[id].hash = patternHash;
      updated.push(id);
    }
    await fs.writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n');
    console.log(`Stamped ${updated.length} patterns in docs/styles/_map.json`);
    return updated;
  }

  /**
   * @description Registers campus's own Handlebars helpers, from upstream/helpers/helpers.cjs, a CommonJS module exporting a
   * function that's given the Handlebars instance. Skipped, with a warning, if it isn't there.
   * @param {Object} hbs - The Handlebars instance.
   * @param {String} markupDir - The markup folder.
   */
  _registerHelpers(hbs, markupDir) {
    const file = path.join(markupDir, 'helpers', 'helpers.cjs');
    try {
      createRequire(import.meta.url)(path.resolve(file))(hbs);
    } catch (e) {
      if ( e.code !== 'MODULE_NOT_FOUND' ) throw e;
      console.warn(`No campus helpers at ${file}: patterns that use them won't render`);
    }
  }

  /**
   * @description One hash for a pattern and all its variants, so a change to any of them is caught.
   * @param {String} id - The pattern id.
   * @param {Object[]} renders - The index's entries.
   * @returns {String|null}
   */
  _patternHash(id, renders) {
    const own = renders.filter(render => render.pattern === id).map(render => `${render.id}:${render.hash}`).sort();
    return own.length ? hash(own.join('\n')) : null;
  }

  /**
   * @description Lists every pattern under the patterns folder, with its source, partial id, own data and variants.
   * Fails if two patterns would have the same partial id.
   * @param {String} patternsDir - The patterns folder.
   * @returns {Promise<Object[]>} Each { id, dir, file, source, data, variants: [{ name, data }] }, by path.
   */
  async _listPatterns(patternsDir) {
    const entries = await fs.readdir(patternsDir, { recursive: true, withFileTypes: true });
    const hbsFiles = entries
      .filter(entry => entry.isFile() && entry.name.endsWith('.hbs'))
      .map(entry => path.relative(patternsDir, path.join(entry.parentPath, entry.name)))
      .sort();

    const patterns = [];
    const ids = {};
    for ( const rel of hbsFiles ) {
      const dir = path.dirname(rel);
      const file = path.basename(rel, '.hbs');
      const level = rel.split(path.sep)[0].replace(LEVEL_PATTERN, '');
      const id = `${level}-${file.replace(LEVEL_PATTERN, '')}`;
      if ( ids[id] ) throw new Error(`${rel} and ${ids[id]} would both be the partial ${id}`);
      ids[id] = rel;

      const siblings = await fs.readdir(path.join(patternsDir, dir));
      const variants = [];
      for ( const name of siblings.filter(name => name.startsWith(`${file}~`) && name.endsWith('.json')).sort() ) {
        variants.push({
          name: name.slice(file.length + 1, -'.json'.length),
          data: await this._readJson(path.join(patternsDir, dir, name))
        });
      }
      patterns.push({
        id,
        dir,
        file,
        source: await fs.readFile(path.join(patternsDir, rel), 'utf8'),
        data: siblings.includes(`${file}.json`) ? await this._readJson(path.join(patternsDir, dir, `${file}.json`)) : {},
        variants
      });
    }
    return patterns;
  }

  /**
   * @description Reads a JSON file.
   * @param {String} file - The file.
   * @returns {Promise<Object>}
   */
  async _readJson(file) {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  }

}

/**
 * @description Merges pattern data as Pattern Lab does: objects merge key by key, and anything else, arrays included, is replaced.
 * @param {Object} base - The data merged into.
 * @param {Object} overrides - The data that wins.
 * @returns {Object} A new object.
 */
function mergeData(base, overrides) {
  const out = { ...base };
  for ( const [key, value] of Object.entries(overrides || {}) ) {
    const isObject = value && typeof value === 'object' && !Array.isArray(value);
    const baseIsObject = out[key] && typeof out[key] === 'object' && !Array.isArray(out[key]);
    out[key] = isObject && baseIsObject ? mergeData(out[key], value) : value;
  }
  return out;
}

/**
 * @description A short hash of some text.
 * @param {String} text - The text.
 * @returns {String} The first 16 hex characters of its SHA-256.
 */
function hash(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);
}

export default new Patterns();
