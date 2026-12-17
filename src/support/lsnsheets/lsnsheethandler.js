import { Proxies } from "../proxies.js";
import { newLsnSheetStore } from "./lsnsheetstore.js";
import { applySpreadsheetBatchUpdate } from "./lsnsheetbatchupdate.js";

/**
 * Handler dispatching Sheets / SpreadsheetApp operations to node-xlsx sheets
 * stored directly as .xlsx files in LSN Drive.
 */
export class LsnSheetHandler {
  constructor(Auth, store = null) {
    this.Auth = Auth;
    this.store = store || newLsnSheetStore(this.Auth);
  }

  async init() {
    if (!this.store) {
      this.store = newLsnSheetStore(this.Auth);
    }
    await this.store.ensureFiles();
  }

  async closeSession() {
    for (const fileId of this.store.cache.keys()) {
      await this.store.flush(fileId);
    }
  }

  async handle({ subProp, prop, method, params = {} } = {}) {
    await this.init();

    const handlers = {
      spreadsheets: {
        __root: {
          get: async (p) => {
            return this.store.getSpreadsheet(String(p.spreadsheetId));
          },
          create: async (p) => {
            const title =
              p.requestBody?.properties?.title || "Untitled Spreadsheet";
            const firstSheet = p.requestBody?.sheets?.[0] || null;
            const parentId = p.parentId || p.requestBody?.parents?.[0] || null;

            return this.store.createSpreadsheet(title, parentId, firstSheet);
          },
          batchUpdate: async (p) => {
            const spreadsheetId = String(p.spreadsheetId);
            const requests =
              p.requestBody?.requests || p.resource?.requests || [];
            return applySpreadsheetBatchUpdate(
              this.store,
              spreadsheetId,
              requests,
            );
          },
        },
        values: {
          get: async (p) => {
            return this.store
              .range(p.spreadsheetId)
              .get(p.range, p.majorDimension || "ROWS");
          },
          batchGet: async (p) => {
            return this.store
              .range(p.spreadsheetId)
              .batchGet(p.ranges, p.majorDimension || "ROWS");
          },
          update: async (p) => {
            const body = p.requestBody || p.resource || {};
            return this.store
              .range(p.spreadsheetId)
              .update(
                p.range,
                body.values || [],
                body.majorDimension || "ROWS",
              );
          },
          batchUpdate: async (p) => {
            const body = p.requestBody || p.resource || {};
            return this.store
              .range(p.spreadsheetId)
              .batchUpdate(body.data || [], body.majorDimension || "ROWS");
          },
          append: async (p) => {
            const body = p.requestBody || p.resource || {};
            return this.store
              .range(p.spreadsheetId)
              .append(
                p.range,
                body.values || [],
                body.majorDimension || "ROWS",
              );
          },
          clear: async (p) => {
            return this.store.range(p.spreadsheetId).clear(p.range);
          },
        },
      },
    };

    const target = subProp ? handlers[prop]?.[subProp] : handlers[prop]?.__root;
    if (!target || !target[method]) {
      throw new Error(
        `LSN Sheets API ${prop}.${subProp ? `${subProp}.` : ""}${method} not implemented`,
      );
    }

    const data = await target[method](params);
    return { data, response: { status: 200 } };
  }
}

export const newLsnSheetHandler = (...args) => {
  return Proxies.guard(new LsnSheetHandler(...args));
};