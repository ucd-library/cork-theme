import path from 'path';
import { fileURLToPath } from 'url';

import spaMiddleware from '@ucd-lib/spa-router-middleware';
import { preload } from '@ucd-lib/cork-icon';

import loaderHtml from '../html/loader.html.js';
import logger from '../dev/lib/logger.js';
import config from '../dev/lib/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @description Registers the SPA middleware and static asset serving for the client app.
 * @param {import('express').Application} app - The Express application instance
 */
export default (app) => {
  const preloadedIcons = preload();
  let assetsDir = path.join(__dirname, '../public');
  logger.info(`Serving static assets from ${assetsDir}`);

  const routes = ['elements', 'utils', 'extensions'];
  const appTitle = 'Cork Theme';

  spaMiddleware({
    app,
    htmlFile : path.join(__dirname, '../html/index.html'),
    isRoot : true,
    appRoutes : routes,
    static : {
      dir : assetsDir
    },
    enable404 : false,

    getConfig : async (req, res, next) => {
      next({
        routes,
        title: appTitle
      });
    },

    template : (req, res, next) => {
      const bundle = config.app.isDevEnv ? 
        `<script src='/js/dev/${config.app.bundleName}?v=${config.app.bundleVersion}' defer></script>` : 
        `<script src='/js/dist/${config.app.bundleName}?v=${config.app.bundleVersion}' defer></script>`;
      const siteIcon = `<link rel="icon" href="/img/site-icon.png">`;
      next({
        title: appTitle,
        bundle,
        loaderHtml,
        preloadedIcons,
        siteIcon
      });
    }
  });
};
