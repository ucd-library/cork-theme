/**
 * Registers the project's custom Handlebars helpers.
 *
 * @param {typeof import('handlebars')} Handlebars - The Handlebars instance to register helpers on.
 */
module.exports = function (Handlebars) {
  /**
   * Strict equality helper.
   *
   * @example
   *   {{#if (eq status "active")}}...{{/if}}
   *
   * @param {*} a - Left-hand value.
   * @param {*} b - Right-hand value.
   * @returns {boolean} True when `a === b`.
   */
  Handlebars.registerHelper('eq', (a, b) => a === b);

  /**
   * Iterates a list like `{{#each}}`, but fills each item with global defaults.
   *
   * Every item is rendered against a merge of the root context and the item, so
   * any field the item omits falls back to the global defaults in `data.json`
   * (Mustache-style context climbing). This keeps template previews populated
   * even when a page only overrides a handful of fields.
   *
   * The behavior is ON by default. A page opts out by setting
   * `previewDefaults: false` in its own `*.json`, which switches to plain
   * iteration with no silent fallback — i.e. authoritative, real data only.
   *
   * The following `@data` variables are exposed inside the block:
   * `@index`, `@first`, and `@last`.
   *
   * @example
   *   {{#eachDefaults cards}}{{> molecules-card }}{{else}}No cards{{/eachDefaults}}
   *
   * @this {object} The current template context.
   * @param {Array<*>} list - The list to iterate.
   * @param {Handlebars.HelperOptions} options - Handlebars-supplied block options.
   * @returns {string} The rendered block, or the inverse block when `list` is empty.
   */
  Handlebars.registerHelper('eachDefaults', function (list, options) {
    if (!Array.isArray(list) || list.length === 0) {
      return options.inverse ? options.inverse(this) : '';
    }

    const root = (options.data && options.data.root) || {};
    const useDefaults = root.previewDefaults !== false;

    let out = '';
    list.forEach((item, i) => {
      const isObj = item && typeof item === 'object';
      const context = useDefaults ? Object.assign({}, root, isObj ? item : {}) : item;

      const data = Handlebars.createFrame(options.data || {});
      data.index = i;
      data.first = i === 0;
      data.last = i === list.length - 1;

      out += options.fn(context, { data });
    });

    return out;
  });

  /**
   * Fills a single value with global defaults before it is used as a context.
   *
   * Merges the given object on top of the root context, so an empty or partial
   * object still renders a partial with its default data. This is the
   * single-value companion to `eachDefaults`.
   *
   * The behavior is ON by default. A page opts out by setting
   * `previewDefaults: false`, which passes the value through unchanged — an
   * authoritative override with no silent fallback.
   *
   * @example
   *   {{! Block form }}
   *   {{#withDefaults itemTwo}}{{> molecules-x }}{{/withDefaults}}
   *
   *   {{! Inline subexpression form }}
   *   {{> molecules-x (withDefaults itemTwo) }}
   *
   * @param {*} value - The value to fill with defaults.
   * @param {Handlebars.HelperOptions} options - Handlebars-supplied options.
   * @returns {string|object} The rendered block (block form) or the merged
   *   context object (inline form).
   */
  Handlebars.registerHelper('withDefaults', function (value, options) {
    const root = (options.data && options.data.root) || {};
    const isObj = value && typeof value === 'object';
    const context = root.previewDefaults === false ? value : Object.assign({}, root, isObj ? value : {});

    return options.fn ? options.fn(context) : context;
  });
};
