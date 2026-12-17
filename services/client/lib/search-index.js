import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

import config from '../dev/lib/config.js';
import logger from '../dev/lib/logger.js';
import { docRoute } from '../dev/lib/doc-routes.js';

const DOCS_DIR = fileURLToPath(new URL('../../../docs/', import.meta.url));

// Bump when the mapping or the indexed fields change, so the next start builds a new index
const SCHEMA_VERSION = 2;

// The facet values, from a doc's path (see _section), with their labels
export const SECTIONS = {
  'getting-started': 'Getting started',
  styles: 'Styles',
  elements: 'Elements',
  utils: 'Utils',
  extensions: 'Extensions',
  'upgrade-guides': 'Upgrade guides'
};

const MAPPING = {
  settings: {
    number_of_shards: 1,
    // a single node, so no replicas (or the index would never be green)
    number_of_replicas: 0
  },
  mappings: {
    properties: {
      title: { type: 'text', analyzer: 'english', fields: { raw: { type: 'keyword' } } },
      headings: { type: 'text', analyzer: 'english' },
      body: { type: 'text', analyzer: 'english' },
      // shown, not searched
      summary: { type: 'text', index: false },
      section: { type: 'keyword' },
      url: { type: 'keyword', index: false },
      docUrl: { type: 'keyword', index: false }
    }
  }
};

/**
 * @description The docs site's search index: every docs page that has a page on the site, in Elasticsearch, searched by
 * /api/search (controllers/search.js). Talks to Elasticsearch's REST API with fetch.
 *
 * build() runs when the server starts. The index is named after a hash of the docs (and SCHEMA_VERSION), behind an alias
 * (config.elasticsearch.index): if an index for the current docs exists, the alias is pointed at it; otherwise a new one is
 * built, the alias is switched to it, and older ones are deleted. So a restart with unchanged docs is quick, and searches
 * never see a half-built index. Edit the docs, then restart the server, to reindex.
 * @property {String} url - Elasticsearch's URL.
 * @property {String} alias - The alias searches use, and the prefix of the index names.
 * @property {Boolean} ready - Whether the alias points at a built index.
 */
class SearchIndex {

  constructor(opts={}) {
    this.url = (opts.url || config.elasticsearch.url).replace(/\/+$/, '');
    this.alias = opts.alias || config.elasticsearch.index;
    this.ready = false;
    // the build in progress, so concurrent calls share it
    this._building = null;
  }

  /**
   * @description Builds the index if the docs changed, and points the alias at it. Waits for Elasticsearch to start, and logs,
   * rather than throws, if it never does: the site works without search. Calls while a build is running share it. search()
   * calls it again if the index has gone, e.g. after Elasticsearch restarts.
   * @param {Object} opts - Options.
   * @param {Number} opts.attempts - How many times to try reaching Elasticsearch. Default: 30
   * @param {Number} opts.delay - Milliseconds between attempts. Default: 5000
   * @returns {Promise<Boolean>} Whether the index is ready.
   */
  build(opts={}) {
    if ( !this._building ) this._building = this._build(opts).finally(() => { this._building = null; });
    return this._building;
  }

  /**
   * @description Does the work of build().
   * @param {Object} opts - Options: attempts and delay, as for build().
   * @returns {Promise<Boolean>} Whether the index is ready.
   */
  async _build(opts={}) {
    const { attempts=30, delay=5000 } = opts;
    this.ready = false;
    try {
      await this._waitForElasticsearch({ attempts, delay });
      const docs = await this._readDocs();
      const name = `${this.alias}-${this._hash(docs)}`;

      if ( await this._exists(name) ) {
        logger.info(`Search index ${name} is up to date (${docs.length} pages)`);
      } else {
        await this._request(`/${name}`, { method: 'PUT', body: MAPPING });
        await this._bulkIndex(name, docs);
        logger.info(`Built search index ${name} (${docs.length} pages)`);
      }
      await this._pointAlias(name);
      this.ready = true;
    } catch (e) {
      logger.warn(`Docs search is unavailable: ${e.message}`);
    }
    return this.ready;
  }

  /**
   * @description Searches the docs.
   * @param {Object} opts - Options.
   * @param {String} opts.q - The search text: pages must match every word. If none do, the search is tried again allowing for
   * typos (and the result's fuzzy is true). Empty lists every page.
   * @param {String[]} opts.sections - Only show pages in these sections (see SECTIONS). The facet counts ignore it.
   * @param {Number} opts.page - Page of results, from 1. Default: 1
   * @param {Number} opts.perPage - Results per page. Default: 10
   * @returns {Promise<Object>} { total, fuzzy, results: [{ title, summary, url, docUrl, section, sectionLabel, snippet }], facets: { section } }
   */
  async search(opts={}) {
    const exact = await this._search(opts);
    if ( exact.total || !opts.q ) return { ...exact, fuzzy: false };
    return { ...await this._search({ ...opts, fuzzy: true }), fuzzy: true };
  }

