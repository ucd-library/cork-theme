/**
 * @file Demo modules for the element demos on each element's page, keyed by tag name.
 * Each module's default export is the demo's starting markup. It can also export hiddenKnobs, an array of property names
 * to leave out of the demo's knobs, background, a CSS background for the demo area, e.g. 'var(--ucd-blue)',
 * backgroundMenu, true to show a menu of campus section backgrounds above the demo, for elements that adapt to them,
 * categoryBrandMenu, true to show a menu of campus category brand classes to put on the element, for elements that support them,
 * outputClass, classes for the demo area around the element, for elements that rely on a campus wrapper's styles, e.g. 'footer', or
 * 'demo-output--overflow' for elements with a popup below them, which the demo area would otherwise cut off,
 * and actions, buttons above the demo, each { label, run(element) }, for elements that need something done to them to show, e.g. opening a modal. Each module imports its element, and any elements its markup uses, so they're defined before the demo renders.
 */
import { demos as extensionDemos } from '../extensions.generated.js';
import * as corkAccordion from './cork-accordion.js';
import * as corkBrandTextbox from './cork-brand-textbox.js';
import * as corkBrandingBar from './cork-branding-bar.js';
import * as corkCollapse from './cork-collapse.js';
import * as corkEmployeeTeaser from './cork-employee-teaser.js';
import * as corkFooterCollapse from './cork-footer-collapse.js';
import * as corkFlipFact from './cork-flip-fact.js';
import * as corkHeader from './cork-header.js';
import * as corkImageGallery from './cork-image-gallery.js';
import * as corkMarkdown from './cork-markdown.js';
import * as corkModal from './cork-modal.js';
import * as corkNavFooter from './cork-nav-footer.js';
import * as corkNavLite from './cork-nav-lite.js';
import * as corkNavIcons from './cork-nav-icons.js';
import * as corkNavSub from './cork-nav-sub.js';
import * as corkNavTabs from './cork-nav-tabs.js';
import * as corkPager from './cork-pager.js';
import * as corkNavSubPopover from './cork-nav-sub-popover.js';
import * as corkPages from './cork-pages.js';
import * as corkPanelMobileCollapse from './cork-panel-mobile-collapse.js';
import * as corkPercentageCounter from './cork-percentage-counter.js';
import * as corkPrimaryNav from './cork-primary-nav.js';
import * as corkRangeSlider from './cork-range-slider.js';
import * as corkQuickLinks from './cork-quick-links.js';
import * as corkSearchCommon from './cork-search-common.js';
import * as corkSearchForm from './cork-search-form.js';
import * as corkSearchTray from './cork-search-tray.js';
import * as corkSelect from './cork-select.js';
import * as corkSlideshow from './cork-slideshow.js';
import * as corkToast from './cork-toast.js';

// extensions' demos (see package-tools docs extensions), then cork-theme's own, which win for the same tag
export default {
  ...extensionDemos,
  'cork-accordion': corkAccordion,
  'cork-brand-textbox': corkBrandTextbox,
  'cork-branding-bar': corkBrandingBar,
  'cork-collapse': corkCollapse,
  'cork-employee-teaser': corkEmployeeTeaser,
  'cork-footer-collapse': corkFooterCollapse,
  'cork-flip-fact': corkFlipFact,
  'cork-header': corkHeader,
  'cork-image-gallery': corkImageGallery,
  'cork-markdown': corkMarkdown,
  'cork-modal': corkModal,
  'cork-nav-footer': corkNavFooter,
  'cork-nav-lite': corkNavLite,
  'cork-nav-icons': corkNavIcons,
  'cork-nav-sub': corkNavSub,
  'cork-nav-tabs': corkNavTabs,
  'cork-pager': corkPager,
  'cork-nav-sub-popover': corkNavSubPopover,
  'cork-pages': corkPages,
  'cork-panel-mobile-collapse': corkPanelMobileCollapse,
  'cork-percentage-counter': corkPercentageCounter,
  'cork-primary-nav': corkPrimaryNav,
  'cork-quick-links': corkQuickLinks,
  'cork-range-slider': corkRangeSlider,
  'cork-search-common': corkSearchCommon,
  'cork-search-form': corkSearchForm,
  'cork-search-tray': corkSearchTray,
  'cork-select': corkSelect,
  'cork-slideshow': corkSlideshow,
  'cork-toast': corkToast
};
