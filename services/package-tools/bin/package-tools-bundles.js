import { Command } from 'commander';
import bundles from '../lib/bundles.js';

const program = new Command();

/**
 * @description Runs a command, printing its error message, rather than a stack trace, and exiting non-zero if it fails.
 * @param {Function} fn - The command.
 * @returns {Function} The action.
 */
const action = fn => async (...args) => {
  try {
    await fn(...args);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
};

program
  .command('build')
  .description('Build a version\'s bundles into client/bundles/<version>/: 8 builds (cork-theme script and cork-suite module, per icon system), styles.js, assets.zip and manifest.json')
  .option('--ver <version>', 'The version. Default: package.json\'s')
  .option('--builds <names...>', `Only these builds, for a quicker check: ${bundles.buildNames.join(', ')}`)
  .action(action(opts => bundles.build(opts)));

program
  .command('upload')
  .description('Upload a built version to the bucket (gs://cork-theme/bundles/<version>/). Needs GOOGLE_APPLICATION_CREDENTIALS')
  .argument('[version]', 'The version. Default: package.json\'s')
  .option('--force', 'Replace the version if it\'s already uploaded. Browsers that already have it keep their copy for up to a year')
  .action(action((version, opts) => bundles.upload(version, opts)));

program
  .command('download')
  .description('Download versions from the bucket into client/bundles/, e.g. in the image build. Needs GOOGLE_APPLICATION_CREDENTIALS')
  .argument('[versions...]', 'The versions')
  .option('--all', 'Every version in the bucket')
  .action(action((versions, opts) => bundles.download(versions, opts)));

program
  .command('list')
  .description('List the versions built locally, and in the bucket')
  .option('--local', 'Only the local versions, without contacting the bucket')
  .action(action(opts => bundles.list(opts)));

program.parse(process.argv);