  /**
   * @description Runs one search (see search()).
   * @param {Object} opts - Options: q, sections, page and perPage, as for search(), and:
   * @param {Boolean} opts.fuzzy - Allows for typos.
   * @returns {Promise<Object>} { total, results, facets }
   */
  async _search(opts={}) {
    const { q='', sections=[], page=1, perPage=10, fuzzy=false } = opts;
    const match = { query: q, fields: ['title^3', 'headings^2', 'body'], operator: 'and' };
    if ( fuzzy ) match.fuzziness = 'AUTO';
    const body = {
      from: (page - 1) * perPage,
      size: perPage,
      _source: ['title', 'summary', 'url', 'docUrl', 'section'],
      query: q ?
        { multi_match: match } :
        { match_all: {} },
      aggs: { section: { terms: { field: 'section', size: Object.keys(SECTIONS).length } } },
      // the escaped text, with <strong> around matches, so the snippet is safe to render as HTML. Only when the body matched.
      highlight: {
        encoder: 'html',
        pre_tags: ['<strong>'],
        post_tags: ['</strong>'],
        fields: { body: { fragment_size: 160, number_of_fragments: 1, order: 'score' } }
      }
    };
    // filter after the aggregation, so the counts stay the same whatever sections are picked
    if ( sections.length ) body.post_filter = { terms: { section: sections } };
    if ( !q ) body.sort = [{ section: 'asc' }, { 'title.raw': 'asc' }];

    let resp;
    try {
      resp = await this._request(`/${this.alias}/_search`, { method: 'POST', body });
    } catch (e) {
      // e.g. Elasticsearch restarted, and lost the index: rebuild it in the background, for the next search
      if ( /index_not_found/.test(e.message) ) this.build({ attempts: 1 });
      throw e;
    }
    return {
      total: resp.hits.total.value,
      results: resp.hits.hits.map(hit => ({
        ...hit._source,
        sectionLabel: SECTIONS[hit._source.section] || hit._source.section,
        snippet: hit.highlight?.body?.[0] || ''
      })),
      facets: {
        section: resp.aggregations.section.buckets.map(b => ({ value: b.key, label: SECTIONS[b.key] || b.key, count: b.doc_count }))
      }
    };
  }

