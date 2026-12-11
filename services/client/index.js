import express from 'express';

import {logReqMiddleware} from '@ucd-lib/logger';

import assetRoutes from './controllers/assets.js';
import docsRoutes from './controllers/docs.js';
import staticRoutes from './controllers/static.js';
import config from './dev/lib/config.js';
import logger from './dev/lib/logger.js';
import { middleware as contextMiddleware } from './dev/lib/context.js';

import iconsets from './icons.js';
import { iconApiMiddleware } from '@ucd-lib/cork-icon'; 

/**
 * @description Allows any origin to load the app's responses, so other apps can use the fonts and stylesheets it hosts.
 * @param {import('express').Request} req - The request
 * @param {import('express').Response} res - The response
 * @param {Function} next - Calls the next middleware
 */
const corsMiddleware = (req, res, next) => {
  res.set('Access-Control-Allow-Origin', '*');
  next();
};

const app = express();
app.use(corsMiddleware);
app.use(logReqMiddleware(logger));
app.use(contextMiddleware);
app.use(assetRoutes);
app.use(docsRoutes);
app.use('/icon', express.json(), iconApiMiddleware({iconsets}));
// after /icon, which registers the iconsets that staticRoutes() preloads
app.use(staticRoutes());

app.listen(config.app.containerPort, () => {
  config.logSummary('Server started');
});