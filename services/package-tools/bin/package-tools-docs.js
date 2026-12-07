import { Command } from 'commander';
import docs from '../lib/docs.js';

const program = new Command();

program
  .command('run-all')
  .description('Run every docs build')
  .action(docs.runAll.bind(docs));

program
  .command('jsdoc')
  .description('Build markdown reference pages in docs/reference from the JSDoc in package/elements and package/utils')
  .argument('[names...]', 'Pages to build: element names (e.g. cork-header) or util folders (e.g. controllers). Default: all')
  .action(docs.jsdoc.bind(docs));

program
  .command('extensions')
  .description('Build reference pages in docs/reference/extensions for the extensions in package-tools/extensions.json, from their installed versions')
  .argument('[slugs...]', 'Extensions to build, e.g. cork-app-utils. Default: all')
  .option('--check', 'Only check that each extension\'s pages document its installed version')
  .action(docs.extensions.bind(docs));

program
  .command('llms')
  .description('Build docs/llms.txt, an index of every markdown page in docs/ with its URL on the docs site')
  .action(docs.llms.bind(docs));

program
  .command('cem')
  .description('Build package/custom-elements.json, the Custom Elements Manifest, from package/elements')
  .action(docs.cem.bind(docs));

program.parse(process.argv);