  /**
   * @description Reads every docs page that has a page on the site, as a search document.
   * @returns {Promise<Object[]>} { id, title, headings, body, section, url, docUrl }, sorted by path.
   */
  async _readDocs() {
    const docs = [];
    for ( const file of (await this._listMarkdown(DOCS_DIR)).sort() ) {
      const docPath = '/' + path.relative(DOCS_DIR, file).split(path.sep).join('/');
      const url = docRoute(docPath);
      if ( !url ) continue;
      const markdown = await fs.readFile(file, 'utf8');
      docs.push({
        id: docPath,
        title: markdown.match(/^# (.+)$/m)?.[1].trim() || docPath,
        summary: this._summary(markdown),
        headings: [...markdown.matchAll(/^#{2,6} (.+)$/gm)].map(m => this._plainText(m[1])).join('\n'),
        // without the title, which has its own field, so snippets don't repeat it
        body: this._plainText(markdown.replace(/^# .+$/m, '')),
        section: this._section(docPath),
        url,
        docUrl: `/docs${docPath}`
      });
    }
    return docs;
  }

  /**
   * @description A doc's summary: its first paragraph of text after the title, as plain text, cut to about 220 characters.
   * @param {String} markdown - The doc's markdown.
   * @returns {String} The summary, or '' if the doc has no paragraph.
   */
  _summary(markdown) {
    const blocks = markdown
      .replace(/^# .+$/m, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/^```[\s\S]*?^```.*$/gm, '')
      .split(/\n\s*\n/)
      .map(block => block.trim())
      .filter(Boolean);
    // a paragraph: not a heading, list, table, quote, HTML or code
    const paragraph = blocks.find(block => !/^(#|[-*+] |\d+\. |\||>|<|```)/.test(block)) || '';
    // code marks come out with no gap, e.g. `style-ucdlib.css`, gives "style-ucdlib.css,"
    const text = this._plainText(paragraph.replace(/`/g, '')).replace(/\s+/g, ' ');
    if ( text.length <= 220 ) return text;
    return text.slice(0, 220).replace(/\s+\S*$/, '') + '…';
  }

  /**
   * @description The facet value for a doc: its top folder, except that the reference is split into elements, utils and
   * extensions, and cork-theme's own extension notes count as extensions.
   * @param {String} docPath - The doc's path from the docs root, e.g. '/reference/elements/cork-header.md'.
   * @returns {String} A key of SECTIONS.
   */
  _section(docPath) {
    const [top, second] = docPath.split('/').filter(Boolean);
    return top === 'reference' ? second : top;
  }

  /**
   * @description Markdown as plain text, for indexing and snippets: no comments, HTML tags, link targets, heading and list
   * markers, emphasis, table pipes or backticks. Code is kept, since people search for tag and class names.
   * @param {String} markdown - The markdown.
   * @returns {String}
   */
  _plainText(markdown) {
    return markdown
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/^```.*$/gm, ' ')
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/<\/?[a-z][^>]*>/gi, ' ')
      .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
      .replace(/^\|?\s*-{3,}.*$/gm, ' ')
      .replace(/[`*_|]/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }

  /**
   * @description A short hash of the docs and SCHEMA_VERSION, to name the index after.
   * @param {Object[]} docs - The search documents.
   * @returns {String} 12 hex characters.
   */
  _hash(docs) {
    return crypto.createHash('sha1').update(`${SCHEMA_VERSION}\n${JSON.stringify(docs)}`).digest('hex').slice(0, 12);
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
   * @description Waits until Elasticsearch answers.
   * @param {Object} opts - Options.
   * @param {Number} opts.attempts - How many times to try.
   * @param {Number} opts.delay - Milliseconds between attempts.
   * @returns {Promise<void>} Rejects if it never answers.
   */
  async _waitForElasticsearch(opts={}) {
    for ( let i = 1; i <= opts.attempts; i++ ) {
      try {
        await this._request('/_cluster/health?wait_for_status=yellow&timeout=5s');
        return;
      } catch (e) {
        if ( i === opts.attempts ) throw new Error(`Elasticsearch isn't reachable at ${this.url} (${e.message})`);
        await new Promise(resolve => setTimeout(resolve, opts.delay));
      }
    }
  }

  /**
   * @description Whether an index exists.
   * @param {String} name - The index name.
   * @returns {Promise<Boolean>}
   */
  async _exists(name) {
    const resp = await fetch(`${this.url}/${name}`, { method: 'HEAD' });
    return resp.ok;
  }

  /**
   * @description Adds the docs to an index in one bulk request, and waits until they're searchable.
   * @param {String} name - The index name.
   * @param {Object[]} docs - The search documents.
   * @returns {Promise<void>}
   */
  async _bulkIndex(name, docs) {
    const lines = docs.flatMap(({ id, ...doc }) => [JSON.stringify({ index: { _id: id } }), JSON.stringify(doc)]);
    const resp = await this._request(`/${name}/_bulk?refresh=wait_for`, {
      method: 'POST',
      body: lines.join('\n') + '\n',
      contentType: 'application/x-ndjson'
    });
    if ( resp.errors ) throw new Error(`Indexing failed: ${JSON.stringify(resp.items.find(i => i.index?.error)?.index.error)}`);
  }

  /**
   * @description Points the alias at an index, in one step, and deletes the alias's older indexes.
   * @param {String} name - The index name.
   * @returns {Promise<void>}
   */
  async _pointAlias(name) {
    await this._request('/_aliases', {
      method: 'POST',
      body: { actions: [{ remove: { index: `${this.alias}-*`, alias: this.alias, must_exist: false } }, { add: { index: name, alias: this.alias } }] }
    });
    const indexes = await this._request(`/_cat/indices/${this.alias}-*?format=json&h=index`);
    for ( const { index } of indexes ) {
      if ( index !== name ) await this._request(`/${index}`, { method: 'DELETE' });
    }
  }

  /**
   * @description Makes a request to Elasticsearch, and returns its JSON.
   * @param {String} urlPath - The path, from Elasticsearch's root, e.g. '/_cluster/health'.
   * @param {Object} opts - Options.
   * @param {String} opts.method - The HTTP method. Default: 'GET'
   * @param {Object|String} opts.body - The body: an object is sent as JSON.
   * @param {String} opts.contentType - The body's content type. Default: 'application/json'
   * @returns {Promise<Object>} The response's JSON.
   */
  async _request(urlPath, opts={}) {
    const { method='GET', body, contentType='application/json' } = opts;
    const resp = await fetch(`${this.url}${urlPath}`, {
      method,
      headers: body ? { 'Content-Type': contentType } : {},
      body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body))
    });
    const json = await resp.json().catch(() => ({}));
    if ( !resp.ok ) throw new Error(`${method} ${urlPath}: ${resp.status} ${json.error?.type || ''} ${json.error?.reason || ''}`.trim());
    return json;
  }
}

export default new SearchIndex();
