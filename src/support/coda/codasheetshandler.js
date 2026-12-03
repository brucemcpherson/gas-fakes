import { Proxies } from "../proxies.js";
import { newCodaAPI } from "../coda/codaapi.js";
import { handleCodaDrive } from "./codadrive.js";
import { translateToSheet } from "./codatranslator.js";
import { Utils } from "../utils.js";
import { SheetUtils } from "../sheetutils.js";



class CodaSheetsHandler {
  constructor(Auth) {
    this.Auth = Auth;
    this.coda = null;
  }

  async init() {
    const token = await this.Auth.getAccessToken();
    this.coda = newCodaAPI(token);
  }

  async getSS(params) {
    const { response, data } = await handleCodaDrive(this.Auth, {
      prop: "files",
      method: "get",
      params,
    });
    // make a drive response look like a sheet response
    return { response, data: translateToSheet(data) };
  }

  async getMedia(params) {
    const { response, data } = await handleCodaDrive(this.Auth, {
      prop: "files",
      method: "download",
      params,
    });
    return { response, data };
  }

  async getAsCsv(params) {
    const { response, data } = await this.getMedia(params);
    const text = Buffer.from(data).toString("utf-8");
    return { response, data: { text }, values: Utils.parseCsv(text) };
  }

  async handle({ subProp, prop, method, params }) {
    if (!this.coda) await this.init();

    // Map of handlers to avoid if/else mess
    const handlers = {
      spreadsheets: {
        __root: {
          get: (p) => this.getSS(p),
          create: async (p) => {
            //return await this.msExcel.createWorkbook(p.requestBody.properties.title);
          },
          batchUpdate: async (p) => {
            /*
            const replies = [];
            for (const request of (p.requestBody?.requests || [])) {
              if (request.addSheet) {
                const result = await this.msExcel.addWorksheet(p.spreadsheetId, request.addSheet.properties.title);
                replies.push({ addSheet: result });
              } else {
                // Dummy response for formatting/etc
                replies.push({});
              }
            }
            return {
              spreadsheetId: p.spreadsheetId,
              replies: replies
            };
          }
            */
          },
        },
        values: {
          get: async (params) => {
            // at this point we do have a range (but its in a1 format not a gridrange)
            const { range } = params;
            if (!range) {
              throw new Error(
                `coda API values.get: range not supplied in coda values.get for ${JSON.stringify(params)}`,
              );
            }
            // if its the whole sheet then we wont have a gridRange
            const gridRange = range.includes ("!") ? SheetUtils.fromRange(range) : null

            // TODO - we could transition to using codas table getters here probably - but for now we'll settle for a via csv conversion
            let { response, values } = await this.getAsCsv(params);
            if (gridRange) {
              values = values.slice(gridRange.startRowIndex, gridRange.endRowIndex).map((row) => row.slice(gridRange.startColumnIndex, gridRange.endColumnIndex))
            }
            return { response, data: { values } };
          },
          //update: (p) =>
          //this.msExcel.updateValues(
          //p.spreadsheetId,
          //p.range,
          //p.requestBody.values,
          //),
          //batchUpdate: (p) =>
          //this.msExcel.batchUpdateValues(p.spreadsheetId, p.requestBody.data),
        },
      },
    };

    const propHandler = handlers[prop];
    if (!propHandler) {
      throw new Error(`coda API property ${prop} not implemented`);
    }

    const target = subProp ? propHandler[subProp] : propHandler.__root;
    if (!target || !target[method]) {
      throw new Error(
        `coda API ${prop}.${subProp ? subProp + "." : ""}${method} not implemented`,
      );
    }

    const result = await target[method](params);
    return result;
  }
}

/**
 * Creates a guarded CodaSheetsHandler instance protected by Proxies.
 *
 * @param {...*} args - Arguments passed directly to the CodaSheetsHandler constructor.
 * @returns {Object} Proxied CodaSheetsHandler instance.
 */
export const newCodaSheetsHandler = (Auth, ...args) => {
  return Proxies.guard(new CodaSheetsHandler(Auth, ...args));
};
