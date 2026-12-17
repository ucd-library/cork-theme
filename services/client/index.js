import express from 'express';

import {logReqMiddleware} from '@ucd-lib/logger';

import assetRoutes from './controllers/assets.js';
import bundleRoutes from './controllers/bundles.js';
import docsRoutes from './controllers/docs.js';
import searchRoutes from './controllers/search.js';
import searchIndex from './lib/search-index.js';
import staticRoutes from './controllers/static.js';
import config from './dev/lib/config.js';
import logger from './dev/lib/logger.js';
import { middleware as contextMiddleware } from './dev/lib/context.js';

import iconsets from './icons.js';
import { iconApiMiddleware } from '@ucd-lib/cork-icon';

/**
 * @description Allows any origin to load the app's responses, so other apps can use the fonts, stylesheets and icon API it hosts.
 * Answers preflight requests, which browsers send before the icon API's JSON POSTs from another origin.
 * @param {import('express').Request} req - The request
 * @param {import('express').Response} res - The response
 * @param {Function} next - Calls the next middleware
 */
const corsMiddleware = (req, res, next) => {
  res.set('Access-Control-Allow-Origin', '*');
  if ( req.method === 'OPTIONS' ) {
    res.set('Access-Control-Allow-Methods', 'GET, HEAD, POST');
    res.set('Access-Control-Allow-Headers', req.get('Access-Control-Request-Headers') || 'Content-Type');
    res.set('Access-Control-Max-Age', '86400');
    return res.sendStatus(204);
  }
  next();
};

const app = express();
app.use(corsMiddleware);
app.use(logReqMiddleware(logger));
app.use(contextMiddleware);
app.use(assetRoutes);
app.use(bundleRoutes);
app.use(docsRoutes);
app.use(searchRoutes);
app.use('/icon', iconApiMiddleware({iconsets}));
// after /icon, which registers the iconsets that staticRoutes() preloads
app.use(staticRoutes());

app.listen(config.app.containerPort, () => {
  config.logSummary('Server started');
  // in the background: the site works while the docs are indexed, and without Elasticsearch
  searchIndex.build();
});