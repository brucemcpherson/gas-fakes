import { Proxies } from "../proxies.js";
import { lsnUnimplementable } from "./lsnhelpers.js";

const ROLE_PRIORITY = {
  reader: 1,
  editor: 2,
  administrator: 3,
  owner: 4,
};

/**
 * LSN Drive `permissions` sub-resource handler backed by LSN's External API
 * (`/accesses/`, `/invitations/`, `/link-configuration/`, and `/users/`).
 */
export class LsnPermissions {
  /**
   * Create a permissions resource handler bound to an `LsnDrive` client.
   * @param {import('./lsndrive.js').LsnDrive} drive Parent LSN Drive client instance.
   */
  constructor(drive) {
    this.drive = drive;
  }

  _extractArray(body) {
    if (Array.isArray(body)) return body;
    return body?.results || body?.items || body?.data || [];
  }

  _mapLsnRoleToDrive(lsnRole) {
    switch (lsnRole) {
      case "owner":
        return "owner";
      case "administrator":
      case "editor":
        return "writer";
      case "reader":
      default:
        return "reader";
    }
  }

  _mapDriveRoleToLsn(driveRole) {
    switch (driveRole) {
      case "reader":
        return "reader";
      case "writer":
        return "editor";
      case "owner":
        return "owner";
      case "commenter":
        return lsnUnimplementable("Permission.COMMENT");
      case "organizer":
        return lsnUnimplementable("Permission.ORGANIZER");
      case "fileOrganizer":
        return lsnUnimplementable("Permission.FILE_ORGANIZER");
      default:
        throw new Error(`Unsupported Drive role for LSN: ${driveRole}`);
    }
  }

  _rolePriority(lsnRole) {
    return ROLE_PRIORITY[lsnRole] || 0;
  }

  async _resolveTargetId(fileId) {
    if (!fileId) {
      throw new Error("No fileId provided for LSN permissions operation");
    }
    if (fileId === "root") {
      const wsId = await this.drive.getMainWorkspaceId();
      return wsId || "root";
    }
    return String(fileId);
  }

  _formatAccess(acc) {
    return {
      id: `access:${acc.id}`,
      type: "user",
      role: this._mapLsnRoleToDrive(acc.role),
      emailAddress: acc.user?.email || "",
      displayName:
        acc.user?.full_name ||
        acc.user?.short_name ||
        acc.user?.email ||
        "",
      platform: "lsn",
    };
  }

  _formatInvitation(inv) {
    return {
      id: `inv:${inv.id}`,
      type: "user",
      role: this._mapLsnRoleToDrive(inv.role),
      emailAddress: inv.email,
      displayName: inv.email,
      platform: "lsn",
    };
  }

  _formatLinkPermission(linkRole) {
    return {
      id: "anyoneWithLink",
      type: "anyone",
      role: this._mapLsnRoleToDrive(linkRole || "reader"),
      allowFileDiscovery: false,
      platform: "lsn",
    };
  }

  async _fetchInvitations(targetId) {
    const collected = [];
    let page = 1;
    let guard = 0;

    while (guard < 20) {
      const resp = await this.drive._request(
        "GET",
        `/external_api/v1.0/items/${targetId}/invitations/`,
        {
          searchParams: page > 1 ? { page } : undefined,
          suppressSyncError: true,
        },
      );
      const body = resp.body || {};
      const items = this._extractArray(body);
      collected.push(...items);
      if (!body.next) break;
      page += 1;
      guard += 1;
    }

    return collected;
  }

  async _fetchAccesses(targetId) {
    const resp = await this.drive._request(
      "GET",
      `/external_api/v1.0/items/${targetId}/accesses/`,
      { suppressSyncError: true },
    );
    return this._extractArray(resp.body);
  }

