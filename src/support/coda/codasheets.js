import { newCodaSheetsHandler } from "./codasheetshandler.js";

/**
 * Handles Coda-specific sxSheets dispatches following the handleCodaDrive pattern.
 *
 * @param {Object} Auth - Auth token provider instance.
 * @param {Object} payload - Dispatch operation settings.
 * @returns {Promise<*>} Result from CodaSheets execution.
 */
export const handleCodaSheets = async (
  Auth,
  {
    subProp,
    prop = "spreadsheets",
    method,
    params: googleParams,
    resource,
    options = {},
    fileId,
  } = {}
) => {

  const handler = newCodaSheetsHandler(Auth);
  // generally the fileid will be expressed as a spreadsheetId, but we have a potential exception route passing the fileId
  fileId = fileId || googleParams.spreadsheetId
  const result = await handler.handle({ subProp, prop, method, params: {...googleParams,  fileId} });
  // because the id field in a spreadshet id spreadsheetID, and in coda, the spreadsheet base is actually the same as the file meta
  return result
}


