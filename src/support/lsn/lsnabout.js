import { Proxies } from "../proxies.js";

/**
 * LSN Drive `about` sub-resource handler.
 */
export class LsnAbout {
  /**
   * Create an about resource handler bound to an `LsnDrive` client.
   * @param {import('./lsndrive.js').LsnDrive} drive Parent LSN Drive client instance.
   */
  constructor(drive) {
    this.drive = drive;
  }

  /**
   * Return Drive-compatible about metadata in a response envelope.
   * @mapsTo getStorageLimit
   * @mapsTo getStorageUsed
   * @param {object} [params] About request parameters.
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
  async get(params = {}) {
    const user = await this.drive.getEffectiveUser();
    return {
      data: {
        kind: "drive#about",
        user: user
          ? {
              kind: "drive#user",
              displayName: user.full_name || user.short_name || "",
              emailAddress: user.email || "",
            }
          : undefined,
        storageQuota: {
          limit: "0",
          usage: "0",
          usageInDrive: "0",
          usageInDriveTrash: "0",
        },
        _params: params,
      },
      response: { status: 200 },
    };
  }
}

/**
 * Create a proxied `LsnAbout` instance.
 * @param {...any} args Arguments forwarded to `new LsnAbout(...)`.
 * @returns {LsnAbout}
 */
export const newLsnAbout = (...args) => {
  return Proxies.guard(new LsnAbout(...args));
};