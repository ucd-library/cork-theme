import { Command } from 'commander';
import styles from '../lib/styles.js';
import patterns from '../lib/patterns.js';

const program = new Command();

program
  .command('run-all')
  .description('Run every style build')
  .action(styles.runAll.bind(styles));

program
  .command('css-properties')
  .description('Build styles/css/css-properties.css from campus custom properties plus our additions')
  .action(styles.cssProperties.bind(styles));

program
  .command('campus-css')
  .description('Build campus stylesheets as-is: styles/css/style.css and styles/css/print.css')
  .action(styles.campusCss.bind(styles));

program
  .command('ucdlib-css')
  .description('Build our stylesheet, styles/css/style-ucdlib.css')
  .action(styles.ucdlibCss.bind(styles));

program
  .command('colors')
  .description('Build styles/colors.js, the campus palette as JS, from sass/_variables.scss')
  .action(styles.colors.bind(styles));

program
  .command('breakpoints')
  .description('Build styles/breakpoints.js, the campus breakpoints and their min-width media queries, from sass/_variables.scss')
  .action(styles.breakpoints.bind(styles));

program
  .command('web-awesome-tokens')
  .description('Check ucdlib-sass/_web-awesome-tokens.scss against the Web Awesome tokens our elements need. Not part of run-all')
  .option('--list', 'Also print every needed token')
  .action(opts => styles.webAwesomeTokens(opts));

program
  .command('patterns')
  .description('Render campus\'s Pattern Lab markup (upstream/patterns) to HTML in upstream/rendered, for the styles docs. Not part of run-all')
  .option('--check', 'Also check docs/styles/_map.json: unmapped patterns, missing pages, and patterns changed since their page was written')
  .option('--stamp [ids...]', 'Mark patterns\' pages as up to date, after writing or updating them. Default: every pattern on a page')
  .action(async opts => {
    if ( opts.stamp ) return patterns.stamp(opts.stamp === true ? [] : opts.stamp);
    if ( opts.check ) {
      const { unmapped, missingPages, changed } = await patterns.check();
      if ( unmapped.length || missingPages.length || changed.length ) process.exitCode = 1;
      return;
    }
    const { errors } = await patterns.render();
    if ( errors.length ) process.exitCode = 1;
  });

program
  .command('lit')
  .description('Build a Lit css.js module in styles/js/ for each Sass partial')
  .action(styles.lit.bind(styles));

program
  .command('image-properties')
  .description('Build styles/image-properties.js, the hosted images and their --cork-image-* custom properties')
  .action(styles.imageProperties.bind(styles));

program
  .command('font-faces')
  .description('Build styles/font-faces.js, the faces in ucdlib-sass/fonts.scss for the FontFace API')
  .action(styles.fontFaces.bind(styles));

program.parse(process.argv);
