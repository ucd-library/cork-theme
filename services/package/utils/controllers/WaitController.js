/**
 * @class WaitController
 * @classdesc Lit controller with async helpers for common waiting tasks.
 *
 * @property {LitElement} host - 'this' from a Lit element
 *
 * @example <caption>Instantiation</caption>
 * import { WaitController } from '@ucd-lib/cork-theme/utils/controllers';
 *
 * // in the host element's constructor
 * this.ctl = { wait: new WaitController(this) };
 *
 * @example <caption>Waiting for a time, an update, or frames</caption>
 * await this.ctl.wait.wait(300);          // 300ms
 * await this.ctl.wait.waitForUpdate();    // the host has rendered
 * await this.ctl.wait.waitForFrames(2);   // two animation frames, e.g. so a newly rendered element can be measured
 *
 * @example <caption>Waiting for a host property</caption>
 * const result = await this.ctl.wait.waitForHostPropertyValue('loaded', true, { timeout: 2000 });
 * if ( result.wasTimeout ) console.warn('Never loaded');
 */
export default class WaitController {

  /**
   * @param {LitElement} host - 'this' from a Lit element
   */
  constructor(host){
    this.host = host;
    host.addController(this);
  }

  /**
   * @description Waits for a time.
   * @param {Number} time - Time to wait, in ms.
   * @returns {Promise<void>}
   */
  async wait(time){
    return new Promise(resolve => {
      setTimeout(resolve, time);
    });
  }

  /**
   * @description Requests a host update, and waits for it to finish.
   * @returns {Promise<void>}
   */
  async waitForUpdate(){
    this.host.requestUpdate();
    await this.host.updateComplete;
  }

  /**
   * @description Waits for a number of animation frames.
   * @param {Number} ct - Number of frames. Default: 1
   * @returns {Promise<void>}
   */
  async waitForFrames(ct=1){
    for ( let i = 0; i < ct; i++ ) {
      await new Promise(resolve => {
        requestAnimationFrame(resolve);
      });
    }
  }

  /**
   * @description Waits for a host property to have a value (compared with ===), checking every 10ms, so it also works for properties that aren't reactive.
   * @param {String} prop - Name of the host property.
   * @param {*} value - Value to wait for.
   * @param {Object|Number} opts - Options. A number is treated as opts.timeout.
   * @param {Number} opts.timeout - How long to wait, in ms, before giving up. Default: 5000
   * @returns {Promise<Object>} The result:
   *
   * - prop: the property name.
   * - targetValue: the value waited for.
   * - timeoutValue: the timeout, in ms.
   * - propValue: the property's value when the wait ended.
   * - wasTimeout: whether the wait gave up before the property had the value.
   */
  async waitForHostPropertyValue(prop, value, opts={}){
    if ( typeof opts === 'number' ) opts = { timeout: opts };
    const timeout = opts.timeout ?? 5000;
    const out = {
      prop,
      targetValue: value,
      timeoutValue: timeout,
      propValue: this.host[prop],
      wasTimeout: false
    };
    const start = Date.now();
    while ( this.host[prop] !== value ) {
      if ( Date.now() - start > timeout ) {
        out.wasTimeout = true;
        break;
      }
      await this.wait(10);
    }
    out.propValue = this.host[prop];
    return out;
  }
}