  /**
   * List permissions (explicit/inherited accesses, invitations, and link reach) for an item.
   * @mapsTo PRIVATE
   * @mapsTo ANYONE_WITH_LINK
   * @mapsTo VIEW
   * @mapsTo EDIT
   * @mapsTo OWNER
   * @mapsTo NONE
   * @lsnUnimplementable ANYONE
   * @lsnUnimplementable DOMAIN
   * @lsnUnimplementable DOMAIN_WITH_LINK
   * @lsnUnimplementable COMMENT
   * @lsnUnimplementable ORGANIZER
   * @lsnUnimplementable FILE_ORGANIZER
   * @lsnUnimplementable addCommenter
   * @lsnUnimplementable addCommenters
   * @lsnUnimplementable removeCommenter
   * @param {object} [params] List parameters (`fileId`).
   * @returns {Promise<{data: {permissions: object[]}, response: {status: number}}>}
   */
  async list(params = {}) {
    const { fileId } = params;
    if (!fileId) {
      throw new Error(`No fileId provided for list ${JSON.stringify(params)}`);
    }

    const targetId = await this._resolveTargetId(fileId);
    if (targetId === "root") {
      const effUser = await this.drive.getEffectiveUser();
      return {
        data: {
          permissions: [
            {
              id: "owner",
              type: "user",
              role: "owner",
              emailAddress: effUser?.email || "",
              displayName:
                effUser?.full_name ||
                effUser?.short_name ||
                effUser?.email ||
                "",
              platform: "lsn",
            },
          ],
        },
        response: { status: 200 },
      };
    }

    const [itemResp, accesses, invitations] = await Promise.all([
      this.drive._request("GET", `/external_api/v1.0/items/${targetId}/`, {
        suppressSyncError: true,
      }),
      this._fetchAccesses(targetId),
      this._fetchInvitations(targetId),
    ]);

    const item = itemResp.body || {};
    const permissions = [];

    for (const acc of accesses) {
      permissions.push(this._formatAccess(acc));
    }

    for (const inv of invitations) {
      if (!inv.is_expired) {
        permissions.push(this._formatInvitation(inv));
      }
    }

    const linkReach = item.computed_link_reach || item.link_reach;
    const linkRole = item.computed_link_role || item.link_role || "reader";
    if (linkReach === "public") {
      permissions.push(this._formatLinkPermission(linkRole));
    }

    return {
      data: { permissions },
      response: { status: 200 },
    };
  }

