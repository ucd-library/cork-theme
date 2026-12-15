#! /usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('package-tools')
  .description('Tools for generating and maintaining the cork-theme package.')
  .version('1.0.0')
  .command('styles', 'Tools for compiling and transpiling campus-provided SCSS stylesheets.')
  .command('docs', 'Tools for generating documentation from the package source.')
  .command('bundles', 'Tools for building, uploading and downloading the prebuilt bundles the docs site serves at /bundle.')
  ;

// commander exits silently with no arguments, so show help instead
if ( process.argv.length <= 2 ) {
  program.help();
}

program.parse(process.argv);
