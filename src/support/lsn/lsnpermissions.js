import { Proxies } from "../proxies.js";

// Shared across LsnDrive instances created per Syncit.fxDrive call
const permissionsByFileId = new Map();

/**
 * LSN Drive `permissions` sub-resource handler.
 */
export class LsnPermissions {
  /**
   * Create a permissions resource handler bound to an `LsnDrive` client.
   * @param {import('./lsndrive.js').LsnDrive} drive Parent LSN Drive client instance.
   */
  constructor(drive) {
    this.drive = drive;
  }

  _ensureFilePermissions(fileId) {
    if (!permissionsByFileId.has(fileId)) {
      const map = new Map();
      const effUser = this.drive?.__effectiveUser;
      map.set("owner", {
        id: "owner",
        type: "user",
        role: "owner",
        emailAddress: effUser?.email,
        displayName: effUser?.name || effUser?.email,
      });
      permissionsByFileId.set(fileId, map);
    }
    return permissionsByFileId.get(fileId);
  }

  async list(params = {}) {
    const { fileId } = params;
    if (!fileId) {
      throw new Error(`No fileId provided for list ${JSON.stringify(params)}`);
    }

    const map = this._ensureFilePermissions(fileId);
    return {
      data: { permissions: Array.from(map.values()) },
      response: { status: 200 },
    };
  }

  async create(params = {}) {
    const { fileId, resource } = params;
    if (!fileId) {
      throw new Error(
        `No fileId provided for create ${JSON.stringify(params)}`,
      );
    }
    if (!resource) {
      throw new Error(
        `no resource to create permissions in params ${JSON.stringify(params)}`,
      );
    }

    const map = this._ensureFilePermissions(fileId);
    const id =
      resource.type === "anyone"
        ? "anyoneWithLink"
        : resource.id ||
          resource.emailAddress ||
          `perm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

    const permission = {
      id,
      type: resource.type || "user",
      role: resource.role || "reader",
      ...(resource.emailAddress ? { emailAddress: resource.emailAddress } : {}),
      ...(resource.displayName ? { displayName: resource.displayName } : {}),
      ...(resource.type === "anyone"
        ? { allowFileDiscovery: Boolean(resource.allowFileDiscovery) }
        : {}),
    };

    map.set(id, permission);
    return {
      data: permission,
      response: { status: 200 },
    };
  }

  async update(params = {}) {
    const { permissionId, fileId, resource } = params;
    if (!fileId) {
      throw new Error(
        `no fileId provided for update ${JSON.stringify(params)}`,
      );
    }
    if (!resource) {
      throw new Error(
        `no resource to update permissions in params ${JSON.stringify(params)}`,
      );
    }
    if (!permissionId) {
      throw new Error(
        `no permissionId provided for update ${JSON.stringify(params)}`,
      );
    }

    const map = this._ensureFilePermissions(fileId);
    const existing = map.get(permissionId) || { id: permissionId };
    const updated = {
      ...existing,
      ...resource,
      id: permissionId,
    };
    map.set(permissionId, updated);

    return {
      data: updated,
      response: { status: 200 },
    };
  }

  async delete(params = {}) {
    const { permissionId, fileId } = params;
    if (!fileId) {
      throw new Error(
        `no fileId provided for delete ${JSON.stringify(params)}`,
      );
    }
    if (!permissionId) {
      throw new Error(
        `no permissionId provided for delete ${JSON.stringify(params)}`,
      );
    }

    const map = this._ensureFilePermissions(fileId);
    if (permissionId !== "owner") {
      map.delete(permissionId);
    }

    return {
      data: {},
      response: { status: 204 },
    };
  }
}

export const newLsnPermissions = (...args) => {
  return Proxies.guard(new LsnPermissions(...args));
};
