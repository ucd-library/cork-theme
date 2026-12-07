import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import config from '../dev/lib/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

class WebpackUtils {

  constructor(){
    this.publicDir = path.join(__dirname, '../public');
    this.root = __dirname;
    this.entry = path.join(__dirname, '../dev/elements/cork-theme-app.js');
    this.bundleName = config.app.bundleName;
    this.clientModules = [];
  }

  /**
   * @description Lets webpack's watch see edits to extensions (package-tools/extensions.json) in node_modules, e.g. a local checkout
   * mounted there by devops/cmds/link-extension.sh. By default webpack treats every package in node_modules as unchanging, and doesn't
   * check its files. Other packages keep that default.
   * @param {Object} config - A webpack config.
   */
  watchExtensions(config){
    const extensionsFile = path.join(__dirname, '../../package-tools/extensions.json');
    const names = JSON.parse(fs.readFileSync(extensionsFile, 'utf8')).map(ext => ext.name);
    if ( !names.length ) return;
    const escaped = names.map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace('/', '[\\\\/]'));
    // webpack's default managed path (/^(.+?[\\/]node_modules[\\/])/), but not where an extension follows. The capture group must be
    // the node_modules folder itself, with its trailing slash: webpack works out the package folder from there
    config.snapshot = {
      ...config.snapshot,
      managedPaths: [new RegExp(`^(.+?[\\\\/]node_modules[\\\\/])(?!(?:${escaped.join('|')})(?:[\\\\/]|$))`)]
    };
  }

  jsDir(isDist){
    return path.join(this.publicDir, 'js', isDist ? 'dist' : 'dev');
  }

  removeJsDir(isDist){
    const jsDir = this.jsDir(isDist);
    if (fs.existsSync(jsDir)) {
      fs.rmSync(jsDir, { recursive: true, force: true });
    }
  }

  addCssLoader(config){
    let cssModule = config.module.rules.find(rule => {
    if( !Array.isArray(rule.use) ) return false;
      return rule.use.includes('css-loader');
    });

    let mindex = cssModule.use.indexOf('css-loader');
    cssModule.use[mindex] = {
      loader: 'css-loader',
      options: {
        url : false
      }
    }
  }

}

export default new WebpackUtils();
