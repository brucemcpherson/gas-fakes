import { newLsnDrive } from "./lsndrive.js";
import { isFolder } from "../helpers.js";
import { lsnUnimplementable } from "./lsnhelpers.js";

/**
 * Instantiate an authenticated `LsnDrive` client from the worker Auth context.
 * @param {object} Auth Worker Auth helper providing `getAccessToken` and `getEffectiveUser`.
 * @returns {Promise<import('./lsndrive.js').LsnDrive>} Authenticated LSN Drive client instance.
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
 * Dispatch an LSN Drive API request from `sxDrive`.
 * @param {object} Auth Worker Auth helper.
 * @param {object} request Drive dispatch request payload.
 * @param {string} [request.prop] Sub-resource property name on `LsnDrive` (e.g. `'files'`, `'about'`).
 * @param {string} request.method Method name to invoke on the target object.
 * @param {object} [request.params] Parameters passed to the target method.
 * @returns {Promise<any>} Result of the invoked LSN Drive method.
 */
export const handleLsnDrive = async (Auth, { prop, method, params }) => {
  const lsnDrive = await getLsnDrive(Auth);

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
 * Dispatch an LSN Drive stream request (`create`, `update`, or `download`)
 * from `sxStreamUpMedia` or `sxDriveMedia`.
 * @mapsTo getBlob
 * @param {object} Auth Worker Auth helper.
 * @param {object} request Stream dispatch request payload.
 * @param {object} [request.resource] Drive file/folder resource metadata (`name`, `mimeType`, `parents`).
 * @param {Buffer|string} [request.bytes] File content bytes for `create` or `update`.
 * @param {'create'|'update'|'download'} request.method Stream operation to execute.
 * @param {string} [request.mimeType] Explicit MIME type override.
 * @param {string} [request.fileId] Target file ID for `update` or `download`.
 * @param {object} [request.params] Additional parameters forwarded to `files.update`.
 * @returns {Promise<any>} Stream operation result or `{ data, metadata, response }` / `{ data, response }`.
 */
export const handleLsnStream = async (
  Auth,
  { resource, bytes, method, mimeType, fileId, params },
) => {
  const lsnDrive = await getLsnDrive(Auth);
  const files = lsnDrive.files;

  const resolvedMimeType = mimeType || resource?.mimeType;
  const parentId = resource?.parents?.[0];
  const fileName = resource?.name || "Untitled";

  switch (method) {
    case "update":
      return files.update({
        ...params,
        fileId,
        resource,
        bytes,
        mimeType: resolvedMimeType,
      });

    case "download": {
      const [data, meta] = await Promise.all([
        files.downloadFile(fileId),
        files.getFile(fileId),
      ]);
      return {
        data: Buffer.isBuffer(data) ? data : Buffer.from(data),
        metadata: meta,
        response: { status: 200 },
      };
    }

    case "create": {
      if (resolvedMimeType === "application/vnd.google-apps.shortcut") {
        return lsnUnimplementable("createShortcut");
      }
      if (isFolder({ mimeType: resolvedMimeType })) {
        const data = await files.createDirectory(parentId, fileName);
        return {
          data,
          response: { status: 200 },
        };
      }

      const data = await files.uploadFile(
        parentId,
        fileName,
        bytes ?? "",
        resolvedMimeType,
        fileId,
      );
      return {
        data,
        response: { status: 200 },
      };
    }

    default:
      throw new Error(`LSN Stream API method '${method}' is not supported.`);
  }
};