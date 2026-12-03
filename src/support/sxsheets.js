/**
 * Unified cross-platform entry point for Spreadsheet / Table operations.
 * Routes requests based on platform context (`coda`, `msgraph`, or `google`).
 *
 * @param {Object} Auth - Auth token/client provider instance.
 * @param {Object} payload - Dispatch operation settings.
 * @param {string} [payload.subProp] - Nested resource accessor property.
 * @param {string} payload.prop - Target property or resource collection.
 * @param {string} payload.method - Function name to execute.
 * @param {Object} [payload.params] - Method execution arguments.
 * @param {Object} [payload.options] - Optional execution configuration options.
 * @returns {Promise<*>} Result payload from the target handler.
 */
import { sxRetry } from './sxretry.js';
import { getSheetsApiClient } from '../services/advsheets/shapis.js';
import { ExcelHandler } from './msgraph/excelhandler.js';
import { handleCodaSheets } from "./coda/codasheets.js";

export const sxSheets = async (
  Auth,
  { subProp, prop, method, params = {}, options }
) => {
  const platform = Auth.getPlatform();

  if (platform === "msgraph") {
    const handler = new ExcelHandler(Auth);
    if (method === "closeSession") {
      return handler.closeSession(params.spreadsheetId);
    }
    return handler.handle({ subProp, prop, method, params, options });
  }

  if (platform === "coda") {
    return handleCodaSheets(Auth, { subProp, prop, method, params, options });
  }

  const apiClient = getSheetsApiClient();
  const tag = `sxSheets for ${prop}.${method}`;

  return sxRetry(Auth, tag, async () => {
    const callish = subProp ? apiClient[prop][subProp] : apiClient[prop];
    return callish[method](params, options);
  });
};