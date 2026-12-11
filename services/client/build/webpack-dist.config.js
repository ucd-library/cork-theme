import { dist } from '@ucd-lib/cork-app-build';
import webpackUtils from './webpack-utils.js';

export default dist({
  root : webpackUtils.root,
  entry : webpackUtils.entry,
  outputDir : webpackUtils.jsDir(true),
  filename : webpackUtils.bundleName,
  clientModules : webpackUtils.clientModules,
  clean : true,
  cssUrls : false
});
