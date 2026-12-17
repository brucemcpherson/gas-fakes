import { Proxies } from "../proxies.js";
import { newGristClient } from "./gristclient.js";
import { newGristDriveLinker } from "./gristdrive.js";
import { applySpreadsheetBatchUpdate } from "./gristbatchupdate.js";

/**
 * Handler dispatching `Sheets` / `SpreadsheetApp` operations to Grist
 * while resolving/linking items through LSN Drive.
 */
export class GristHandler {
  constructor(Auth, gristClient = null) {
    this.Auth = Auth;
    this.grist = gristClient || newGristClient();
    this.driveLinker = newGristDriveLinker(this.Auth, this.grist);
    this.lsnToGrist = this.driveLinker.lsnToGrist;
    this.gristToLsn = this.driveLinker.gristToLsn;
  }

  async init() {
    if (!this.grist) {
      this.grist = newGristClient();
    }
    this.driveLinker.grist = this.grist;
    this.grist.ensureConfig();
  }

  async closeSession() {
    // Stateless REST calls to Grist; no session handle to close
  }

  async handle({ subProp, prop, method, params = {} } = {}) {
    await this.init();

    const handlers = {
      spreadsheets: {
        __root: {
          get: async (p) => {
            const incomingId = String(p.spreadsheetId);
            const docId = await this.driveLinker.resolveGristDocId(incomingId, {
              autoProvision: true,
            });
            const spreadsheet = await this.grist.getSpreadsheet(docId);
            const lsnId = this.driveLinker.getLsnId(docId, incomingId);
            return {
              ...spreadsheet,
              spreadsheetId: lsnId,
              gristDocId: docId,
            };
          },
          create: async (p) => {
            const title =
              p.requestBody?.properties?.title || "Untitled Spreadsheet";
            const firstSheet = p.requestBody?.sheets?.[0] || null;
            const parentId = p.parentId || p.requestBody?.parents?.[0] || null;

            const created = await this.grist.createDocument(
              title,
              p.workspaceId,
              firstSheet,
            );

            const lsnItem = await this.driveLinker.createLsnDriveEntry(
              title,
              created.spreadsheetId,
              parentId,
            );

            if (lsnItem?.id) {
              return {
                ...created,
                spreadsheetId: lsnItem.id,
                gristDocId: created.spreadsheetId,
              };
            }

            return created;
          },
          batchUpdate: async (p) => {
            const incomingId = String(p.spreadsheetId);
            const docId = await this.driveLinker.resolveGristDocId(incomingId, {
              autoProvision: true,
            });
            const requests =
              p.requestBody?.requests || p.resource?.requests || [];
            const res = await applySpreadsheetBatchUpdate(
              this.grist,
              docId,
              requests,
            );
            const lsnId = this.driveLinker.getLsnId(docId, incomingId);
            return {
              ...res,
              spreadsheetId: lsnId,
            };
          },
        },
        values: {
          get: async (p) => {
            const docId = await this.driveLinker.resolveGristDocId(
              p.spreadsheetId,
              { autoProvision: true },
            );
            return this.grist
              .range(docId)
              .get(p.range, p.majorDimension || "ROWS");
          },
          batchGet: async (p) => {
            const docId = await this.driveLinker.resolveGristDocId(
              p.spreadsheetId,
              { autoProvision: true },
            );
            const res = await this.grist
              .range(docId)
              .batchGet(p.ranges, p.majorDimension || "ROWS");
            return {
              ...res,
              spreadsheetId: String(p.spreadsheetId),
            };
          },
          update: async (p) => {
            const docId = await this.driveLinker.resolveGristDocId(
              p.spreadsheetId,
              { autoProvision: true },
            );
            const body = p.requestBody || p.resource || {};
            return this.grist
              .range(docId)
              .update(
                p.range,
                body.values || [],
                body.majorDimension || "ROWS",
              );
          },
          batchUpdate: async (p) => {
            const docId = await this.driveLinker.resolveGristDocId(
              p.spreadsheetId,
              { autoProvision: true },
            );
            const body = p.requestBody || p.resource || {};
            const res = await this.grist
              .range(docId)
              .batchUpdate(body.data || [], body.majorDimension || "ROWS");
            return {
              ...res,
              spreadsheetId: String(p.spreadsheetId),
            };
          },
          append: async (p) => {
            const docId = await this.driveLinker.resolveGristDocId(
              p.spreadsheetId,
              { autoProvision: true },
            );
            const body = p.requestBody || p.resource || {};
            return this.grist
              .range(docId)
              .append(
                p.range,
                body.values || [],
                body.majorDimension || "ROWS",
              );
          },
          clear: async (p) => {
            const docId = await this.driveLinker.resolveGristDocId(
              p.spreadsheetId,
              { autoProvision: true },
            );
            return this.grist.range(docId).clear(p.range);
          },
        },
      },
    };

    const target = subProp ? handlers[prop]?.[subProp] : handlers[prop]?.__root;
    if (!target || !target[method]) {
      throw new Error(
        `Grist API ${prop}.${subProp ? `${subProp}.` : ""}${method} not implemented`,
      );
    }

    const data = await target[method](params);
    return { data, response: { status: 200 } };
  }
}

/**
 * Create a proxied `GristHandler` instance.
 * @param {...any} args Arguments forwarded to `new GristHandler(...)`.
 * @returns {GristHandler}
 */
export const newGristHandler = (...args) => {
  return Proxies.guard(new GristHandler(...args));
};