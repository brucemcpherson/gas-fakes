/**
 * Shared helpers for La Suite Numerique (LSN) Drive support.
 */

/**
 * Check whether the active `ScriptApp.__platform` is `'lsn'`.
 * @returns {boolean}
 */
export const isLsnPlatform = () =>
  typeof ScriptApp !== "undefined" && ScriptApp.__platform === "lsn";

/**
 * Throw a standardized error for Google Drive features that cannot be simulated in LSN.
 * @param {string} feature Name of the unsupported method or enum value.
 */
export const lsnUnimplementable = (feature) => {
  throw new Error(
    `${feature} is not implementable on LSN Drive (La Suite Numerique)`,
  );
};
