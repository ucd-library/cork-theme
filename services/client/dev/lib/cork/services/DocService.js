import {BaseService} from '@ucd-lib/cork-app-utils';
import DocStore from '../stores/DocStore.js';

import payload from '../utils/payload.js';

class DocService extends BaseService {

  constructor() {
    super();
    this.store = DocStore;
  }

  /**
   * @description Base URL for field API endpoints.
   * @returns {string}
   */
  get baseUrl(){
    return `/docs`;
  }

  /**
   * @description Retrieves a documentation object
   * @param {string} path - The path to the documentation object
   * @returns {Promise<object>} Store state object for the request.
   */
  async get(path){
    const ido = { path };
    const id = payload.getKey(ido);
    const store = this.store.data.get;

    const appStateOptions = {
      errorSettings: {message: 'Unable to get documentation'}
    };

    await this.checkRequesting(
      id, store,
      () => this.request({
        url : `${this.baseUrl}${path.startsWith('/') ? '' : '/'}${path}`,
        checkCached : () => store.get(id),
        onUpdate : resp => this.store.set(
          payload.generate(ido, resp),
          store,
          null,
          appStateOptions
        )
      })
    );

    return store.get(id);
  }

  /**
   * @description Searches the docs, with the docs search API (/api/search).
   * @param {Object} query - The search.
   * @param {String} query.q - The search text. Empty lists every page.
   * @param {String[]} query.section - Only pages in these sections, e.g. ['styles'].
   * @param {Number} query.page - Page of results, from 1.
   * @param {Number} query.perPage - Results per page.
   * @returns {Promise<object>} Store state object for the request. Its payload: { total, results, facets, ... }.
   */
  async search(query={}){
    const params = new URLSearchParams();
    if ( query.q ) params.set('q', query.q);
    for ( const section of [].concat(query.section || []) ) params.append('section', section);
    if ( query.page ) params.set('page', query.page);
    if ( query.perPage ) params.set('perPage', query.perPage);
    const qs = params.toString();

    const ido = { action: 'search', path: qs };
    const id = payload.getKey(ido);
    const store = this.store.data.search;

    await this.checkRequesting(
      id, store,
      () => this.request({
        url : `/api/search${qs ? '?' + qs : ''}`,
        checkCached : () => store.get(id),
        onUpdate : resp => this.store.set(
          payload.generate(ido, resp),
          store
        )
      })
    );

    return store.get(id);
  }

}

const service = new DocService();
export default service;