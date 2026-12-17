import {BaseModel} from '@ucd-lib/cork-app-utils';
import DocService from '../services/DocService.js';
import DocStore from '../stores/DocStore.js';

class DocModel extends BaseModel {

  constructor() {
    super();

    this.store = DocStore;
    this.service = DocService;
      
    this.register('DocModel');
  }

  /**
   * @description Get a documentation object by path
   * @param {String} path - The path to the documentation object
   * @returns {Promise}
   */
  async get(path) {
    return this.service.get(path);
  }

  /**
   * @description Searches the docs.
   * @param {Object} query - The search: { q, section, page, perPage }. See DocService.search.
   * @returns {Promise<object>} Store state object, whose payload is the search API's response.
   */
  async search(query={}) {
    return this.service.search(query);
  }

}

const model = new DocModel();
export default model;