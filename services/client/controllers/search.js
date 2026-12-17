import express from 'express';

import searchIndex, { SECTIONS } from '../lib/search-index.js';
import logger from '../dev/lib/logger.js';

const MAX_PER_PAGE = 50;

/**
 * @description The docs search API, backed by the search index (lib/search-index.js).
 *
 * GET /api/search?q=<text>&section=<value>&page=1&perPage=10
 * - q: the search text. Empty lists every page, by section.
 * - section: only show pages in this section; repeat it for several. See SECTIONS in lib/search-index.js.
 * - page, perPage: which page of results, and how many per page (at most 50).
 *
 * Responds with { q, sections, page, perPage, total, fuzzy, results: [{ title, summary, url, docUrl, section, sectionLabel, snippet }],
 * facets: { section: [{ value, label, count }] } }. fuzzy is true when no page matched every word exactly, and the results
 * allow for typos. summary is the page's first paragraph, as text. snippet is HTML, the best-matching passage: escaped text, with <strong>
 * around the matches. It's empty when only the title or headings matched, or q is empty.
 * Errors: 400 for a bad page or perPage, 503 if Elasticsearch isn't available, each as { error }.
 * @type {import('express').Router}
 */
const router = express.Router();

router.get('/api/search', async (req, res) => {
  const params = parseParams(req.query);
  if ( params.error ) return res.status(400).json({ error: params.error });
  if ( !searchIndex.ready ) return res.status(503).json({ error: "Search isn't available right now." });

  try {
    const found = await searchIndex.search(params);
    res.json({ ...params, ...found });
  } catch (e) {
    logger.warn(`Docs search failed: ${e.message}`);
    res.status(503).json({ error: "Search isn't available right now." });
  }
});

/**
 * @description Reads and checks the search's query parameters.
 * @param {Object} query - The request's query, as Express parses it.
 * @returns {Object} { q, sections, page, perPage }, or { error } if a parameter is invalid.
 */
function parseParams(query={}) {
  const q = typeof query.q === 'string' ? query.q.trim() : '';
  const sections = [].concat(query.section || []).filter(s => typeof s === 'string' && SECTIONS[s]);
  const page = query.page === undefined ? 1 : Number(query.page);
  const perPage = query.perPage === undefined ? 10 : Number(query.perPage);
  if ( !Number.isInteger(page) || page < 1 ) return { error: 'page must be a whole number, from 1' };
  if ( !Number.isInteger(perPage) || perPage < 1 ) return { error: 'perPage must be a whole number, from 1' };
  return { q, sections, page, perPage: Math.min(perPage, MAX_PER_PAGE) };
}

export default router;
