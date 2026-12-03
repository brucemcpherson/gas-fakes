import { newLsnDrive } from "./lsndrive.js";

/**
 * Instantiate an authenticated LsnDrive client from the worker Auth context.
 * @param {object} Auth Worker Auth helper.
 * @returns {Promise<import('./lsndrive.js').LsnDrive>}
 */
const getLsnDrive = async (Auth) => {
  const token = await Auth.getAccessToken();
  if (!token) {
    throw new Error("Failed to get lsn token");
  }
  const effectiveUser = await Auth.getEffectiveUser();
  if (!effectiveUser) {
    throw new Error("Failed to get effective lsn user");
  }
  return newLsnDrive({ token, effectiveUser });
};

/**
 * Dispatch an LSN Drive API request from sxDrive.
 * @param {object} Auth Worker Auth helper.
 * @param {object} request
 * @param {string} [request.prop] Sub-resource property name (e.g. 'files').
 * @param {string} request.method Method name to invoke.
 * @param {object} [request.params] Parameters passed to the method.
 * @returns {Promise<any>}
 */
export const handleLsnDrive = async (Auth, { prop, method, params }) => {
  const lsnDrive = await getLsnDrive(Auth);

  // Identify target object (e.g. lsnDrive or lsnDrive.files)
  const targetObj = prop ? lsnDrive[prop] : lsnDrive;
  const fn = targetObj ? targetObj[method] : undefined;

  if (typeof fn !== "function") {
    throw new Error(
      `LSN Drive API ${prop ? `${prop}.` : ""}${method} is not implemented`,
    );
  }

  return fn.call(targetObj, params);
};

/**
 * Dispatch an LSN Drive stream request from sxStreamUpMedia / sxDriveMedia.
 * @param {object} Auth Worker Auth helper.
 * @param {object} request
 * @param {string} request.method Stream method ('create', 'update', 'download').
 * @returns {Promise<any>}
 */
export const handleLsnStream = async (
  Auth,
  { resource, bytes, method, mimeType, fileId, params },
) => {
  await getLsnDrive(Auth);
  throw new Error(`LSN Stream API method '${method}' is not implemented`);
};
