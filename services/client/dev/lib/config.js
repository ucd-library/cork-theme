import { readBuildInfo } from '@ucd-lib/spa-router-middleware/build-info';
import logger from './logger.js';

class Config {
  constructor(){
    
    this.app = {
      hostPort: this.getEnv('APP_HOST_PORT', 3000),
      containerPort: this.getEnv('APP_CONTAINER_PORT', 3000),
      bundleName: this.getEnv('APP_BUNDLE_NAME', 'cork-theme-app.js'),
      loggerName: this.getEnv('APP_LOGGER_NAME', 'cork-theme-app'),
      isDevEnv: this.getEnv('APP_ENV') === 'dev'
    }

    // The docs search index (see lib/search-index.js). Elasticsearch is internal: the compose service, not published.
    this.elasticsearch = {
      url: this.getEnv('ELASTICSEARCH_URL', 'http://elasticsearch:9200'),
      index: this.getEnv('ELASTICSEARCH_INDEX', 'cork-theme-docs')
    }
  }

  /**
   * @description Log a summary of certain config values, and the build (from cork-kube's build info, if the image has it).
   * @param {String} msg - The log message. Default: 'Config Summary'.
   */
  logSummary(msg='Config Summary') {
    const build = readBuildInfo('cork-theme');
    const details = {
      app: {
        isDevEnv: this.app.isDevEnv,
        containerPort: this.app.containerPort,
        build: build ? { version: build.tag || build.branch, commit: build.commit } : null
      }
    }
    logger.info(msg, details);
  }

  /**
   * @description Get an environment variable.  If the variable is not set, return the default value.
   * @param {String} name - The name of the environment variable.
   * @param {*} defaultValue - The default value to return if the environment variable is not set.
   * @param {Object} opts - Options object.
   * @param {Boolean} opts.parseJson - If true, parse the environment variable as JSON.
   * @param {Boolean} opts.errorIfMissing - Throws an error if the environment variable is not set.
   * @returns
   */
  getEnv(name, defaultValue, opts={}) {
    const { errorIfMissing=false, parseJson=false, splitString=false } = opts;
    let value = process?.env?.[name];
    if (value === undefined || value === null) {
      if (errorIfMissing && defaultValue === undefined) {
        throw new Error(`Environment variable ${name} is not set`);
      }
      return defaultValue;
    }

    if ( value?.toLowerCase?.() === 'false' ) {
      value = false;
    } else if ( value?.toLowerCase?.() === 'true' ) {
      value = true;
    }
    if ( splitString && typeof value === 'string' ) {
      value = value.split(',').map(s => s.trim());
    } else if (parseJson) {
      try {
        value = JSON.parse(value);
      } catch (e) {
        throw new Error(`Environment variable ${name} is not valid JSON`);
      }
    }
    return value;

  }
}

export default new Config();