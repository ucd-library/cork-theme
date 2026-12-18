import path from 'path';
import { fileURLToPath } from 'url';

import spaMiddleware from '@ucd-lib/spa-router-middleware';
import { preload } from '@ucd-lib/cork-icon';

import logger from '../dev/lib/logger.js';
import config from '../dev/lib/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @description Makes the router that serves the client app (the SPA) for its routes, with its static assets from public/ (see
 * spa-router-middleware), with cork-kube's build info and a versioned bundle URL. Call it after iconApiMiddleware has registered the iconsets (in index.js), since the icons are
 * preloaded once, here, and preload() only includes iconsets registered by then.
 * @returns {import('express').Router} The router.
 */
export default () => {
  const preloadedIcons = preload();
  const assetsDir = path.join(__dirname, '../public');
  logger.info(`Serving static assets from ${assetsDir}`);

  const routes = ['getting-started', 'styles', 'upgrade-guides', 'elements', 'utils', 'extensions', 'search'];
  const appTitle = 'Cork Theme';

  return spaMiddleware({
    htmlFile : path.join(__dirname, '../html/index.html'),
    isRoot : true,
    appRoutes : routes,
    static : {
      dir : assetsDir
    },
    enable404 : false,
    loader : 'library-logo',
    buildInfo : 'cork-theme',
    assetVersion : {
      files : [path.join(assetsDir, 'js/dist', config.app.bundleName)],
      requestTime : config.app.isDevEnv
    },

    getConfig : async (req, res, next) => {
      next({
        routes,
        title: appTitle
      });
    },

    template : (req, res, next) => {
      const bundleDir = config.app.isDevEnv ? 'dev' : 'dist';
      const bundle = `<script src='/js/${bundleDir}/${config.app.bundleName}?v={{assetVersion}}' defer></script>`;
      const siteIcon = `<link rel="icon" href="/img/site-icon.png">`;
      next({
        title: appTitle,
        bundle,
        preloadedIcons,
        siteIcon
      });
    }
  });
};
