import { Proxies } from "../proxies.js";
import { getGristEnv, fetchGristWithDiagnostics } from "./gristauth.js";
import { nextDefaultSheetName } from "./gristhelpers.js";
import { newGristRange } from "./gristrange.js";

/**
 * Grist REST API client.
 */
export class GristClient {
  constructor(config = null) {
    this.config = config;
    this.defaultWorkspaceId = null;
  }

  ensureConfig() {
    if (!this.config) {
      this.config = getGristEnv();
    }
    if (!this.defaultWorkspaceId && this.config.workspaceId) {
      this.defaultWorkspaceId = this.config.workspaceId;
    }
    return this.config;
  }

  range(docId) {
    return newGristRange(this, docId);
  }

  async _request(method, path, options = {}) {
    const cfg = this.ensureConfig();
    const url = path.startsWith("http") ? path : `${cfg.baseUrl}${path}`;
    const fetchOptions = {
      method: method.toUpperCase(),
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    };

    if (fetchOptions.json !== undefined) {
      fetchOptions.body = JSON.stringify(fetchOptions.json);
      delete fetchOptions.json;
    }

    const res = await fetchGristWithDiagnostics(
      `Grist ${method.toUpperCase()} ${path}`,
      url,
      fetchOptions,
    );

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(
        `Grist API error (${res.status}) on ${method.toUpperCase()} ${path}: ${errorText}`,
      );
    }

    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  async resolveWorkspaceId(explicitWorkspaceId) {
    if (explicitWorkspaceId) return explicitWorkspaceId;
    this.ensureConfig();
    if (this.defaultWorkspaceId) return this.defaultWorkspaceId;

    const orgs = await this._request("GET", "/api/orgs");
    const orgId =
      Array.isArray(orgs) && orgs.length > 0 ? orgs[0].id : "current";
    const workspaces = await this._request(
      "GET",
      `/api/orgs/${orgId}/workspaces`,
    );

    if (!Array.isArray(workspaces) || workspaces.length === 0) {
      throw new Error("No Grist workspace found for configured GRIST_API_KEY");
    }

    this.defaultWorkspaceId = workspaces[0].id;
    return this.defaultWorkspaceId;
  }

  async createDocument(title, workspaceId, sheetConfig = null) {
    const wsId = await this.resolveWorkspaceId(workspaceId);
    const docTitle = title || "Untitled Spreadsheet";
    const docId = await this._request("POST", `/api/workspaces/${wsId}/docs`, {
      json: { name: docTitle },
    });

    const resolvedDocId = String(docId);

    if (sheetConfig?.properties?.title) {
      const requestedTitle = sheetConfig.properties.title;
      const colCount =
        sheetConfig?.properties?.gridProperties?.columnCount || 10;
      const columns = Array.from({ length: colCount }, (_, idx) => ({
        id: `Col${idx + 1}`,
        fields: { label: `Col${idx + 1}`, type: "Any" },
      }));

      const tablesResp = await this._request(
        "GET",
        `/api/docs/${resolvedDocId}/tables`,
      );
      const existingTables = Array.isArray(tablesResp?.tables)
        ? tablesResp.tables
        : [];

      if (!existingTables.some((t) => t.id === requestedTitle)) {
        await this._request("POST", `/api/docs/${resolvedDocId}/tables`, {
          json: {
            tables: [
              {
                id: requestedTitle,
                columns,
              },
            ],
          },
        });
      }
    }

    return this.getSpreadsheet(resolvedDocId, docTitle);
  }

  async getSpreadsheet(docId, fallbackTitle = null) {
    const [docMeta, tablesResp] = await Promise.all([
      this._request("GET", `/api/docs/${docId}`),
      this._request("GET", `/api/docs/${docId}/tables`),
    ]);

    const tables = Array.isArray(tablesResp?.tables) ? tablesResp.tables : [];
    return {
      spreadsheetId: String(docId),
      properties: {
        title: docMeta?.name || fallbackTitle || String(docId),
      },
      sheets: tables.map((t, index) => ({
        properties: {
          sheetId: index,
          title: t.id,
          index,
          gridProperties: {
            rowCount: 1000,
            columnCount: Array.isArray(t.columns) ? t.columns.length : 26,
          },
        },
      })),
    };
  }
}

/**
 * Create a proxied `GristClient` instance.
 * @param {...any} args Arguments forwarded to `new GristClient(...)`.
 * @returns {GristClient}
 */
export const newGristClient = (...args) => {
  return Proxies.guard(new GristClient(...args));
};