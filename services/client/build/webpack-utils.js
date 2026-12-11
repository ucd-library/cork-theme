import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import config from '../dev/lib/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * @description The paths and settings both webpack configs (webpack-watch.config.js and webpack-dist.config.js) share.
 */
class WebpackUtils {

  constructor(){
    this.publicDir = path.join(__dirname, '../public');
    this.root = __dirname;
    this.entry = path.join(__dirname, '../dev/elements/cork-theme-app.js');
    this.bundleName = config.app.bundleName;
    this.clientModules = [];
  }

  /**
   * @description The folder a build writes the bundle to.
   * @param {Boolean} isDist - The production build (public/js/dist), or development (public/js/dev).
   * @returns {String} The folder.
   */
  jsDir(isDist){
    return path.join(this.publicDir, 'js', isDist ? 'dist' : 'dev');
  }

  /**
   * @description The extensions' package names (from package-tools/extensions.json), so the watch rebuilds when one changes,
   * e.g. a local checkout mounted in node_modules by devops/cmds/link-extension.sh.
   * @returns {String[]} Package names.
   */
  extensionPackages(){
    const extensionsFile = path.join(__dirname, '../../package-tools/extensions.json');
    return JSON.parse(fs.readFileSync(extensionsFile, 'utf8')).map(ext => ext.name);
  }

}

export default new WebpackUtils();
