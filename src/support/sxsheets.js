import { sxRetry } from './sxretry.js';
import { getSheetsApiClient } from '../services/advsheets/shapis.js';
import { ExcelHandler } from './msgraph/excelhandler.js';
import { handleCodaSheets } from "./coda/codasheets.js";
import { newLsnSheetHandler } from "./lsnsheets/lsnsheethandler.js";

export const sxSheets = async (
  Auth,
  { subProp, prop, method, params = {}, options }
) => {
  const platform = Auth.getPlatform();

  if (platform === "lsn") {
    const handler = newLsnSheetHandler(Auth);
    if (method === "closeSession") {
      return handler.closeSession(params.spreadsheetId);
    }
    return handler.handle({ subProp, prop, method, params, options });
  }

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