import { watch } from '@ucd-lib/cork-app-build';
import webpackUtils from './webpack-utils.js';

export default watch({
  root : webpackUtils.root,
  entry : webpackUtils.entry,
  outputDir : webpackUtils.jsDir(false),
  filename : webpackUtils.bundleName,
  clientModules : webpackUtils.clientModules,
  clean : true,
  cssUrls : false,
  watchPackages : webpackUtils.extensionPackages()
});
