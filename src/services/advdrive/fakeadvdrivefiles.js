import { Proxies } from "../../support/proxies.js";
import {
  notYetImplemented,
  isGood,
  throwResponse,
  minFields,
  isFolder,
} from "../../support/helpers.js";
import { Syncit } from "../../support/syncit.js";
import { improveFileCache, checkResponse } from "../../support/filecache.js";
import { Utils, mergeParamStrings } from "../../support/utils.js";

const { is } = Utils;

const apiProp = "files";

/**
 * these apply to Drive.files
 */
class FakeAdvDriveFiles {
  constructor(drive) {
    this.drive = drive;
    this.name = "Drive.Files";
    this.apiProp = apiProp;
    this.__fakeObjectType = "Drive.Files";
  }

  toString() {
    return this.drive.toString();
  }

  listLabels() {
    return notYetImplemented();
  }

  emptyTrash() {
    return notYetImplemented();
  }

  list(params = {}) {
    params.fields = mergeParamStrings(
      params.fields || "",
      `files(${minFields})`,
    );

    const { response, data } = Syncit.fxDrive({
      prop: this.apiProp,
      method: "list",
      params,
    });

    if (!isGood(response)) {
      throwResponse(response);
    }

    const fields = params.fields.replace(/.*files\(([^)]*)\).*/, "$1");

    data.files.forEach((f) => {
      improveFileCache(f.id, f, fields);
    });
    return data;
  }

  remove() {
    return notYetImplemented();
  }

  download(fileId, params = {}) {
    const file = this.get(fileId, params, { allow404: false });
    const platform = ScriptApp.__platform;

    const downloadUri =
      file.downloadUri ||
      (platform === "google" &&
        `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media&source=downloadUrl`);

    if (!downloadUri)
      throw new Error(`No download uri for ${fileId} on platform ${platform}`);

    return {
      metadata: {
        ...file,
        "@type":
          "type.googleapis.com/google.apps.drive.v3.DownloadFileMetadata",
      },
      name: "operation name not implemented as drive.operations not supported by advanced drive anyway",
      response: {
        partialDownloadAllowed: true,
        downloadUri,
        "@type":
          "type.googleapis.com/google.apps.drive.v3.DownloadFileResponse",
      },
      done: true,
    };
  }

  modifyLabels() {
    return notYetImplemented();
  }

  watch() {
    return notYetImplemented();
  }

  get(id, params = {}, { allow404 = true } = {}) {
    ScriptApp.__behavior.isAccessible(id, "Drive", "read");
    const result = Syncit.fxDriveGet({
      id,
      prop: apiProp,
      method: "get",
      params,
      allow404,
      allowCache: true,
    });
    const { data } = result;
    if (!data) return data;

    data.__rootRequested = Boolean(data.__rootRequested || id === "root");

    const platform = ScriptApp.__platform;

    if (data.platform && data.platform !== platform) {
      throw new Error(
        `expected drive get to be handled as ${platform} but got ${data.platform}`,
      );
    } else if (!data.platform) {
      if (platform === "google" || params.alt === "media") {
        data.platform = platform;
      } else {
        throw new Error(
          `custom platform forgot to register itself for id  ${id} on ${platform}`,
        );
      }
    }
    return data;
  }

  create(file = {}, blob, fields, params) {
    if (!is.undefined(blob) && !Utils.isBlob(blob)) {
      throw new Error(
        "The mediaData parameter only supports Blob types for upload.",
      );
    }

    const name =
      file.name ||
      blob?.getName() ||
      (isFolder(file) ? "New Folder" : "Untitled");

    const d = updateOrCreate({
      method: "create",
      file: { ...file, name },
      blob,
      fields,
      params,
    });

    this.drive.__addAllowed(d.id);

    if (ScriptApp.__platform === "coda") {
      this.drive.__addAllowed(`${d.id}/_canvas`);
    }
    return d;
  }

  generateIds() {
    return notYetImplemented();
  }

  update(file, fileId, blob, fields, params) {
    if (!is.nonEmptyString(fileId)) {
      throw new Error(
        `API call to drive.files.update failed with error: Required`,
      );
    }

    const isMetadataWrite =
      file && Object.keys(file).some((k) => k !== "trashed");
    if (blob || isMetadataWrite) {
      ScriptApp.__behavior.isAccessible(fileId, "Drive", "write");
    }
    if (file && typeof file.trashed === "boolean") {
      ScriptApp.__behavior.isAccessible(fileId, "Drive", "trash");
    }

    const updated = updateOrCreate({
      method: "update",
      file,
      blob,
      fileId,
      fields,
      params,
    });

    if (
      ScriptApp.__platform === "lsn" &&
      updated?.id &&
      updated.id !== fileId
    ) {
      this.drive.__addAllowed(updated.id);
      improveFileCache(fileId, null);
    }

    return updated;
  }

  copy(file, fileId, options = {}) {
    if (!is.nonEmptyString(fileId)) {
      throw new Error(
        `API call to drive.files.copy failed with error: Required`,
      );
    }
    ScriptApp.__behavior.isAccessible(fileId, "Drive", "read");
    const fields = mergeParamStrings(options.fields || "", minFields);
    const params = {
      fields,
      fileId,
      resource: file,
    };

    const { response, data } = Syncit.fxDrive({
      prop: apiProp,
      method: "copy",
      params,
      options,
    });
    checkResponse(data?.id, response, false);
    if (data) data.__rootRequested = false;

    improveFileCache(this.drive.__addAllowed(data.id), data, fields);
    return data;
  }

  export(fileId, mimeType) {
    if (!is.nonEmptyString(fileId)) {
      throw new Error(
        `API call to drive.files.export failed with error: Required`,
      );
    }
    ScriptApp.__behavior.isAccessible(fileId, "Drive", "read");
    const params = {
      id: fileId,
      mimeType,
    };

    const { response, data } = Syncit.fxDriveExport(params);
    return data;
  }
}

const updateOrCreate = ({
  method,
  file = {},
  blob,
  fileId,
  fields = "",
  params,
}) => {
  if (!Utils.isNU(blob) && !Utils.isBlob(blob)) {
    throw new Error(
      "The mediaData parameter only supports Blob types for upload.",
    );
  }
  fields = mergeParamStrings(fields, minFields);
  const result = Syncit.fxStreamUpMedia({
    method,
    fields,
    blob,
    file,
    fileId,
    params,
  });
  const { data } = result;
  return data;
};

export const newFakeAdvDriveFiles = (...args) =>
  Proxies.guard(new FakeAdvDriveFiles(...args));
