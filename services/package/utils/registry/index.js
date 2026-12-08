/**
 * @file Utility functions for reaching cork-app-utils' global model registry, without importing cork-app-utils.
 * cork-theme doesn't depend on cork-app-utils, so elements and controllers that work with an app's models (e.g. cork-app-state's
 * AppStateModel) find them through the registry cork-app-utils keeps on the window. When cork-app-utils isn't on the page,
 * these return null.
 */

/**
 * @description Gets cork-app-utils' global model registry, from window._corkAppUtils. cork-app-utils 6.7 and later keep it as
 * Registry. Earlier versions keep it only as Registery (misspelled), so that's checked too.
 * @returns {Object|null} The registry, with its models by name in registry.models, or null if cork-app-utils isn't on the page.
 *
 * @example
 * import { getRegistry } from '@ucd-lib/cork-theme/utils/registry';
 *
 * const registry = getRegistry();
 * if ( registry ) console.log(Object.keys(registry.models));
 */
export function getRegistry() {
  if ( typeof window === 'undefined' ) return null;
  const globals = window._corkAppUtils;
  return globals?.Registry || globals?.Registery || null;
}

/**
 * @description Gets a model from cork-app-utils' global registry, by the name it was registered with.
 * Unlike cork-app-utils' Registry.getModel(), it doesn't throw an error if there's no such model.
 * @param {String} name - The model's registered name, e.g. 'AppStateModel'.
 * @returns {Object|null} The model, or null if cork-app-utils isn't on the page or no model has the name.
 *
 * @example <caption>In an element or controller</caption>
 * import { getModel } from '@ucd-lib/cork-theme/utils/registry';
 *
 * const appState = getModel('AppStateModel');
 * if ( appState ) appState.setLocation('/search');
 *
 * @example <caption>Listening to a model's events</caption>
 * // models share cork-app-utils' EventBus, as model.EventBus
 * const model = getModel('AppStateModel');
 * model?.EventBus.on('app-state-update', this._onAppStateUpdate);
 */
export function getModel(name) {
  return getRegistry()?.models?.[name] || null;
}
