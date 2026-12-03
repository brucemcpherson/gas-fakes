import got from "got";
import { syncError } from "../workersync/synclogger.js";
import { Proxies } from "../proxies.js";
import { getLsnDriveApiUrl } from "./lsnauth.js";

/**
 * La Suite Numerique (LSN) Drive API client.
 */
class LsnDrive {
  /**
   * @param {object} [options]
   * @param {string} [options.token] Bearer access token for LSN Drive API.
   * @param {object} [options.effectiveUser] Cached effective user object.
   * @param {string} [options.baseUrl] Override for the LSN Drive API base URL.
   */
  constructor({ token, effectiveUser, baseUrl } = {}) {
    this.token = token;
    this.__effectiveUser = effectiveUser || null;
    this.baseUrl = (baseUrl || getLsnDriveApiUrl()).replace(/\/$/, "");
    this.__files = newLsnFiles(this);
  }

  get files() {
    return this.__files;
  }

  /**
   * Centralized HTTP request handler.
   * @private
   */
  async _request(method, path, options = {}) {
    const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`;
    const { headers, responseType, suppressSyncError, ...otherOptions } =
      options;

    const requestOptions = {
      method: method.toUpperCase(),
      headers: {
        Authorization: `Bearer ${this.token}`,
        Accept: "application/json",
        ...headers,
      },
      responseType: responseType || "json",
      ...otherOptions,
    };

    try {
      return await got(url, requestOptions);
    } catch (err) {
      let msg = `LSN API Error [${method} ${path}]: ${err.message}`;
      if (err.response?.body) {
        const body =
          typeof err.response.body === "object"
            ? JSON.stringify(err.response.body)
            : String(err.response.body);
        msg += ` - Response: ${body}`;
      }

      const error = new Error(msg);
      error.statusCode = err.response?.statusCode || err.statusCode;
      error.code =
        err.response?.body?.error?.code || err.response?.body?.code || err.code;
      error.response = err.response;

      if (!suppressSyncError && typeof syncError === "function") {
        syncError(msg);
      }

      throw error;
    }
  }

  /**
   * Retrieve the current authenticated/impersonated LSN user profile.
   * @param {boolean} [forceRefresh=false] Bypass cached effective user.
   * @returns {Promise<object>} LSN user record from /external_api/v1.0/users/me/.
   */
  async getEffectiveUser(forceRefresh = false) {
    if (this.__effectiveUser && !forceRefresh) {
      return this.__effectiveUser;
    }

    const response = await this._request("GET", "/external_api/v1.0/users/me/");
    this.__effectiveUser = response.body;
    return this.__effectiveUser;
  }
}

/**
 * LSN Drive files resource handler (placeholder for upcoming Drive operations).
 */
class LsnFiles {
  /**
   * @param {LsnDrive} drive
   */
  constructor(drive) {
    this.drive = drive;
  }
}

/**
 * Create a proxied LsnDrive instance.
 * @param {...any} args
 * @returns {LsnDrive}
 */
export const newLsnDrive = (...args) => {
  return Proxies.guard(new LsnDrive(...args));
};

const newLsnFiles = (...args) => {
  return Proxies.guard(new LsnFiles(...args));
};
