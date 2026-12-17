/**
 * @file The docs site's routes for docs pages, shared by the client (MarkdownController, to rewrite links between docs) and the
 * server (the search index, for each page's URL on the site). Plain data and a function, so it runs in Node and the browser.
 */

/**
 * @description App routes for docs, as [pattern, replacement] pairs, checked in order against a doc's path from the docs root (e.g. '/reference/elements/cork-header.md').
 * Links to a doc that matches no pattern are rendered as plain text. Add a pair here when a route is added for more docs.
 * @type {Array<[RegExp, String]>}
 */
export const DOC_ROUTES = [
  [/^\/reference\/elements\/([^/]+)\.md$/, '/elements/$1'],
  [/^\/reference\/utils\/([^/]+)\/readme\.md$/, '/utils/$1'],
  [/^\/reference\/utils\/controllers\/([^/]+)\.md$/, '/utils/controllers/$1'],
  [/^\/reference\/utils\/([^/]+)\.md$/, '/utils/$1'],
  // Getting Started guides: the section's readme.md is its index
  [/^\/getting-started\/readme\.md$/, '/getting-started'],
  [/^\/getting-started\/([^/]+)\.md$/, '/getting-started/$1'],
  // Styles: the index, and each category's pages
  [/^\/styles\/readme\.md$/, '/styles'],
  [/^\/styles\/([^/]+)\/([^/]+)\.md$/, '/styles/$1/$2'],
  // Upgrade guides: the list of guides, each guide's index (its readme.md), and its topics
  [/^\/upgrade-guides\/readme\.md$/, '/upgrade-guides'],
  [/^\/upgrade-guides\/([^/]+)\/readme\.md$/, '/upgrade-guides/$1'],
  [/^\/upgrade-guides\/([^/]+)\/([^/]+)\.md$/, '/upgrade-guides/$1/$2'],
  // Extensions (see package-tools docs extensions): the generated index, guides and reference pages, and cork-theme's own notes,
  // whose readme.md is shown on the index
  [/^\/reference\/extensions\/([^/]+)\/readme\.md$/, '/extensions/$1'],
  // an extension's element is shown with cork-theme's, at /elements/<tag>
  [/^\/reference\/extensions\/[^/]+\/elements\/([^/]+)\.md$/, '/elements/$1'],
  [/^\/reference\/extensions\/([^/]+)\/(.+)\.md$/, '/extensions/$1/$2'],
  [/^\/extensions\/([^/]+)\/readme\.md$/, '/extensions/$1'],
  [/^\/extensions\/([^/]+)\/(.+)\.md$/, '/extensions/$1/notes/$2']
];

/**
 * @description Finds a doc's page on the docs site.
 * @param {String} docPath - The doc's path from the docs root, e.g. '/reference/elements/cork-header.md'.
 * @param {Object} opts - Options.
 * @param {Array<[RegExp, String]>} opts.routes - The routes to check. Default: DOC_ROUTES
 * @returns {String|null} The page's path, e.g. '/elements/cork-header', or null if the doc has no page.
 */
export function docRoute(docPath, opts={}) {
  const routes = opts.routes || DOC_ROUTES;
  const rule = routes.find(([pattern]) => pattern.test(docPath));
  return rule ? docPath.replace(rule[0], rule[1]) : null;
}