  /**
   * Create a permission or link configuration on an LSN item.
   * @param {object} [params] Create parameters (`fileId`, `resource`).
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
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

    const targetId = await this._resolveTargetId(fileId);
    if (targetId === "root") {
      throw new Error("Access denied: cannot modify permissions on virtual LSN root");
    }

    if (resource.type === "domain") {
      return lsnUnimplementable(
        resource.allowFileDiscovery
          ? "Access.DOMAIN"
          : "Access.DOMAIN_WITH_LINK",
      );
    }

    if (resource.type === "anyone") {
      if (resource.allowFileDiscovery) {
        return lsnUnimplementable("Access.ANYONE");
      }
      const lsnRole = this._mapDriveRoleToLsn(resource.role || "reader");
      if (lsnRole !== "reader" && lsnRole !== "editor") {
        throw new Error(
          `Unsupported link permission role for LSN: ${resource.role}`,
        );
      }

      await this.drive._request(
        "PUT",
        `/external_api/v1.0/items/${targetId}/link-configuration/`,
        {
          json: {
            link_reach: "public",
            link_role: lsnRole,
          },
        },
      );

      return {
        data: this._formatLinkPermission(lsnRole),
        response: { status: 200 },
      };
    }

    const lsnRole = this._mapDriveRoleToLsn(resource.role || "reader");
    const email = String(resource.emailAddress || "").trim();
    if (!email) {
      throw new Error("emailAddress is required to grant user permission in LSN");
    }
    const emailLower = email.toLowerCase();

    const [accesses, invitations, usersResp] = await Promise.all([
      this._fetchAccesses(targetId),
      this._fetchInvitations(targetId),
      this.drive
        ._request("GET", "/external_api/v1.0/users/", {
          searchParams: { q: email },
          suppressSyncError: true,
        })
        .catch(() => ({ body: [] })),
    ]);

    const existingAccess = accesses.find(
      (acc) => acc.user?.email?.toLowerCase() === emailLower,
    );
    if (existingAccess) {
      if (
        (lsnRole === "reader" &&
          this._rolePriority(existingAccess.role) >=
            this._rolePriority("editor")) ||
        existingAccess.role === lsnRole
      ) {
        return {
          data: this._formatAccess(existingAccess),
          response: { status: 200 },
        };
      }

      const patchResp = await this.drive._request(
        "PATCH",
        `/external_api/v1.0/items/${targetId}/accesses/${existingAccess.id}/`,
        { json: { role: lsnRole } },
      );
      return {
        data: this._formatAccess(patchResp.body),
        response: { status: 200 },
      };
    }

    const users = this._extractArray(usersResp.body);
    const matchedUser = users.find(
      (u) => u.email?.toLowerCase() === emailLower,
    );
    if (matchedUser) {
      const createResp = await this.drive._request(
        "POST",
        `/external_api/v1.0/items/${targetId}/accesses/`,
        {
          json: {
            user_id: matchedUser.id,
            role: lsnRole,
          },
        },
      );
      return {
        data: this._formatAccess(createResp.body),
        response: { status: 200 },
      };
    }

    const existingInvitation = invitations.find(
      (inv) => !inv.is_expired && inv.email?.toLowerCase() === emailLower,
    );
    if (existingInvitation) {
      if (
        (lsnRole === "reader" &&
          this._rolePriority(existingInvitation.role) >=
            this._rolePriority("editor")) ||
        existingInvitation.role === lsnRole
      ) {
        return {
          data: this._formatInvitation(existingInvitation),
          response: { status: 200 },
        };
      }

      const patchInvResp = await this.drive._request(
        "PATCH",
        `/external_api/v1.0/items/${targetId}/invitations/${existingInvitation.id}/`,
        { json: { role: lsnRole } },
      );
      return {
        data: this._formatInvitation(patchInvResp.body),
        response: { status: 200 },
      };
    }

    const createInvResp = await this.drive._request(
      "POST",
      `/external_api/v1.0/items/${targetId}/invitations/`,
      {
        json: {
          email,
          role: lsnRole,
        },
      },
    );
    return {
      data: this._formatInvitation(createInvResp.body),
      response: { status: 200 },
    };
  }

  /**
   * Update an existing permission or link configuration on an LSN item.
   * @param {object} [params] Update parameters (`fileId`, `permissionId`, `resource`).
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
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

    const targetId = await this._resolveTargetId(fileId);
    if (targetId === "root") {
      throw new Error("Access denied: cannot modify permissions on virtual LSN root");
    }

    const lsnRole = this._mapDriveRoleToLsn(resource.role || "reader");

    if (permissionId === "anyoneWithLink") {
      if (lsnRole !== "reader" && lsnRole !== "editor") {
        throw new Error(
          `Unsupported link permission role for LSN: ${resource.role}`,
        );
      }
      await this.drive._request(
        "PUT",
        `/external_api/v1.0/items/${targetId}/link-configuration/`,
        {
          json: {
            link_reach: "public",
            link_role: lsnRole,
          },
        },
      );
      return {
        data: this._formatLinkPermission(lsnRole),
        response: { status: 200 },
      };
    }

    if (permissionId.startsWith("access:")) {
      const accessId = permissionId.slice("access:".length);
      const resp = await this.drive._request(
        "PATCH",
        `/external_api/v1.0/items/${targetId}/accesses/${accessId}/`,
        { json: { role: lsnRole } },
      );
      return {
        data: this._formatAccess(resp.body),
        response: { status: 200 },
      };
    }

    if (permissionId.startsWith("inv:")) {
      const invId = permissionId.slice("inv:".length);
      const resp = await this.drive._request(
        "PATCH",
        `/external_api/v1.0/items/${targetId}/invitations/${invId}/`,
        { json: { role: lsnRole } },
      );
      return {
        data: this._formatInvitation(resp.body),
        response: { status: 200 },
      };
    }

    throw new Error(`Unknown LSN permissionId for update: ${permissionId}`);
  }

  /**
   * Revoke an access, invitation, or public link configuration on an LSN item.
   * @param {object} [params] Delete parameters (`fileId`, `permissionId`).
   * @returns {Promise<{data: object, response: {status: number}}>}
   */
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

    const targetId = await this._resolveTargetId(fileId);
    if (targetId === "root") {
      throw new Error("Access denied: cannot modify permissions on virtual LSN root");
    }

    if (permissionId === "anyoneWithLink") {
      await this.drive._request(
        "PUT",
        `/external_api/v1.0/items/${targetId}/link-configuration/`,
        {
          json: {
            link_reach: "restricted",
          },
        },
      );
    } else if (permissionId.startsWith("access:")) {
      const accessId = permissionId.slice("access:".length);
      try {
        await this.drive._request(
          "DELETE",
          `/external_api/v1.0/items/${targetId}/accesses/${accessId}/`,
          { suppressSyncError: true },
        );
      } catch (err) {
        if (err.statusCode !== 404) throw err;
      }
    } else if (permissionId.startsWith("inv:")) {
      const invId = permissionId.slice("inv:".length);
      try {
        await this.drive._request(
          "DELETE",
          `/external_api/v1.0/items/${targetId}/invitations/${invId}/`,
          { suppressSyncError: true },
        );
      } catch (err) {
        if (err.statusCode !== 404) throw err;
      }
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
