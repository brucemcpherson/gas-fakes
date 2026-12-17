# LSN Spreadsheet Grist Progress

This service allows scripts to create, access, and modify Google Sheets files. See also the guide to storing data in spreadsheets.

**Overall Progress:** 54/1771 completed (3%) · 0 unimplementable · 177 untested · 9 in progress · 1531 not started

Scanned source files (`src/support/grist`): `src/support/grist/gristauth.js`, `src/support/grist/gristbatchupdate.js`, `src/support/grist/gristclient.js`, `src/support/grist/gristdrive.js`, `src/support/grist/gristhelpers.js`, `src/support/grist/gristrange.js`, `src/support/grist/handlegrist.js`, `src/services/spreadsheetapp/fakespreadsheetapp.js`, `src/services/spreadsheetapp/fakespreadsheet.js`, `src/services/spreadsheetapp/fakesheet.js`, `src/support/sheetutils.js`, `src/support/proxies.js`, `src/services/common/fakeuser.js`

---

## Class: [SpreadsheetApp](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app)

Access and create Google Sheets files. This class is the parent class for the Spreadsheet service.

**Class Progress:** 6/32 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [flush](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#flush) |  | `` | untested | [FakeSpreadsheetApp.flush](../src/services/spreadsheetapp/fakespreadsheetapp.js#L227) |
| [create(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#create(String)) | Creates a new spreadsheet with the given name. | `Spreadsheet` | untested | [FakeSpreadsheetApp.create](../src/services/spreadsheetapp/fakespreadsheetapp.js#L260) |
| [create(String,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#create(String,Integer,Integer)) |  | `` | untested | [FakeSpreadsheetApp.create](../src/services/spreadsheetapp/fakespreadsheetapp.js#L260) |
| [enableAllDataSourcesExecution()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#enableAllDataSourcesExecution()) | Turns data execution on for all types of data sources. | `` | untested | [FakeSpreadsheetApp.enableAllDataSourcesExecution](../src/services/spreadsheetapp/fakespreadsheetapp.js#L209) |
| [enableBigQueryExecution()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#enableBigQueryExecution()) | Turns data execution on for BigQuery data sources. | `` | untested | [FakeSpreadsheetApp.enableBigQueryExecution](../src/services/spreadsheetapp/fakespreadsheetapp.js#L158) |
| [enableLookerExecution()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#enableLookerExecution()) | Turns data execution on for Looker data sources. | `` | untested | [FakeSpreadsheetApp.enableLookerExecution](../src/services/spreadsheetapp/fakespreadsheetapp.js#L218) |
| [flush()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#flush()) | Applies all pending Spreadsheet changes. | `` | untested | [FakeSpreadsheetApp.flush](../src/services/spreadsheetapp/fakespreadsheetapp.js#L227) |
| [getActive()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getActive()) | Returns the currently active spreadsheet, or null if there is none. | `Spreadsheet` | not started |  |
| [getActiveRange()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getActiveRange()) | Returns the selected range in the active sheet, or null if there is no active range. If multiple ranges are selected this method returns only the last selected range. | `Range` | untested | [FakeSpreadsheetApp.getActiveRange](../src/services/spreadsheetapp/fakespreadsheetapp.js#L167) |
| [getActiveRangeList()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getActiveRangeList()) | Returns the list of active ranges in the active sheet or null if there are no ranges selected. The active range containing the current highlighted cell is placed last in the list. | `RangeList\|null` | not started |  |
| [getActiveSheet()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getActiveSheet()) | Gets the active sheet in a spreadsheet. | `Sheet` | completed | [FakeSpreadsheetApp.getActiveSheet](../src/services/spreadsheetapp/fakespreadsheetapp.js#L139) |
| [getActiveSpreadsheet()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getActiveSpreadsheet()) | Returns the currently active spreadsheet, or null if there is none. | `Spreadsheet` | completed | [FakeSpreadsheetApp.getActiveSpreadsheet](../src/services/spreadsheetapp/fakespreadsheetapp.js#L121) |
| [getCurrentCell()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getCurrentCell()) | Returns the current (highlighted) cell that is selected in one of the active ranges in the active sheet or null if there is no current cell. | `Range\|null` | untested | [FakeSpreadsheetApp.getCurrentCell](../src/services/spreadsheetapp/fakespreadsheetapp.js#L194) |
| [getSelection()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getSelection()) | Returns the current Selection in the spreadsheet. | `Selection` | not started |  |
| [getUi()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#getUi()) | Returns an instance of the spreadsheet's user-interface environment that allows the script to add features like menus, dialogs, and sidebars. A script can only interact with the UI for the current instance of an open spreadsheet, and only if the script is bound to the spreadsheet. For more information, see the guides to menus and dialogs and sidebars. | `Ui` | untested | [FakeSpreadsheetApp.getUi](../src/services/spreadsheetapp/fakespreadsheetapp.js#L99) |
| [newCellImage()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newCellImage()) | Creates a builder for a CellImage. | `CellImageBuilder` | untested | [FakeSpreadsheetApp.newCellImage](../src/services/spreadsheetapp/fakespreadsheetapp.js#L311) |
| [newColor()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newColor()) | Creates a builder for a Color. | `ColorBuilder` | untested | [FakeSpreadsheetApp.newColor](../src/services/spreadsheetapp/fakespreadsheetapp.js#L320) |
| [newConditionalFormatRule()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newConditionalFormatRule()) | Creates a builder for a conditional formatting rule. | `ConditionalFormatRuleBuilder` | untested | [FakeSpreadsheetApp.newConditionalFormatRule](../src/services/spreadsheetapp/fakespreadsheetapp.js#L329) |
| [newDataSourceSpec()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newDataSourceSpec()) | Creates a builder for a DataSourceSpec. | `DataSourceSpecBuilder` | untested | [FakeSpreadsheetApp.newDataSourceSpec](../src/services/spreadsheetapp/fakespreadsheetapp.js#L372) |
| [newDataValidation()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newDataValidation()) | Creates a builder for a data validation rule. | `DataValidationBuilder` | untested | [FakeSpreadsheetApp.newDataValidation](../src/services/spreadsheetapp/fakespreadsheetapp.js#L347) |
| [newFilterCriteria()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newFilterCriteria()) | Creates a builder for a FilterCriteria. | `FilterCriteriaBuilder` | untested | [FakeSpreadsheetApp.newFilterCriteria](../src/services/spreadsheetapp/fakespreadsheetapp.js#L364) |
| [newRichTextValue()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newRichTextValue()) | Creates a builder for a Rich Text value. | `RichTextValueBuilder` | untested | [FakeSpreadsheetApp.newRichTextValue](../src/services/spreadsheetapp/fakespreadsheetapp.js#L356) |
| [newTextStyle()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#newTextStyle()) | Creates a builder for a text style. | `TextStyleBuilder` | untested | [FakeSpreadsheetApp.newTextStyle](../src/services/spreadsheetapp/fakespreadsheetapp.js#L338) |
| [open(File)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#open(File)) | Opens the spreadsheet that corresponds to the given File object. | `Spreadsheet` | untested | [FakeSpreadsheetApp.open](../src/services/spreadsheetapp/fakespreadsheetapp.js#L112) |
| [openById(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#openById(String)) | Opens the spreadsheet with the given ID. A spreadsheet ID can be extracted from its URL. For example, the spreadsheet ID in the URL https://docs.google.com/spreadsheets/d/abc1234567/edit#gid=0 is "abc1234567". | `Spreadsheet` | completed | [FakeSpreadsheetApp.openById](../src/services/spreadsheetapp/fakespreadsheetapp.js#L243) |
| [openByUrl(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#openByUrl(String)) | Opens the spreadsheet with the given URL. Throws a scripting exception if the URL doesn't exist or the user doesn't have permission to access it. | `Spreadsheet` | untested | [FakeSpreadsheetApp.openByUrl](../src/services/spreadsheetapp/fakespreadsheetapp.js#L298) |
| [setActiveRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#setActiveRange(Range)) | Sets the specified range as the active range, with the top left cell in the range as the current cell. | `Range` | untested | [FakeSpreadsheetApp.setActiveRange](../src/services/spreadsheetapp/fakespreadsheetapp.js#L173) |
| [setActiveRangeList(RangeList)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#setActiveRangeList(RangeList)) | Sets the specified list of ranges as the active ranges. The last range in the list is set as the active range. | `RangeList` | untested | [FakeSpreadsheetApp.setActiveRangeList](../src/services/spreadsheetapp/fakespreadsheetapp.js#L182) |
| [setActiveSheet(Sheet)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#setActiveSheet(Sheet)) | Sets the active sheet in a spreadsheet. The Google Sheets UI displays the chosen sheet unless the sheet belongs to a different spreadsheet. | `Sheet` | completed | [FakeSpreadsheetApp.setActiveSheet](../src/services/spreadsheetapp/fakespreadsheetapp.js#L145) |
| [setActiveSheet(Sheet,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#setActiveSheet(Sheet,Boolean)) |  | `` | completed | [FakeSpreadsheetApp.setActiveSheet](../src/services/spreadsheetapp/fakespreadsheetapp.js#L145) |
| [setActiveSpreadsheet(Spreadsheet)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#setActiveSpreadsheet(Spreadsheet)) | Sets the active spreadsheet. | `` | completed | [FakeSpreadsheetApp.setActiveSpreadsheet](../src/services/spreadsheetapp/fakespreadsheetapp.js#L134) |
| [setCurrentCell(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app#setCurrentCell(Range)) | Sets the specified cell as the current cell. | `Range` | untested | [FakeSpreadsheetApp.setCurrentCell](../src/services/spreadsheetapp/fakespreadsheetapp.js#L200) |

## Class: [CellImageBuilder](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder)

Builder for CellImage. This builder creates the image value needed to add an image to a cell.

**Class Progress:** 0/8 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#build()) | Creates the image value type needed to add an image to a cell. The image value is built from the image properties added to the builder, such as the source URL. | `CellImage` | not started |  |
| [getAltTextDescription()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#getAltTextDescription()) | Returns the alt text description for this image. | `String` | not started |  |
| [getAltTextTitle()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#getAltTextTitle()) | Returns the alt text title for this image. | `String` | not started |  |
| [getContentUrl()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#getContentUrl()) | Returns a Google-hosted URL to the image. This URL is tagged with the account of the requester, so anyone with the URL effectively accesses the image as the original requester. Access to the image might be lost if the spreadsheet's sharing settings change. The returned URL expires after a short period of time. | `String` | not started |  |
| [setAltTextDescription(String)](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#setAltTextDescription(String)) | Sets the alt-text description for this image. | `CellImage` | not started |  |
| [setAltTextTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#setAltTextTitle(String)) | Sets the alt text title for this image. | `CellImage` | not started |  |
| [setSourceUrl(String)](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#setSourceUrl(String)) | Sets the image source URL. | `CellImageBuilder` | not started |  |
| [toBuilder()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image-builder#toBuilder()) | Creates a cell image builder based on the current image properties. Use setSourceUrl(url) to set the source URL of the new image. Then you can add it to a cell using Range.setValue(value) or Range.setValues(values). | `CellImageBuilder` | not started |  |

## Class: [BooleanCondition](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition)

Access boolean conditions in ConditionalFormatRules. Each conditional format rule may contain a single boolean condition. The boolean condition itself contains a boolean criteria (with values) and formatting settings. The criteria is evaluated against the content of a cell resulting in either a true or false value. If the criteria evaluates to true, the condition's formatting settings are applied to the cell.

**Class Progress:** 0/8 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getBackgroundObject()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getBackgroundObject()) | Gets the background color for this boolean condition. Returns null if not set. | `Color\|null` | not started |  |
| [getBold()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getBold()) | Returns true if this boolean condition bolds the text and returns false if this boolean condition removes bolding from the text. Returns null if bolding is unaffected. | `Boolean\|null` | not started |  |
| [getCriteriaType()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getCriteriaType()) | Gets the rule's criteria type as defined in the BooleanCriteria enum. To get the arguments for the criteria, use getCriteriaValues(). To use these values to create or modify a conditional formatting rule, see ConditionalFormatRuleBuilder.withCriteria(criteria, args). | `BooleanCriteria` | not started |  |
| [getCriteriaValues()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getCriteriaValues()) | Gets an array of arguments for the rule's criteria. To get the criteria type, use getCriteriaType(). To use these values to create or modify a conditional formatting rule, see ConditionalFormatRuleBuilder.withCriteria(criteria, args). | `Object[]` | not started |  |
| [getFontColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getFontColorObject()) | Gets the font color for this boolean condition. Returns null if not set. | `Color\|null` | not started |  |
| [getItalic()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getItalic()) | Returns true if this boolean condition italicises the text and returns false if this boolean condition removes italics from the text. Returns null if italics are unaffected. | `Boolean\|null` | not started |  |
| [getStrikethrough()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getStrikethrough()) | Returns true if this boolean condition strikes through the text and returns false if this boolean condition removes strikethrough from the text. Returns null if strikethrough is unaffected. | `Boolean\|null` | not started |  |
| [getUnderline()](https://developers.google.com/apps-script/reference/spreadsheet/boolean-condition#getUnderline()) | Returns true if this boolean condition underlines the text and returns false if this boolean condition removes underlining from the text. Returns null if underlining is unaffected. | `Boolean\|null` | not started |  |

## Class: [Banding](https://developers.google.com/apps-script/reference/spreadsheet/banding)

Access and modify bandings, the color patterns applied to rows or columns of a range. Each banding consists of a range and a set of colors for rows, columns, headers, and footers.

**Class Progress:** 0/28 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copyTo(Range)](https://developers.google.com/apps-script/reference/spreadsheet/banding#copyTo(Range)) | Copies this banding to another range. | `Banding` | not started |  |
| [getFirstColumnColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getFirstColumnColorObject()) | Returns the first alternating column color in the banding, or null if no color is set. | `Color\|null` | not started |  |
| [getFirstRowColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getFirstRowColorObject()) | Returns the first alternating row color, or null if no color is set. | `Color\|null` | not started |  |
| [getFooterColumnColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getFooterColumnColorObject()) | Returns the color of the last column in the banding, or null if no color is set. | `Color\|null` | not started |  |
| [getFooterRowColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getFooterRowColorObject()) | Returns the last row color in the banding, or null if no color is set. | `Color\|null` | not started |  |
| [getHeaderColumnColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getHeaderColumnColorObject()) | Returns the color of the first column in the banding, or null if no color is set. | `Color\|null` | not started |  |
| [getHeaderRowColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getHeaderRowColorObject()) | Returns the color of the header row or null if no color is set. | `Color\|null` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getRange()) | Returns the range for this banding. | `Range` | not started |  |
| [getSecondColumnColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getSecondColumnColorObject()) | Returns the second alternating column color in the banding, or null if no color is set. | `Color\|null` | not started |  |
| [getSecondRowColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/banding#getSecondRowColorObject()) | Returns the second alternating row color, or null if no color is set. | `Color\|null` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/banding#remove()) | Removes this banding. | `` | not started |  |
| [setFirstColumnColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFirstColumnColor(String)) | Sets the first column color that is alternating. | `Banding` | not started |  |
| [setFirstColumnColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFirstColumnColorObject(Color)) | Sets the first alternating column color in the banding. | `Banding` | not started |  |
| [setFirstRowColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFirstRowColor(String)) | Sets the first row color that is alternating. | `Banding` | not started |  |
| [setFirstRowColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFirstRowColorObject(Color)) | Sets the first alternating row color in the banding. | `Banding` | not started |  |
| [setFooterColumnColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFooterColumnColor(String)) | Sets the color of the last column. | `Banding` | not started |  |
| [setFooterColumnColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFooterColumnColorObject(Color)) | Sets the color of the last column in the banding. | `Banding` | not started |  |
| [setFooterRowColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFooterRowColor(String)) | Sets the color of the last row. | `Banding` | not started |  |
| [setFooterRowColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setFooterRowColorObject(Color)) | Sets the color of the footer row in the banding. | `Banding` | not started |  |
| [setHeaderColumnColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setHeaderColumnColor(String)) | Sets the color of the header column. | `Banding` | not started |  |
| [setHeaderColumnColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setHeaderColumnColorObject(Color)) | Sets the color of the header column. | `Banding` | not started |  |
| [setHeaderRowColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setHeaderRowColor(String)) | Sets the color of the header row. | `Banding` | not started |  |
| [setHeaderRowColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setHeaderRowColorObject(Color)) | Sets the color of the header row. | `Banding` | not started |  |
| [setRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setRange(Range)) | Sets the range for this banding. | `Banding` | not started |  |
| [setSecondColumnColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setSecondColumnColor(String)) | Sets the second column color that is alternating. | `Banding` | not started |  |
| [setSecondColumnColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setSecondColumnColorObject(Color)) | Sets the second alternating column color in the banding. | `Banding` | not started |  |
| [setSecondRowColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setSecondRowColor(String)) | Sets the second row color that is alternating. | `Banding` | not started |  |
| [setSecondRowColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/banding#setSecondRowColorObject(Color)) | Sets the second alternating color in the banding. | `Banding` | not started |  |

## Class: [ColorBuilder](https://developers.google.com/apps-script/reference/spreadsheet/color-builder)

The builder for ColorBuilder. To create a new builder, use SpreadsheetApp.newColor().

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [asRgbColor()](https://developers.google.com/apps-script/reference/spreadsheet/color-builder#asRgbColor()) | Converts this color to an RgbColor. | `RgbColor` | not started |  |
| [asThemeColor()](https://developers.google.com/apps-script/reference/spreadsheet/color-builder#asThemeColor()) | Converts this color to a ThemeColor. | `ThemeColor` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/color-builder#build()) | Creates a color object from the settings supplied to the builder. | `Color` | not started |  |
| [getColorType()](https://developers.google.com/apps-script/reference/spreadsheet/color-builder#getColorType()) | Get the type of this color. | `ColorType` | not started |  |
| [setRgbColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/color-builder#setRgbColor(String)) | Sets as RGB color. | `ColorBuilder` | not started |  |
| [setThemeColor(ThemeColorType)](https://developers.google.com/apps-script/reference/spreadsheet/color-builder#setThemeColor(ThemeColorType)) | Sets as theme color. | `ColorBuilder` | not started |  |

## Class: [Color](https://developers.google.com/apps-script/reference/spreadsheet/color)

A representation for a color.

**Class Progress:** 0/3 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [asRgbColor()](https://developers.google.com/apps-script/reference/spreadsheet/color#asRgbColor()) | Converts this color to an RgbColor. | `RgbColor` | not started |  |
| [asThemeColor()](https://developers.google.com/apps-script/reference/spreadsheet/color#asThemeColor()) | Converts this color to a ThemeColor. | `ThemeColor` | not started |  |
| [getColorType()](https://developers.google.com/apps-script/reference/spreadsheet/color#getColorType()) | Get the type of this color. | `ColorType` | not started |  |

## Class: [CellImage](https://developers.google.com/apps-script/reference/spreadsheet/cell-image)

Represents an image value in a cell. To add an image to a cell, you must create a new image value for the image using SpreadsheetApp.newCellImage() and CellImageBuilder. Then you can use Range.setValue(value) or Range.setValues(values) to add the image value to the cell.

**Class Progress:** 0/4 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getAltTextDescription()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image#getAltTextDescription()) | Returns the alt text description for this image. | `String` | not started |  |
| [getAltTextTitle()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image#getAltTextTitle()) | Returns the alt text title for this image. | `String` | not started |  |
| [getContentUrl()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image#getContentUrl()) | Returns a Google-hosted URL to the image. This URL is tagged with the account of the requester, so anyone with the URL effectively accesses the image as the original requester. Access to the image might be lost if the spreadsheet's sharing settings change. The returned URL expires after a short period of time. | `String` | not started |  |
| [toBuilder()](https://developers.google.com/apps-script/reference/spreadsheet/cell-image#toBuilder()) | Creates a cell image builder based on the current image properties. Use CellImageBuilder.setSourceUrl(url) to set the source URL of the new image. Then you can add it to a cell using Range.setValue(value) or Range.setValues(values). | `CellImageBuilder` | not started |  |

## Class: [BigQueryDataSourceSpec](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec)

Access the existing BigQuery data source specification. To create a new data source specification, use SpreadsheetApp.newDataSourceSpec().

**Class Progress:** 0/8 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#copy()) | Creates a DataSourceSpecBuilder based on this data source's settings. | `DataSourceSpecBuilder` | not started |  |
| [getDatasetId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getDatasetId()) | Gets the BigQuery dataset ID. | `String` | not started |  |
| [getParameters()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getParameters()) | Gets the parameters of the data source. | `DataSourceParameter[]` | not started |  |
| [getProjectId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getProjectId()) | Gets the billing project ID. | `String` | not started |  |
| [getRawQuery()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getRawQuery()) | Gets the raw query string. | `String` | not started |  |
| [getTableId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getTableId()) | Gets the BigQuery table ID. | `String` | not started |  |
| [getTableProjectId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getTableProjectId()) | Gets the BigQuery project ID for the table. | `String` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec#getType()) | Gets the type of the data source. | `DataSourceType` | not started |  |

## Class: [ConditionalFormatRuleBuilder](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder)

Builder for conditional format rules.

**Class Progress:** 0/47 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#build()) | Constructs a conditional format rule from the settings applied to the builder. | `ConditionalFormatRule` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#copy()) | Returns a rule builder preset with this rule's settings. | `ConditionalFormatRuleBuilder` | not started |  |
| [getBooleanCondition()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#getBooleanCondition()) | Retrieves the rule's BooleanCondition information if this rule uses boolean condition criteria. Otherwise returns null. Boolean conditions contain formatting settings such as font weight, font color, and background color. | `BooleanCondition\|null` | not started |  |
| [getGradientCondition()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#getGradientCondition()) | Retrieves the rule's GradientCondition information, if this rule uses gradient condition criteria. Otherwise returns null. | `GradientCondition\|null` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#getRanges()) | Retrieves the ranges to which this conditional format rule is applied. | `Range[]` | not started |  |
| [setBackground(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setBackground(String)) | Sets the background color for the conditional format rule's format. Passing in null removes the background color format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setBackgroundObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setBackgroundObject(Color)) | Sets the background color for the conditional format rule's format. Passing in null removes the background color format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setBold(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setBold(Boolean)) | Sets text bolding for the conditional format rule's format. If bold is true, the rule bolds text if the condition is met; if false, the rule removes any existing bolding if the condition is met. Passing in null removes the bold format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setFontColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setFontColor(String)) | Sets the font color for the conditional format rule's format. Passing in null removes the font color format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setFontColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setFontColorObject(Color)) | Sets the font color for the conditional format rule's format. Passing in null removes the font color format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setGradientMaxpoint(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMaxpoint(String)) | Clears the conditional format rule's gradient maxpoint value, and instead uses the maximum value in the rule's ranges. Also sets the gradient's maxpoint color to the input color. | `ConditionalFormatRuleBuilder` | not started |  |
| [setGradientMaxpointObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMaxpointObject(Color)) | Clears the conditional format rule's gradient maxpoint value, and instead uses the maximum value in the rule's ranges. Also sets the gradient's maxpoint color to the input color. | `ConditionalFormatRuleBuilder` | not started |  |
| [setGradientMaxpointObjectWithValue(Color,InterpolationType,String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMaxpointObjectWithValue(Color,InterpolationType,String)) |  | `` | not started |  |
| [setGradientMaxpointWithValue(String,InterpolationType,String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMaxpointWithValue(String,InterpolationType,String)) |  | `` | not started |  |
| [setGradientMidpointObjectWithValue(Color,InterpolationType,String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMidpointObjectWithValue(Color,InterpolationType,String)) |  | `` | not started |  |
| [setGradientMidpointWithValue(String,InterpolationType,String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMidpointWithValue(String,InterpolationType,String)) |  | `` | not started |  |
| [setGradientMinpoint(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMinpoint(String)) | Clears the conditional format rule's gradient minpoint value, and instead uses the minimum value in the rule's ranges. Also sets the gradient's minpoint color to the input color. | `ConditionalFormatRuleBuilder` | not started |  |
| [setGradientMinpointObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMinpointObject(Color)) | Clears the conditional format rule's gradient minpoint value, and instead uses the minimum value in the rule's ranges. Also sets the gradient's minpoint color to the input color. | `ConditionalFormatRuleBuilder` | not started |  |
| [setGradientMinpointObjectWithValue(Color,InterpolationType,String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMinpointObjectWithValue(Color,InterpolationType,String)) |  | `` | not started |  |
| [setGradientMinpointWithValue(String,InterpolationType,String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setGradientMinpointWithValue(String,InterpolationType,String)) |  | `` | not started |  |
| [setItalic(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setItalic(Boolean)) | Sets text italics for the conditional format rule's format. If italic is true, the rule italicises text if the condition is met; if false, the rule removes any existing italicization if the condition is met. Passing in null removes the italic format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setRanges(Range)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setRanges(Range)) | Sets one or more ranges to which this conditional format rule is applied. This operation replaces any existing ranges. Setting an empty array clears any existing ranges. A rule must have at least one range. | `ConditionalFormatRuleBuilder` | not started |  |
| [setStrikethrough(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setStrikethrough(Boolean)) | Sets text strikethrough for the conditional format rule's format. If strikethrough is true, the rule strikesthrough text if the condition is met; if false, the rule removes any existing strikethrough formatting if the condition is met. Passing in null removes the strikethrough format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [setUnderline(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#setUnderline(Boolean)) | Sets text underlining for the conditional format rule's format. If underline is true, the rule underlines text if the condition is met; if false, the rule removes any existing underlines if the condition is met. Passing in null removes the underline format setting from the rule. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenCellEmpty()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenCellEmpty()) | Sets the conditional format rule to trigger when the cell is empty. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenCellNotEmpty()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenCellNotEmpty()) | Sets the conditional format rule to trigger when the cell is not empty. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenDateAfter(Date)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenDateAfter(Date)) | Sets the conditional format rule to trigger when a date is after the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenDateAfter(RelativeDate)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenDateAfter(RelativeDate)) | Sets the conditional format rule to trigger when a date is after the given relative date. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenDateBefore(Date)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenDateBefore(Date)) | Sets the conditional format rule to trigger when a date is before the given date. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenDateBefore(RelativeDate)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenDateBefore(RelativeDate)) | Sets the conditional format rule to trigger when a date is before the given relative date. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenDateEqualTo(Date)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenDateEqualTo(Date)) | Sets the conditional format rule to trigger when a date is equal to the given date. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenDateEqualTo(RelativeDate)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenDateEqualTo(RelativeDate)) | Sets the conditional format rule to trigger when a date is equal to the given relative date. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenFormulaSatisfied(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenFormulaSatisfied(String)) | Sets the conditional format rule to trigger when that the given formula evaluates to true. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenNumberBetween(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberBetween(Number,Number)) |  | `` | not started |  |
| [whenNumberEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberEqualTo(Number)) | Sets the conditional format rule to trigger when a number is equal to the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenNumberGreaterThan(Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberGreaterThan(Number)) | Sets the conditional format rule to trigger when a number is greater than the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenNumberGreaterThanOrEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberGreaterThanOrEqualTo(Number)) | Sets the conditional format rule to trigger when a number is greater than or equal to the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenNumberLessThan(Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberLessThan(Number)) | Sets the conditional conditional format rule to trigger when a number less than the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenNumberLessThanOrEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberLessThanOrEqualTo(Number)) | Sets the conditional format rule to trigger when a number less than or equal to the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenNumberNotBetween(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberNotBetween(Number,Number)) |  | `` | not started |  |
| [whenNumberNotEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenNumberNotEqualTo(Number)) | Sets the conditional format rule to trigger when a number is not equal to the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenTextContains(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenTextContains(String)) | Sets the conditional format rule to trigger when that the input contains the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenTextDoesNotContain(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenTextDoesNotContain(String)) | Sets the conditional format rule to trigger when that the input does not contain the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenTextEndsWith(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenTextEndsWith(String)) | Sets the conditional format rule to trigger when that the input ends with the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenTextEqualTo(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenTextEqualTo(String)) | Sets the conditional format rule to trigger when that the input is equal to the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [whenTextStartsWith(String)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#whenTextStartsWith(String)) | Sets the conditional format rule to trigger when that the input starts with the given value. | `ConditionalFormatRuleBuilder` | not started |  |
| [withCriteria(BooleanCriteria,Object)](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule-builder#withCriteria(BooleanCriteria,Object)) |  | `` | not started |  |

## Class: [BigQueryDataSourceSpecBuilder](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder)

The builder for BigQueryDataSourceSpecBuilder.

**Class Progress:** 0/17 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#build()) | Builds a data source specification from the settings in this builder. Must use as...() to specify a data source type before building. | `DataSourceSpec` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#copy()) | Creates a DataSourceSpecBuilder based on this data source's settings. | `DataSourceSpecBuilder` | not started |  |
| [getDatasetId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getDatasetId()) | Gets the BigQuery dataset ID. | `String` | not started |  |
| [getParameters()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getParameters()) | Gets the parameters of the data source. | `DataSourceParameter[]` | not started |  |
| [getProjectId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getProjectId()) | Gets the billing project ID. | `String` | not started |  |
| [getRawQuery()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getRawQuery()) | Gets the raw query string. | `String` | not started |  |
| [getTableId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getTableId()) | Gets the BigQuery table ID. | `String` | not started |  |
| [getTableProjectId()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getTableProjectId()) | Gets the BigQuery project ID for the table. | `String` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#getType()) | Gets the type of the data source. | `DataSourceType` | not started |  |
| [removeAllParameters()](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#removeAllParameters()) | Removes all the parameters. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [removeParameter(String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#removeParameter(String)) | Removes the specified parameter. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [setDatasetId(String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#setDatasetId(String)) | Sets the BigQuery dataset ID. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [setParameterFromCell(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#setParameterFromCell(String,String)) |  | `` | not started |  |
| [setProjectId(String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#setProjectId(String)) | Sets the billing BigQuery project ID. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [setRawQuery(String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#setRawQuery(String)) | Sets the raw query string. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [setTableId(String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#setTableId(String)) | Sets the BigQuery table ID. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [setTableProjectId(String)](https://developers.google.com/apps-script/reference/spreadsheet/big-query-data-source-spec-builder#setTableProjectId(String)) | Sets the BigQuery project ID for the table. | `BigQueryDataSourceSpecBuilder` | not started |  |

## Class: [ContainerInfo](https://developers.google.com/apps-script/reference/spreadsheet/container-info)

Access the chart's position within a sheet. Can be updated using the EmbeddedChart.modify() function.

**Class Progress:** 0/4 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getAnchorColumn()](https://developers.google.com/apps-script/reference/spreadsheet/container-info#getAnchorColumn()) | The chart's left side is anchored in this column. | `Integer` | not started |  |
| [getAnchorRow()](https://developers.google.com/apps-script/reference/spreadsheet/container-info#getAnchorRow()) | The chart's top side is anchored in this row. | `Integer` | not started |  |
| [getOffsetX()](https://developers.google.com/apps-script/reference/spreadsheet/container-info#getOffsetX()) | The chart's upper left hand corner is offset from the anchor column by this many pixels. | `Integer` | not started |  |
| [getOffsetY()](https://developers.google.com/apps-script/reference/spreadsheet/container-info#getOffsetY()) | The chart's upper left hand corner is offset from the anchor row by this many pixels. | `Integer` | not started |  |

## Class: [LookerDataSourceSpec](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec)

A DataSourceSpec which is used to access specifically the existing Looker data source specifications. To create a new data source specification, use SpreadsheetApp.newDataSourceSpec().

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec#copy()) | Creates a DataSourceSpecBuilder based on this data source's settings. | `DataSourceSpecBuilder` | not started |  |
| [getExploreName()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec#getExploreName()) | Gets the name of the Looker explore in the model. | `String` | not started |  |
| [getInstanceUrl()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec#getInstanceUrl()) | Gets the URL of the Looker instance. | `String` | not started |  |
| [getModelName()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec#getModelName()) | Gets the name of the Looker model in the instance. | `String` | not started |  |
| [getParameters()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec#getParameters()) | Gets the parameters of the data source. | `DataSourceParameter[]` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec#getType()) | Gets the type of the data source. | `DataSourceType` | not started |  |

## Class: [ConditionalFormatRule](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule)

Access conditional formatting rules. To create a new rule, use SpreadsheetApp.newConditionalFormatRule() and ConditionalFormatRuleBuilder. You can use Sheet.setConditionalFormatRules(rules) to set the rules for a given sheet.

**Class Progress:** 0/4 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule#copy()) | Returns a rule builder preset with this rule's settings. | `ConditionalFormatRuleBuilder` | not started |  |
| [getBooleanCondition()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule#getBooleanCondition()) | Retrieves the rule's BooleanCondition information if this rule uses boolean condition criteria. Otherwise returns null. Boolean conditions contain formatting settings such as font weight, font color, and background color. | `BooleanCondition\|null` | not started |  |
| [getGradientCondition()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule#getGradientCondition()) | Retrieves the rule's GradientCondition information, if this rule uses gradient condition criteria. Otherwise returns null. | `GradientCondition\|null` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/conditional-format-rule#getRanges()) | Retrieves the ranges to which this conditional format rule is applied. | `Range[]` | not started |  |

## Class: [DataExecutionStatus](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status)

The data execution status.

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getErrorCode()](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status#getErrorCode()) | Gets the error code of the data execution. | `DataExecutionErrorCode` | not started |  |
| [getErrorMessage()](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status#getErrorMessage()) | Gets the error message of the data execution. The message may be empty. | `String` | not started |  |
| [getExecutionState()](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status#getExecutionState()) | Gets the state of the data execution. | `DataExecutionState` | not started |  |
| [getLastExecutionTime()](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status#getLastExecutionTime()) | Gets the time the last data execution completed regardless of the execution state. | `Date\|null` | not started |  |
| [getLastRefreshedTime()](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status#getLastRefreshedTime()) | Gets the time the data last successfully refreshed. | `Date\|null` | not started |  |
| [isTruncated()](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-status#isTruncated()) | Returns true if the data from last successful execution is truncated, or false otherwise. | `Boolean` | not started |  |

## Class: [DataSource](https://developers.google.com/apps-script/reference/spreadsheet/data-source)

Access and modify existing data source. To create a data source table with new data source, see DataSourceTable.

**Class Progress:** 0/13 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [cancelAllLinkedDataSourceObjectRefreshes()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#cancelAllLinkedDataSourceObjectRefreshes()) | Cancels all currently running refreshes of data source objects linked to this data source. | `` | not started |  |
| [createCalculatedColumn(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source#createCalculatedColumn(String,String)) |  | `` | not started |  |
| [createDataSourcePivotTableOnNewSheet()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#createDataSourcePivotTableOnNewSheet()) | Creates a data source pivot table from this data source in the first cell of a new sheet. As a side effect, makes the new sheet the active sheet. | `DataSourcePivotTable` | not started |  |
| [createDataSourceTableOnNewSheet()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#createDataSourceTableOnNewSheet()) | Creates a data source table from this data source in the first cell of a new sheet. As a side effect, makes the new sheet the active sheet. | `DataSourceTable` | not started |  |
| [getCalculatedColumnByName(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source#getCalculatedColumnByName(String)) | Returns the calculated column in the data source that matches the column name. | `DataSourceColumn\|null` | not started |  |
| [getCalculatedColumns()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#getCalculatedColumns()) | Returns all the calculated columns in the data source. | `DataSourceColumn[]` | not started |  |
| [getColumns()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#getColumns()) | Returns all the columns in the data source. | `DataSourceColumn[]` | not started |  |
| [getDataSourceSheets()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#getDataSourceSheets()) | Returns the data source sheets associated with this data source. | `DataSourceSheet[]` | not started |  |
| [getSpec()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#getSpec()) | Gets the data source specification. | `DataSourceSpec` | not started |  |
| [refreshAllLinkedDataSourceObjects()](https://developers.google.com/apps-script/reference/spreadsheet/data-source#refreshAllLinkedDataSourceObjects()) | Refreshes all data source objects linked to the data source. | `` | not started |  |
| [updateSpec(DataSourceSpec)](https://developers.google.com/apps-script/reference/spreadsheet/data-source#updateSpec(DataSourceSpec)) | Updates the data source specification and refreshes the data source objects linked with this data source with the new specification. | `DataSource` | not started |  |
| [updateSpec(DataSourceSpec,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/data-source#updateSpec(DataSourceSpec,Boolean)) |  | `` | not started |  |
| [waitForAllDataExecutionsCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source#waitForAllDataExecutionsCompletion(Integer)) | Waits until all the current executions of the linked data source objects complete, timing out after the provided number of seconds. Throws an exception if the executions are not completed when timing out, but does not cancel the data executions. | `` | not started |  |

## Class: [DataSourceChart](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart)

Access and modify an existing data source chart.

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [cancelDataRefresh()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart#cancelDataRefresh()) | Cancels the data refresh associated with this object if it's currently running. | `DataSourceChart` | not started |  |
| [forceRefreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart#forceRefreshData()) | Refreshes the data of this object regardless of the current state. See refreshData() for more details. If you want to cancel a currently running refresh of this object, see cancelDataRefresh(). | `DataSourceChart` | not started |  |
| [getDataSource()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart#getDataSource()) | Gets the data source the object is linked to. | `DataSource` | not started |  |
| [getStatus()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart#getStatus()) | Gets the data execution status of the object. | `DataExecutionStatus` | not started |  |
| [refreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart#refreshData()) | Refreshes the data of the object. | `DataSourceChart` | not started |  |
| [waitForCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-chart#waitForCompletion(Integer)) | Waits until the current execution completes, timing out after the provided number of seconds. Throws an exception if the execution is not completed when timing out, but does not cancel the data execution. | `DataExecutionStatus` | not started |  |

## Class: [LookerDataSourceSpecBuilder](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder)

The builder for LookerDataSourceSpecBuilder.

**Class Progress:** 0/13 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#build()) | Builds a data source specification from the settings in this builder. Must use as...() to specify a data source type before building. | `DataSourceSpec` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#copy()) | Creates a DataSourceSpecBuilder based on this data source's settings. | `DataSourceSpecBuilder` | not started |  |
| [getExploreName()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#getExploreName()) | Gets the name of the Looker explore in the model. | `String` | not started |  |
| [getInstanceUrl()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#getInstanceUrl()) | Gets the URL of the Looker instance. | `String` | not started |  |
| [getModelName()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#getModelName()) | Gets the name of the Looker model in the instance. | `String` | not started |  |
| [getParameters()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#getParameters()) | Gets the parameters of the data source. | `DataSourceParameter[]` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#getType()) | Gets the type of the data source. | `DataSourceType` | not started |  |
| [removeAllParameters()](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#removeAllParameters()) | Removes all the parameters. | `LookerDataSourceSpecBuilder` | not started |  |
| [removeParameter(String)](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#removeParameter(String)) | Removes the specified parameter. | `LookerDataSourceSpecBuilder` | not started |  |
| [setExploreName(String)](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#setExploreName(String)) | Sets the explore name in the Looker model. | `LookerDataSourceSpecBuilder` | not started |  |
| [setInstanceUrl(String)](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#setInstanceUrl(String)) | Sets the instance URL for Looker. | `LookerDataSourceSpecBuilder` | not started |  |
| [setModelName(String)](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#setModelName(String)) | Sets the Looker model name in the Looker instance. | `LookerDataSourceSpecBuilder` | not started |  |
| [setParameterFromCell(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/looker-data-source-spec-builder#setParameterFromCell(String,String)) |  | `` | not started |  |

## Class: [DataSourceParameter](https://developers.google.com/apps-script/reference/spreadsheet/data-source-parameter)

Access existing data source parameters.

**Class Progress:** 0/3 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getName()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-parameter#getName()) | Gets the parameter name. | `String` | not started |  |
| [getSourceCell()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-parameter#getSourceCell()) | Gets the source cell the parameter is valued based on, or null if the parameter type is not DataSourceParameterType.CELL. | `String\|null` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-parameter#getType()) | Gets the parameter type. | `DataSourceParameterType` | not started |  |

## Class: [DataSourceRefreshSchedule](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule)

Access and modify an existing refresh schedule. To get all refresh schedules, see Spreadsheet.getDataSourceRefreshSchedules().

**Class Progress:** 0/4 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getFrequency()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule#getFrequency()) | Gets the refresh schedule frequency, which specifies how often and when to refresh. | `DataSourceRefreshScheduleFrequency` | not started |  |
| [getScope()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule#getScope()) | Gets the scope of this refresh schedule. | `DataSourceRefreshScope` | not started |  |
| [getTimeIntervalOfNextRun()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule#getTimeIntervalOfNextRun()) | Gets the time window of the next run of this refresh schedule. Only applies if this refresh schedule is enabled. | `TimeInterval` | not started |  |
| [isEnabled()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule#isEnabled()) | Determines whether this refresh schedule is enabled. | `Boolean` | not started |  |

## Class: [DataSourceFormula](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula)

Access and modify existing data source formulas. To create a new data source formula, use Range.setFormula(formula).

**Class Progress:** 0/10 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [cancelDataRefresh()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#cancelDataRefresh()) | Cancels the data refresh associated with this object if it's currently running. | `DataSourceFormula` | not started |  |
| [forceRefreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#forceRefreshData()) | Refreshes the data of this object regardless of the current state. See refreshData() for more details. If you want to cancel a currently running refresh of this object, see cancelDataRefresh(). | `DataSourceFormula` | not started |  |
| [getAnchorCell()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#getAnchorCell()) | Returns the Range representing the cell where this data source formula is anchored. | `Range` | not started |  |
| [getDataSource()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#getDataSource()) | Gets the data source the object is linked to. | `DataSource` | not started |  |
| [getDisplayValue()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#getDisplayValue()) | Returns the display value of the data source formula. | `String` | not started |  |
| [getFormula()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#getFormula()) | Returns the formula for this data source formula. | `String` | not started |  |
| [getStatus()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#getStatus()) | Gets the data execution status of the object. | `DataExecutionStatus` | not started |  |
| [refreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#refreshData()) | Refreshes the data of the object. | `DataSourceFormula` | not started |  |
| [setFormula(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#setFormula(String)) | Updates the formula. | `DataSourceFormula` | not started |  |
| [waitForCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-formula#waitForCompletion(Integer)) | Waits until the current execution completes, timing out after the provided number of seconds. Throws an exception if the execution is not completed when timing out, but does not cancel the data execution. | `DataExecutionStatus` | not started |  |

## Class: [DataSourceColumn](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column)

Access and modify a data source column.

**Class Progress:** 0/8 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDataSource()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#getDataSource()) | Gets the data source associated with the data source column. | `DataSource` | not started |  |
| [getFormula()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#getFormula()) | Gets the formula for the data source column. Returns an empty string if the data source column is not a calculated column. | `String` | not started |  |
| [getName()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#getName()) | Gets the name for the data source column. | `String` | not started |  |
| [hasArrayDependency()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#hasArrayDependency()) | Returns whether the column has an array dependency. | `Boolean` | not started |  |
| [isCalculatedColumn()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#isCalculatedColumn()) | Returns whether the column is a calculated column. | `Boolean` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#remove()) | Removes the data source column. | `` | not started |  |
| [setFormula(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#setFormula(String)) | Sets the formula for the data source column. | `DataSourceColumn` | not started |  |
| [setName(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-column#setName(String)) | Sets the name of the data source column. | `DataSourceColumn` | not started |  |

## Class: [DataSourceRefreshScheduleFrequency](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule-frequency)

Access a refresh schedule's frequency, which specifies how often and when to refresh.

**Class Progress:** 0/4 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDaysOfTheMonth()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule-frequency#getDaysOfTheMonth()) | Gets the days of the month as numbers (1-28) on which to refresh the data source. Only applies if frequency type is monthly. | `Integer[]` | not started |  |
| [getDaysOfTheWeek()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule-frequency#getDaysOfTheWeek()) | Gets the days of the week on which to refresh the data source. Only applies if the frequency type is weekly. | `Weekday[]` | not started |  |
| [getFrequencyType()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule-frequency#getFrequencyType()) | Gets the frequency type. | `FrequencyType` | not started |  |
| [getStartHour()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-schedule-frequency#getStartHour()) | Gets the start hour (as a number 0-23) of the time interval during which the refresh schedule runs. For example, if the start hour is 13 and the time interval's duration is 4 hours, then the data source is refreshed between 1 p.m. and 5 p.m. The hour is in the timezone of the spreadsheet. | `Integer` | not started |  |

## Class: [DataSourceSheetFilter](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet-filter)

Access and modify an existing data source sheet filter. To create a new data source sheet filter, use DataSourceSheet.addFilter(columnName, filterCriteria).

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet-filter#getDataSourceColumn()) | Returns the data source column this filter applies to. | `DataSourceColumn` | not started |  |
| [getDataSourceSheet()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet-filter#getDataSourceSheet()) | Returns the DataSourceSheet that this filter belongs to. | `DataSourceSheet` | not started |  |
| [getFilterCriteria()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet-filter#getFilterCriteria()) | Returns the filter criteria for this filter. | `FilterCriteria` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet-filter#remove()) | Removes this filter from the data source object. | `` | not started |  |
| [setFilterCriteria(FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet-filter#setFilterCriteria(FilterCriteria)) | Sets the filter criteria for this filter. | `DataSourceSheetFilter` | not started |  |

## Class: [DataSourceSheet](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet)

Access and modify existing data source sheet. To create a new data source sheet, use Spreadsheet.insertDataSourceSheet(spec).

**Class Progress:** 0/21 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addFilter(String,FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#addFilter(String,FilterCriteria)) |  | `` | not started |  |
| [asSheet()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#asSheet()) | Returns the data source sheet as a regular sheet object. | `Sheet` | not started |  |
| [autoResizeColumn(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#autoResizeColumn(String)) | Auto resizes the width of the specified column. | `DataSourceSheet` | not started |  |
| [autoResizeColumns(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#autoResizeColumns(String)) | Auto resizes the width of the specified columns. | `DataSourceSheet` | not started |  |
| [cancelDataRefresh()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#cancelDataRefresh()) | Cancels the data refresh associated with this object if it's currently running. | `DataSourceSheet` | not started |  |
| [forceRefreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#forceRefreshData()) | Refreshes the data of this object regardless of the current state. See refreshData() for more details. If you want to cancel a currently running refresh of this object, see cancelDataRefresh(). | `DataSourceSheet` | not started |  |
| [getColumnWidth(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getColumnWidth(String)) | Returns the width of the specified column. | `Integer\|null` | not started |  |
| [getDataSource()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getDataSource()) | Gets the data source the object is linked to. | `DataSource` | not started |  |
| [getFilters()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getFilters()) | Returns all filters applied to the data source sheet. | `DataSourceSheetFilter[]` | not started |  |
| [getSheetValues(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getSheetValues(String)) | Returns all the values for the data source sheet for the provided column name. | `Object[]` | not started |  |
| [getSheetValues(String,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getSheetValues(String,Integer,Integer)) |  | `` | not started |  |
| [getSortSpecs()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getSortSpecs()) | Gets all the sort specs in the data source sheet. | `SortSpec[]` | not started |  |
| [getStatus()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#getStatus()) | Gets the data execution status of the object. | `DataExecutionStatus` | not started |  |
| [refreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#refreshData()) | Refreshes the data of the object. | `DataSourceSheet` | not started |  |
| [removeFilters(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#removeFilters(String)) | Removes all filters applied to the data source sheet column. | `DataSourceSheet` | not started |  |
| [removeSortSpec(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#removeSortSpec(String)) | Removes the sort spec on a column in the data source sheet. | `DataSourceSheet` | not started |  |
| [setColumnWidth(String,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#setColumnWidth(String,Integer)) |  | `` | not started |  |
| [setColumnWidths(String,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#setColumnWidths(String,Integer)) |  | `` | not started |  |
| [setSortSpec(String,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#setSortSpec(String,Boolean)) |  | `` | not started |  |
| [setSortSpec(String,SortOrder)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#setSortSpec(String,SortOrder)) |  | `` | not started |  |
| [waitForCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-sheet#waitForCompletion(Integer)) | Waits until the current execution completes, timing out after the provided number of seconds. Throws an exception if the execution is not completed when timing out, but does not cancel the data execution. | `DataExecutionStatus` | not started |  |

## Class: [DataSourcePivotTable](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table)

Access and modify existing data source pivot table. To create a new data source pivot table, use Range.createDataSourcePivotTable(dataSource).

**Class Progress:** 0/12 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addColumnGroup(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#addColumnGroup(String)) | Adds a new pivot column group based on the specified data source column. | `PivotGroup` | not started |  |
| [addFilter(String,FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#addFilter(String,FilterCriteria)) |  | `` | not started |  |
| [addPivotValue(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#addPivotValue(String)) | Adds a new pivot value based on the specified data source column without any summarize function. For Looker measures only. | `PivotValue` | not started |  |
| [addPivotValue(String,PivotTableSummarizeFunction)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#addPivotValue(String,PivotTableSummarizeFunction)) |  | `` | not started |  |
| [addRowGroup(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#addRowGroup(String)) | Adds a new pivot row group based on the specified data source column. | `PivotGroup` | not started |  |
| [asPivotTable()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#asPivotTable()) | Returns the data source pivot table as a regular pivot table object. | `PivotTable` | not started |  |
| [cancelDataRefresh()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#cancelDataRefresh()) | Cancels the data refresh associated with this object if it's currently running. | `DataSourcePivotTable` | not started |  |
| [forceRefreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#forceRefreshData()) | Refreshes the data of this object regardless of the current state. See refreshData() for more details. If you want to cancel a currently running refresh of this object, see cancelDataRefresh(). | `DataSourcePivotTable` | not started |  |
| [getDataSource()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#getDataSource()) | Gets the data source the object is linked to. | `DataSource` | not started |  |
| [getStatus()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#getStatus()) | Gets the data execution status of the object. | `DataExecutionStatus` | not started |  |
| [refreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#refreshData()) | Refreshes the data of the object. | `DataSourcePivotTable` | not started |  |
| [waitForCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-pivot-table#waitForCompletion(Integer)) | Waits until the current execution completes, timing out after the provided number of seconds. Throws an exception if the execution is not completed when timing out, but does not cancel the data execution. | `DataExecutionStatus` | not started |  |

## Class: [DataSourceSpec](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec)

Access the general settings of an existing data source spec. To access data source spec for certain type, use as...() method. To create a new data source spec, use SpreadsheetApp.newDataSourceSpec().

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [asBigQuery()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec#asBigQuery()) | Gets the spec for BigQuery data source. | `BigQueryDataSourceSpec` | not started |  |
| [asLooker()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec#asLooker()) | Gets the spec for Looker data source. | `LookerDataSourceSpec` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec#copy()) | Creates a DataSourceSpecBuilder based on this data source's settings. | `DataSourceSpecBuilder` | not started |  |
| [getParameters()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec#getParameters()) | Gets the parameters of the data source. | `DataSourceParameter[]` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec#getType()) | Gets the type of the data source. | `DataSourceType` | not started |  |

## Class: [DataSourceTable](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table)

Access and modify existing data source table. To create a new data source table on a new sheet, use Spreadsheet.insertSheetWithDataSourceTable(spec).

**Class Progress:** 0/20 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addColumns(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#addColumns(String)) | Adds columns to the data source table. | `DataSourceTable` | not started |  |
| [addFilter(String,FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#addFilter(String,FilterCriteria)) |  | `` | not started |  |
| [addSortSpec(String,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#addSortSpec(String,Boolean)) |  | `` | not started |  |
| [addSortSpec(String,SortOrder)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#addSortSpec(String,SortOrder)) |  | `` | not started |  |
| [cancelDataRefresh()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#cancelDataRefresh()) | Cancels the data refresh associated with this object if it's currently running. | `DataSourceTable` | not started |  |
| [forceRefreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#forceRefreshData()) | Refreshes the data of this object regardless of the current state. See refreshData() for more details. If you want to cancel a currently running refresh of this object, see cancelDataRefresh(). | `DataSourceTable` | not started |  |
| [getColumns()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getColumns()) | Gets all the data source columns added to the data source table. | `DataSourceTableColumn[]` | not started |  |
| [getDataSource()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getDataSource()) | Gets the data source the object is linked to. | `DataSource` | not started |  |
| [getFilters()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getFilters()) | Returns all filters applied to the data source table. | `DataSourceTableFilter[]` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getRange()) | Gets the Range this data source table spans. | `Range` | not started |  |
| [getRowLimit()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getRowLimit()) | Returns the row limit for the data source table. | `Integer\|null` | not started |  |
| [getSortSpecs()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getSortSpecs()) | Gets all the sort specs in the data source table. | `SortSpec[]` | not started |  |
| [getStatus()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#getStatus()) | Gets the data execution status of the object. | `DataExecutionStatus` | not started |  |
| [isSyncingAllColumns()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#isSyncingAllColumns()) | Returns whether the data source table is syncing all columns in the associated data source. | `Boolean` | not started |  |
| [refreshData()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#refreshData()) | Refreshes the data of the object. | `DataSourceTable` | not started |  |
| [removeAllColumns()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#removeAllColumns()) | Removes all the columns in the data source table. | `DataSourceTable` | not started |  |
| [removeAllSortSpecs()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#removeAllSortSpecs()) | Removes all the sort specs in the data source table. | `DataSourceTable` | not started |  |
| [setRowLimit(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#setRowLimit(Integer)) | Updates the row limit for the data source table. If the provided row limit is null, then updates the data source table to use the default max row limit as in Google Sheets UI. | `DataSourceTable` | not started |  |
| [syncAllColumns()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#syncAllColumns()) | Sync all current and future columns in the associated data source to the data source table. | `DataSourceTable` | not started |  |
| [waitForCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table#waitForCompletion(Integer)) | Waits until the current execution completes, timing out after the provided number of seconds. Throws an exception if the execution is not completed when timing out, but does not cancel the data execution. | `DataExecutionStatus` | not started |  |

## Class: [DataSourceTableColumn](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-column)

Access and modify an existing column in a DataSourceTable. To add columns to a data source table, use DataSourceTable.addColumns(columnNames).

**Class Progress:** 0/2 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-column#getDataSourceColumn()) | Gets the data source column. | `DataSourceColumn` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-column#remove()) | Removes the column from the DataSourceTable. | `` | not started |  |

## Class: [DataSourceTableFilter](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-filter)

Access and modify an existing data source table filter. To create a new data source table filter, use DataSourceTable.addFilter(columnName, filterCriteria).

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-filter#getDataSourceColumn()) | Returns the data source column this filter applies to. | `DataSourceColumn` | not started |  |
| [getDataSourceTable()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-filter#getDataSourceTable()) | Returns the DataSourceTable that this filter belongs to. | `DataSourceTable` | not started |  |
| [getFilterCriteria()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-filter#getFilterCriteria()) | Returns the filter criteria for this filter. | `FilterCriteria` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-filter#remove()) | Removes this filter from the data source object. | `` | not started |  |
| [setFilterCriteria(FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-table-filter#setFilterCriteria(FilterCriteria)) | Sets the filter criteria for this filter. | `DataSourceTableFilter` | not started |  |

## Class: [DataValidation](https://developers.google.com/apps-script/reference/spreadsheet/data-validation)

Access data validation rules. To create a new rule, use SpreadsheetApp.newDataValidation() and DataValidationBuilder. You can use Range.setDataValidation(rule) to set the validation rule for a range.

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation#copy()) | Creates a builder for a data validation rule based on this rule's settings. | `DataValidationBuilder` | not started |  |
| [getAllowInvalid()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation#getAllowInvalid()) | Returns true if the rule shows a warning when input fails data validation, or false if it rejects the input entirely. The default for new data validation rules is true. | `Boolean` | not started |  |
| [getCriteriaType()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation#getCriteriaType()) | Gets the rule's criteria type as defined in the DataValidationCriteria enum. To get the arguments for the criteria, use getCriteriaValues(). To use these values to create or modify a data validation rule, see DataValidationBuilder.withCriteria(criteria, args). | `DataValidationCriteria` | not started |  |
| [getCriteriaValues()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation#getCriteriaValues()) | Gets an array of arguments for the rule's criteria. To get the criteria type, use getCriteriaType(). To use these values to create or modify a data validation rule, see DataValidationBuilder.withCriteria(criteria, args). | `Object[]` | not started |  |
| [getHelpText()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation#getHelpText()) | Gets the rule's help text, or null if no help text is set. | `String` | not started |  |

## Class: [DateTimeGroupingRule](https://developers.google.com/apps-script/reference/spreadsheet/date-time-grouping-rule)

Access an existing date-time grouping rule.

**Class Progress:** 0/1 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getRuleType()](https://developers.google.com/apps-script/reference/spreadsheet/date-time-grouping-rule#getRuleType()) | Gets the type of the date-time grouping rule. | `DateTimeGroupingRuleType` | not started |  |

## Class: [DataSourceSpecBuilder](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder)

The builder for DataSourceSpec. To create a specification for certain type, use as...() method. To create a new builder, use SpreadsheetApp.newDataSourceSpec(). To use the specification, see DataSourceTable.

**Class Progress:** 0/9 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [asBigQuery()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#asBigQuery()) | Gets the builder for BigQuery data source. | `BigQueryDataSourceSpecBuilder` | not started |  |
| [asLooker()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#asLooker()) | Gets the builder for Looker data source. | `LookerDataSourceSpecBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#build()) | Builds a data source specification from the settings in this builder. Must use as...() to specify a data source type before building. | `DataSourceSpec` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#copy()) | Creates a DataSourceSpecBuilder based on this data source's settings. | `DataSourceSpecBuilder` | not started |  |
| [getParameters()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#getParameters()) | Gets the parameters of the data source. | `DataSourceParameter[]` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#getType()) | Gets the type of the data source. | `DataSourceType` | not started |  |
| [removeAllParameters()](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#removeAllParameters()) | Removes all the parameters. | `DataSourceSpecBuilder` | not started |  |
| [removeParameter(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#removeParameter(String)) | Removes the specified parameter. | `DataSourceSpecBuilder` | not started |  |
| [setParameterFromCell(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/data-source-spec-builder#setParameterFromCell(String,String)) |  | `` | not started |  |

## Class: [DataValidationBuilder](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder)

Builder for data validation rules.

**Class Progress:** 0/38 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#build()) | Constructs a data validation rule from the settings applied to the builder. | `DataValidation` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#copy()) | Creates a builder for a data validation rule based on this rule's settings. | `DataValidationBuilder` | not started |  |
| [getAllowInvalid()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#getAllowInvalid()) | Returns true if the rule shows a warning when input fails data validation, or false if it rejects the input entirely. The default for new data validation rules is true. | `Boolean` | not started |  |
| [getCriteriaType()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#getCriteriaType()) | Gets the rule's criteria type as defined in the DataValidationCriteria enum. To get the arguments for the criteria, use getCriteriaValues(). To use these values to create or modify a data validation rule, see withCriteria(criteria, args). | `DataValidationCriteria` | not started |  |
| [getCriteriaValues()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#getCriteriaValues()) | Gets an array of arguments for the rule's criteria. To get the criteria type, use getCriteriaType(). To use these values to create or modify a data validation rule, see withCriteria(criteria, args). | `Object[]` | not started |  |
| [getHelpText()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#getHelpText()) | Gets the rule's help text, or null if no help text is set. | `String` | not started |  |
| [requireCheckbox()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireCheckbox()) | Sets the data validation rule to require that the input is a boolean value; this value is rendered as a checkbox. | `DataValidationBuilder` | not started |  |
| [requireCheckbox(Object)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireCheckbox(Object)) | Sets the data validation rule to require that the input is the specified value or blank. When the input matches the specified value the cell is rendered as a checked checkbox. When the input is blank the cell is rendered as an unchecked checkbox. | `DataValidationBuilder` | not started |  |
| [requireCheckbox(Object,Object)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireCheckbox(Object,Object)) |  | `` | not started |  |
| [requireDate()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDate()) | Sets the data validation rule to require a date. | `DataValidationBuilder` | not started |  |
| [requireDateAfter(Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateAfter(Date)) | Sets the data validation rule to require a date after the given value. The time fields of the Date object are ignored; only the day, month, and year fields are used. | `DataValidationBuilder` | not started |  |
| [requireDateBefore(Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateBefore(Date)) | Sets the data validation rule to require a date before the given value. The time fields of the Date object are ignored; only the day, month, and year fields are used. | `DataValidationBuilder` | not started |  |
| [requireDateBetween(Date,Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateBetween(Date,Date)) |  | `` | not started |  |
| [requireDateEqualTo(Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateEqualTo(Date)) | Sets the data validation rule to require a date equal to the given value. The time fields of the Date object are ignored; only the day, month, and year fields are used. | `DataValidationBuilder` | not started |  |
| [requireDateNotBetween(Date,Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateNotBetween(Date,Date)) |  | `` | not started |  |
| [requireDateOnOrAfter(Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateOnOrAfter(Date)) | Sets the data validation rule to require a date on or after the given value. The time fields of the Date object are ignored; only the day, month, and year fields are used. | `DataValidationBuilder` | not started |  |
| [requireDateOnOrBefore(Date)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireDateOnOrBefore(Date)) | Sets the data validation rule to require a date on or before the given value. The time fields of the Date object are ignored; only the day, month, and year fields are used. | `DataValidationBuilder` | not started |  |
| [requireFormulaSatisfied(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireFormulaSatisfied(String)) | Sets the data validation rule to require that the given formula evaluates to true. | `DataValidationBuilder` | not started |  |
| [requireNumberBetween(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberBetween(Number,Number)) |  | `` | not started |  |
| [requireNumberEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberEqualTo(Number)) | Sets the data validation rule to require a number equal to the given value. | `DataValidationBuilder` | not started |  |
| [requireNumberGreaterThan(Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberGreaterThan(Number)) | Sets the data validation rule to require a number greater than the given value. | `DataValidationBuilder` | not started |  |
| [requireNumberGreaterThanOrEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberGreaterThanOrEqualTo(Number)) | Sets the data validation rule to require a number greater than or equal to the given value. | `DataValidationBuilder` | not started |  |
| [requireNumberLessThan(Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberLessThan(Number)) | Sets the data validation rule to require a number less than the given value. | `DataValidationBuilder` | not started |  |
| [requireNumberLessThanOrEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberLessThanOrEqualTo(Number)) | Sets the data validation rule to require a number less than or equal to the given value. | `DataValidationBuilder` | not started |  |
| [requireNumberNotBetween(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberNotBetween(Number,Number)) |  | `` | not started |  |
| [requireNumberNotEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireNumberNotEqualTo(Number)) | Sets the data validation rule to require a number not equal to the given value. | `DataValidationBuilder` | not started |  |
| [requireTextContains(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireTextContains(String)) | Sets the data validation rule to require that the input contains the given value. | `DataValidationBuilder` | not started |  |
| [requireTextDoesNotContain(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireTextDoesNotContain(String)) | Sets the data validation rule to require that the input does not contain the given value. | `DataValidationBuilder` | not started |  |
| [requireTextEqualTo(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireTextEqualTo(String)) | Sets the data validation rule to require that the input is equal to the given value. | `DataValidationBuilder` | not started |  |
| [requireTextIsEmail()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireTextIsEmail()) | Sets the data validation rule to require that the input is in the form of an email address. | `DataValidationBuilder` | not started |  |
| [requireTextIsUrl()](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireTextIsUrl()) | Sets the data validation rule to require that the input is in the form of a URL. | `DataValidationBuilder` | not started |  |
| [requireValueInList(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireValueInList(String)) | Sets the data validation rule to require that the input is equal to one of the given values. | `DataValidationBuilder` | not started |  |
| [requireValueInList(String,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireValueInList(String,Boolean)) |  | `` | not started |  |
| [requireValueInRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireValueInRange(Range)) | Sets the data validation rule to require that the input is equal to a value in the given range. | `DataValidationBuilder` | not started |  |
| [requireValueInRange(Range,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#requireValueInRange(Range,Boolean)) |  | `` | not started |  |
| [setAllowInvalid(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#setAllowInvalid(Boolean)) | Sets whether to show a warning when input fails data validation or whether to reject the input entirely. The default for new data validation rules is true. | `DataValidationBuilder` | not started |  |
| [setHelpText(String)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#setHelpText(String)) | Sets the help text that appears when the user hovers over the cell on which data validation is set. | `DataValidationBuilder` | not started |  |
| [withCriteria(DataValidationCriteria,Object)](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-builder#withCriteria(DataValidationCriteria,Object)) |  | `` | not started |  |

## Class: [DeveloperMetadataFinder](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder)

Search for developer metadata in a spreadsheet. To create new developer metadata finder use Range.createDeveloperMetadataFinder(), Sheet.createDeveloperMetadataFinder(), or Spreadsheet.createDeveloperMetadataFinder().

**Class Progress:** 0/7 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [find()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#find()) | Executes this search and returns the matching metadata. | `DeveloperMetadata[]` | not started |  |
| [onIntersectingLocations()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#onIntersectingLocations()) | Configures the search to consider intersecting locations that have metadata. This option is only valid for range-scoped searches. | `DeveloperMetadataFinder` | not started |  |
| [withId(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#withId(Integer)) | Limits this search to consider only metadata that match the specified ID. | `DeveloperMetadataFinder` | not started |  |
| [withKey(String)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#withKey(String)) | Limits this search to consider only metadata that match the specified key. | `DeveloperMetadataFinder` | not started |  |
| [withLocationType(DeveloperMetadataLocationType)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#withLocationType(DeveloperMetadataLocationType)) | Limits this search to consider only metadata that match the specified location type. | `DeveloperMetadataFinder` | not started |  |
| [withValue(String)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#withValue(String)) | Limits this search to consider only metadata that match the specified value. | `DeveloperMetadataFinder` | not started |  |
| [withVisibility(DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-finder#withVisibility(DeveloperMetadataVisibility)) | Limits this search to consider only metadata that match the specified visibility. | `DeveloperMetadataFinder` | not started |  |

## Class: [Drawing](https://developers.google.com/apps-script/reference/spreadsheet/drawing)

Represents a drawing over a sheet in a spreadsheet.

**Class Progress:** 0/12 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getContainerInfo()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#getContainerInfo()) | Gets information about where the drawing is positioned in the sheet. | `ContainerInfo` | not started |  |
| [getHeight()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#getHeight()) | Returns the actual height of this drawing in pixels. | `Integer` | not started |  |
| [getOnAction()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#getOnAction()) | Returns the name of the macro attached to this drawing. | `String\|null` | not started |  |
| [getSheet()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#getSheet()) | Returns the sheet this drawing appears on. | `Sheet` | not started |  |
| [getWidth()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#getWidth()) | Returns the actual width of this drawing in pixels. | `Integer` | not started |  |
| [getZIndex()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#getZIndex()) | Returns the z-index of this drawing. | `Number` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/drawing#remove()) | Deletes this drawing from the spreadsheet. Any further operation on the drawing results in a script error. | `` | not started |  |
| [setHeight(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/drawing#setHeight(Integer)) | Sets the actual height of this drawing in pixels. | `Drawing` | not started |  |
| [setOnAction(String)](https://developers.google.com/apps-script/reference/spreadsheet/drawing#setOnAction(String)) | Assigns a macro function to this drawing. | `Drawing` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/drawing#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setWidth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/drawing#setWidth(Integer)) | Sets the actual width of this drawing in pixels. | `Drawing` | not started |  |
| [setZIndex(Number)](https://developers.google.com/apps-script/reference/spreadsheet/drawing#setZIndex(Number)) | Sets the z-index of this drawing. | `Drawing` | not started |  |

## Class: [DeveloperMetadataLocation](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location)

Access developer metadata location information.

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getColumn()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location#getColumn()) | Returns the Range for the column location of this metadata, or null if the location type is not DeveloperMetadataLocationType.COLUMN. | `Range\|null` | not started |  |
| [getLocationType()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location#getLocationType()) | Gets the type of location. | `DeveloperMetadataLocationType` | not started |  |
| [getRow()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location#getRow()) | Returns the Range for the row location of this metadata, or null if the location type is not DeveloperMetadataLocationType.ROW. | `Range\|null` | not started |  |
| [getSheet()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location#getSheet()) | Returns the Sheet location of this metadata, or null if the location type is not DeveloperMetadataLocationType.SHEET. | `Sheet\|null` | not started |  |
| [getSpreadsheet()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location#getSpreadsheet()) | Returns the Spreadsheet location of this metadata, or null if the location type is not DeveloperMetadataLocationType.SPREADSHEET. | `Spreadsheet\|null` | not started |  |

## Class: [DeveloperMetadata](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata)

Access and modify developer metadata. To create new developer metadata use Range.addDeveloperMetadata(key), Sheet.addDeveloperMetadata(key), or Spreadsheet.addDeveloperMetadata(key).

**Class Progress:** 0/13 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getId()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#getId()) | Returns the unique ID associated with this developer metadata. | `Integer` | not started |  |
| [getKey()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#getKey()) | Returns the key associated with this developer metadata. | `String` | not started |  |
| [getLocation()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#getLocation()) | Returns the location of this developer metadata. | `DeveloperMetadataLocation` | not started |  |
| [getValue()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#getValue()) | Returns the value associated with this developer metadata, or null if this metadata has no value. | `String` | not started |  |
| [getVisibility()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#getVisibility()) | Returns the visibility of this developer metadata. | `DeveloperMetadataVisibility` | not started |  |
| [moveToColumn(Range)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#moveToColumn(Range)) | Moves this developer metadata to the specified column. If the specified range does not represent a single column this throws an exception. | `DeveloperMetadata` | not started |  |
| [moveToRow(Range)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#moveToRow(Range)) | Moves this developer metadata to the specified row. If the specified range does not represent a single row this throws an exception. | `DeveloperMetadata` | not started |  |
| [moveToSheet(Sheet)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#moveToSheet(Sheet)) | Moves this developer metadata to the specified sheet. | `DeveloperMetadata` | not started |  |
| [moveToSpreadsheet()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#moveToSpreadsheet()) | Moves this developer metadata to the top-level spreadsheet. | `DeveloperMetadata` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#remove()) | Deletes this metadata. | `` | not started |  |
| [setKey(String)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#setKey(String)) | Sets the key of this developer metadata to the specified value. | `DeveloperMetadata` | not started |  |
| [setValue(String)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#setValue(String)) | Sets the value associated with this developer metadata to the specified value. | `DeveloperMetadata` | not started |  |
| [setVisibility(DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata#setVisibility(DeveloperMetadataVisibility)) | Sets the visibility of this developer metadata to the specified visibility. | `DeveloperMetadata` | not started |  |

## Class: [EmbeddedAreaChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder)

Builder for area charts. For more details, see the Gviz documentation.

**Class Progress:** 0/40 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedAreaChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedAreaChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedAreaChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedAreaChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedAreaChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPointStyle(PointStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setPointStyle(PointStyle)) | Sets the style for points in the line. By default, points have no particular styles, and only the line is visible. | `EmbeddedAreaChartBuilder` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setRange(Number,Number)) |  | `` | not started |  |
| [setStacked()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setStacked()) | Uses stacked lines, meaning that line and bar values are stacked (accumulated). By default, there is no stacking. | `EmbeddedAreaChartBuilder` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedAreaChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedAreaChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedAreaChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedAreaChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedAreaChartBuilder` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedAreaChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedAreaChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedAreaChartBuilder` | not started |  |
| [useLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-area-chart-builder#useLogScale()) | Makes the range axis into a logarithmic scale (requires all values to be positive). The range axis are the vertical axis for vertical charts (such as line, area, or column) and the horizontal axis for horizontal charts (such as bar). | `EmbeddedAreaChartBuilder` | not started |  |

## Class: [EmbeddedBarChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder)

Builder for bar charts. For more details, see the Gviz documentation.

**Class Progress:** 0/40 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedBarChartBuilder` | not started |  |
| [reverseDirection()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#reverseDirection()) | Reverses the direction in which the bars grow along the horizontal axis. By default, values grow from left to right. Calling this method causes them to grow from right to left. | `EmbeddedBarChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedBarChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedBarChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedBarChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedBarChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setRange(Number,Number)) |  | `` | not started |  |
| [setStacked()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setStacked()) | Uses stacked lines, meaning that line and bar values are stacked (accumulated). By default, there is no stacking. | `EmbeddedBarChartBuilder` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedBarChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedBarChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedBarChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedBarChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedBarChartBuilder` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedBarChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedBarChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedBarChartBuilder` | not started |  |
| [useLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-bar-chart-builder#useLogScale()) | Makes the range axis into a logarithmic scale (requires all values to be positive). The range axis are the vertical axis for vertical charts (such as line, area, or column) and the horizontal axis for horizontal charts (such as bar). | `EmbeddedBarChartBuilder` | not started |  |

## Class: [EmbeddedChart](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart)

Represents a chart that has been embedded into a spreadsheet.

**Class Progress:** 0/12 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [asDataSourceChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#asDataSourceChart()) | Casts to a data source chart instance if the chart is a data source chart, or null otherwise. | `DataSourceChart\|null` | not started |  |
| [getAs(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getAs(String)) | Return the data inside this object as a blob converted to the specified content type. This method adds the appropriate extension to the filename—for example, "myfile.pdf". However, it assumes that the part of the filename that follows the last period (if any) is an existing extension that should be replaced. Consequently, "ShoppingList.12.25.2014" becomes "ShoppingList.12.25.pdf". | `Blob` | not started |  |
| [getBlob()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getBlob()) | Return the data inside this object as a blob. | `Blob` | not started |  |
| [getChartId()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getChartId()) | Returns a stable identifier for the chart that is unique across the spreadsheet containing the chart or null if the chart is not in a spreadsheet. | `Integer\|null` | not started |  |
| [getContainerInfo()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getContainerInfo()) | Returns information about where the chart is positioned within a sheet. | `ContainerInfo` | not started |  |
| [getHiddenDimensionStrategy()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getHiddenDimensionStrategy()) | Returns the strategy to use for handling hidden rows and columns. Defaults to IGNORE_ROWS. | `ChartHiddenDimensionStrategy` | not started |  |
| [getMergeStrategy()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getMergeStrategy()) | Returns the merge strategy used when more than one range exists. If MERGE_ROWS, row are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `ChartMergeStrategy` | not started |  |
| [getNumHeaders()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getNumHeaders()) | Returns the number of rows or columns the range that are treated as headers. | `Integer` | not started |  |
| [getOptions()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getOptions()) | Returns the options for this chart, such as height, colors, and axes. | `ChartOptions` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getRanges()) | Returns the ranges that this chart uses as a data source. | `Range[]` | not started |  |
| [getTransposeRowsAndColumns()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#getTransposeRowsAndColumns()) | If true, the rows and columns used to populate the chart are switched. Defaults to false. | `Boolean` | not started |  |
| [modify()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart#modify()) | Returns an EmbeddedChartBuilder that can be used to modify this chart. Invoke sheet.updateChart(chart) to save any changes. | `EmbeddedChartBuilder` | not started |  |

## Class: [EmbeddedColumnChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder)

Builder for column charts. For more details, see the Gviz documentation.

**Class Progress:** 0/39 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedColumnChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedColumnChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedColumnChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedColumnChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedColumnChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setRange(Number,Number)) |  | `` | not started |  |
| [setStacked()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setStacked()) | Uses stacked lines, meaning that line and bar values are stacked (accumulated). By default, there is no stacking. | `EmbeddedColumnChartBuilder` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedColumnChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedColumnChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedColumnChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedColumnChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedColumnChartBuilder` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedColumnChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedColumnChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedColumnChartBuilder` | not started |  |
| [useLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-column-chart-builder#useLogScale()) | Makes the range axis into a logarithmic scale (requires all values to be positive). The range axis are the vertical axis for vertical charts (such as line, area, or column) and the horizontal axis for horizontal charts (such as bar). | `EmbeddedColumnChartBuilder` | not started |  |

## Class: [EmbeddedComboChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder)

Builder for combo charts. For more details, see the Google Visualization documentation.

**Class Progress:** 0/39 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedComboChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedComboChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedComboChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedComboChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedComboChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setRange(Number,Number)) |  | `` | not started |  |
| [setStacked()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setStacked()) | Uses stacked lines, meaning that line and bar values are stacked (accumulated). By default, there is no stacking. | `EmbeddedComboChartBuilder` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedComboChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedComboChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedComboChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedComboChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedComboChartBuilder` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedComboChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedComboChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedComboChartBuilder` | not started |  |
| [useLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-combo-chart-builder#useLogScale()) | Makes the range axis into a logarithmic scale (requires all values to be positive). The range axis are the vertical axis for vertical charts (such as line, area, or column) and the horizontal axis for horizontal charts (such as bar). | `EmbeddedComboChartBuilder` | not started |  |

## Class: [EmbeddedPieChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder)

Builder for pie charts. For more details, see the Gviz documentation.

**Class Progress:** 0/31 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedPieChartBuilder` | not started |  |
| [set3D()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#set3D()) | Sets the chart to be three-dimensional. | `EmbeddedPieChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedPieChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedPieChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedPieChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedPieChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedPieChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedPieChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-pie-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |

## Class: [EmbeddedHistogramChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder)

Builder for histogram charts. For more details, see the Gviz documentation.

**Class Progress:** 0/39 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setRange(Number,Number)) |  | `` | not started |  |
| [setStacked()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setStacked()) | Uses stacked lines, meaning that line and bar values are stacked (accumulated). By default, there is no stacking. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedHistogramChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedHistogramChartBuilder` | not started |  |
| [useLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-histogram-chart-builder#useLogScale()) | Makes the range axis into a logarithmic scale (requires all values to be positive). The range axis are the vertical axis for vertical charts (such as line, area, or column) and the horizontal axis for horizontal charts (such as bar). | `EmbeddedHistogramChartBuilder` | not started |  |

## Class: [EmbeddedLineChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder)

Builder for line charts. For more details, see the Gviz documentation.

**Class Progress:** 0/40 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [reverseCategories()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#reverseCategories()) | Reverses the drawing of series in the domain axis. For vertical-range charts (such as line, area or column charts), this means the horizontal axis is drawn from right to left. For horizontal-range charts (such as bar charts), this means the vertical axis is drawn from top to bottom. For pie charts, this means the slices are drawn counterclockwise. | `EmbeddedLineChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedLineChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedLineChartBuilder` | not started |  |
| [setCurveStyle(CurveStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setCurveStyle(CurveStyle)) | Sets the style to use for curves in the chart. See CurveStyle for allowed curve styles. | `EmbeddedLineChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedLineChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedLineChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPointStyle(PointStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setPointStyle(PointStyle)) | Sets the style for points in the line. By default, points have no particular styles, and only the line is visible. | `EmbeddedLineChartBuilder` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setRange(Number,Number)) |  | `` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedLineChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedLineChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedLineChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedLineChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedLineChartBuilder` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedLineChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedLineChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedLineChartBuilder` | not started |  |
| [useLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-line-chart-builder#useLogScale()) | Makes the range axis into a logarithmic scale (requires all values to be positive). The range axis are the vertical axis for vertical charts (such as line, area, or column) and the horizontal axis for horizontal charts (such as bar). | `EmbeddedLineChartBuilder` | not started |  |

## Class: [EmbeddedTableChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder)

Builder for table charts. For more details, see the Gviz documentation.

**Class Progress:** 0/33 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [enablePaging(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#enablePaging(Boolean)) | Sets whether to enable paging through the data. | `EmbeddedTableChartBuilder` | not started |  |
| [enablePaging(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#enablePaging(Integer)) | Enables paging and sets the number of rows in each page. | `EmbeddedTableChartBuilder` | not started |  |
| [enablePaging(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#enablePaging(Integer,Integer)) |  | `` | not started |  |
| [enableRtlTable(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#enableRtlTable(Boolean)) | Adds basic support for right-to-left languages (such as Arabic or Hebrew) by reversing the column order of the table, so that column zero is the right-most column, and the last column is the left-most column. | `EmbeddedTableChartBuilder` | not started |  |
| [enableSorting(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#enableSorting(Boolean)) | Sets whether to sort columns when the user clicks a column heading. | `EmbeddedTableChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setFirstRowNumber(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setFirstRowNumber(Integer)) | Sets the row number for the first row in the data table. | `EmbeddedTableChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setInitialSortingAscending(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setInitialSortingAscending(Integer)) | Sets the index of the column according to which the table should be initially sorted (ascending). | `EmbeddedTableChartBuilder` | not started |  |
| [setInitialSortingDescending(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setInitialSortingDescending(Integer)) | Sets the index of the column according to which the table should be initially sorted (descending). | `EmbeddedTableChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [showRowNumberColumn(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#showRowNumberColumn(Boolean)) | Sets whether to show the row number as the first column of the table. | `EmbeddedTableChartBuilder` | not started |  |
| [useAlternatingRowStyle(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-table-chart-builder#useAlternatingRowStyle(Boolean)) | Sets whether alternating color style is assigned to odd and even rows of a table chart. | `EmbeddedTableChartBuilder` | not started |  |

## Class: [EmbeddedScatterChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder)

Builder for scatter charts. For more details, see the Gviz documentation.

**Class Progress:** 0/40 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setBackgroundColor(String)) | Sets the background color for the chart. | `EmbeddedScatterChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setColors(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setColors(String)) | Sets the colors for the lines in the chart. | `EmbeddedScatterChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setLegendPosition(Position)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setLegendPosition(Position)) | Sets the position of the legend with respect to the chart. By default, there is no legend. | `EmbeddedScatterChartBuilder` | not started |  |
| [setLegendTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setLegendTextStyle(TextStyle)) | Sets the text style of the chart legend. | `EmbeddedScatterChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPointStyle(PointStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setPointStyle(PointStyle)) | Sets the style for points in the line. By default, points have no particular styles, and only the line is visible. | `EmbeddedScatterChartBuilder` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setTitle(String)) | Sets the title of the chart. The title is displayed centered above the chart. | `EmbeddedScatterChartBuilder` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setTitleTextStyle(TextStyle)) | Sets the text style of the chart title. | `EmbeddedScatterChartBuilder` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |
| [setXAxisLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setXAxisLogScale()) | Makes the horizontal axis into a logarithmic scale (requires all values to be positive). | `EmbeddedScatterChartBuilder` | not started |  |
| [setXAxisRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setXAxisRange(Number,Number)) |  | `` | not started |  |
| [setXAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setXAxisTextStyle(TextStyle)) | Sets the horizontal axis text style. | `EmbeddedScatterChartBuilder` | not started |  |
| [setXAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setXAxisTitle(String)) | Adds a title to the horizontal axis. The title is centered and appears below the axis value labels. | `EmbeddedScatterChartBuilder` | not started |  |
| [setXAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setXAxisTitleTextStyle(TextStyle)) | Sets the horizontal axis title text style. | `EmbeddedScatterChartBuilder` | not started |  |
| [setYAxisLogScale()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setYAxisLogScale()) | Makes the vertical axis into a logarithmic scale (requires all values to be positive). | `EmbeddedScatterChartBuilder` | not started |  |
| [setYAxisRange(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setYAxisRange(Number,Number)) |  | `` | not started |  |
| [setYAxisTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setYAxisTextStyle(TextStyle)) | Sets the vertical axis text style. | `EmbeddedScatterChartBuilder` | not started |  |
| [setYAxisTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setYAxisTitle(String)) | Adds a title to the vertical axis. The title is centered and appears to the left of the value labels. | `EmbeddedScatterChartBuilder` | not started |  |
| [setYAxisTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-scatter-chart-builder#setYAxisTitleTextStyle(TextStyle)) | Sets the vertical axis title text style. | `EmbeddedScatterChartBuilder` | not started |  |

## Class: [EmbeddedChartBuilder](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder)

Builder used to edit an EmbeddedChart. Changes made to the chart are not saved until Sheet.updateChart(chart) is called on the rebuilt chart.

**Class Progress:** 0/23 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#addRange(Range)) | Adds a range to the chart this builder modifies. Does not add the range if it has already been added to the chart. | `EmbeddedChartBuilder` | not started |  |
| [asAreaChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asAreaChart()) | Sets the chart type to AreaChart and returns an EmbeddedAreaChartBuilder. | `EmbeddedAreaChartBuilder` | not started |  |
| [asBarChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asBarChart()) | Sets the chart type to BarChart and returns an EmbeddedBarChartBuilder. | `EmbeddedBarChartBuilder` | not started |  |
| [asColumnChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asColumnChart()) | Sets the chart type to ColumnChart and returns an EmbeddedColumnChartBuilder. | `EmbeddedColumnChartBuilder` | not started |  |
| [asComboChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asComboChart()) | Sets the chart type to ComboChart and returns an EmbeddedComboChartBuilder. | `EmbeddedComboChartBuilder` | not started |  |
| [asHistogramChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asHistogramChart()) | Sets the chart type to HistogramChart and returns an EmbeddedHistogramChartBuilder. | `EmbeddedHistogramChartBuilder` | not started |  |
| [asLineChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asLineChart()) | Sets the chart type to LineChart and returns an EmbeddedLineChartBuilder. | `EmbeddedLineChartBuilder` | not started |  |
| [asPieChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asPieChart()) | Sets the chart type to PieChart and returns an EmbeddedPieChartBuilder. | `EmbeddedPieChartBuilder` | not started |  |
| [asScatterChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asScatterChart()) | Sets the chart type to ScatterChart and returns an EmbeddedScatterChartBuilder. | `EmbeddedScatterChartBuilder` | not started |  |
| [asTableChart()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#asTableChart()) | Sets the chart type to TableChart and returns an EmbeddedTableChartBuilder. | `EmbeddedTableChartBuilder` | not started |  |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#build()) | Builds the chart to reflect all changes made to it. | `EmbeddedChart` | not started |  |
| [clearRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#clearRanges()) | Removes all ranges from the chart this builder modifies. | `EmbeddedChartBuilder` | not started |  |
| [getChartType()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#getChartType()) | Returns the current chart type. | `ChartType` | not started |  |
| [getContainer()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#getContainer()) | Return the chart ContainerInfo, which encapsulates where the chart appears on the sheet. | `ContainerInfo` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#getRanges()) | Returns a copy of the list of ranges currently providing data for this chart. Use addRange(range) and removeRange(range) to modify this list. | `Range[]` | not started |  |
| [removeRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#removeRange(Range)) | Removes the specified range from the chart this builder modifies. Does not throw an error if the range is not in this chart. | `EmbeddedChartBuilder` | not started |  |
| [setChartType(ChartType)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setChartType(ChartType)) | Changes the type of chart. Not all embedded chart types are currently supported. See ChartType. | `EmbeddedChartBuilder` | not started |  |
| [setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setHiddenDimensionStrategy(ChartHiddenDimensionStrategy)) | Sets the strategy to use for hidden rows and columns. Defaults to IGNORE_ROWS. | `EmbeddedChartBuilder` | not started |  |
| [setMergeStrategy(ChartMergeStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setMergeStrategy(ChartMergeStrategy)) | Sets the merge strategy to use when more than one range exists. If MERGE_ROWS, rows are merged; if MERGE_COLUMNS, columns are merged. Defaults to MERGE_COLUMNS. | `EmbeddedChartBuilder` | not started |  |
| [setNumHeaders(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setNumHeaders(Integer)) | Sets the number of rows or columns of the range that should be treated as headers. | `EmbeddedChartBuilder` | not started |  |
| [setOption(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setOption(String,Object)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setTransposeRowsAndColumns(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/embedded-chart-builder#setTransposeRowsAndColumns(Boolean)) | Sets whether the chart's rows and columns are transposed. If set to true, the rows and columns are switched. Defaults to false. | `EmbeddedChartBuilder` | not started |  |

## Class: [FilterCriteria](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria)

Use this class to get information about or copy the criteria on existing filters.

**Class Progress:** 0/7 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#copy()) | Copies this filter criteria and creates a criteria builder that you can apply to another filter. | `FilterCriteriaBuilder` | not started |  |
| [getCriteriaType()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#getCriteriaType()) | Returns the criteria's boolean type, for example, CELL_EMPTY. To learn about the types of boolean criteria, see the BooleanCriteria enum. | `BooleanCriteria\|null` | not started |  |
| [getCriteriaValues()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#getCriteriaValues()) | Returns an array of arguments for boolean criteria. Some boolean criteria types don't have arguments and return an empty array, for example, CELL_NOT_EMPTY. | `Object[]` | not started |  |
| [getHiddenValues()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#getHiddenValues()) | Returns the values that the filter hides. | `String[]` | not started |  |
| [getVisibleBackgroundColor()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#getVisibleBackgroundColor()) | Returns the background color used as filter criteria. Cells with this background color remain visible. | `Color\|null` | not started |  |
| [getVisibleForegroundColor()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#getVisibleForegroundColor()) | Returns the foreground color used as a filter criteria. Cells with this foreground color remain visible. | `Color\|null` | not started |  |
| [getVisibleValues()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria#getVisibleValues()) | Returns the values that the pivot table filter shows. | `String[]` | not started |  |

## Class: [FilterCriteriaBuilder](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder)

Builder for filter criteria. To add criteria to a filter, you must do the following:

**Class Progress:** 0/43 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#build()) | Assembles the filter criteria using the settings you add to the criteria builder. | `FilterCriteria` | not started |  |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#copy()) | Copies this filter criteria and creates a criteria builder that you can apply to another filter. | `FilterCriteriaBuilder` | not started |  |
| [getCriteriaType()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#getCriteriaType()) | Returns the criteria's boolean type, for example, CELL_EMPTY. To learn about the types of boolean criteria, see the BooleanCriteria enum. | `BooleanCriteria\|null` | not started |  |
| [getCriteriaValues()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#getCriteriaValues()) | Returns an array of arguments for boolean criteria. Some boolean criteria types don't have arguments and return an empty array, for example, CELL_NOT_EMPTY. | `Object[]` | not started |  |
| [getHiddenValues()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#getHiddenValues()) | Returns the values that the filter hides. | `String[]` | not started |  |
| [getVisibleBackgroundColor()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#getVisibleBackgroundColor()) | Returns the background color used as filter criteria. Cells with this background color remain visible. | `Color\|null` | not started |  |
| [getVisibleForegroundColor()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#getVisibleForegroundColor()) | Returns the foreground color used as a filter criteria. Cells with this foreground color remain visible. | `Color\|null` | not started |  |
| [getVisibleValues()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#getVisibleValues()) | Returns the values that the pivot table filter shows. | `String[]` | not started |  |
| [setHiddenValues(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#setHiddenValues(String)) | Sets the values to hide. Clears any existing visible or hidden values. | `FilterCriteriaBuilder` | not started |  |
| [setVisibleBackgroundColor(Color)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#setVisibleBackgroundColor(Color)) | Sets the background color used as filter criteria. Cells with this background color remain visible. Setting a background color filter criteria removes any current color filter criteria from this builder. | `FilterCriteriaBuilder` | not started |  |
| [setVisibleForegroundColor(Color)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#setVisibleForegroundColor(Color)) | Sets the foreground color used as filter criteria. Cells with this foreground color remain visible. Setting a foreground color filter criteria removes any current color filter criteria from this builder. | `FilterCriteriaBuilder` | not started |  |
| [setVisibleValues(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#setVisibleValues(String)) | Sets the values to show on a pivot table. Clears any existing visible or hidden values. | `FilterCriteriaBuilder` | not started |  |
| [whenCellEmpty()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenCellEmpty()) | Sets the filter criteria to show empty cells. | `FilterCriteriaBuilder` | not started |  |
| [whenCellNotEmpty()](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenCellNotEmpty()) | Sets the filter criteria to show cells that aren't empty. | `FilterCriteriaBuilder` | not started |  |
| [whenDateAfter(Date)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateAfter(Date)) | Sets filter criteria that shows cells with dates that are after the specified date. | `FilterCriteriaBuilder` | not started |  |
| [whenDateAfter(RelativeDate)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateAfter(RelativeDate)) | Sets filter criteria that shows cells with dates that are after the specified relative date. To view the relative date options, refer to Enum RelativeDate. | `FilterCriteriaBuilder` | not started |  |
| [whenDateBefore(Date)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateBefore(Date)) | Sets filter criteria that shows cells with dates that are before the specified date. | `FilterCriteriaBuilder` | not started |  |
| [whenDateBefore(RelativeDate)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateBefore(RelativeDate)) | Sets filter criteria that shows cells with dates that are before the specified relative date. To view the relative date options, refer to Enum RelativeDate. | `FilterCriteriaBuilder` | not started |  |
| [whenDateEqualTo(Date)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateEqualTo(Date)) | Sets filter criteria that shows cells with dates that are equal to the specified date. | `FilterCriteriaBuilder` | not started |  |
| [whenDateEqualTo(RelativeDate)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateEqualTo(RelativeDate)) | Sets filter criteria that shows cells with dates that are equal to the specified relative date. To view the relative date options, refer to Enum RelativeDate. | `FilterCriteriaBuilder` | not started |  |
| [whenDateEqualToAny(Date)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateEqualToAny(Date)) | Sets the filter criteria to show cells with dates that are equal to any of the specified dates. | `FilterCriteriaBuilder` | not started |  |
| [whenDateNotEqualTo(Date)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateNotEqualTo(Date)) | Sets the filter criteria to show cells that aren't equal to the specified date. | `FilterCriteriaBuilder` | not started |  |
| [whenDateNotEqualToAny(Date)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenDateNotEqualToAny(Date)) | Sets the filter criteria to show cells with dates that aren't equal to any of the specified dates. | `FilterCriteriaBuilder` | not started |  |
| [whenFormulaSatisfied(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenFormulaSatisfied(String)) | Sets the filter criteria to show cells with a specified formula (such as =B:B<C:C) that evaluates to true. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberBetween(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberBetween(Number,Number)) |  | `` | not started |  |
| [whenNumberEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberEqualTo(Number)) | Sets the filter criteria to show cells with a number that's equal to the specified number. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberEqualToAny(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberEqualToAny(Number)) | Sets the filter criteria to show cells with a number that's equal to any of the specified numbers. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberGreaterThan(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberGreaterThan(Number)) | Sets the filter criteria to show cells with a number greater than the specified number | `FilterCriteriaBuilder` | not started |  |
| [whenNumberGreaterThanOrEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberGreaterThanOrEqualTo(Number)) | Sets the filter criteria to show cells with a number greater than or equal to the specified number. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberLessThan(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberLessThan(Number)) | Sets the filter criteria to show cells with a number that's less than the specified number. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberLessThanOrEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberLessThanOrEqualTo(Number)) | Sets the filter criteria to show cells with a number less than or equal to the specified number. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberNotBetween(Number,Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberNotBetween(Number,Number)) |  | `` | not started |  |
| [whenNumberNotEqualTo(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberNotEqualTo(Number)) | Sets the filter criteria to show cells with a number that isn't equal to the specified number. | `FilterCriteriaBuilder` | not started |  |
| [whenNumberNotEqualToAny(Number)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenNumberNotEqualToAny(Number)) | Sets the filter criteria to show cells with a number that isn't equal to any of the specified numbers. | `FilterCriteriaBuilder` | not started |  |
| [whenTextContains(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextContains(String)) | Sets the filter criteria to show cells with text that contains the specified text. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextDoesNotContain(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextDoesNotContain(String)) | Sets the filter criteria to show cells with text that doesn't contain the specified text. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextEndsWith(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextEndsWith(String)) | Sets the filter criteria to show cells with text that ends with the specified text. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextEqualTo(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextEqualTo(String)) | Sets the filter criteria to show cells with text that's equal to the specified text. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextEqualToAny(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextEqualToAny(String)) | Sets the filter criteria to show cells with text that's equal to any of the specified text values. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextNotEqualTo(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextNotEqualTo(String)) | Sets the filter criteria to show cells with text that isn't equal to the specified text. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextNotEqualToAny(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextNotEqualToAny(String)) | Sets the filter criteria to show cells with text that isn't equal to any of the specified values. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [whenTextStartsWith(String)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#whenTextStartsWith(String)) | Sets the filter criteria to show cells with text that starts with the specified text. The text isn't case-sensitive. | `FilterCriteriaBuilder` | not started |  |
| [withCriteria(BooleanCriteria,Object)](https://developers.google.com/apps-script/reference/spreadsheet/filter-criteria-builder#withCriteria(BooleanCriteria,Object)) |  | `` | not started |  |

## Class: [GradientCondition](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition)

Access gradient (color) conditions in ConditionalFormatRuleApis. Each conditional format rule may contain a single gradient condition. A gradient condition is defined by three points along a number scale (min, mid, and max), each of which has a color, a value, and a InterpolationType. The content of a cell is compared to the values in the number scale and the color applied to the cell is interpolated based on the cell content's proximity to the gradient condition min, mid, and max points.

**Class Progress:** 0/9 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getMaxColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMaxColorObject()) | Gets the color set for the maximum value of this gradient condition. Returns null if the color hasn't been set. | `Color\|null` | not started |  |
| [getMaxType()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMaxType()) | Gets the interpolation type for the maximum value of this gradient condition. Returns null if the gradient max type hasn't been set. | `InterpolationType\|null` | not started |  |
| [getMaxValue()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMaxValue()) | Gets the max value of this gradient condition. Returns an empty string if the InterpolationType is MAX or if the max value hasn't been set. | `String` | not started |  |
| [getMidColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMidColorObject()) | Gets the color set for the midpoint value of this gradient condition. Returns null if the color hasn't been set. | `Color\|null` | not started |  |
| [getMidType()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMidType()) | Gets the interpolation type for the midpoint value of this gradient condition. Returns null if the gradient mid type hasn't been set. | `InterpolationType\|null` | not started |  |
| [getMidValue()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMidValue()) | Gets the midpoint value of this gradient condition. Returns an empty string if the gradient mid value hasn't been set. | `String` | not started |  |
| [getMinColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMinColorObject()) | Gets the color set for the minimum value of this gradient condition. Returns null if the color hasn't been set. | `Color\|null` | not started |  |
| [getMinType()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMinType()) | Gets the interpolation type for the minimum value of this gradient condition. Returns null if the gradient min type hasn't been set. | `InterpolationType\|null` | not started |  |
| [getMinValue()](https://developers.google.com/apps-script/reference/spreadsheet/gradient-condition#getMinValue()) | Gets the minimum value of this gradient condition. Returns an empty string if the InterpolationType is MIN or if the min value hasn't been set. | `String` | not started |  |

## Class: [NamedRange](https://developers.google.com/apps-script/reference/spreadsheet/named-range)

Create, access and modify named ranges in a spreadsheet. Named ranges are ranges that have associated string aliases. They can be viewed and edited via the Sheets UI under the Data > Named ranges... menu.

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getName()](https://developers.google.com/apps-script/reference/spreadsheet/named-range#getName()) | Gets the name of this named range. | `String` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/named-range#getRange()) | Gets the range referenced by this named range. | `Range` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/named-range#remove()) | Deletes this named range. | `` | not started |  |
| [setName(String)](https://developers.google.com/apps-script/reference/spreadsheet/named-range#setName(String)) | Sets/updates the name of the named range. | `NamedRange` | not started |  |
| [setRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/named-range#setRange(Range)) | Sets/updates the range for this named range. | `NamedRange` | not started |  |

## Class: [Filter](https://developers.google.com/apps-script/reference/spreadsheet/filter)

Use this class to modify existing filters on Grid sheets, the default type of sheet. Grid sheets are regular sheets with data that aren't connected to a database.

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getColumnFilterCriteria(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/filter#getColumnFilterCriteria(Integer)) | Gets the filter criteria on the specified column, or null if the column doesn't have filter criteria applied to it. | `FilterCriteria\|null` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/filter#getRange()) | Gets the range this filter applies to. | `Range` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/filter#remove()) | Removes this filter. | `` | not started |  |
| [removeColumnFilterCriteria(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/filter#removeColumnFilterCriteria(Integer)) | Removes the filter criteria from the specified column. | `Filter` | not started |  |
| [setColumnFilterCriteria(Integer,FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/filter#setColumnFilterCriteria(Integer,FilterCriteria)) |  | `` | not started |  |
| [sort(Integer,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/filter#sort(Integer,Boolean)) |  | `` | not started |  |

## Class: [Group](https://developers.google.com/apps-script/reference/spreadsheet/group)

Access and modify spreadsheet groups. Groups are an association between an interval of contiguous rows or columns that can be expanded or collapsed as a unit to hide/show the rows or columns. Each group has a control toggle on the row or column directly before or after the group (depending on settings) that can expand or collapse the group as a whole.

**Class Progress:** 0/7 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [collapse()](https://developers.google.com/apps-script/reference/spreadsheet/group#collapse()) | Collapses this group. | `Group` | not started |  |
| [expand()](https://developers.google.com/apps-script/reference/spreadsheet/group#expand()) | Expands this group. | `Group` | not started |  |
| [getControlIndex()](https://developers.google.com/apps-script/reference/spreadsheet/group#getControlIndex()) | Returns the control toggle index of this group. This is the index just before the range when the control toggle is shown before the group, or the index just after the range otherwise. | `Integer` | not started |  |
| [getDepth()](https://developers.google.com/apps-script/reference/spreadsheet/group#getDepth()) | Returns the depth of this group. | `Integer` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/group#getRange()) | Returns the range over which this group exists. | `Range` | not started |  |
| [isCollapsed()](https://developers.google.com/apps-script/reference/spreadsheet/group#isCollapsed()) | Returns true if this group is collapsed. | `Boolean` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/group#remove()) | Removes this group from the sheet, reducing the group depth of the range by one. This may modify other groups. After calling this, the group object becomes invalid to use. | `` | not started |  |

## Class: [OverGridImage](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image)

Represents an image over the grid in a spreadsheet.

**Class Progress:** 0/23 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [assignScript(String)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#assignScript(String)) | Assigns the function with the specified function name to this image. | `OverGridImage` | not started |  |
| [getAltTextDescription()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getAltTextDescription()) | Returns the alt text description for this image. | `String` | not started |  |
| [getAltTextTitle()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getAltTextTitle()) | Returns the alt text title for this image. | `String` | not started |  |
| [getAnchorCell()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getAnchorCell()) | Returns the cell where an image is anchored. | `Range` | not started |  |
| [getAnchorCellXOffset()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getAnchorCellXOffset()) | Returns the horizontal pixel offset from the anchor cell. | `Integer` | not started |  |
| [getAnchorCellYOffset()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getAnchorCellYOffset()) | Returns the vertical pixel offset from the anchor cell. | `Integer` | not started |  |
| [getHeight()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getHeight()) | Returns the actual height of this image in pixels. | `Integer` | not started |  |
| [getInherentHeight()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getInherentHeight()) | Returns the inherent height of this image in pixels. | `Integer` | not started |  |
| [getInherentWidth()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getInherentWidth()) | Returns the inherent height of this image in pixels. | `Integer` | not started |  |
| [getScript()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getScript()) | Returns the name of the function assigned to this image. | `String` | not started |  |
| [getSheet()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getSheet()) | Returns the sheet this image appears on. | `Sheet` | not started |  |
| [getWidth()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#getWidth()) | Returns the actual width of this image in pixels. | `Integer` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#remove()) | Deletes this image from the spreadsheet. Any further operation on the image results in a script error. | `` | not started |  |
| [replace(BlobSource)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#replace(BlobSource)) | Replaces this image with the one specified by the provided BlobSource. The maximum supported blob size is 2MB. | `OverGridImage` | not started |  |
| [replace(String)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#replace(String)) | Replaces this image with the one from the specified URL. | `OverGridImage` | not started |  |
| [resetSize()](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#resetSize()) | Resets this image to its inherent dimensions. | `OverGridImage` | not started |  |
| [setAltTextDescription(String)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setAltTextDescription(String)) | Sets the alt-text description for this image. | `OverGridImage` | not started |  |
| [setAltTextTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setAltTextTitle(String)) | Sets the alt text title for this image. | `OverGridImage` | not started |  |
| [setAnchorCell(Range)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setAnchorCell(Range)) | Sets the cell where an image is anchored. | `OverGridImage` | not started |  |
| [setAnchorCellXOffset(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setAnchorCellXOffset(Integer)) | Sets the horizontal pixel offset from the anchor cell. | `OverGridImage` | not started |  |
| [setAnchorCellYOffset(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setAnchorCellYOffset(Integer)) | Sets the vertical pixel offset from the anchor cell. | `OverGridImage` | not started |  |
| [setHeight(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setHeight(Integer)) | Sets the actual height of this image in pixels. | `OverGridImage` | not started |  |
| [setWidth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/over-grid-image#setWidth(Integer)) | Sets the actual width of this image in pixels. | `OverGridImage` | not started |  |

## Class: [PivotFilter](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter)

Access and modify pivot table filters.

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getFilterCriteria()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter#getFilterCriteria()) | Returns the filter criteria for this pivot filter. | `FilterCriteria` | not started |  |
| [getPivotTable()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter#getPivotTable()) | Returns the PivotTable that this filter belongs to. | `PivotTable` | not started |  |
| [getSourceDataColumn()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter#getSourceDataColumn()) | Returns the number of the source data column this filter operates on. These indices are 1-based, for example if this filter applies to data in column A of the spreadsheet this method returns "1." | `Integer` | not started |  |
| [getSourceDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter#getSourceDataSourceColumn()) | Returns the data source column the filter operates on. Returns null if the pivot table is not a {DataSourcePivotTableApi}. | `DataSourceColumn\|null` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter#remove()) | Removes this pivot filter from the pivot table. | `` | not started |  |
| [setFilterCriteria(FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-filter#setFilterCriteria(FilterCriteria)) | Sets the filter criteria for this pivot filter. | `PivotFilter` | not started |  |

## Class: [PivotValue](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value)

Access and modify value groups in pivot tables.

**Class Progress:** 0/11 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDisplayType()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#getDisplayType()) | Returns the display type describing how this pivot value is currently displayed in the table. | `PivotValueDisplayType` | not started |  |
| [getFormula()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#getFormula()) | Returns the formula used to calculate this value. If this value is not a calculated field this method returns null. | `String` | not started |  |
| [getPivotTable()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#getPivotTable()) | Returns the PivotTable which this value belongs to. | `PivotTable` | not started |  |
| [getSourceDataColumn()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#getSourceDataColumn()) | Returns the number of the source data column the pivot value summarizes. This index is 1-based, if this group summarizes source data in column "A" of the spreadsheet this method returns 1. | `Integer` | not started |  |
| [getSourceDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#getSourceDataSourceColumn()) | Returns the data source column the pivot value summarizes. Returns null if the pivot table is not a {DataSourcePivotTableApi}. | `DataSourceColumn\|null` | not started |  |
| [getSummarizedBy()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#getSummarizedBy()) | Returns this group’s summarization function. | `PivotTableSummarizeFunction` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#remove()) | Remove this value from the pivot table. | `` | not started |  |
| [setDisplayName(String)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#setDisplayName(String)) | Sets the display name for this value in the pivot table. | `PivotValue` | not started |  |
| [setFormula(String)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#setFormula(String)) | Sets the formula used to calculate this value. If this value is not a calculated field this method results in an error. | `PivotValue` | not started |  |
| [showAs(PivotValueDisplayType)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#showAs(PivotValueDisplayType)) | Displays this value in the pivot table as a function of another value. | `PivotValue` | not started |  |
| [summarizeBy(PivotTableSummarizeFunction)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value#summarizeBy(PivotTableSummarizeFunction)) | Sets the summarization function. | `PivotValue` | not started |  |

## Class: [PivotTable](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table)

Access and modify pivot tables.

**Class Progress:** 0/15 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addCalculatedPivotValue(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#addCalculatedPivotValue(String,String)) |  | `` | not started |  |
| [addColumnGroup(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#addColumnGroup(Integer)) | Defines a new pivot column grouping in the pivot table. The specified sourceDataColumn indicates the column in the source data this grouping is based on. | `PivotGroup` | not started |  |
| [addFilter(Integer,FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#addFilter(Integer,FilterCriteria)) |  | `` | not started |  |
| [addPivotValue(Integer,PivotTableSummarizeFunction)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#addPivotValue(Integer,PivotTableSummarizeFunction)) |  | `` | not started |  |
| [addRowGroup(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#addRowGroup(Integer)) | Defines a new pivot row grouping in the pivot table. The specified sourceDataColumn indicates the column in the source data this grouping is based on. | `PivotGroup` | not started |  |
| [asDataSourcePivotTable()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#asDataSourcePivotTable()) | Returns the pivot table as a data source pivot table if the pivot table is linked to a DataSource, or null otherwise. | `DataSourcePivotTable\|null` | not started |  |
| [getAnchorCell()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getAnchorCell()) | Returns the Range representing the cell where this pivot table is anchored. | `Range` | not started |  |
| [getColumnGroups()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getColumnGroups()) | Returns an ordered list of the column groups in this pivot table. | `PivotGroup[]` | not started |  |
| [getFilters()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getFilters()) | Returns an ordered list of the filters in this pivot table. | `PivotFilter[]` | not started |  |
| [getPivotValues()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getPivotValues()) | Returns an ordered list of the pivot values in this pivot table. | `PivotValue[]` | not started |  |
| [getRowGroups()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getRowGroups()) | Returns an ordered list of the row groups in this pivot table. | `PivotGroup[]` | not started |  |
| [getSourceDataRange()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getSourceDataRange()) | Returns the source data range on which the pivot table is constructed. | `Range` | not started |  |
| [getValuesDisplayOrientation()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#getValuesDisplayOrientation()) | Returns whether values are displayed as rows or columns. | `Dimension` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#remove()) | Deletes this pivot table. Further operations on this pivot table results in an error. | `` | not started |  |
| [setValuesDisplayOrientation(Dimension)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table#setValuesDisplayOrientation(Dimension)) | Sets the layout of this pivot table to display values as columns or rows. | `PivotTable` | not started |  |

## Class: [PivotGroup](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group)

Access and modify pivot table breakout groups.

**Class Progress:** 0/27 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addManualGroupingRule(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#addManualGroupingRule(String,Object)) |  | `` | not started |  |
| [areLabelsRepeated()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#areLabelsRepeated()) | Returns whether labels are displayed as repeated. | `Boolean` | not started |  |
| [clearGroupingRule()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#clearGroupingRule()) | Removes any grouping rules from this pivot group. | `PivotGroup` | not started |  |
| [clearSort()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#clearSort()) | Removes any sorting applied to this group. | `PivotGroup` | not started |  |
| [getDateTimeGroupingRule()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getDateTimeGroupingRule()) | Returns the date-time grouping rule on the pivot group, or null if no date-time grouping rule is set. | `DateTimeGroupingRule\|null` | not started |  |
| [getDimension()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getDimension()) | Returns whether this is a row or column group. | `Dimension` | not started |  |
| [getGroupLimit()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getGroupLimit()) | Returns the pivot group limit on the pivot group. Returns null if no pivot group limit is set. | `PivotGroupLimit\|null` | not started |  |
| [getIndex()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getIndex()) | Returns the index of this pivot group in the current group order. | `Integer` | not started |  |
| [getPivotTable()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getPivotTable()) | Returns the PivotTable which this grouping belongs to. | `PivotTable` | not started |  |
| [getSourceDataColumn()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getSourceDataColumn()) | Returns the number of the source data column this group summarizes. This index is 1-based, if this group summarizes source data in column "A" of the spreadsheet this method returns 1. | `Integer` | not started |  |
| [getSourceDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#getSourceDataSourceColumn()) | Returns the data source column the pivot group operates on. Returns null if the pivot table is not a {DataSourcePivotTableApi}. | `DataSourceColumn\|null` | not started |  |
| [hideRepeatedLabels()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#hideRepeatedLabels()) | Hides repeated labels for this grouping. If labels are already hidden this results in a no-op. If this method is called before there are multiple row or column groupings, when an additional grouping is added repeated labels are hidden. | `PivotGroup` | not started |  |
| [isSortAscending()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#isSortAscending()) | Returns true if the sort is ascending, returns false if the sort order is descending. | `Boolean` | not started |  |
| [moveToIndex(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#moveToIndex(Integer)) | Moves this group to the specified position in the current list of row or column groups. These indices are 0-based. For example, if this group should be moved to the first position this method should be called with 0. | `PivotGroup` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#remove()) | Removes this pivot group from the table. | `` | not started |  |
| [removeManualGroupingRule(String)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#removeManualGroupingRule(String)) | Removes the manual grouping rule with the specified groupName. | `PivotGroup` | not started |  |
| [resetDisplayName()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#resetDisplayName()) | Resets the display name of this group in the pivot table to its default value. | `PivotGroup` | not started |  |
| [setDateTimeGroupingRule(DateTimeGroupingRuleType)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#setDateTimeGroupingRule(DateTimeGroupingRuleType)) | Sets the date-time grouping rule on the pivot group. | `PivotGroup` | not started |  |
| [setDisplayName(String)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#setDisplayName(String)) | Sets the display name of this group in the pivot table. | `PivotGroup` | not started |  |
| [setGroupLimit(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#setGroupLimit(Integer)) | Sets the pivot group limit on the pivot group. The operation is only supported for DataSourcePivotTable. | `PivotGroup` | not started |  |
| [setHistogramGroupingRule(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#setHistogramGroupingRule(Integer,Integer,Integer)) |  | `` | not started |  |
| [showRepeatedLabels()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#showRepeatedLabels()) | When there is more than one row or column grouping, this method displays this grouping's label for each entry of the subsequent grouping. If labels are already repeated this results in a no-op. If this method is called before there are multiple row or column groupings, when an additional grouping is added repeated labels are shown. | `PivotGroup` | not started |  |
| [showTotals(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#showTotals(Boolean)) | Sets whether to show total values for this pivot group in the table. | `PivotGroup` | not started |  |
| [sortAscending()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#sortAscending()) | Sets the sort order to be ascending. | `PivotGroup` | not started |  |
| [sortBy(PivotValue,Object)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#sortBy(PivotValue,Object)) |  | `` | not started |  |
| [sortDescending()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#sortDescending()) | Sets the sort order to be descending. | `PivotGroup` | not started |  |
| [totalsAreShown()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group#totalsAreShown()) | Returns whether total values are currently shown for this pivot group. | `Boolean` | not started |  |

## Class: [PageProtection](https://developers.google.com/apps-script/reference/spreadsheet/page-protection)

Deprecated. For spreadsheets created in the newer version of Google Sheets, use the more powerful Protection class instead. Although this class is deprecated, it remains available for compatibility with the older version of Sheets.

**Class Progress:** 0/0 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |

## Class: [PivotGroupLimit](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group-limit)

Access and modify pivot table group limit.

**Class Progress:** 0/4 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getCountLimit()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group-limit#getCountLimit()) | Gets the count limit on rows or columns in the pivot group. | `Integer` | not started |  |
| [getPivotGroup()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group-limit#getPivotGroup()) | Returns the pivot group the limit belongs to. | `PivotGroup` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group-limit#remove()) | Removes the pivot group limit. | `` | not started |  |
| [setCountLimit(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/pivot-group-limit#setCountLimit(Integer)) | Sets the count limit on rows or columns in the pivot group. | `PivotGroupLimit` | not started |  |

## Class: [RangeList](https://developers.google.com/apps-script/reference/spreadsheet/range-list)

A collection of one or more Range instances in the same sheet. You can use this class to apply operations on collections of non-adjacent ranges or cells.

**Class Progress:** 0/39 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [activate()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#activate()) | Selects the list of Range instances. The last range in the list is set as the active range. | `RangeList` | not started |  |
| [breakApart()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#breakApart()) | Break all horizontally- or vertically-merged cells contained within the range list into individual cells again. | `RangeList` | not started |  |
| [check()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#check()) | Changes the state of the checkboxes in the range to “checked”. Ignores the cells in the range which currently do not contain either the checked or unchecked value configured. | `RangeList` | not started |  |
| [clear()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#clear()) | Clears the range of contents, formats, and data validation rules for each Range in the range list. | `RangeList` | not started |  |
| [clear(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#clear(Object)) | Clears the range of contents, format, data validation rules, and comments, as specified with the given options. By default all data is cleared. | `RangeList` | not started |  |
| [clearContent()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#clearContent()) | Clears the content of each Range in the range list, leaving the formatting intact. | `RangeList` | not started |  |
| [clearDataValidations()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#clearDataValidations()) | Clears the data validation rules for each Range in the range list. | `RangeList` | not started |  |
| [clearFormat()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#clearFormat()) | Clears text formatting for each Range in the range list. | `RangeList` | not started |  |
| [clearNote()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#clearNote()) | Clears the note for each Range in the range list. | `RangeList` | not started |  |
| [getRanges()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#getRanges()) | Returns a list of one or more Range instances in the same sheet. | `Range[]` | not started |  |
| [insertCheckboxes()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#insertCheckboxes()) | Inserts checkboxes into each cell in the range, configured with true for checked and false for unchecked. Sets the value of all cells in the range to false. | `RangeList` | not started |  |
| [insertCheckboxes(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#insertCheckboxes(Object)) | Inserts checkboxes into each cell in the range, configured with a custom value for checked and the empty string for unchecked. Sets the value of each cell in the range to the empty string. | `RangeList` | not started |  |
| [insertCheckboxes(Object,Object)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#insertCheckboxes(Object,Object)) |  | `` | not started |  |
| [removeCheckboxes()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#removeCheckboxes()) | Removes all checkboxes from the range. Clears the data validation of each cell, and additionally clears its value if the cell contains either the checked or unchecked value. | `RangeList` | not started |  |
| [setBackground(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setBackground(String)) | Sets the background color for each Range in the range list. Color is represented in in CSS notation; for example, '#ffffff' or 'white'. | `RangeList` | not started |  |
| [setBackgroundRGB(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setBackgroundRGB(Integer,Integer,Integer)) |  | `` | not started |  |
| [setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean)) |  | `` | not started |  |
| [setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean,String,BorderStyle)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean,String,BorderStyle)) |  | `` | not started |  |
| [setFontColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFontColor(String)) | Sets the font color for each Range in the range list. Color is represented in CSS notation; for example, '#ffffff' or 'white'. | `RangeList` | not started |  |
| [setFontFamily(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFontFamily(String)) | Sets the font family for each Range in the range list. The font family is described by a string identifier such as Arial or Roboto. | `RangeList` | not started |  |
| [setFontLine(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFontLine(String)) | Sets the font line style for each Range in the range list. The line styles options are 'underline', 'line-through', or 'none'. | `RangeList` | not started |  |
| [setFontSize(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFontSize(Integer)) | Sets the font size (in points) for each Range in the range list. | `RangeList` | not started |  |
| [setFontStyle(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFontStyle(String)) | Set the font style for each Range in the range list. The font style options are 'italic' or 'normal'. | `RangeList` | not started |  |
| [setFontWeight(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFontWeight(String)) | Set the font weight for each Range in the range list. The font weight options are 'normal' or 'bold'. | `RangeList` | not started |  |
| [setFormula(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFormula(String)) | Updates the formula for each Range in the range list. The given formula must be in A1 notation. | `RangeList` | not started |  |
| [setFormulaR1C1(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setFormulaR1C1(String)) | Updates the formula for each Range in the range list. The given formula must be in R1C1 notation. | `RangeList` | not started |  |
| [setHorizontalAlignment(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setHorizontalAlignment(String)) | Set the horizontal alignment for each Range in the range list. The alignment options are 'left', 'center', or 'right'. | `RangeList` | not started |  |
| [setNote(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setNote(String)) | Sets the note text for each Range in the range list. | `RangeList` | not started |  |
| [setNumberFormat(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setNumberFormat(String)) | Sets the number or date format for each Range in the range list. | `RangeList` | not started |  |
| [setShowHyperlink(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setShowHyperlink(Boolean)) | Sets whether or not each Range in the range list should show hyperlinks. | `RangeList` | not started |  |
| [setTextDirection(TextDirection)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setTextDirection(TextDirection)) | Sets the text direction for the cells in each Range in the range list. If a specified direction is null, the direction is inferred and then set. | `RangeList` | not started |  |
| [setTextRotation(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setTextRotation(Integer)) | Sets the text rotation settings for the cells in each Range in the range list. The input corresponds to the angle between the standard text orientation and the desired orientation. An input of zero indicates that the text is set to the standard orientation. | `RangeList` | not started |  |
| [setValue(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setValue(Object)) | Sets the value for each Range in the range list. The value can be numeric, string, boolean or date. If it begins with '=' it is interpreted as a formula. | `RangeList` | not started |  |
| [setVerticalAlignment(String)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setVerticalAlignment(String)) | Set the vertical alignment for each Range in the range list. The alignment options are 'top', 'middle' or 'bottom'. | `RangeList` | not started |  |
| [setVerticalText(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setVerticalText(Boolean)) | Sets whether or not to stack the text for the cells for each Range in the range list. If the text is stacked vertically, the degree text rotation setting is ignored. | `RangeList` | not started |  |
| [setWrap(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setWrap(Boolean)) | Set text wrapping for each Range in the range list. Cells with wrap enabled resize to display their full content. Cells with wrap disabled display as much as possible in the cell without resizing or running to multiple lines. | `RangeList` | not started |  |
| [setWrapStrategy(WrapStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/range-list#setWrapStrategy(WrapStrategy)) | Sets the text wrapping strategy for each Range in the range list. | `RangeList` | not started |  |
| [trimWhitespace()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#trimWhitespace()) | Trims the whitespace (such as spaces, tabs, or new lines) in every cell in this range list. Removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. | `RangeList` | not started |  |
| [uncheck()](https://developers.google.com/apps-script/reference/spreadsheet/range-list#uncheck()) | Changes the state of the checkboxes in the range to “unchecked”. Ignores the cells in the range which currently do not contain either the checked or unchecked value configured. | `RangeList` | not started |  |

## Class: [RichTextValueBuilder](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder)

A builder for Rich Text values.

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder#build()) | Creates a Rich Text value from this builder. | `RichTextValue` | not started |  |
| [setLinkUrl(Integer,Integer,String)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder#setLinkUrl(Integer,Integer,String)) |  | `` | not started |  |
| [setLinkUrl(String)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder#setLinkUrl(String)) | Sets the link URL for the entire value, or clears it if linkUrl is null. | `RichTextValueBuilder` | not started |  |
| [setText(String)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder#setText(String)) | Sets the text for this value and clears any existing text style. When creating a new Rich Text value, this should be called before setTextStyle(startOffset, endOffset, textStyle). | `RichTextValueBuilder` | not started |  |
| [setTextStyle(Integer,Integer,TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder#setTextStyle(Integer,Integer,TextStyle)) |  | `` | not started |  |
| [setTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value-builder#setTextStyle(TextStyle)) | Applies a text style to the entire value. Previously set text styles are only affected if they are directly overwritten by values within textStyle. Does nothing if textStyle is null. | `RichTextValueBuilder` | not started |  |

## Class: [Selection](https://developers.google.com/apps-script/reference/spreadsheet/selection)

Access the current active selection in the active sheet. A selection is the set of cells the user has highlighted in the sheet, which can be non-adjacent ranges. One cell in the selection is the current cell, where the user's current focus is. The current cell is highlighted with a darker border in the Google Sheets UI.

**Class Progress:** 0/5 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getActiveRange()](https://developers.google.com/apps-script/reference/spreadsheet/selection#getActiveRange()) | Returns the selected range in the active sheet, or null if there is no active range. If multiple ranges are selected this method returns only the last selected range. | `Range\|null` | not started |  |
| [getCurrentCell()](https://developers.google.com/apps-script/reference/spreadsheet/selection#getCurrentCell()) | Returns the current (highlighted) cell that is selected in one of the active ranges or null if there is no current cell. | `Range\|null` | not started |  |
| [getActiveRangeList()](https://developers.google.com/apps-script/reference/spreadsheet/selection#getActiveRangeList()) | Returns the list of active ranges in the active sheet or null if there are no active ranges. | `RangeList\|null` | not started |  |
| [getActiveSheet()](https://developers.google.com/apps-script/reference/spreadsheet/selection#getActiveSheet()) | Returns the active sheet in the spreadsheet. | `Sheet` | not started |  |
| [getNextDataRange(Direction)](https://developers.google.com/apps-script/reference/spreadsheet/selection#getNextDataRange(Direction)) | Starting from the current cell and active range and moving in the given direction, returns an adjusted range where the appropriate edge of the range has been shifted to cover the next data cell while still covering the current cell. If the active range is unbounded along the dimension of the direction, the original active range is returned. If there is no current cell or active range, null is returned. This is equivalent to selecting a range in the editor and hitting Ctrl+Shift+[arrow key]. | `Range\|null` | not started |  |

## Class: [Protection](https://developers.google.com/apps-script/reference/spreadsheet/protection)

Access and modify protected ranges and sheets. A protected range can protect either a static range of cells or a named range. A protected sheet may include unprotected regions. For spreadsheets created with the older version of Google Sheets, use the PageProtection class instead.

**Class Progress:** 0/26 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addEditor(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#addEditor(String)) | Adds the given user to the list of editors for the protected sheet or range. This method does not automatically give the user permission to edit the spreadsheet itself; to do that in addition, call Spreadsheet.addEditor(emailAddress). | `Protection` | not started |  |
| [addEditor(User)](https://developers.google.com/apps-script/reference/spreadsheet/protection#addEditor(User)) | Adds the given user to the list of editors for the protected sheet or range. This method does not automatically give the user permission to edit the spreadsheet itself; to do that in addition, call Spreadsheet.addEditor(user). | `Protection` | not started |  |
| [addEditors(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#addEditors(String)) | Adds the given array of users to the list of editors for the protected sheet or range. This method does not automatically give the users permission to edit the spreadsheet itself; to do that in addition, call Spreadsheet.addEditors(emailAddresses). | `Protection` | not started |  |
| [addTargetAudience(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#addTargetAudience(String)) | Adds the specified target audience as an editor of the protected range. | `Protection` | not started |  |
| [canDomainEdit()](https://developers.google.com/apps-script/reference/spreadsheet/protection#canDomainEdit()) | Determines whether all users in the domain that owns the spreadsheet have permission to edit the protected range or sheet. Throws an exception if the user does not have permission to edit the protected range or sheet. | `Boolean` | not started |  |
| [canEdit()](https://developers.google.com/apps-script/reference/spreadsheet/protection#canEdit()) | Determines whether the user has permission to edit the protected range or sheet. The spreadsheet owner is always able to edit protected ranges and sheets. | `Boolean` | not started |  |
| [getDescription()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getDescription()) | Gets the description of the protected range or sheet. If no description is set, this method returns an empty string. | `String` | not started |  |
| [getEditors()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getEditors()) | Gets the list of editors for the protected range or sheet. Throws an exception if the user does not have permission to edit the protected range or sheet. | `User[]` | not started |  |
| [getProtectionType()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getProtectionType()) | Gets the type of the protected area, either RANGE or SHEET. | `ProtectionType` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getRange()) | Gets the range that is being protected. If the protection applies to the sheet instead of a range, this method returns a range that spans the entire sheet. | `Range` | not started |  |
| [getRangeName()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getRangeName()) | Gets the name of the protected range if it is associated with a named range. Returns null if the protection is not associated with a named range. Note that scripts must explicitly call setRangeName(rangeName) to associate a protected range with a named range; calling Range.protect() to create a protection from a Range that happens to be a named range, without calling setRangeName(rangeName), is not sufficient to associate them. However, creating a protected range from a named range in the Google Sheets UI associates them automatically. | `String\|null` | not started |  |
| [getTargetAudiences()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getTargetAudiences()) | Returns the IDs of the target audiences that can edit the protected range. | `TargetAudience[]` | not started |  |
| [getUnprotectedRanges()](https://developers.google.com/apps-script/reference/spreadsheet/protection#getUnprotectedRanges()) | Gets an array of unprotected ranges within a protected sheet. If the Protection object corresponds to a protected range instead of a protected sheet, this method returns an empty array. To change the unprotected ranges, use setUnprotectedRanges(ranges) to set a new array of ranges; to re-protect the entire sheet, set an empty array. | `Range[]` | not started |  |
| [isWarningOnly()](https://developers.google.com/apps-script/reference/spreadsheet/protection#isWarningOnly()) | Determines if the protected area is using "warning based" protection. Warning-based protection means that every user can edit data in the area, except editing prompts a warning asking the user to confirm the edit. By default, protected ranges or sheets are not warning-based. To change to the warning state, use setWarningOnly(warningOnly). | `Boolean` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/protection#remove()) | Unprotects the range or sheet. | `` | not started |  |
| [removeEditor(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#removeEditor(String)) | Removes the given user from the list of editors for the protected sheet or range. Note that if the user is a member of a Google Group that has edit permission, or if all users in the domain have edit permission, the user are still be able to edit the protected area. Neither the owner of the spreadsheet nor the current user can be removed. | `Protection` | not started |  |
| [removeEditor(User)](https://developers.google.com/apps-script/reference/spreadsheet/protection#removeEditor(User)) | Removes the given user from the list of editors for the protected sheet or range. Note that if the user is a member of a Google Group that has edit permission, or if all users in the domain have edit permission, the user is still be able to edit the protected area as well. Neither the owner of the spreadsheet nor the current user can be removed. | `Protection` | not started |  |
| [removeEditors(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#removeEditors(String)) | Removes the given array of users from the list of editors for the protected sheet or range. Note that if any of the users are members of a Google Group that has edit permission, or if all users in the domain have edit permission, those users are still be able to edit the protected area. Neither the owner of the spreadsheet nor the current user can be removed. | `Protection` | not started |  |
| [removeTargetAudience(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#removeTargetAudience(String)) | Removes the specified target audience as an editor of the protected range. | `Protection` | not started |  |
| [setDescription(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setDescription(String)) | Sets the description of the protected range or sheet. | `Protection` | not started |  |
| [setDomainEdit(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setDomainEdit(Boolean)) | Sets whether all users in the domain that owns the spreadsheet have permission to edit the protected range or sheet. Note that any users who have explicit edit permission are able to edit the protected area regardless of this setting. Throws an exception if the spreadsheet does not belong to a Google Workspace domain (that is, if it is owned by a gmail.com account). | `Protection` | not started |  |
| [setNamedRange(NamedRange)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setNamedRange(NamedRange)) | Associates the protected range with an existing named range. If the named range covers a different area from the current protected range, this method moves the protection to cover the the named range instead. The named range must be on the same sheet as the current protected range. Note that scripts must explicitly call this method to associate a protected range with a named range; calling Range.protect() to create a protection from a Range that happens to be a named range, without calling setRangeName(rangeName), is not sufficient to associate them. However, creating a protected range from a named range in the Google Sheets UI associates them automatically. | `Protection` | not started |  |
| [setRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setRange(Range)) | Adjusts the range that is being protected. If the given range covers a different area from the current protected range, this method moves the protection to cover the new range instead. | `Protection` | not started |  |
| [setRangeName(String)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setRangeName(String)) | Associates the protected range with an existing named range. If the named range covers a different area from the current protected range, this method moves the protection to cover the the named range instead. The named range must be on the same sheet as the current protected range. Note that scripts must explicitly call this method to associate a protected range with a named range; calling Range.protect() to create a protection from a Range that happens to be a named range, without calling setRangeName(rangeName), is not sufficient to associate them. However, creating a protected range from a named range in the Google Sheets UI associates them automatically. | `Protection` | not started |  |
| [setUnprotectedRanges(Range)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setUnprotectedRanges(Range)) | Unprotects the given array of ranges within a protected sheet. Throws an exception if the Protection object corresponds to a protected range instead of a protected sheet or if any of the ranges are not on the protected sheet. To change the unprotected ranges, set a new array of ranges; to re-protect the entire sheet, set an empty array. | `Protection` | not started |  |
| [setWarningOnly(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/protection#setWarningOnly(Boolean)) | Sets whether or not this protected range is using "warning based" protection. Warning-based protection means that every user can edit data in the area, except editing prompts a warning asking the user to confirm the edit. By default, protected ranges or sheets are not warning-based. To check warning state, use isWarningOnly(). | `Protection` | not started |  |

## Class: [Sheet](https://developers.google.com/apps-script/reference/spreadsheet/sheet)

Access and modify spreadsheet sheets. Common operations are renaming a sheet and accessing range objects from the sheet.

**Class Progress:** 26/144 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [activate()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#activate()) | Activates this sheet. Does not alter the sheet itself, only the parent's notion of the active sheet. | `Sheet` | not started |  |
| [addDeveloperMetadata(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#addDeveloperMetadata(String)) | Adds developer metadata with the specified key to the sheet. | `Sheet` | untested | [FakeSheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakesheet.js#L533) |
| [addDeveloperMetadata(String,DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#addDeveloperMetadata(String,DeveloperMetadataVisibility)) |  | `` | untested | [FakeSheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakesheet.js#L533) |
| [addDeveloperMetadata(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#addDeveloperMetadata(String,String)) |  | `` | untested | [FakeSheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakesheet.js#L533) |
| [addDeveloperMetadata(String,String,DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#addDeveloperMetadata(String,String,DeveloperMetadataVisibility)) |  | `` | untested | [FakeSheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakesheet.js#L533) |
| [appendRow(Object)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#appendRow(Object)) | Appends a row to the bottom of the current data region in the sheet. If a cell's content begins with =, it's interpreted as a formula. | `Sheet` | completed | [FakeSheet.appendRow](../src/services/spreadsheetapp/fakesheet.js#L680) |
| [asDataSourceSheet()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#asDataSourceSheet()) | Returns the sheet as a DataSourceSheet if the sheet is of type SheetType.DATASOURCE, or null otherwise. | `DataSourceSheet\|null` | not started |  |
| [autoResizeColumn(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#autoResizeColumn(Integer)) | Sets the width of the given column to fit its contents. | `Sheet` | untested | [FakeSheet.autoResizeColumn](../src/services/spreadsheetapp/fakesheet.js#L733) |
| [autoResizeColumns(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#autoResizeColumns(Integer,Integer)) |  | `` | untested | [FakeSheet.autoResizeColumns](../src/services/spreadsheetapp/fakesheet.js#L753) |
| [autoResizeRows(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#autoResizeRows(Integer,Integer)) |  | `` | not started |  |
| [clear()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#clear()) | Clears the sheet of content and formatting information. | `Sheet` | completed | [GristRange.clear](../src/support/grist/gristrange.js#L249) |
| [clear(Object)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#clear(Object)) | Clears the sheet of contents and/or format, as specified with the given advanced options. | `Sheet` | completed | [GristRange.clear](../src/support/grist/gristrange.js#L249) |
| [clearConditionalFormatRules()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#clearConditionalFormatRules()) | Removes all conditional format rules from the sheet. Equivalent to calling setConditionalFormatRules(rules) with an empty array as input. | `` | untested | [FakeSheet.clearConditionalFormatRules](../src/services/spreadsheetapp/fakesheet.js#L385) |
| [clearContents()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#clearContents()) | Clears the sheet of contents, while preserving formatting information. | `Sheet` | completed | [FakeSheet.clearContents](../src/services/spreadsheetapp/fakesheet.js#L615) |
| [clearFormats()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#clearFormats()) | Clears the sheet of formatting, while preserving contents. | `Sheet` | untested | [FakeSheet.clearFormats](../src/services/spreadsheetapp/fakesheet.js#L619) |
| [clearNotes()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#clearNotes()) | Clears the sheet of all notes. | `Sheet` | untested | [FakeSheet.clearNotes](../src/services/spreadsheetapp/fakesheet.js#L623) |
| [collapseAllColumnGroups()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#collapseAllColumnGroups()) | Collapses all column groups on the sheet. | `Sheet` | not started |  |
| [collapseAllRowGroups()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#collapseAllRowGroups()) | Collapses all row groups on the sheet. | `Sheet` | not started |  |
| [copyTo(Spreadsheet)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#copyTo(Spreadsheet)) | Copies the sheet to a given spreadsheet, which can be the same spreadsheet as the source. The copied sheet is named "Copy of [original name]". | `Sheet` | not started |  |
| [createDeveloperMetadataFinder()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#createDeveloperMetadataFinder()) | Returns a DeveloperMetadataFinder for finding developer metadata within the scope of this sheet. Metadata is in the scope of a particular sheet if it is either associated with the sheet itself, or associated with a row, column, or range on that sheet. | `DeveloperMetadataFinder` | untested | [FakeSheet.createDeveloperMetadataFinder](../src/services/spreadsheetapp/fakesheet.js#L574) |
| [createTextFinder(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#createTextFinder(String)) | Creates a text finder for the sheet, which can find and replace text within the sheet. | `TextFinder` | untested | [FakeSheet.createTextFinder](../src/services/spreadsheetapp/fakesheet.js#L671) |
| [deleteColumn(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#deleteColumn(Integer)) | Deletes the column at the given column position. | `Sheet` | completed | [FakeSheet.deleteColumn](../src/services/spreadsheetapp/fakesheet.js#L898) |
| [deleteColumns(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#deleteColumns(Integer,Integer)) |  | `` | untested | [FakeSheet.deleteColumns](../src/services/spreadsheetapp/fakesheet.js#L918) |
| [deleteRow(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#deleteRow(Integer)) | Deletes the row at the given row position. | `Sheet` | completed | [FakeSheet.deleteRow](../src/services/spreadsheetapp/fakesheet.js#L938) |
| [deleteRows(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#deleteRows(Integer,Integer)) |  | `` | untested | [FakeSheet.deleteRows](../src/services/spreadsheetapp/fakesheet.js#L942) |
| [expandAllColumnGroups()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#expandAllColumnGroups()) | Expands all column groups on the sheet. This method requires at least one column group. | `Sheet` | not started |  |
| [expandAllRowGroups()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#expandAllRowGroups()) | Expands all row groups on the sheet. This method requires at least one row group. | `Sheet` | not started |  |
| [expandColumnGroupsUpToDepth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#expandColumnGroupsUpToDepth(Integer)) | Expands all column groups up to the given depth, and collapses all others. | `Sheet` | not started |  |
| [expandRowGroupsUpToDepth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#expandRowGroupsUpToDepth(Integer)) | Expands all row groups up to the given depth, and collapses all others. | `Sheet` | not started |  |
| [getActiveCell()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getActiveCell()) | Returns the active cell in this sheet. | `Range` | not started |  |
| [getActiveRange()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getActiveRange()) | Returns the selected range in the active sheet, or null if there is no active range. If multiple ranges are selected this method returns only the last selected range. | `Range` | not started |  |
| [getActiveRangeList()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getActiveRangeList()) | Returns the list of active ranges in the active sheet or null if there are no active ranges. | `RangeList\|null` | not started |  |
| [getBandings()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getBandings()) | Returns all the bandings in this sheet. | `Banding[]` | untested | [FakeSheet.getBandings](../src/services/spreadsheetapp/fakesheet.js#L519) |
| [getCharts()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getCharts()) | Returns an array of charts on this sheet. | `EmbeddedChart[]` | untested | [FakeSheet.getCharts](../src/services/spreadsheetapp/fakesheet.js#L462) |
| [getColumnGroup(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getColumnGroup(Integer,Integer)) |  | `` | not started |  |
| [getColumnGroupControlPosition()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getColumnGroupControlPosition()) | Returns the GroupControlTogglePosition for all column groups on the sheet. | `GroupControlTogglePosition` | not started |  |
| [getColumnGroupDepth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getColumnGroupDepth(Integer)) | Returns the group depth of the column at the given index. | `Integer` | not started |  |
| [getColumnWidth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getColumnWidth(Integer)) | Gets the width in pixels of the given column. | `Integer` | untested | [FakeSheet.getColumnWidth](../src/services/spreadsheetapp/fakesheet.js#L226) |
| [getConditionalFormatRules()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getConditionalFormatRules()) | Get all conditional format rules in this sheet. | `ConditionalFormatRule[]` | untested | [FakeSheet.getConditionalFormatRules](../src/services/spreadsheetapp/fakesheet.js#L394) |
| [getCurrentCell()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getCurrentCell()) | Returns the current cell in the active sheet or null if there is no current cell. The current cell is the cell that has focus in the Google Sheets UI, and is highlighted by a dark border. There is never more than one current cell. When a user selects one or more cell ranges, one of the cells in the selection is the current cell. | `Range\|null` | not started |  |
| [getDataRange()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getDataRange()) | Returns a Range corresponding to the dimensions in which data is present. | `Range` | completed | [FakeSheet.getDataRange](../src/services/spreadsheetapp/fakesheet.js#L204) |
| [getDataSourceFormulas()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getDataSourceFormulas()) | Gets all the data source formulas. | `DataSourceFormula[]` | not started |  |
| [getDataSourcePivotTables()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getDataSourcePivotTables()) | Gets all the data source pivot tables. | `DataSourcePivotTable[]` | not started |  |
| [getDataSourceTables()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getDataSourceTables()) | Gets all the data source tables. | `DataSourceTable[]` | not started |  |
| [getDeveloperMetadata()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getDeveloperMetadata()) | Get all developer metadata associated with this sheet. | `DeveloperMetadata[]` | untested | [FakeSheet.getDeveloperMetadata](../src/services/spreadsheetapp/fakesheet.js#L529) |
| [getDrawings()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getDrawings()) | Returns an array of drawings on the sheet. | `Drawing[]` | not started |  |
| [getFilter()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getFilter()) | Returns the filter in this sheet, or null if there is no filter. | `Filter\|null` | untested | [FakeSheet.getFilter](../src/services/spreadsheetapp/fakesheet.js#L369) |
| [getFormUrl()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getFormUrl()) | Returns the URL for the form that sends its responses to this sheet, or null if this sheet has no associated form. Throws an exception if the user does not have permission to edit the spreadsheet. | `String\|null` | not started |  |
| [getFrozenColumns()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getFrozenColumns()) | Returns the number of frozen columns. | `Integer` | not started |  |
| [getFrozenRows()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getFrozenRows()) | Returns the number of frozen rows. | `Integer` | not started |  |
| [getImages()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getImages()) | Returns all over-the-grid images on the sheet. | `OverGridImage[]` | untested | [FakeSheet.getImages](../src/services/spreadsheetapp/fakesheet.js#L1209) |
| [getIndex()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getIndex()) | Gets the position of the sheet in its parent spreadsheet. Starts at 1. | `Integer` | completed | [FakeSheet.getIndex](../src/services/spreadsheetapp/fakesheet.js#L102) |
| [getLastColumn()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getLastColumn()) | Returns the position of the last column that has content. | `Integer` | completed | [FakeSheet.getLastColumn](../src/services/spreadsheetapp/fakesheet.js#L222) |
| [getLastRow()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getLastRow()) | Returns the position of the last row that has content. | `Integer` | completed | [FakeSheet.getLastRow](../src/services/spreadsheetapp/fakesheet.js#L218) |
| [getMaxColumns()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getMaxColumns()) | Returns the current number of columns in the sheet, regardless of content. | `Integer` | completed | [FakeSheet.getMaxColumns](../src/services/spreadsheetapp/fakesheet.js#L114) |
| [getMaxRows()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getMaxRows()) | Returns the current number of rows in the sheet, regardless of content. | `Integer` | completed | [FakeSheet.getMaxRows](../src/services/spreadsheetapp/fakesheet.js#L110) |
| [getName()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getName()) | Returns the name of the sheet. | `String` | completed | [FakeSheet.getName](../src/services/spreadsheetapp/fakesheet.js#L94) |
| [getNamedRanges()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getNamedRanges()) | Gets all the named ranges in this sheet. | `NamedRange[]` | untested | [FakeSheet.getNamedRanges](../src/services/spreadsheetapp/fakesheet.js#L1096) |
| [getParent()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getParent()) | Returns the Spreadsheet that contains this sheet. | `Spreadsheet` | completed | [FakeSheet.getParent](../src/services/spreadsheetapp/fakesheet.js#L90) |
| [getPivotTables()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getPivotTables()) | Returns all the pivot tables on this sheet. | `PivotTable[]` | untested | [FakeSheet.getPivotTables](../src/services/spreadsheetapp/fakesheet.js#L443) |
| [getProtections(ProtectionType)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getProtections(ProtectionType)) | Gets an array of objects representing all protected ranges in the sheet, or a single-element array representing the protection on the sheet itself. | `Protection[]` | untested | [FakeSheet.getProtections](../src/services/spreadsheetapp/fakesheet.js#L1150) |
| [getRange(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRange(Integer,Integer)) |  | `` | completed | [FakeSheet.getRange](../src/services/spreadsheetapp/fakesheet.js#L179) |
| [getRange(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRange(Integer,Integer,Integer)) |  | `` | completed | [FakeSheet.getRange](../src/services/spreadsheetapp/fakesheet.js#L179) |
| [getRange(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRange(Integer,Integer,Integer,Integer)) |  | `` | completed | [FakeSheet.getRange](../src/services/spreadsheetapp/fakesheet.js#L179) |
| [getRange(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRange(String)) | Returns the range as specified in A1 notation or R1C1 notation. | `Range` | completed | [FakeSheet.getRange](../src/services/spreadsheetapp/fakesheet.js#L179) |
| [getRangeList(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRangeList(String)) | Returns the RangeList collection representing the ranges in the same sheet specified by a non-empty list of A1 notations or R1C1 notations. | `RangeList` | completed | [FakeSheet.getRangeList](../src/services/spreadsheetapp/fakesheet.js#L651) |
| [getRowGroup(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRowGroup(Integer,Integer)) |  | `` | not started |  |
| [getRowGroupControlPosition()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRowGroupControlPosition()) | Returns the GroupControlTogglePosition for all row groups on the sheet. | `GroupControlTogglePosition` | not started |  |
| [getRowGroupDepth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRowGroupDepth(Integer)) | Returns the group depth of the row at the given index. | `Integer` | not started |  |
| [getRowHeight(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getRowHeight(Integer)) | Gets the height in pixels of the given row. | `Integer` | untested | [FakeSheet.getRowHeight](../src/services/spreadsheetapp/fakesheet.js#L250) |
| [getSelection()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getSelection()) | Returns the current Selection in the spreadsheet. | `Selection` | not started |  |
| [getSheetId()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getSheetId()) | Returns the ID of the sheet represented by this object. | `Integer` | completed | [FakeSheet.getSheetId](../src/services/spreadsheetapp/fakesheet.js#L98) |
| [getSheetName()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getSheetName()) | Returns the sheet name. | `String` | completed | [FakeSheet.getSheetName](../src/services/spreadsheetapp/fakesheet.js#L106) |
| [getSheetValues(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getSheetValues(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [getSlicers()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getSlicers()) | Returns an array of slicers on the sheet. | `Slicer[]` | not started |  |
| [getTabColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getTabColorObject()) | Gets the sheet tab color, or null if the sheet tab has no color. | `Color\|null` | not started |  |
| [getType()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#getType()) | Returns the type of the sheet. | `SheetType` | untested | [FakeSheet.getType](../src/services/spreadsheetapp/fakesheet.js#L118) |
| [hasHiddenGridlines()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hasHiddenGridlines()) | Returns true if the sheet's gridlines are hidden; otherwise returns false. Gridlines are visible by default. | `Boolean` | not started |  |
| [hideColumn(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideColumn(Range)) | Hides the column or columns in the given range. | `` | untested | [FakeSheet.hideColumn](../src/services/spreadsheetapp/fakesheet.js#L946) |
| [hideColumns(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideColumns(Integer)) | Hides a single column at the given index. Use 1-index for this method. | `` | untested | [FakeSheet.hideColumns](../src/services/spreadsheetapp/fakesheet.js#L973) |
| [hideColumns(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideColumns(Integer,Integer)) |  | `` | untested | [FakeSheet.hideColumns](../src/services/spreadsheetapp/fakesheet.js#L973) |
| [hideRow(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideRow(Range)) | Hides the rows in the given range. | `` | untested | [FakeSheet.hideRow](../src/services/spreadsheetapp/fakesheet.js#L1002) |
| [hideRows(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideRows(Integer)) | Hides the row at the given index. | `` | untested | [FakeSheet.hideRows](../src/services/spreadsheetapp/fakesheet.js#L1006) |
| [hideRows(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideRows(Integer,Integer)) |  | `` | untested | [FakeSheet.hideRows](../src/services/spreadsheetapp/fakesheet.js#L1006) |
| [hideSheet()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#hideSheet()) | Hides this sheet. Has no effect if the sheet is already hidden. If this method is called on the only visible sheet, it throws an exception. | `Sheet` | untested | [FakeSheet.hideSheet](../src/services/spreadsheetapp/fakesheet.js#L717) |
| [insertChart(EmbeddedChart)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertChart(EmbeddedChart)) | Adds a new chart to this sheet. | `` | untested | [FakeSheet.insertChart](../src/services/spreadsheetapp/fakesheet.js#L476) |
| [insertColumnAfter(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertColumnAfter(Integer)) | Inserts a column after the given column position. | `Sheet` | completed | [FakeSheet.insertColumnAfter](../src/services/spreadsheetapp/fakesheet.js#L773) |
| [insertColumnBefore(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertColumnBefore(Integer)) | Inserts a column before the given column position. | `Sheet` | completed | [FakeSheet.insertColumnBefore](../src/services/spreadsheetapp/fakesheet.js#L794) |
| [insertColumns(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertColumns(Integer)) | Inserts a blank column in a sheet at the specified location. | `` | untested | [FakeSheet.insertColumns](../src/services/spreadsheetapp/fakesheet.js#L815) |
| [insertColumns(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertColumns(Integer,Integer)) |  | `` | untested | [FakeSheet.insertColumns](../src/services/spreadsheetapp/fakesheet.js#L815) |
| [insertColumnsAfter(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertColumnsAfter(Integer,Integer)) |  | `` | untested | [FakeSheet.insertColumnsAfter](../src/services/spreadsheetapp/fakesheet.js#L836) |
| [insertColumnsBefore(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertColumnsBefore(Integer,Integer)) |  | `` | untested | [FakeSheet.insertColumnsBefore](../src/services/spreadsheetapp/fakesheet.js#L857) |
| [insertImage(BlobSource,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertImage(BlobSource,Integer,Integer)) |  | `` | untested | [FakeSheet.insertImage](../src/services/spreadsheetapp/fakesheet.js#L1186) |
| [insertImage(BlobSource,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertImage(BlobSource,Integer,Integer,Integer,Integer)) |  | `` | untested | [FakeSheet.insertImage](../src/services/spreadsheetapp/fakesheet.js#L1186) |
| [insertImage(String,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertImage(String,Integer,Integer)) |  | `` | untested | [FakeSheet.insertImage](../src/services/spreadsheetapp/fakesheet.js#L1186) |
| [insertImage(String,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertImage(String,Integer,Integer,Integer,Integer)) |  | `` | untested | [FakeSheet.insertImage](../src/services/spreadsheetapp/fakesheet.js#L1186) |
| [insertRowAfter(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertRowAfter(Integer)) | Inserts a row after the given row position. | `Sheet` | completed | [FakeSheet.insertRowAfter](../src/services/spreadsheetapp/fakesheet.js#L878) |
| [insertRowBefore(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertRowBefore(Integer)) | Inserts a row before the given row position. | `Sheet` | completed | [FakeSheet.insertRowBefore](../src/services/spreadsheetapp/fakesheet.js#L882) |
| [insertRows(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertRows(Integer)) | Inserts a blank row in a sheet at the specified location. | `` | untested | [FakeSheet.insertRows](../src/services/spreadsheetapp/fakesheet.js#L886) |
| [insertRows(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertRows(Integer,Integer)) |  | `` | untested | [FakeSheet.insertRows](../src/services/spreadsheetapp/fakesheet.js#L886) |
| [insertRowsAfter(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertRowsAfter(Integer,Integer)) |  | `` | untested | [FakeSheet.insertRowsAfter](../src/services/spreadsheetapp/fakesheet.js#L890) |
| [insertRowsBefore(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertRowsBefore(Integer,Integer)) |  | `` | untested | [FakeSheet.insertRowsBefore](../src/services/spreadsheetapp/fakesheet.js#L894) |
| [insertSlicer(Range,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertSlicer(Range,Integer,Integer)) |  | `` | not started |  |
| [insertSlicer(Range,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#insertSlicer(Range,Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [isColumnHiddenByUser(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#isColumnHiddenByUser(Integer)) | Returns whether the given column is hidden by the user. | `Boolean` | untested | [FakeSheet.isColumnHiddenByUser](../src/services/spreadsheetapp/fakesheet.js#L1070) |
| [isRightToLeft()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#isRightToLeft()) | Returns true if this sheet layout is right-to-left. Returns false if the sheet uses the default left-to-right layout. | `Boolean` | not started |  |
| [isRowHiddenByFilter(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#isRowHiddenByFilter(Integer)) | Returns whether the given row is hidden by a filter (not a filter view). | `Boolean` | untested | [FakeSheet.isRowHiddenByFilter](../src/services/spreadsheetapp/fakesheet.js#L1092) |
| [isRowHiddenByUser(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#isRowHiddenByUser(Integer)) | Returns whether the given row is hidden by the user. | `Boolean` | untested | [FakeSheet.isRowHiddenByUser](../src/services/spreadsheetapp/fakesheet.js#L1088) |
| [isSheetHidden()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#isSheetHidden()) | Returns true if the sheet is currently hidden. | `Boolean` | untested | [FakeSheet.isSheetHidden](../src/services/spreadsheetapp/fakesheet.js#L122) |
| [moveColumns(Range,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#moveColumns(Range,Integer)) |  | `` | untested | [FakeSheet.moveColumns](../src/services/spreadsheetapp/fakesheet.js#L1043) |
| [moveRows(Range,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#moveRows(Range,Integer)) |  | `` | untested | [FakeSheet.moveRows](../src/services/spreadsheetapp/fakesheet.js#L1066) |
| [newChart()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#newChart()) | Returns a builder to create a new chart for this sheet. | `EmbeddedChartBuilder` | untested | [FakeSheet.newChart](../src/services/spreadsheetapp/fakesheet.js#L489) |
| [protect()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#protect()) | Creates an object that can protect the sheet from being edited except by users who have permission. Until the script actually changes the list of editors for the sheet (by calling Protection.removeEditor(emailAddress), Protection.removeEditor(user), Protection.removeEditors(emailAddresses), Protection.addEditor(emailAddress), Protection.addEditor(user), Protection.addEditors(emailAddresses), or setting a new value for Protection.setDomainEdit(editable)), the permissions mirror those of the spreadsheet itself, which effectively means that the sheet remains unprotected. If the sheet is already protected, this method returns an object representing its existing protection settings. A protected sheet may include unprotected regions. | `Protection` | untested | [FakeSheet.protect](../src/services/spreadsheetapp/fakesheet.js#L1134) |
| [removeChart(EmbeddedChart)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#removeChart(EmbeddedChart)) | Removes a chart from the parent sheet. | `` | untested | [FakeSheet.removeChart](../src/services/spreadsheetapp/fakesheet.js#L496) |
| [setActiveRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setActiveRange(Range)) | Sets the specified range as the active range in the active sheet, with the top left cell in the range as the current cell. | `Range` | not started |  |
| [setActiveRangeList(RangeList)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setActiveRangeList(RangeList)) | Sets the specified list of ranges as the active ranges in the active sheet. The last range in the list is set as the active range. | `RangeList` | not started |  |
| [setActiveSelection(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setActiveSelection(Range)) | Sets the active selection region for this sheet. | `Range` | not started |  |
| [setActiveSelection(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setActiveSelection(String)) | Sets the active selection, as specified in A1 notation or R1C1 notation. | `Range` | not started |  |
| [setColumnGroupControlPosition(GroupControlTogglePosition)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setColumnGroupControlPosition(GroupControlTogglePosition)) | Sets the position of the column group control toggle on the sheet. | `Sheet` | not started |  |
| [setColumnWidth(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setColumnWidth(Integer,Integer)) |  | `` | untested | [FakeSheet.setColumnWidth](../src/services/spreadsheetapp/fakesheet.js#L343) |
| [setColumnWidths(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setColumnWidths(Integer,Integer,Integer)) |  | `` | untested | [FakeSheet.setColumnWidths](../src/services/spreadsheetapp/fakesheet.js#L325) |
| [setConditionalFormatRules(ConditionalFormatRule)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setConditionalFormatRules(ConditionalFormatRule)) | Replaces all currently existing conditional format rules in the sheet with the input rules. Rules are evaluated in their input order. | `` | untested | [FakeSheet.setConditionalFormatRules](../src/services/spreadsheetapp/fakesheet.js#L410) |
| [setCurrentCell(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setCurrentCell(Range)) | Sets the specified cell as the current cell. | `Range` | not started |  |
| [setFrozenColumns(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setFrozenColumns(Integer)) | Freezes the given number of columns. If zero, no columns are frozen. | `` | untested | [FakeSheet.setFrozenColumns](../src/services/spreadsheetapp/fakesheet.js#L1018) |
| [setFrozenRows(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setFrozenRows(Integer)) | Freezes the given number of rows. If zero, no rows are frozen. | `` | untested | [FakeSheet.setFrozenRows](../src/services/spreadsheetapp/fakesheet.js#L1039) |
| [setHiddenGridlines(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setHiddenGridlines(Boolean)) | Hides or reveals the sheet gridlines. | `Sheet` | not started |  |
| [setName(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setName(String)) | Sets the sheet name. | `Sheet` | completed | [FakeSheet.setName](../src/services/spreadsheetapp/fakesheet.js#L1114) |
| [setRightToLeft(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setRightToLeft(Boolean)) | Sets or unsets the sheet layout to right-to-left. | `Sheet` | not started |  |
| [setRowGroupControlPosition(GroupControlTogglePosition)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setRowGroupControlPosition(GroupControlTogglePosition)) | Sets the position of the row group control toggle on the sheet. | `Sheet` | not started |  |
| [setRowHeight(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setRowHeight(Integer,Integer)) |  | `` | untested | [FakeSheet.setRowHeight](../src/services/spreadsheetapp/fakesheet.js#L356) |
| [setRowHeights(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setRowHeights(Integer,Integer,Integer)) |  | `` | untested | [FakeSheet.setRowHeights](../src/services/spreadsheetapp/fakesheet.js#L291) |
| [setRowHeightsForced(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setRowHeightsForced(Integer,Integer,Integer)) |  | `` | untested | [FakeSheet.setRowHeightsForced](../src/services/spreadsheetapp/fakesheet.js#L309) |
| [setTabColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setTabColor(String)) | Sets the sheet tab color. | `Sheet` | not started |  |
| [setTabColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#setTabColorObject(Color)) | Sets the sheet tab color. | `Sheet` | not started |  |
| [showColumns(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#showColumns(Integer)) | Unhides the column at the given index. | `` | not started |  |
| [showColumns(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#showColumns(Integer,Integer)) |  | `` | not started |  |
| [showRows(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#showRows(Integer)) | Unhides the row at the given index. | `` | not started |  |
| [showRows(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#showRows(Integer,Integer)) |  | `` | not started |  |
| [showSheet()](https://developers.google.com/apps-script/reference/spreadsheet/sheet#showSheet()) | Makes the sheet visible. Has no effect if the sheet is already visible. | `Sheet` | untested | [FakeSheet.showSheet](../src/services/spreadsheetapp/fakesheet.js#L701) |
| [sort(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#sort(Integer)) | Sorts a sheet by column, ascending. | `Sheet` | untested | [FakeSheet.sort](../src/services/spreadsheetapp/fakesheet.js#L627) |
| [sort(Integer,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#sort(Integer,Boolean)) |  | `` | untested | [FakeSheet.sort](../src/services/spreadsheetapp/fakesheet.js#L627) |
| [unhideColumn(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#unhideColumn(Range)) | Unhides the column in the given range. | `` | untested | [FakeSheet.unhideColumn](../src/services/spreadsheetapp/fakesheet.js#L1010) |
| [unhideRow(Range)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#unhideRow(Range)) | Unhides the row in the given range. | `` | untested | [FakeSheet.unhideRow](../src/services/spreadsheetapp/fakesheet.js#L1014) |
| [updateChart(EmbeddedChart)](https://developers.google.com/apps-script/reference/spreadsheet/sheet#updateChart(EmbeddedChart)) | Updates the chart on this sheet. | `` | untested | [FakeSheet.updateChart](../src/services/spreadsheetapp/fakesheet.js#L504) |

## Class: [Range](https://developers.google.com/apps-script/reference/spreadsheet/range)

Access and modify spreadsheet ranges. A range can be a single cell in a sheet or a group of adjacent cells in a sheet.

**Class Progress:** 2/195 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean,String,BorderStyle)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean,String,BorderStyle)) |  | `` | not started |  |
| [getValue()](https://developers.google.com/apps-script/reference/spreadsheet/range#getValue()) | Returns the value of the top-left cell in the range. The value may be of type Number, Boolean, Date, or String depending on the value of the cell. Empty cells return an empty string. | `Object` | not started |  |
| [getValues()](https://developers.google.com/apps-script/reference/spreadsheet/range#getValues()) | Returns the rectangular grid of values for this range. | `Object[][]` | not started |  |
| [activate()](https://developers.google.com/apps-script/reference/spreadsheet/range#activate()) | Sets the specified range as the active range, with the top left cell in the range as the current cell. | `Range` | not started |  |
| [activateAsCurrentCell()](https://developers.google.com/apps-script/reference/spreadsheet/range#activateAsCurrentCell()) | Sets the specified cell as the current cell. | `Range` | not started |  |
| [addDeveloperMetadata(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#addDeveloperMetadata(String)) | Adds developer metadata with the specified key to the range. | `Range` | not started |  |
| [addDeveloperMetadata(String,DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/range#addDeveloperMetadata(String,DeveloperMetadataVisibility)) |  | `` | not started |  |
| [addDeveloperMetadata(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/range#addDeveloperMetadata(String,String)) |  | `` | not started |  |
| [addDeveloperMetadata(String,String,DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/range#addDeveloperMetadata(String,String,DeveloperMetadataVisibility)) |  | `` | not started |  |
| [applyColumnBanding()](https://developers.google.com/apps-script/reference/spreadsheet/range#applyColumnBanding()) | Applies a default column banding theme to the range. By default, the banding has header and no footer color. | `Banding` | not started |  |
| [applyColumnBanding(BandingTheme)](https://developers.google.com/apps-script/reference/spreadsheet/range#applyColumnBanding(BandingTheme)) | Applies a specified column banding theme to the range. By default, the banding has header and no footer color. | `Banding` | not started |  |
| [applyColumnBanding(BandingTheme,Boolean,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#applyColumnBanding(BandingTheme,Boolean,Boolean)) |  | `` | not started |  |
| [applyRowBanding()](https://developers.google.com/apps-script/reference/spreadsheet/range#applyRowBanding()) | Applies a default row banding theme to the range. By default, the banding has header and no footer color. | `Banding` | not started |  |
| [applyRowBanding(BandingTheme)](https://developers.google.com/apps-script/reference/spreadsheet/range#applyRowBanding(BandingTheme)) | Applies a specified row banding theme to the range. By default, the banding has header and no footer color. | `Banding` | not started |  |
| [applyRowBanding(BandingTheme,Boolean,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#applyRowBanding(BandingTheme,Boolean,Boolean)) |  | `` | not started |  |
| [autoFill(Range,AutoFillSeries)](https://developers.google.com/apps-script/reference/spreadsheet/range#autoFill(Range,AutoFillSeries)) |  | `` | not started |  |
| [autoFillToNeighbor(AutoFillSeries)](https://developers.google.com/apps-script/reference/spreadsheet/range#autoFillToNeighbor(AutoFillSeries)) | Calculates a range to fill with new data based on neighboring cells and automatically fills that range with new values based on the data contained in this range. These new values are also determined by the specified series type. | `` | not started |  |
| [breakApart()](https://developers.google.com/apps-script/reference/spreadsheet/range#breakApart()) | Break any multi-column cells in the range into individual cells again. | `Range` | not started |  |
| [canEdit()](https://developers.google.com/apps-script/reference/spreadsheet/range#canEdit()) | Determines whether the user has permission to edit every cell in the range. The spreadsheet owner is always able to edit protected ranges and sheets. | `Boolean` | not started |  |
| [check()](https://developers.google.com/apps-script/reference/spreadsheet/range#check()) | Changes the state of the checkboxes in the range to “checked”. Ignores the cells in the range which currently do not contain either the checked or unchecked value configured. | `Range` | not started |  |
| [clear()](https://developers.google.com/apps-script/reference/spreadsheet/range#clear()) | Clears the range of contents and formats. | `Range` | completed | [GristRange.clear](../src/support/grist/gristrange.js#L249) |
| [clear(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#clear(Object)) | Clears the range of contents, format, data validation rules, and/or comments, as specified with the given advanced options. By default all data is cleared. | `Range` | completed | [GristRange.clear](../src/support/grist/gristrange.js#L249) |
| [clearContent()](https://developers.google.com/apps-script/reference/spreadsheet/range#clearContent()) | Clears the content of the range, leaving the formatting intact. | `Range` | not started |  |
| [clearDataValidations()](https://developers.google.com/apps-script/reference/spreadsheet/range#clearDataValidations()) | Clears the data validation rules for the range. | `Range` | not started |  |
| [clearFormat()](https://developers.google.com/apps-script/reference/spreadsheet/range#clearFormat()) | Clears formatting for this range. | `Range` | not started |  |
| [clearNote()](https://developers.google.com/apps-script/reference/spreadsheet/range#clearNote()) | Clears the note in the given cell or cells. | `Range` | not started |  |
| [collapseGroups()](https://developers.google.com/apps-script/reference/spreadsheet/range#collapseGroups()) | Collapses all groups that are wholly contained within the range. If no group is fully within the range, the deepest expanded group that is partially within the range is collapsed. | `Range` | not started |  |
| [copyFormatToRange(Integer,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyFormatToRange(Integer,Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [copyFormatToRange(Sheet,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyFormatToRange(Sheet,Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [copyTo(Range)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyTo(Range)) | Copies the data from a range of cells to another range of cells. Both the values and formatting are copied. | `` | not started |  |
| [copyTo(Range,CopyPasteType,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyTo(Range,CopyPasteType,Boolean)) |  | `` | not started |  |
| [copyTo(Range,Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyTo(Range,Object)) |  | `` | not started |  |
| [copyValuesToRange(Integer,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyValuesToRange(Integer,Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [copyValuesToRange(Sheet,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#copyValuesToRange(Sheet,Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [createDataSourcePivotTable(DataSource)](https://developers.google.com/apps-script/reference/spreadsheet/range#createDataSourcePivotTable(DataSource)) | Creates an empty data source pivot table from the data source, anchored at the first cell in this range. | `DataSourcePivotTable` | not started |  |
| [createDataSourceTable(DataSource)](https://developers.google.com/apps-script/reference/spreadsheet/range#createDataSourceTable(DataSource)) | Creates an empty data source table from the data source, anchored at the first cell in this range. | `DataSourceTable` | not started |  |
| [createDeveloperMetadataFinder()](https://developers.google.com/apps-script/reference/spreadsheet/range#createDeveloperMetadataFinder()) | Returns a DeveloperMetadataFinderApi for finding developer metadata within the scope of this range. Metadata is within the scope of the range only if it is wholly contained within that range. For example, metadata associated with the row ‘3:3’ is not in the scope of a range ‘A1:D5’ but is within the scope of a range ‘1:5’. | `DeveloperMetadataFinder` | not started |  |
| [createFilter()](https://developers.google.com/apps-script/reference/spreadsheet/range#createFilter()) | Creates a filter and applies it to the specified range on the sheet. You can't create more than one filter on a sheet. To access and modify your filter after you create it, use getFilter() or Sheet.getFilter(). | `Filter` | not started |  |
| [createPivotTable(Range)](https://developers.google.com/apps-script/reference/spreadsheet/range#createPivotTable(Range)) | Creates an empty pivot table from the specified sourceData anchored at the first cell in this range. | `PivotTable` | not started |  |
| [createTextFinder(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#createTextFinder(String)) | Creates a text finder for the range, which can find and replace text in this range. | `TextFinder` | not started |  |
| [deleteCells(Dimension)](https://developers.google.com/apps-script/reference/spreadsheet/range#deleteCells(Dimension)) | Deletes this range of cells. Existing data in the sheet along the provided dimension is shifted towards the deleted range. | `` | not started |  |
| [expandGroups()](https://developers.google.com/apps-script/reference/spreadsheet/range#expandGroups()) | Expands the collapsed groups whose range or control toggle intersects with this range. The control toggle location is the index at which the control toggle is shown, directly before or after the group depending on settings. If there is more than one group at the same location, the shallowest group is expanded. | `Range` | not started |  |
| [getA1Notation()](https://developers.google.com/apps-script/reference/spreadsheet/range#getA1Notation()) | Returns a string description of the range, in A1 notation. | `String` | not started |  |
| [getBackground()](https://developers.google.com/apps-script/reference/spreadsheet/range#getBackground()) | Returns the background color of the top-left cell in the range (for example, '#ffffff'). | `String` | not started |  |
| [getBackgroundObject()](https://developers.google.com/apps-script/reference/spreadsheet/range#getBackgroundObject()) | Returns the background color of the top-left cell in the range. | `Color` | not started |  |
| [getBackgroundObjects()](https://developers.google.com/apps-script/reference/spreadsheet/range#getBackgroundObjects()) | Returns the background colors of the cells in the range. | `Color[][]` | not started |  |
| [getBackgrounds()](https://developers.google.com/apps-script/reference/spreadsheet/range#getBackgrounds()) | Returns the background colors of the cells in the range (for example, '#ffffff'). | `String[][]` | not started |  |
| [getBandings()](https://developers.google.com/apps-script/reference/spreadsheet/range#getBandings()) | Returns all the bandings that are applied to any cells in this range. | `Banding[]` | not started |  |
| [getCell(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#getCell(Integer,Integer)) |  | `` | not started |  |
| [getColumn()](https://developers.google.com/apps-script/reference/spreadsheet/range#getColumn()) | Returns the starting column position for this range. | `Integer` | not started |  |
| [getDataRegion()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataRegion()) | Returns a copy of the range expanded in the four cardinal Directions to cover all adjacent cells with data in them. If the range is surrounded by empty cells not including those along the diagonals, the range itself is returned. This is similar to selecting the range and typing Ctrl+A in the editor. | `Range` | not started |  |
| [getDataRegion(Dimension)](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataRegion(Dimension)) | Returns a copy of the range expanded Direction.UP and Direction.DOWN if the specified dimension is Dimension.ROWS, or Direction.NEXT and Direction.PREVIOUS if the dimension is Dimension.COLUMNS. The expansion of the range is based on detecting data next to the range that is organized like a table. The expanded range covers all adjacent cells with data in them along the specified dimension including the table boundaries. If the original range is surrounded by empty cells along the specified dimension, the range itself is returned. This method is similar to selecting the range and typing Ctrl+Space for columns or Shift+Space for rows in the editor. | `Range` | not started |  |
| [getDataSourceFormula()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataSourceFormula()) | Returns the DataSourceFormula for the first cell in the range, or null if the cell doesn't contain a data source formula. | `DataSourceFormula\|null` | not started |  |
| [getDataSourceFormulas()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataSourceFormulas()) | Returns the DataSourceFormulas for the cells in the range. | `DataSourceFormula[]` | not started |  |
| [getDataSourcePivotTables()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataSourcePivotTables()) | Gets all the data source pivot tables intersecting with the range. | `DataSourcePivotTable[]` | not started |  |
| [getDataSourceTables()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataSourceTables()) | Gets all the data source tables intersecting with the range. | `DataSourceTable[]` | not started |  |
| [getDataSourceUrl()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataSourceUrl()) | Returns a URL for the data in this range, which can be used to create charts and queries. | `String` | not started |  |
| [getDataTable()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataTable()) | Return the data inside this object as a DataTable. | `DataTable` | not started |  |
| [getDataTable(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataTable(Boolean)) | Return the data inside this range as a DataTable. | `DataTable` | not started |  |
| [getDataValidation()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataValidation()) | Returns the data validation rule for the top-left cell in the range. If data validation has not been set on the cell, this method returns null. | `DataValidation` | not started |  |
| [getDataValidations()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDataValidations()) | Returns the data validation rules for all cells in the range. If data validation has not been set on a given cell, this method returns null for that cell's position in the array. | `DataValidation[][]` | not started |  |
| [getDeveloperMetadata()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDeveloperMetadata()) | Gets the developer metadata associated with this range. | `DeveloperMetadata[]` | not started |  |
| [getDisplayValue()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDisplayValue()) | Returns the displayed value of the top-left cell in the range. The value is a String. The displayed value takes into account date, time and currency formatting formatting, including formats applied automatically by the spreadsheet's locale setting. Empty cells return an empty string. | `String` | not started |  |
| [getDisplayValues()](https://developers.google.com/apps-script/reference/spreadsheet/range#getDisplayValues()) | Returns the rectangular grid of values for this range. | `String[][]` | not started |  |
| [getFilter()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFilter()) | Returns the filter on the sheet this range belongs to, or null if there is no filter on the sheet. | `Filter\|null` | not started |  |
| [getFontColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontColorObject()) | Returns the font color of the cell in the top-left corner of the range. | `Color` | not started |  |
| [getFontColorObjects()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontColorObjects()) | Returns the font colors of the cells in the range. | `Color[][]` | not started |  |
| [getFontFamilies()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontFamilies()) | Returns the font families of the cells in the range. | `String[][]` | not started |  |
| [getFontFamily()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontFamily()) | Returns the font family of the cell in the top-left corner of the range. | `String` | not started |  |
| [getFontLine()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontLine()) | Gets the line style of the cell in the top-left corner of the range ('underline', 'line-through', or 'none'). | `String` | not started |  |
| [getFontLines()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontLines()) | Gets the line style of the cells in the range ('underline', 'line-through', or 'none'). | `String[][]` | not started |  |
| [getFontSize()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontSize()) | Returns the font size in point size of the cell in the top-left corner of the range. | `Integer` | not started |  |
| [getFontSizes()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontSizes()) | Returns the font sizes of the cells in the range. | `Integer[][]` | not started |  |
| [getFontStyle()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontStyle()) | Returns the font style ('italic' or 'normal') of the cell in the top-left corner of the range. | `String` | not started |  |
| [getFontStyles()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontStyles()) | Returns the font styles of the cells in the range. | `String[][]` | not started |  |
| [getFontWeight()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontWeight()) | Returns the font weight (normal/bold) of the cell in the top-left corner of the range. | `String` | not started |  |
| [getFontWeights()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFontWeights()) | Returns the font weights of the cells in the range. | `String[][]` | not started |  |
| [getFormula()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFormula()) | Returns the formula (A1 notation) for the top-left cell of the range, or an empty string if the cell is empty or doesn't contain a formula. | `String` | not started |  |
| [getFormulaR1C1()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFormulaR1C1()) | Returns the formula (R1C1 notation) for a given cell, or null if none. | `String` | not started |  |
| [getFormulas()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFormulas()) | Returns the formulas (A1 notation) for the cells in the range. Entries in the 2D array are empty strings for cells with no formula. | `String[][]` | not started |  |
| [getFormulasR1C1()](https://developers.google.com/apps-script/reference/spreadsheet/range#getFormulasR1C1()) | Returns the formulas (R1C1 notation) for the cells in the range. Entries in the 2D array are null for cells with no formula. | `String[][]` | not started |  |
| [getGridId()](https://developers.google.com/apps-script/reference/spreadsheet/range#getGridId()) | Returns the grid ID of the range's parent sheet. IDs are random non-negative int values. | `Integer` | not started |  |
| [getHeight()](https://developers.google.com/apps-script/reference/spreadsheet/range#getHeight()) | Returns the height of the range. | `Integer` | not started |  |
| [getHorizontalAlignment()](https://developers.google.com/apps-script/reference/spreadsheet/range#getHorizontalAlignment()) | Returns the horizontal alignment of the text (left/center/right) of the cell in the top-left corner of the range. | `String` | not started |  |
| [getHorizontalAlignments()](https://developers.google.com/apps-script/reference/spreadsheet/range#getHorizontalAlignments()) | Returns the horizontal alignments of the cells in the range. | `String[][]` | not started |  |
| [getLastColumn()](https://developers.google.com/apps-script/reference/spreadsheet/range#getLastColumn()) | Returns the end column position. | `Integer` | not started |  |
| [getLastRow()](https://developers.google.com/apps-script/reference/spreadsheet/range#getLastRow()) | Returns the end row position. | `Integer` | not started |  |
| [getMergedRanges()](https://developers.google.com/apps-script/reference/spreadsheet/range#getMergedRanges()) | Returns an array of Range objects representing merged cells that either are fully within the current range, or contain at least one cell in the current range. | `Range[]` | not started |  |
| [getNextDataCell(Direction)](https://developers.google.com/apps-script/reference/spreadsheet/range#getNextDataCell(Direction)) | Starting at the cell in the first column and row of the range, returns the next cell in the given direction that is the edge of a contiguous range of cells with data in them or the cell at the edge of the spreadsheet in that direction. This is equivalent to typing Ctrl+[arrow key] in the editor. | `Range` | not started |  |
| [getNote()](https://developers.google.com/apps-script/reference/spreadsheet/range#getNote()) | Returns the note associated with the given range. | `String` | not started |  |
| [getNotes()](https://developers.google.com/apps-script/reference/spreadsheet/range#getNotes()) | Returns the notes associated with the cells in the range. | `String[][]` | not started |  |
| [getNumColumns()](https://developers.google.com/apps-script/reference/spreadsheet/range#getNumColumns()) | Returns the number of columns in this range. | `Integer` | not started |  |
| [getNumRows()](https://developers.google.com/apps-script/reference/spreadsheet/range#getNumRows()) | Returns the number of rows in this range. | `Integer` | not started |  |
| [getNumberFormat()](https://developers.google.com/apps-script/reference/spreadsheet/range#getNumberFormat()) | Get the number or date formatting of the top-left cell of the given range. The returned format patterns are described in the Sheets API documentation. | `String` | not started |  |
| [getNumberFormats()](https://developers.google.com/apps-script/reference/spreadsheet/range#getNumberFormats()) | Returns the number or date formats for the cells in the range. The returned format patterns are described in the Sheets API documentation. | `String[][]` | not started |  |
| [getRichTextValue()](https://developers.google.com/apps-script/reference/spreadsheet/range#getRichTextValue()) | Returns the Rich Text value for the top left cell of the range, or null if the cell value is not text. | `RichTextValue\|null` | not started |  |
| [getRichTextValues()](https://developers.google.com/apps-script/reference/spreadsheet/range#getRichTextValues()) | Returns the Rich Text values for the cells in the range. | `RichTextValue[][]` | not started |  |
| [getRow()](https://developers.google.com/apps-script/reference/spreadsheet/range#getRow()) | Returns the row position for this range. Identical to getRowIndex(). | `Integer` | not started |  |
| [getRowIndex()](https://developers.google.com/apps-script/reference/spreadsheet/range#getRowIndex()) | Returns the row position for this range. Identical to getRow(). | `Integer` | not started |  |
| [getSheet()](https://developers.google.com/apps-script/reference/spreadsheet/range#getSheet()) | Returns the sheet this range belongs to. | `Sheet` | not started |  |
| [getTextDirection()](https://developers.google.com/apps-script/reference/spreadsheet/range#getTextDirection()) | Returns the text direction for the top left cell of the range. Returns null if the cell text direction is determined with automatic detection. | `TextDirection` | not started |  |
| [getTextDirections()](https://developers.google.com/apps-script/reference/spreadsheet/range#getTextDirections()) | Returns the text directions for the cells in the range. Entries in the 2D array are null for cells using automatic detection. | `TextDirection[][]` | not started |  |
| [getTextRotation()](https://developers.google.com/apps-script/reference/spreadsheet/range#getTextRotation()) | Returns the text rotation settings for the top left cell of the range. | `TextRotation` | not started |  |
| [getTextRotations()](https://developers.google.com/apps-script/reference/spreadsheet/range#getTextRotations()) | Returns the text rotation settings for the cells in the range. | `TextRotation[][]` | not started |  |
| [getTextStyle()](https://developers.google.com/apps-script/reference/spreadsheet/range#getTextStyle()) | Returns the text style for the top left cell of the range. | `TextStyle` | not started |  |
| [getTextStyles()](https://developers.google.com/apps-script/reference/spreadsheet/range#getTextStyles()) | Returns the text styles for the cells in the range. | `TextStyle[][]` | not started |  |
| [getVerticalAlignment()](https://developers.google.com/apps-script/reference/spreadsheet/range#getVerticalAlignment()) | Returns the vertical alignment (top/middle/bottom) of the cell in the top-left corner of the range. | `String` | not started |  |
| [getVerticalAlignments()](https://developers.google.com/apps-script/reference/spreadsheet/range#getVerticalAlignments()) | Returns the vertical alignments of the cells in the range. | `String[][]` | not started |  |
| [getWidth()](https://developers.google.com/apps-script/reference/spreadsheet/range#getWidth()) | Returns the width of the range in columns. | `Integer` | not started |  |
| [getWrap()](https://developers.google.com/apps-script/reference/spreadsheet/range#getWrap()) | Returns whether the text in the cell wraps. To get more granular wrap strategy, use getWrapStrategy(). | `Boolean` | not started |  |
| [getWrapStrategies()](https://developers.google.com/apps-script/reference/spreadsheet/range#getWrapStrategies()) | Returns the text wrapping strategies for the cells in the range. | `WrapStrategy[][]` | not started |  |
| [getWrapStrategy()](https://developers.google.com/apps-script/reference/spreadsheet/range#getWrapStrategy()) | Returns the text wrapping strategy for the top left cell of the range. | `WrapStrategy` | not started |  |
| [getWraps()](https://developers.google.com/apps-script/reference/spreadsheet/range#getWraps()) | Returns whether the text in the cells wrap. To get more granular wrap strategy, use getWrapStrategies(). | `Boolean[][]` | not started |  |
| [insertCells(Dimension)](https://developers.google.com/apps-script/reference/spreadsheet/range#insertCells(Dimension)) | Inserts empty cells into this range. The new cells retain any formatting present in the cells previously occupying this range. Existing data in the sheet along the provided dimension is shifted away from the inserted range. | `Range` | not started |  |
| [insertCheckboxes()](https://developers.google.com/apps-script/reference/spreadsheet/range#insertCheckboxes()) | Inserts checkboxes into each cell in the range, configured with true for checked and false for unchecked. Sets the value of all cells in the range to false. | `Range` | not started |  |
| [insertCheckboxes(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#insertCheckboxes(Object)) | Inserts checkboxes into each cell in the range, configured with a custom value for checked and the empty string for unchecked. Sets the value of each cell in the range to the empty string. | `Range` | not started |  |
| [insertCheckboxes(Object,Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#insertCheckboxes(Object,Object)) |  | `` | not started |  |
| [isBlank()](https://developers.google.com/apps-script/reference/spreadsheet/range#isBlank()) | Returns true if the range is totally blank. | `Boolean` | not started |  |
| [isChecked()](https://developers.google.com/apps-script/reference/spreadsheet/range#isChecked()) | Returns whether all cells in the range have their checkbox state as 'checked'. Returns null if some cells are checked and the rest unchecked, or if some cells do not have checkbox data validation. | `Boolean` | not started |  |
| [isEndColumnBounded()](https://developers.google.com/apps-script/reference/spreadsheet/range#isEndColumnBounded()) | Determines whether the end of the range is bound to a particular column. For example, for the ranges A1:B10 or B:B, which are bound to columns at the end of the range, this method returns true; for the ranges 3:7 or A1:5, which are bound only to particular rows at the end of the range, this method returns false. | `Boolean` | not started |  |
| [isEndRowBounded()](https://developers.google.com/apps-script/reference/spreadsheet/range#isEndRowBounded()) | Determines whether the end of the range is bound to a particular row. For example, for the ranges A1:B10 or 3:7, which are bound to rows at the end of the range, this method returns true; for the ranges B:B or A1:C, which are bound only to particular columns at the end of the range, this method returns false. | `Boolean` | not started |  |
| [isPartOfMerge()](https://developers.google.com/apps-script/reference/spreadsheet/range#isPartOfMerge()) | Returns true if the cells in the current range overlap any merged cells. | `Boolean` | not started |  |
| [isStartColumnBounded()](https://developers.google.com/apps-script/reference/spreadsheet/range#isStartColumnBounded()) | Determines whether the start of the range is bound to a particular column. For example, for the ranges A1:B10 or B:B, which are bound to columns at the start of the range, this method returns true; for the range 3:7, which is bound only to a row at the start of the range, this method returns false. | `Boolean` | not started |  |
| [isStartRowBounded()](https://developers.google.com/apps-script/reference/spreadsheet/range#isStartRowBounded()) | Determines whether the start of the range is bound to a particular row. For example, for the ranges A1:B10 or 3:7, which are bound to rows at the start of the range, this method returns true; for the range B:B, which is bound only to a particular column at the start of the range, this method returns false. | `Boolean` | not started |  |
| [merge()](https://developers.google.com/apps-script/reference/spreadsheet/range#merge()) | Merges the cells in the range together into a single block. | `Range` | not started |  |
| [mergeAcross()](https://developers.google.com/apps-script/reference/spreadsheet/range#mergeAcross()) | Merge the cells in the range across the columns of the range. | `Range` | not started |  |
| [mergeVertically()](https://developers.google.com/apps-script/reference/spreadsheet/range#mergeVertically()) | Merges the cells in the range together. | `Range` | not started |  |
| [moveTo(Range)](https://developers.google.com/apps-script/reference/spreadsheet/range#moveTo(Range)) | Cut and paste (both format and values) from this range to the target range. | `` | not started |  |
| [offset(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#offset(Integer,Integer)) |  | `` | not started |  |
| [offset(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#offset(Integer,Integer,Integer)) |  | `` | not started |  |
| [offset(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#offset(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [protect()](https://developers.google.com/apps-script/reference/spreadsheet/range#protect()) | Creates an object that can protect the range from being edited except by users who have permission. Until the script actually changes the list of editors for the range (by calling Protection.removeEditor(emailAddress), Protection.removeEditor(user), Protection.removeEditors(emailAddresses), Protection.addEditor(emailAddress), Protection.addEditor(user), Protection.addEditors(emailAddresses), or setting a new value for Protection.setDomainEdit(editable)), the permissions mirror those of the spreadsheet itself, which effectively means that the range remains unprotected. If the range is already protected, this method creates a new protected range that overlaps the existing one. If a cell is protected by multiple protected ranges and any of them prevent a particular user from editing the cell, then that user is not permitted to edit the cell. | `Protection` | not started |  |
| [randomize()](https://developers.google.com/apps-script/reference/spreadsheet/range#randomize()) | Randomizes the order of the rows in the given range. | `Range` | not started |  |
| [removeCheckboxes()](https://developers.google.com/apps-script/reference/spreadsheet/range#removeCheckboxes()) | Removes all checkboxes from the range. Clears the data validation of each cell, and additionally clears its value if the cell contains either the checked or unchecked value. | `Range` | not started |  |
| [removeDuplicates()](https://developers.google.com/apps-script/reference/spreadsheet/range#removeDuplicates()) | Removes rows within this range that contain values that are duplicates of values in any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This method also removes duplicates rows hidden from view (for example, due to a filter). Content outside of this range isn't removed. | `Range` | not started |  |
| [removeDuplicates(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#removeDuplicates(Integer)) | Removes rows within this range that contain values in the specified columns that are duplicates of values any previous row. Rows with identical values but different letter cases, formatting, or formulas are considered to be duplicates. This method also removes duplicates rows hidden from view (for example, due to a filter). Content outside of this range isn't removed. | `Range` | not started |  |
| [setBackground(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBackground(String)) | Sets the background color of all cells in the range in CSS notation (such as '#ffffff' or 'white'). | `Range` | not started |  |
| [setBackgroundObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBackgroundObject(Color)) | Sets the background color of all cells in the range. | `Range` | not started |  |
| [setBackgroundObjects(Color)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBackgroundObjects(Color)) | Sets a rectangular grid of background colors (must match dimensions of this range). | `Range` | not started |  |
| [setBackgroundRGB(Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBackgroundRGB(Integer,Integer,Integer)) |  | `` | not started |  |
| [setBackgrounds(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBackgrounds(String)) | Sets a rectangular grid of background colors (must match dimensions of this range). The colors are in CSS notation (such as '#ffffff' or 'white'). | `Range` | not started |  |
| [setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#setBorder(Boolean,Boolean,Boolean,Boolean,Boolean,Boolean)) |  | `` | not started |  |
| [setDataValidation(DataValidation)](https://developers.google.com/apps-script/reference/spreadsheet/range#setDataValidation(DataValidation)) | Sets one data validation rule for all cells in the range. | `Range` | not started |  |
| [setDataValidations(DataValidation)](https://developers.google.com/apps-script/reference/spreadsheet/range#setDataValidations(DataValidation)) | Sets the data validation rules for all cells in the range. This method takes a two-dimensional array of data validations, indexed by row then by column. The array dimensions must correspond to the range dimensions. | `Range` | not started |  |
| [setFontColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontColor(String)) | Sets the font color in CSS notation (such as '#ffffff' or 'white'). | `Range` | not started |  |
| [setFontColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontColorObject(Color)) | Sets the font color of the given range. | `Range` | not started |  |
| [setFontColorObjects(Color)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontColorObjects(Color)) | Sets a rectangular grid of font colors (must match dimensions of this range). | `Range` | not started |  |
| [setFontColors(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontColors(Object)) | Sets a rectangular grid of font colors (must match dimensions of this range). The colors are in CSS notation (such as '#ffffff' or 'white'). | `Range` | not started |  |
| [setFontFamilies(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontFamilies(Object)) | Sets a rectangular grid of font families (must match dimensions of this range). Examples of font families are "Arial" or "Helvetica". | `Range` | not started |  |
| [setFontFamily(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontFamily(String)) | Sets the font family, such as "Arial" or "Helvetica". | `Range` | not started |  |
| [setFontLine(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontLine(String)) | Sets the font line style of the given range ('underline', 'line-through', or 'none'). | `Range` | not started |  |
| [setFontLines(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontLines(Object)) | Sets a rectangular grid of line styles (must match dimensions of this range). | `Range` | not started |  |
| [setFontSize(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontSize(Integer)) | Sets the font size, with the size being the point size to use. | `Range` | not started |  |
| [setFontSizes(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontSizes(Object)) | Sets a rectangular grid of font sizes (must match dimensions of this range). The sizes are in points. | `Range` | not started |  |
| [setFontStyle(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontStyle(String)) | Set the font style for the given range ('italic' or 'normal'). | `Range` | not started |  |
| [setFontStyles(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontStyles(Object)) | Sets a rectangular grid of font styles (must match dimensions of this range). | `Range` | not started |  |
| [setFontWeight(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontWeight(String)) | Set the font weight for the given range (normal/bold). | `Range` | not started |  |
| [setFontWeights(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFontWeights(Object)) | Sets a rectangular grid of font weights (must match dimensions of this range). An example of a font weight is "bold". | `Range` | not started |  |
| [setFormula(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFormula(String)) | Updates the formula for this range. The given formula must be in A1 notation. | `Range` | not started |  |
| [setFormulaR1C1(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFormulaR1C1(String)) | Updates the formula for this range. The given formula must be in R1C1 notation. | `Range` | not started |  |
| [setFormulas(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFormulas(String)) | Sets a rectangular grid of formulas (must match dimensions of this range). The given formulas must be in A1 notation. This method takes a two-dimensional array of formulas, indexed by row, then by column. The array dimensions must correspond to the range dimensions. | `Range` | not started |  |
| [setFormulasR1C1(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setFormulasR1C1(String)) | Sets a rectangular grid of formulas (must match dimensions of this range). The given formulas must be in R1C1 notation. | `Range` | not started |  |
| [setHorizontalAlignment(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setHorizontalAlignment(String)) | Set the horizontal (left to right) alignment for the given range (left/center/right). | `Range` | not started |  |
| [setHorizontalAlignments(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setHorizontalAlignments(Object)) | Sets a rectangular grid of horizontal alignments. see setHorizontalAlignment(alignment) | `Range` | not started |  |
| [setNote(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setNote(String)) | Sets the note to the given value. | `Range` | not started |  |
| [setNotes(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setNotes(Object)) | Sets a rectangular grid of notes (must match dimensions of this range). | `Range` | not started |  |
| [setNumberFormat(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setNumberFormat(String)) | Sets the number or date format to the given formatting string. The accepted format patterns are described in the Sheets API documentation. | `Range` | not started |  |
| [setNumberFormats(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setNumberFormats(Object)) | Sets a rectangular grid of number or date formats (must match dimensions of this range). The values are format pattern strings as described in the Sheets API documentation. | `Range` | not started |  |
| [setRichTextValue(RichTextValue)](https://developers.google.com/apps-script/reference/spreadsheet/range#setRichTextValue(RichTextValue)) | Sets the Rich Text value for the cells in the range. | `Range` | not started |  |
| [setRichTextValues(RichTextValue)](https://developers.google.com/apps-script/reference/spreadsheet/range#setRichTextValues(RichTextValue)) | Sets a rectangular grid of Rich Text values. | `Range` | not started |  |
| [setShowHyperlink(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#setShowHyperlink(Boolean)) | Sets whether or not the range should show hyperlinks. | `Range` | not started |  |
| [setTextDirection(TextDirection)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextDirection(TextDirection)) | Sets the text direction for the cells in the range. If a specified direction is null, the direction is inferred and then set. | `Range` | not started |  |
| [setTextDirections(TextDirection)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextDirections(TextDirection)) | Sets a rectangular grid of text directions. If a specified direction is null, the direction is inferred and then set. | `Range` | not started |  |
| [setTextRotation(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextRotation(Integer)) | Sets the text rotation settings for the cells in the range. The input corresponds to the angle between the standard text orientation and the desired orientation. An input of zero indicates that the text is set to the standard orientation. | `Range` | not started |  |
| [setTextRotation(TextRotation)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextRotation(TextRotation)) | Sets the text rotation settings for the cells in the range. | `Range` | not started |  |
| [setTextRotations(TextRotation)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextRotations(TextRotation)) | Sets a rectangular grid of text rotations. | `Range` | not started |  |
| [setTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextStyle(TextStyle)) | Sets the text style for the cells in the range. | `Range` | not started |  |
| [setTextStyles(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/range#setTextStyles(TextStyle)) | Sets a rectangular grid of text styles. | `Range` | not started |  |
| [setValue(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setValue(Object)) | Sets the value of the range. The value can be numeric, string, boolean or date. If it begins with '=' it is interpreted as a formula. | `Range` | not started |  |
| [setValues(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setValues(Object)) | Sets a rectangular grid of values (must match dimensions of this range). If a value begins with =, it's interpreted as a formula. | `Range` | not started |  |
| [setVerticalAlignment(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#setVerticalAlignment(String)) | Set the vertical (top to bottom) alignment for the given range (top/middle/bottom). | `Range` | not started |  |
| [setVerticalAlignments(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setVerticalAlignments(Object)) | Sets a rectangular grid of vertical alignments (must match dimensions of this range). | `Range` | not started |  |
| [setVerticalText(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#setVerticalText(Boolean)) | Sets whether or not to stack the text for the cells in the range. If the text is stacked vertically, the degree text rotation setting is ignored. | `Range` | not started |  |
| [setWrap(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/range#setWrap(Boolean)) | Set the cell wrap of the given range. | `Range` | not started |  |
| [setWrapStrategies(WrapStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/range#setWrapStrategies(WrapStrategy)) | Sets a rectangular grid of wrap strategies. | `Range` | not started |  |
| [setWrapStrategy(WrapStrategy)](https://developers.google.com/apps-script/reference/spreadsheet/range#setWrapStrategy(WrapStrategy)) | Sets the text wrapping strategy for the cells in the range. | `Range` | not started |  |
| [setWraps(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#setWraps(Object)) | Sets a rectangular grid of word wrap policies (must match dimensions of this range). Cells with wrap enabled (the default) resize to display their full content. Cells with wrap disabled display as much as possible in the cell without resizing or running to multiple lines. | `Range` | not started |  |
| [shiftColumnGroupDepth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#shiftColumnGroupDepth(Integer)) | Changes the column grouping depth of the range by the specified amount. | `Range` | not started |  |
| [shiftRowGroupDepth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/range#shiftRowGroupDepth(Integer)) | Changes the row grouping depth of the range by the specified amount. | `Range` | not started |  |
| [sort(Object)](https://developers.google.com/apps-script/reference/spreadsheet/range#sort(Object)) | Sorts the cells in the given range, by column and order specified. | `Range` | not started |  |
| [splitTextToColumns()](https://developers.google.com/apps-script/reference/spreadsheet/range#splitTextToColumns()) | Splits a column of text into multiple columns based on an auto-detected delimiter. | `` | not started |  |
| [splitTextToColumns(String)](https://developers.google.com/apps-script/reference/spreadsheet/range#splitTextToColumns(String)) | Splits a column of text into multiple columns using the specified string as a custom delimiter. | `` | not started |  |
| [splitTextToColumns(TextToColumnsDelimiter)](https://developers.google.com/apps-script/reference/spreadsheet/range#splitTextToColumns(TextToColumnsDelimiter)) | Splits a column of text into multiple columns based on the specified delimiter. | `` | not started |  |
| [trimWhitespace()](https://developers.google.com/apps-script/reference/spreadsheet/range#trimWhitespace()) | Trims the whitespace (such as spaces, tabs, or new lines) in every cell in this range. Removes all whitespace from the start and end of each cell's text, and reduces any subsequence of remaining whitespace characters to a single space. | `Range` | not started |  |
| [uncheck()](https://developers.google.com/apps-script/reference/spreadsheet/range#uncheck()) | Changes the state of the checkboxes in the range to “unchecked”. Ignores the cells in the range which currently do not contain either the checked or unchecked value configured. | `Range` | not started |  |

## Class: [RichTextValue](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value)

A stylized text string used to represent cell text. Substrings of the text can have different text styles.

**Class Progress:** 0/9 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#copy()) | Returns a builder for a Rich Text value initialized with the values of this Rich Text value. | `RichTextValueBuilder` | not started |  |
| [getEndIndex()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getEndIndex()) | Gets the end index of this value in the cell. | `Integer` | not started |  |
| [getLinkUrl()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getLinkUrl()) | Returns the link URL for this value. | `String\|null` | not started |  |
| [getLinkUrl(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getLinkUrl(Integer,Integer)) |  | `` | not started |  |
| [getRuns()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getRuns()) | Returns the Rich Text string split into an array of runs, wherein each run is the longest possible substring having a consistent text style. | `RichTextValue[]` | not started |  |
| [getStartIndex()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getStartIndex()) | Gets the start index of this value in the cell. | `Integer` | not started |  |
| [getText()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getText()) | Returns the text of this value. | `String` | not started |  |
| [getTextStyle()](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getTextStyle()) | Returns the text style of this value. | `TextStyle` | not started |  |
| [getTextStyle(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/rich-text-value#getTextStyle(Integer,Integer)) |  | `` | not started |  |

## Class: [Slicer](https://developers.google.com/apps-script/reference/spreadsheet/slicer)

Represents a slicer, which is used to filter ranges, charts and pivot tables in a non-collaborative manner. This class contains methods to access and modify existing slicers. To create a new slicer, use Sheet.insertSlicer(range, anchorRowPos, anchorColPos).

**Class Progress:** 0/19 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getBackgroundColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getBackgroundColorObject()) | Return the background Color of the slicer. | `Color\|null` | not started |  |
| [getColumnPosition()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getColumnPosition()) | Returns the column position (relative to the data range of the slicer) on which the filter is applied in the slicer, or null if the column position is not set. This should be 1-indexed position of the column similar to filter. | `Integer\|null` | not started |  |
| [getContainerInfo()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getContainerInfo()) | Gets information about where the slicer is positioned in the sheet. | `ContainerInfo` | not started |  |
| [getFilterCriteria()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getFilterCriteria()) | Returns the filter criteria of the slicer, or null if the filter criteria is not set. | `FilterCriteria\|null` | not started |  |
| [getRange()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getRange()) | Gets the data range on which the slicer is applied to. | `Range` | not started |  |
| [getTitle()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getTitle()) | Returns the title of the slicer. | `String` | not started |  |
| [getTitleHorizontalAlignment()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getTitleHorizontalAlignment()) | Gets the horizontal alignment of the title. | `String` | not started |  |
| [getTitleTextStyle()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#getTitleTextStyle()) | Returns the text style of the slicer's title. | `TextStyle` | not started |  |
| [isAppliedToPivotTables()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#isAppliedToPivotTables()) | Returns whether the given slicer is applied to pivot tables. | `Boolean` | not started |  |
| [remove()](https://developers.google.com/apps-script/reference/spreadsheet/slicer#remove()) | Deletes the slicer. | `` | not started |  |
| [setApplyToPivotTables(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setApplyToPivotTables(Boolean)) | Sets if the given slicer should be applied to pivot tables in the worksheet. | `Slicer` | not started |  |
| [setBackgroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setBackgroundColor(String)) | Sets the background color of the slicer. A null value resets the background color. | `Slicer` | not started |  |
| [setBackgroundColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setBackgroundColorObject(Color)) | Sets the background Color of the slicer. A null value resets the background color. | `Slicer` | not started |  |
| [setColumnFilterCriteria(Integer,FilterCriteria)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setColumnFilterCriteria(Integer,FilterCriteria)) |  | `` | not started |  |
| [setPosition(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setPosition(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [setRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setRange(Range)) | Sets the data range on which the slicer is applied. | `Slicer` | not started |  |
| [setTitle(String)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setTitle(String)) | Sets the title of the slicer. An empty title resets the title to default value. | `Slicer` | not started |  |
| [setTitleHorizontalAlignment(String)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setTitleHorizontalAlignment(String)) | Sets the horizontal alignment of the title in the slicer. A null value resets the alignment. | `Slicer` | not started |  |
| [setTitleTextStyle(TextStyle)](https://developers.google.com/apps-script/reference/spreadsheet/slicer#setTitleTextStyle(TextStyle)) | Sets the text style of the slicer. | `Slicer` | not started |  |

## Class: [SortSpec](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec)

The sorting specification.

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getBackgroundColor()](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec#getBackgroundColor()) | Returns the background color used for sorting, or null if absent. | `Color\|null` | not started |  |
| [getDataSourceColumn()](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec#getDataSourceColumn()) | Gets the data source column the sort spec acts on. Returns null if this sort spec is not acting on a data source column. | `DataSourceColumn\|null` | not started |  |
| [getDimensionIndex()](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec#getDimensionIndex()) | Returns the dimension index or null if not linked to a local filter. | `Integer\|null` | not started |  |
| [getForegroundColor()](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec#getForegroundColor()) | Returns the foreground color used for sorting, or null if absent. | `Color\|null` | not started |  |
| [getSortOrder()](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec#getSortOrder()) | Returns the sort order. | `SortOrder` | not started |  |
| [isAscending()](https://developers.google.com/apps-script/reference/spreadsheet/sort-spec#isAscending()) | Returns whether the sort order is ascending. | `Boolean` | not started |  |

## Class: [Spreadsheet](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet)

Access and modify Google Sheets files. Common operations are adding new sheets and adding collaborators.

**Class Progress:** 20/142 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [addDeveloperMetadata(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addDeveloperMetadata(String)) | Adds developer metadata with the specified key to the top-level spreadsheet. | `Spreadsheet` | untested | [FakeSpreadsheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakespreadsheet.js#L200) |
| [addDeveloperMetadata(String,DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addDeveloperMetadata(String,DeveloperMetadataVisibility)) |  | `` | untested | [FakeSpreadsheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakespreadsheet.js#L200) |
| [addDeveloperMetadata(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addDeveloperMetadata(String,String)) |  | `` | untested | [FakeSpreadsheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakespreadsheet.js#L200) |
| [addDeveloperMetadata(String,String,DeveloperMetadataVisibility)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addDeveloperMetadata(String,String,DeveloperMetadataVisibility)) |  | `` | untested | [FakeSpreadsheet.addDeveloperMetadata](../src/services/spreadsheetapp/fakespreadsheet.js#L200) |
| [addEditor(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addEditor(String)) | Adds the given user to the list of editors for the Spreadsheet. If the user was already on the list of viewers, this method promotes the user out of the list of viewers. | `Spreadsheet` | untested | [FakeSpreadsheet.addEditor](../src/services/spreadsheetapp/fakespreadsheet.js#L174) |
| [addEditor(User)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addEditor(User)) | Adds the given user to the list of editors for the Spreadsheet. If the user was already on the list of viewers, this method promotes the user out of the list of viewers. | `Spreadsheet` | untested | [FakeSpreadsheet.addEditor](../src/services/spreadsheetapp/fakespreadsheet.js#L174) |
| [addEditors(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addEditors(String)) | Adds the given array of users to the list of editors for the Spreadsheet. If any of the users were already on the list of viewers, this method promotes them out of the list of viewers. | `Spreadsheet` | untested | [FakeSpreadsheet.addEditors](../src/services/spreadsheetapp/fakespreadsheet.js#L184) |
| [addMenu(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addMenu(String,Object)) |  | `` | not started |  |
| [addViewer(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addViewer(String)) | Adds the given user to the list of viewers for the Spreadsheet. If the user was already on the list of editors, this method has no effect. | `Spreadsheet` | untested | [FakeSpreadsheet.addViewer](../src/services/spreadsheetapp/fakespreadsheet.js#L169) |
| [addViewer(User)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addViewer(User)) | Adds the given user to the list of viewers for the Spreadsheet. If the user was already on the list of editors, this method has no effect. | `Spreadsheet` | untested | [FakeSpreadsheet.addViewer](../src/services/spreadsheetapp/fakespreadsheet.js#L169) |
| [addViewers(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#addViewers(String)) | Adds the given array of users to the list of viewers for the Spreadsheet. If any of the users were already on the list of editors, this method has no effect for them. | `Spreadsheet` | untested | [FakeSpreadsheet.addViewers](../src/services/spreadsheetapp/fakespreadsheet.js#L179) |
| [appendRow(Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#appendRow(Object)) | Appends a row to the bottom of the current data region in the sheet. If a cell's content begins with =, it's interpreted as a formula. | `Sheet` | completed | [FakeSpreadsheet.appendRow](../src/services/spreadsheetapp/fakespreadsheet.js#L595) |
| [autoResizeColumn(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#autoResizeColumn(Integer)) | Sets the width of the given column to fit its contents. | `Sheet` | untested | [FakeSpreadsheet.autoResizeColumn](../src/services/spreadsheetapp/fakespreadsheet.js#L650) |
| [copy(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#copy(String)) | Copies the spreadsheet and returns the new one. | `Spreadsheet` | not started |  |
| [createDeveloperMetadataFinder()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#createDeveloperMetadataFinder()) | Returns a DeveloperMetadataFinder for finding developer metadata within the scope of this spreadsheet. By default this considers all metadata associated with the spreadsheet, sheets, rows, and columns. | `DeveloperMetadataFinder` | untested | [FakeSpreadsheet.createDeveloperMetadataFinder](../src/services/spreadsheetapp/fakespreadsheet.js#L241) |
| [createTextFinder(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#createTextFinder(String)) | Creates a text finder for the spreadsheet, which can be used to find and replace text within the spreadsheet. The search starts from the first sheet of the spreadsheet. | `TextFinder` | untested | [FakeSpreadsheet.createTextFinder](../src/services/spreadsheetapp/fakespreadsheet.js#L1072) |
| [deleteActiveSheet()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#deleteActiveSheet()) | Deletes the currently active sheet. | `Sheet` | untested | [FakeSpreadsheet.deleteActiveSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L740) |
| [deleteColumn(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#deleteColumn(Integer)) | Deletes the column at the given column position. | `Sheet` | completed | [FakeSpreadsheet.deleteColumn](../src/services/spreadsheetapp/fakespreadsheet.js#L705) |
| [deleteColumns(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#deleteColumns(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.deleteColumns](../src/services/spreadsheetapp/fakespreadsheet.js#L698) |
| [deleteRow(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#deleteRow(Integer)) | Deletes the row at the given row position. | `Sheet` | completed | [FakeSpreadsheet.deleteRow](../src/services/spreadsheetapp/fakespreadsheet.js#L574) |
| [deleteRows(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#deleteRows(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.deleteRows](../src/services/spreadsheetapp/fakespreadsheet.js#L581) |
| [deleteSheet(Sheet)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#deleteSheet(Sheet)) | Deletes the specified sheet. | `` | completed | [FakeSpreadsheet.deleteSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L746) |
| [duplicateActiveSheet()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#duplicateActiveSheet()) | Duplicates the active sheet and makes it the active sheet. | `Sheet` | untested | [FakeSpreadsheet.duplicateActiveSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L732) |
| [getActiveCell()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getActiveCell()) | Returns the active cell in this sheet. | `Range` | not started |  |
| [getActiveRange()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getActiveRange()) | Returns the selected range in the active sheet, or null if there is no active range. If multiple ranges are selected this method returns only the last selected range. | `Range` | untested | [FakeSpreadsheet.getActiveRange](../src/services/spreadsheetapp/fakespreadsheet.js#L132) |
| [getActiveRangeList()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getActiveRangeList()) | Returns the list of active ranges in the active sheet or null if there are no active ranges. | `RangeList\|null` | untested | [FakeSpreadsheet.getActiveRangeList](../src/services/spreadsheetapp/fakespreadsheet.js#L521) |
| [getActiveSheet()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getActiveSheet()) | Gets the active sheet in a spreadsheet. | `Sheet` | completed | [FakeSpreadsheet.getActiveSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L158) |
| [getAs(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getAs(String)) | Return the data inside this object as a blob converted to the specified content type. This method adds the appropriate extension to the filename—for example, "myfile.pdf". However, it assumes that the part of the filename that follows the last period (if any) is an existing extension that should be replaced. Consequently, "ShoppingList.12.25.2014" becomes "ShoppingList.12.25.pdf". | `Blob` | not started |  |
| [getBandings()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getBandings()) | Returns all the bandings in this spreadsheet. | `Banding[]` | not started |  |
| [getBlob()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getBlob()) | Return the data inside this object as a blob. | `Blob` | not started |  |
| [getColumnWidth(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getColumnWidth(Integer)) | Gets the width in pixels of the given column. | `Integer` | untested | [FakeSpreadsheet.getColumnWidth](../src/services/spreadsheetapp/fakespreadsheet.js#L795) |
| [getCurrentCell()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getCurrentCell()) | Returns the current cell in the active sheet or null if there is no current cell. The current cell is the cell that has focus in the Google Sheets UI, and is highlighted by a dark border. There is never more than one current cell. When a user selects one or more cell ranges, one of the cells in the selection is the current cell. | `Range\|null` | untested | [FakeSpreadsheet.getCurrentCell](../src/services/spreadsheetapp/fakespreadsheet.js#L136) |
| [getDataRange()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataRange()) | Returns a Range corresponding to the dimensions in which data is present. | `Range` | completed | [FakeSpreadsheet.getDataRange](../src/services/spreadsheetapp/fakespreadsheet.js#L785) |
| [getDataSourceFormulas()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataSourceFormulas()) | Gets all the data source formulas. | `DataSourceFormula[]` | not started |  |
| [getDataSourcePivotTables()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataSourcePivotTables()) | Gets all the data source pivot tables. | `DataSourcePivotTable[]` | not started |  |
| [getDataSourceRefreshSchedules()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataSourceRefreshSchedules()) | Gets the refresh schedules of this spreadsheet. | `DataSourceRefreshSchedule[]` | not started |  |
| [getDataSourceSheets()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataSourceSheets()) | Returns all the data source sheets in the spreadsheet. | `DataSourceSheet[]` | not started |  |
| [getDataSourceTables()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataSourceTables()) | Gets all the data source tables. | `DataSourceTable[]` | not started |  |
| [getDataSources()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDataSources()) | Returns all the data sources in the spreadsheet. | `DataSource[]` | not started |  |
| [getDeveloperMetadata()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getDeveloperMetadata()) | Gets the developer metadata associated with the top-level spreadsheet. | `DeveloperMetadata[]` | untested | [FakeSpreadsheet.getDeveloperMetadata](../src/services/spreadsheetapp/fakespreadsheet.js#L283) |
| [getEditors()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getEditors()) | Gets the list of editors for this Spreadsheet. | `User[]` | untested | [FakeSpreadsheet.getEditors](../src/services/spreadsheetapp/fakespreadsheet.js#L305) |
| [getFormUrl()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getFormUrl()) | Returns the URL for the form that sends its responses to this spreadsheet, or null if this spreadsheet has no associated form. If multiple forms send responses to this spreadsheet, the form URL returned is indeterminate. As an alternative, per sheet form URL associations can be retrieved through the Sheet.getFormUrl() method. Throws an exception if the user does not have permission to edit the spreadsheet. | `String` | not started |  |
| [getFrozenColumns()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getFrozenColumns()) | Returns the number of frozen columns. | `Integer` | untested | [FakeSpreadsheet.getFrozenColumns](../src/services/spreadsheetapp/fakespreadsheet.js#L501) |
| [getFrozenRows()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getFrozenRows()) | Returns the number of frozen rows. | `Integer` | untested | [FakeSpreadsheet.getFrozenRows](../src/services/spreadsheetapp/fakespreadsheet.js#L488) |
| [getId()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getId()) | Gets a unique identifier for this spreadsheet. A spreadsheet ID can be extracted from its URL. For example, the spreadsheet ID in the URL https://docs.google.com/spreadsheets/d/abc1234567/edit#gid=0 is "abc1234567". | `String` | completed | [FakeSpreadsheet.getId](../src/services/spreadsheetapp/fakespreadsheet.js#L812) |
| [getImages()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getImages()) | Returns all over-the-grid images on the sheet. | `OverGridImage[]` | not started |  |
| [getIterativeCalculationConvergenceThreshold()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getIterativeCalculationConvergenceThreshold()) | Returns the threshold value used during iterative calculation. When the results of successive calculation differ by less than this value, the iterative calculation stops. | `Number` | untested | [FakeSpreadsheet.getIterativeCalculationConvergenceThreshold](../src/services/spreadsheetapp/fakespreadsheet.js#L468) |
| [getLastColumn()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getLastColumn()) | Returns the position of the last column that has content. | `Integer` | completed | [FakeSpreadsheet.getLastColumn](../src/services/spreadsheetapp/fakespreadsheet.js#L770) |
| [getLastRow()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getLastRow()) | Returns the position of the last row that has content. | `Integer` | completed | [FakeSpreadsheet.getLastRow](../src/services/spreadsheetapp/fakespreadsheet.js#L777) |
| [getMaxIterativeCalculationCycles()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getMaxIterativeCalculationCycles()) | Returns the maximum number of iterations to use during iterative calculation. | `Integer` | untested | [FakeSpreadsheet.getMaxIterativeCalculationCycles](../src/services/spreadsheetapp/fakespreadsheet.js#L454) |
| [getName()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getName()) | Gets the name of the document. | `String` | completed | [FakeSpreadsheet.getName](../src/services/spreadsheetapp/fakespreadsheet.js#L824) |
| [getNamedRanges()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getNamedRanges()) | Gets all the named ranges in this spreadsheet. | `NamedRange[]` | untested | [FakeSpreadsheet.getNamedRanges](../src/services/spreadsheetapp/fakespreadsheet.js#L1080) |
| [getNumSheets()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getNumSheets()) | Returns the number of sheets in this spreadsheet. | `Integer` | untested | [FakeSpreadsheet.getNumSheets](../src/services/spreadsheetapp/fakespreadsheet.js#L830) |
| [getOwner()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getOwner()) | Returns the owner of the document, or null for a document in a shared drive. | `User` | untested | [FakeSpreadsheet.getOwner](../src/services/spreadsheetapp/fakespreadsheet.js#L314) |
| [getPredefinedSpreadsheetThemes()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getPredefinedSpreadsheetThemes()) | Returns the list of predefined themes. | `SpreadsheetTheme[]` | not started |  |
| [getProtections(ProtectionType)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getProtections(ProtectionType)) | Gets an array of objects representing all protected ranges or sheets in the spreadsheet. | `Protection[]` | in progress | [FakeSpreadsheet.getProtections](../src/services/spreadsheetapp/fakespreadsheet.js#L334) |
| [getRange(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getRange(String)) | Returns the range as specified in A1 notation or R1C1 notation. | `Range` | completed | [FakeSpreadsheet.getRange](../src/services/spreadsheetapp/fakespreadsheet.js#L1051) |
| [getRangeByName(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getRangeByName(String)) | Returns a named range, or null if no range with the given name is found. If multiple sheets of the spreadsheet use the same range name, specify the sheet name without additional quotation marks — for example, getRangeByName('TaxRates') or getRangeByName('Sheet Name!TaxRates'), but not getRangeByName('"Sheet Name"!TaxRates'). | `Range` | untested | [FakeSpreadsheet.getRangeByName](../src/services/spreadsheetapp/fakespreadsheet.js#L1128) |
| [getRangeList(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getRangeList(String)) | Returns the RangeList collection representing the ranges in the same sheet specified by a non-empty list of A1 notations or R1C1 notations. | `RangeList` | not started |  |
| [getRecalculationInterval()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getRecalculationInterval()) | Returns the calculation interval for this spreadsheet. | `RecalculationInterval` | untested | [FakeSpreadsheet.getRecalculationInterval](../src/services/spreadsheetapp/fakespreadsheet.js#L402) |
| [getRowHeight(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getRowHeight(Integer)) | Gets the height in pixels of the given row. | `Integer` | untested | [FakeSpreadsheet.getRowHeight](../src/services/spreadsheetapp/fakespreadsheet.js#L805) |
| [getSelection()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSelection()) | Returns the current Selection in the spreadsheet. | `Selection` | untested | [FakeSpreadsheet.getSelection](../src/services/spreadsheetapp/fakespreadsheet.js#L527) |
| [getSheetById(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSheetById(Integer)) | Gets the sheet with the given ID. Use Sheet.getSheetId(). | `Sheet\|null` | untested | [FakeSpreadsheet.getSheetById](../src/services/spreadsheetapp/fakespreadsheet.js#L854) |
| [getSheetByName(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSheetByName(String)) | Returns a sheet with the given name. | `Sheet\|null` | untested | [FakeSpreadsheet.getSheetByName](../src/services/spreadsheetapp/fakespreadsheet.js#L863) |
| [getSheetId()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSheetId()) | Returns the ID of the sheet represented by this object. | `Integer` | completed | [FakeSpreadsheet.getSheetId](../src/services/spreadsheetapp/fakespreadsheet.js#L873) |
| [getSheetName()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSheetName()) | Returns the sheet name. | `String` | completed | [FakeSpreadsheet.getSheetName](../src/services/spreadsheetapp/fakespreadsheet.js#L882) |
| [getSheetValues(Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSheetValues(Integer,Integer,Integer,Integer)) |  | `` | not started |  |
| [getSheets()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSheets()) | Gets all the sheets in this spreadsheet. | `Sheet[]` | completed | [FakeSpreadsheet.getSheets](../src/services/spreadsheetapp/fakespreadsheet.js#L836) |
| [getSpreadsheetLocale()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSpreadsheetLocale()) | Gets the spreadsheet locale. | `String` | untested | [FakeSpreadsheet.getSpreadsheetLocale](../src/services/spreadsheetapp/fakespreadsheet.js#L413) |
| [getSpreadsheetTheme()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSpreadsheetTheme()) | Returns the current theme of the spreadsheet, or null if no theme is applied. | `SpreadsheetTheme\|null` | untested | [FakeSpreadsheet.getSpreadsheetTheme](../src/services/spreadsheetapp/fakespreadsheet.js#L551) |
| [getSpreadsheetTimeZone()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getSpreadsheetTimeZone()) | Gets the time zone for the spreadsheet. | `String` | untested | [FakeSpreadsheet.getSpreadsheetTimeZone](../src/services/spreadsheetapp/fakespreadsheet.js#L426) |
| [getUrl()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getUrl()) | Returns the URL for the given spreadsheet. | `String` | untested | [FakeSpreadsheet.getUrl](../src/services/spreadsheetapp/fakespreadsheet.js#L846) |
| [getViewers()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#getViewers()) | Gets the list of viewers and commenters for this Spreadsheet. | `User[]` | untested | [FakeSpreadsheet.getViewers](../src/services/spreadsheetapp/fakespreadsheet.js#L297) |
| [hideColumn(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#hideColumn(Range)) | Hides the column or columns in the given range. | `` | untested | [FakeSpreadsheet.hideColumn](../src/services/spreadsheetapp/fakespreadsheet.js#L643) |
| [hideRow(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#hideRow(Range)) | Hides the rows in the given range. | `` | untested | [FakeSpreadsheet.hideRow](../src/services/spreadsheetapp/fakespreadsheet.js#L588) |
| [insertColumnAfter(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertColumnAfter(Integer)) | Inserts a column after the given column position. | `Sheet` | completed | [FakeSpreadsheet.insertColumnAfter](../src/services/spreadsheetapp/fakespreadsheet.js#L616) |
| [insertColumnBefore(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertColumnBefore(Integer)) | Inserts a column before the given column position. | `Sheet` | completed | [FakeSpreadsheet.insertColumnBefore](../src/services/spreadsheetapp/fakespreadsheet.js#L664) |
| [insertColumnsAfter(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertColumnsAfter(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertColumnsAfter](../src/services/spreadsheetapp/fakespreadsheet.js#L636) |
| [insertColumnsBefore(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertColumnsBefore(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertColumnsBefore](../src/services/spreadsheetapp/fakespreadsheet.js#L657) |
| [insertDataSourceSheet(DataSourceSpec)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertDataSourceSheet(DataSourceSpec)) | Inserts a new DataSourceSheet in the spreadsheet and starts data execution. As a side effect, this also makes the new sheet the active sheet. | `DataSourceSheet` | untested | [FakeSpreadsheet.insertDataSourceSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L1006) |
| [insertImage(BlobSource,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertImage(BlobSource,Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertImage](../src/services/spreadsheetapp/fakespreadsheet.js#L163) |
| [insertImage(BlobSource,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertImage(BlobSource,Integer,Integer,Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertImage](../src/services/spreadsheetapp/fakespreadsheet.js#L163) |
| [insertImage(String,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertImage(String,Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertImage](../src/services/spreadsheetapp/fakespreadsheet.js#L163) |
| [insertImage(String,Integer,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertImage(String,Integer,Integer,Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertImage](../src/services/spreadsheetapp/fakespreadsheet.js#L163) |
| [insertRowAfter(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertRowAfter(Integer)) | Inserts a row after the given row position. | `Sheet` | completed | [FakeSpreadsheet.insertRowAfter](../src/services/spreadsheetapp/fakespreadsheet.js#L684) |
| [insertRowBefore(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertRowBefore(Integer)) | Inserts a row before the given row position. | `Sheet` | completed | [FakeSpreadsheet.insertRowBefore](../src/services/spreadsheetapp/fakespreadsheet.js#L677) |
| [insertRowsAfter(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertRowsAfter(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertRowsAfter](../src/services/spreadsheetapp/fakespreadsheet.js#L602) |
| [insertRowsBefore(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertRowsBefore(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.insertRowsBefore](../src/services/spreadsheetapp/fakespreadsheet.js#L629) |
| [insertSheet()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet()) | Inserts a new sheet into the spreadsheet, using a default sheet name. The new sheet becomes the active sheet. | `Sheet` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(Integer)) | Inserts a new sheet into the spreadsheet at the given index. The new sheet becomes the active sheet. | `Sheet` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(Integer,Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(Integer,Object)) |  | `` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(Object)) | Inserts a new sheet into the spreadsheet, using a default sheet name and optional advanced arguments. The new sheet becomes the active sheet. | `Sheet` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(String)) | Inserts a new sheet into the spreadsheet with the given name. The new sheet becomes the active sheet. | `Sheet` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(String,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(String,Integer)) |  | `` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(String,Integer,Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(String,Integer,Object)) |  | `` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheet(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheet(String,Object)) |  | `` | in progress | [FakeSpreadsheet.insertSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L915) |
| [insertSheetWithDataSourceTable(DataSourceSpec)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#insertSheetWithDataSourceTable(DataSourceSpec)) | Inserts a new sheet in the spreadsheet, creates a DataSourceTable spanning the entire sheet with the given data source specification, and starts data execution. As a side effect, makes the new sheet the active sheet. | `Sheet` | not started |  |
| [isColumnHiddenByUser(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#isColumnHiddenByUser(Integer)) | Returns whether the given column is hidden by the user. | `Boolean` | untested | [FakeSpreadsheet.isColumnHiddenByUser](../src/services/spreadsheetapp/fakespreadsheet.js#L671) |
| [isIterativeCalculationEnabled()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#isIterativeCalculationEnabled()) | Returns whether iterative calculation is activated in this spreadsheet. | `Boolean` | untested | [FakeSpreadsheet.isIterativeCalculationEnabled](../src/services/spreadsheetapp/fakespreadsheet.js#L440) |
| [isRowHiddenByFilter(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#isRowHiddenByFilter(Integer)) | Returns whether the given row is hidden by a filter (not a filter view). | `Boolean` | not started |  |
| [isRowHiddenByUser(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#isRowHiddenByUser(Integer)) | Returns whether the given row is hidden by the user. | `Boolean` | untested | [FakeSpreadsheet.isRowHiddenByUser](../src/services/spreadsheetapp/fakespreadsheet.js#L623) |
| [moveActiveSheet(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#moveActiveSheet(Integer)) | Moves the active sheet to the given position in the list of sheets. Throws an exception if the position is negative or greater than the number of sheets. | `` | not started |  |
| [moveChartToObjectSheet(EmbeddedChart)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#moveChartToObjectSheet(EmbeddedChart)) | Creates a new SheetType.OBJECT sheet and moves the provided chart to it. If the chart is already on its own sheet, that sheet is returned without creating a new one. | `Sheet` | not started |  |
| [refreshAllDataSources()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#refreshAllDataSources()) | Refreshes all supported data sources and their linked data source objects, skipping invalid data source objects. | `` | not started |  |
| [removeEditor(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#removeEditor(String)) | Removes the given user from the list of editors for the Spreadsheet. This method doesn't block users from accessing the Spreadsheet if they belong to a class of users who have general access—for example, if the Spreadsheet is shared with the user's entire domain, or if the Spreadsheet is in a shared drive that the user can access. | `Spreadsheet` | untested | [FakeSpreadsheet.removeEditor](../src/services/spreadsheetapp/fakespreadsheet.js#L194) |
| [removeEditor(User)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#removeEditor(User)) | Removes the given user from the list of editors for the Spreadsheet. This method doesn't block users from accessing the Spreadsheet if they belong to a class of users who have general access—for example, if the Spreadsheet is shared with the user's entire domain, or if the Spreadsheet is in a shared drive that the user can access. | `Spreadsheet` | untested | [FakeSpreadsheet.removeEditor](../src/services/spreadsheetapp/fakespreadsheet.js#L194) |
| [removeMenu(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#removeMenu(String)) | Removes a menu that was added by addMenu(name, subMenus). The name argument should have the same value as the corresponding call to addMenu(name, subMenus). | `` | not started |  |
| [removeNamedRange(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#removeNamedRange(String)) | Deletes a named range with the given name. Throws an exception if no range with the given name is found in the spreadsheet. | `` | not started |  |
| [removeViewer(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#removeViewer(String)) | Removes the given user from the list of viewers and commenters for the Spreadsheet. This method has no effect if the user is an editor, not a viewer or commenter. This method also doesn't block users from accessing the Spreadsheet if they belong to a class of users who have general access—for example, if the Spreadsheet is shared with the user's entire domain, or if the Spreadsheet is in a shared drive that the user can access. | `Spreadsheet` | untested | [FakeSpreadsheet.removeViewer](../src/services/spreadsheetapp/fakespreadsheet.js#L189) |
| [removeViewer(User)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#removeViewer(User)) | Removes the given user from the list of viewers and commenters for the Spreadsheet. This method has no effect if the user is an editor, not a viewer. This method also doesn't block users from accessing the Spreadsheet if they belong to a class of users who have general access—for example, if the Spreadsheet is shared with the user's entire domain, or if the Spreadsheet is in a shared drive that the user can access. | `Spreadsheet` | untested | [FakeSpreadsheet.removeViewer](../src/services/spreadsheetapp/fakespreadsheet.js#L189) |
| [rename(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#rename(String)) | Renames the document. | `` | untested | [FakeSpreadsheet.rename](../src/services/spreadsheetapp/fakespreadsheet.js#L712) |
| [renameActiveSheet(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#renameActiveSheet(String)) | Renames the current active sheet to the given new name. | `` | untested | [FakeSpreadsheet.renameActiveSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L725) |
| [resetSpreadsheetTheme()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#resetSpreadsheetTheme()) | Removes the applied theme and sets the default theme on the spreadsheet. | `SpreadsheetTheme` | untested | [FakeSpreadsheet.resetSpreadsheetTheme](../src/services/spreadsheetapp/fakespreadsheet.js#L567) |
| [setActiveRange(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setActiveRange(Range)) | Sets the specified range as the active range in the active sheet, with the top left cell in the range as the current cell. | `Range` | untested | [FakeSpreadsheet.setActiveRange](../src/services/spreadsheetapp/fakespreadsheet.js#L98) |
| [setActiveRangeList(RangeList)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setActiveRangeList(RangeList)) | Sets the specified list of ranges as the active ranges in the active sheet. The last range in the list is set as the active range. | `RangeList` | untested | [FakeSpreadsheet.setActiveRangeList](../src/services/spreadsheetapp/fakespreadsheet.js#L111) |
| [setActiveSelection(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setActiveSelection(Range)) | Sets the active selection region for this sheet. | `Range` | untested | [FakeSpreadsheet.setActiveSelection](../src/services/spreadsheetapp/fakespreadsheet.js#L119) |
| [setActiveSelection(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setActiveSelection(String)) | Sets the active selection, as specified in A1 notation or R1C1 notation. | `Range` | untested | [FakeSpreadsheet.setActiveSelection](../src/services/spreadsheetapp/fakespreadsheet.js#L119) |
| [setActiveSheet(Sheet)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setActiveSheet(Sheet)) | Sets the given sheet to be the active sheet in the spreadsheet. The Google Sheets UI displays the chosen sheet unless the sheet belongs to a different spreadsheet. | `Sheet` | completed | [FakeSpreadsheet.setActiveSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L151) |
| [setActiveSheet(Sheet,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setActiveSheet(Sheet,Boolean)) |  | `` | completed | [FakeSpreadsheet.setActiveSheet](../src/services/spreadsheetapp/fakespreadsheet.js#L151) |
| [setColumnWidth(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setColumnWidth(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.setColumnWidth](../src/services/spreadsheetapp/fakespreadsheet.js#L892) |
| [setCurrentCell(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setCurrentCell(Range)) | Sets the specified cell as the current cell. | `Range` | untested | [FakeSpreadsheet.setCurrentCell](../src/services/spreadsheetapp/fakespreadsheet.js#L140) |
| [setFrozenColumns(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setFrozenColumns(Integer)) | Freezes the given number of columns. If zero, no columns are frozen. | `` | untested | [FakeSpreadsheet.setFrozenColumns](../src/services/spreadsheetapp/fakespreadsheet.js#L494) |
| [setFrozenRows(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setFrozenRows(Integer)) | Freezes the given number of rows. If zero, no rows are frozen. | `` | untested | [FakeSpreadsheet.setFrozenRows](../src/services/spreadsheetapp/fakespreadsheet.js#L481) |
| [setIterativeCalculationConvergenceThreshold(Number)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setIterativeCalculationConvergenceThreshold(Number)) | Sets the minimum threshold value for iterative calculation. When the results of successive calculation differ by less than this value, the iterative calculation stops. This value must be non-negative, and defaults to 0.05. | `Spreadsheet` | untested | [FakeSpreadsheet.setIterativeCalculationConvergenceThreshold](../src/services/spreadsheetapp/fakespreadsheet.js#L460) |
| [setIterativeCalculationEnabled(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setIterativeCalculationEnabled(Boolean)) | Sets whether iterative calculation is activated in this spreadsheet. If the maximum number of calculation cycles and convergence threshold have not previously been set when the calculation is activated, they default to 50 and 0.05 respectively. If either has been set previously, they retain their previous values. | `Spreadsheet` | untested | [FakeSpreadsheet.setIterativeCalculationEnabled](../src/services/spreadsheetapp/fakespreadsheet.js#L432) |
| [setMaxIterativeCalculationCycles(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setMaxIterativeCalculationCycles(Integer)) | Sets the maximum number of calculation iterations that should be performed during iterative calculation. This value must be between 1 and 10,000 (inclusive), and defaults to 50. | `Spreadsheet` | untested | [FakeSpreadsheet.setMaxIterativeCalculationCycles](../src/services/spreadsheetapp/fakespreadsheet.js#L446) |
| [setNamedRange(String,Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setNamedRange(String,Range)) |  | `` | untested | [FakeSpreadsheet.setNamedRange](../src/services/spreadsheetapp/fakespreadsheet.js#L1099) |
| [setRecalculationInterval(RecalculationInterval)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setRecalculationInterval(RecalculationInterval)) | Sets how often this spreadsheet should recalculate. | `Spreadsheet` | untested | [FakeSpreadsheet.setRecalculationInterval](../src/services/spreadsheetapp/fakespreadsheet.js#L474) |
| [setRowHeight(Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setRowHeight(Integer,Integer)) |  | `` | untested | [FakeSpreadsheet.setRowHeight](../src/services/spreadsheetapp/fakespreadsheet.js#L902) |
| [setSpreadsheetLocale(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setSpreadsheetLocale(String)) | Sets the spreadsheet locale. | `` | untested | [FakeSpreadsheet.setSpreadsheetLocale](../src/services/spreadsheetapp/fakespreadsheet.js#L406) |
| [setSpreadsheetTheme(SpreadsheetTheme)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setSpreadsheetTheme(SpreadsheetTheme)) | Sets a theme on the spreadsheet. | `SpreadsheetTheme` | untested | [FakeSpreadsheet.setSpreadsheetTheme](../src/services/spreadsheetapp/fakespreadsheet.js#L560) |
| [setSpreadsheetTimeZone(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setSpreadsheetTimeZone(String)) | Sets the time zone for the spreadsheet. | `` | untested | [FakeSpreadsheet.setSpreadsheetTimeZone](../src/services/spreadsheetapp/fakespreadsheet.js#L419) |
| [show(Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#show(Object)) | Displays a custom user interface component in a dialog centered in the user's browser's viewport. The server-side script's execution is not suspended. To communicate with the server side, the user interface component must make asynchronous callbacks to the server-side script. | `` | untested | [FakeSpreadsheet.show](../src/services/spreadsheetapp/fakespreadsheet.js#L543) |
| [sort(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#sort(Integer)) | Sorts a sheet by column, ascending. | `Sheet` | not started |  |
| [sort(Integer,Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#sort(Integer,Boolean)) |  | `` | not started |  |
| [toast(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#toast(String)) | Shows a popup window in the lower right corner of the spreadsheet with the given message. | `` | untested | [FakeSpreadsheet.toast](../src/services/spreadsheetapp/fakespreadsheet.js#L539) |
| [toast(String,String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#toast(String,String)) |  | `` | untested | [FakeSpreadsheet.toast](../src/services/spreadsheetapp/fakespreadsheet.js#L539) |
| [toast(String,String,Number)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#toast(String,String,Number)) |  | `` | untested | [FakeSpreadsheet.toast](../src/services/spreadsheetapp/fakespreadsheet.js#L539) |
| [unhideColumn(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#unhideColumn(Range)) | Unhides the column in the given range. | `` | untested | [FakeSpreadsheet.unhideColumn](../src/services/spreadsheetapp/fakespreadsheet.js#L507) |
| [unhideRow(Range)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#unhideRow(Range)) | Unhides the row in the given range. | `` | untested | [FakeSpreadsheet.unhideRow](../src/services/spreadsheetapp/fakespreadsheet.js#L514) |
| [updateMenu(String,Object)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#updateMenu(String,Object)) |  | `` | untested | [FakeSpreadsheet.updateMenu](../src/services/spreadsheetapp/fakespreadsheet.js#L547) |
| [waitForAllDataExecutionsCompletion(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#waitForAllDataExecutionsCompletion(Integer)) | Waits until all the current executions in the spreadsheet complete, timing out after the provided number of seconds. Throws an exception if the executions are not completed when timing out, but does not cancel the data executions. | `` | not started |  |

## Class: [TextFinder](https://developers.google.com/apps-script/reference/spreadsheet/text-finder)

Find or replace text within a range, sheet or spreadsheet. Can also specify search options.

**Class Progress:** 0/12 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [findAll()](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#findAll()) | Returns all cells matching the search criteria. | `Range[]` | not started |  |
| [findNext()](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#findNext()) | Returns the next cell matching the search criteria. | `Range` | not started |  |
| [findPrevious()](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#findPrevious()) | Returns the previous cell matching the search criteria. | `Range` | not started |  |
| [getCurrentMatch()](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#getCurrentMatch()) | Returns the current cell matching the search criteria. | `Range` | not started |  |
| [ignoreDiacritics(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#ignoreDiacritics(Boolean)) | If true, configures the search to ignore diacritics while matching; otherwise the search matches diacritics. A diacritic is a sign, such as an accent or cedilla, which when written above or below a letter indicates a difference in pronunciation from the same letter when unmarked or differently marked. | `TextFinder` | not started |  |
| [matchCase(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#matchCase(Boolean)) | If true, configures the search to match the search text's case exactly, otherwise the search defaults to case-insensitive matching. | `TextFinder` | not started |  |
| [matchEntireCell(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#matchEntireCell(Boolean)) | If true, configures the search to match the entire contents of a cell; otherwise, the search defaults to partial matching. | `TextFinder` | not started |  |
| [matchFormulaText(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#matchFormulaText(Boolean)) | If true, configures the search to return matches that appear within formula text; otherwise cells with formulas are considered based on their displayed value. | `TextFinder` | not started |  |
| [replaceAllWith(String)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#replaceAllWith(String)) | Replaces all matches with the specified text. Returns the number of occurrences replaced, which may be different from the number of matched cells. | `Integer` | not started |  |
| [replaceWith(String)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#replaceWith(String)) | Replaces the search text in the currently matched cell with the specified text and returns the number of occurrences replaced. | `Integer` | not started |  |
| [startFrom(Range)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#startFrom(Range)) | Configures the search to start searching immediately after the specified cell range. | `TextFinder` | not started |  |
| [useRegularExpression(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-finder#useRegularExpression(Boolean)) | If true, configures the search to interpret the search string as a regular expression; otherwise the search interprets the search string as normal text. For more details on how to use regular expressions, refer to the Find and replace support page. | `TextFinder` | not started |  |

## Class: [TextRotation](https://developers.google.com/apps-script/reference/spreadsheet/text-rotation)

Access the text rotation settings for a cell.

**Class Progress:** 0/2 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getDegrees()](https://developers.google.com/apps-script/reference/spreadsheet/text-rotation#getDegrees()) | Gets the angle between standard text orientation and the current text orientation. For left-to-right text, positive angles are in the counterclockwise direction. If the text is set to stack vertically, this method returns 0. | `Integer` | not started |  |
| [isVertical()](https://developers.google.com/apps-script/reference/spreadsheet/text-rotation#isVertical()) | Returns true if the text is stacked vertically; returns false otherwise. | `Boolean` | not started |  |

## Class: [TextStyle](https://developers.google.com/apps-script/reference/spreadsheet/text-style)

The rendered style of text in a cell.

**Class Progress:** 0/8 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [copy()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#copy()) | Creates a text style builder initialized with the values of this text style. | `TextStyleBuilder` | not started |  |
| [getFontFamily()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#getFontFamily()) | Gets the font family of the text. Returns null if the font family isn't set or the corresponding RichTextValue has multiple runs with different font families. | `String` | not started |  |
| [getFontSize()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#getFontSize()) | Gets the font size of the text in points. Returns null if the font size isn't set or the corresponding RichTextValue has multiple runs with different font sizes. | `Integer` | not started |  |
| [getForegroundColorObject()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#getForegroundColorObject()) | Gets the font color of the text. Returns null if the font color isn't set or the corresponding RichTextValue has multiple runs with different font colors. | `Color\|null` | not started |  |
| [isBold()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#isBold()) | Gets whether or not the text is bold. Returns null if bold isn't set or the corresponding RichTextValue has multiple runs with different bold settings. | `Boolean` | not started |  |
| [isItalic()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#isItalic()) | Gets whether or not the cell is italic. Returns null if italic isn't set or the corresponding RichTextValue has multiple runs with different italic settings. | `Boolean` | not started |  |
| [isStrikethrough()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#isStrikethrough()) | Gets whether or not the cell has strikethrough. Returns null if strikethrough isn't set or the corresponding RichTextValue has multiple runs with different strikethrough settings. | `Boolean` | not started |  |
| [isUnderline()](https://developers.google.com/apps-script/reference/spreadsheet/text-style#isUnderline()) | Gets whether or not the cell is underlined. Returns null if underline isn't set or the corresponding RichTextValue has multiple runs with different underline settings. | `Boolean` | not started |  |

## Class: [SpreadsheetTheme](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme)

Access and modify existing themes. To set a theme on a spreadsheet, use Spreadsheet.setSpreadsheetTheme(theme).

**Class Progress:** 0/6 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getConcreteColor(ThemeColorType)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme#getConcreteColor(ThemeColorType)) | Returns the concrete Color for a valid theme color type. Throws exception if the theme color type is not set in the current theme. | `Color` | not started |  |
| [getFontFamily()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme#getFontFamily()) | Returns the font family of the theme, or null if it's a null theme. | `String\|null` | not started |  |
| [getThemeColors()](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme#getThemeColors()) | Returns a list of all possible theme color types for the current theme. | `ThemeColorType[]` | not started |  |
| [setConcreteColor(ThemeColorType,Color)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme#setConcreteColor(ThemeColorType,Color)) |  | `` | not started |  |
| [setConcreteColor(ThemeColorType,Integer,Integer,Integer)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme#setConcreteColor(ThemeColorType,Integer,Integer,Integer)) |  | `` | not started |  |
| [setFontFamily(String)](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-theme#setFontFamily(String)) | Sets the font family for the theme. | `SpreadsheetTheme` | not started |  |

## Class: [TextStyleBuilder](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder)

A builder for text styles.

**Class Progress:** 0/9 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [build()](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#build()) | Creates a text style from this builder. | `TextStyle` | not started |  |
| [setBold(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setBold(Boolean)) | Sets whether or not the text is bold. | `TextStyleBuilder` | not started |  |
| [setFontFamily(String)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setFontFamily(String)) | Sets the text font family, such as "Arial". | `TextStyleBuilder` | not started |  |
| [setFontSize(Integer)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setFontSize(Integer)) | Sets the text font size in points. | `TextStyleBuilder` | not started |  |
| [setForegroundColor(String)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setForegroundColor(String)) | Sets the text font color. | `TextStyleBuilder` | not started |  |
| [setForegroundColorObject(Color)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setForegroundColorObject(Color)) | Sets the text font color. | `TextStyleBuilder` | not started |  |
| [setItalic(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setItalic(Boolean)) | Sets whether or not the text is italic. | `TextStyleBuilder` | not started |  |
| [setStrikethrough(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setStrikethrough(Boolean)) | Sets whether or not the text has strikethrough. | `TextStyleBuilder` | not started |  |
| [setUnderline(Boolean)](https://developers.google.com/apps-script/reference/spreadsheet/text-style-builder#setUnderline(Boolean)) | Sets whether or not the text is underlined. | `TextStyleBuilder` | not started |  |

## Enum: [BandingTheme](https://developers.google.com/apps-script/reference/spreadsheet/banding-theme)

An enumeration of banding themes. Each theme consists of several complementary colors that are applied to different cells based on the banding settings.

**Class Progress:** 0/12 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `LIGHT_GREY` | A light grey banding theme. | not started |  |
| `CYAN` | A cyan banding theme. | not started |  |
| `GREEN` | A green banding theme. | not started |  |
| `YELLOW` | A yellow banding theme. | not started |  |
| `ORANGE` | An orange banding theme. | not started |  |
| `BLUE` | A blue banding theme. | not started |  |
| `TEAL` | A teal banding theme. | not started |  |
| `GREY` | A grey banding theme. | not started |  |
| `BROWN` | A brown banding theme. | not started |  |
| `LIGHT_GREEN` | A light green banding theme. | not started |  |
| `INDIGO` | An indigo banding theme. | not started |  |
| `PINK` | A pink banding theme. | not started |  |

## Class: [ThemeColor](https://developers.google.com/apps-script/reference/spreadsheet/theme-color)

A representation for a theme color.

**Class Progress:** 0/2 completed

| Method | Description | Return Type | Status | Implementation |
| --- | --- | --- | --- | --- |
| [getColorType()](https://developers.google.com/apps-script/reference/spreadsheet/theme-color#getColorType()) | Get the type of this color. | `ColorType` | not started |  |
| [getThemeColorType()](https://developers.google.com/apps-script/reference/spreadsheet/theme-color#getThemeColorType()) | Gets the theme color type of this color. | `ThemeColorType` | not started |  |

## Enum: [BooleanCriteria](https://developers.google.com/apps-script/reference/spreadsheet/boolean-criteria)

An enumeration representing the boolean criteria that can be used in conditional format or filter.

**Class Progress:** 0/24 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `CELL_EMPTY` | The criteria is met when a cell is empty. | not started |  |
| `CELL_NOT_EMPTY` | The criteria is met when a cell is not empty. | not started |  |
| `DATE_AFTER` | The criteria is met when a date is after the given value. | not started |  |
| `DATE_BEFORE` | The criteria is met when a date is before the given value. | not started |  |
| `DATE_EQUAL_TO` | The criteria is met when a date is equal to the given value. | not started |  |
| `DATE_NOT_EQUAL_TO` | The criteria is met when a date is not equal to the given value. | not started |  |
| `DATE_AFTER_RELATIVE` | The criteria is met when a date is after the relative date value. | not started |  |
| `DATE_BEFORE_RELATIVE` | The criteria is met when a date is before the relative date value. | not started |  |
| `DATE_EQUAL_TO_RELATIVE` | The criteria is met when a date is equal to the relative date value. | not started |  |
| `NUMBER_BETWEEN` | The criteria is met when a number that is between the given values. | not started |  |
| `NUMBER_EQUAL_TO` | The criteria is met when a number that is equal to the given value. | not started |  |
| `NUMBER_GREATER_THAN` | The criteria is met when a number that is greater than the given value. | not started |  |
| `NUMBER_GREATER_THAN_OR_EQUAL_TO` | The criteria is met when a number that is greater than or equal to the given value. | not started |  |
| `NUMBER_LESS_THAN` | The criteria is met when a number that is less than the given value. | not started |  |
| `NUMBER_LESS_THAN_OR_EQUAL_TO` | The criteria is met when a number that is less than or equal to the given value. | not started |  |
| `NUMBER_NOT_BETWEEN` | The criteria is met when a number that is not between the given values. | not started |  |
| `NUMBER_NOT_EQUAL_TO` | The criteria is met when a number that is not equal to the given value. | not started |  |
| `TEXT_CONTAINS` | The criteria is met when the input contains the given value. | not started |  |
| `TEXT_DOES_NOT_CONTAIN` | The criteria is met when the input does not contain the given value. | not started |  |
| `TEXT_EQUAL_TO` | The criteria is met when the input is equal to the given value. | not started |  |
| `TEXT_NOT_EQUAL_TO` | The criteria is met when the input is not equal to the given value. | not started |  |
| `TEXT_STARTS_WITH` | The criteria is met when the input begins with the given value. | not started |  |
| `TEXT_ENDS_WITH` | The criteria is met when the input ends with the given value. | not started |  |
| `CUSTOM_FORMULA` | The criteria is met when the input makes the given formula evaluate to true. | not started |  |

## Enum: [AutoFillSeries](https://developers.google.com/apps-script/reference/spreadsheet/auto-fill-series)

An enumeration of the types of series used to calculate auto-filled values. The manner in which these series affect calculated values differs depending on the type and amount of source data.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DEFAULT_SERIES` | Default. Auto-filling with this setting results in the empty cells in the expanded range being filled with increments of the existing values. | not started |  |
| `ALTERNATE_SERIES` | Auto-filling with this setting results in the empty cells in the expanded range being filled with copies of the existing values. | not started |  |

## Enum: [DataExecutionErrorCode](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-error-code)

An enumeration of data execution error codes.

**Class Progress:** 0/15 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DATA_EXECUTION_ERROR_CODE_UNSUPPORTED` | A data execution error code that is not supported in Apps Script. | not started |  |
| `NONE` | The data execution has no error. | not started |  |
| `TIME_OUT` | The data execution timed out. Please update the data source specification. | not started |  |
| `TOO_MANY_ROWS` | The data execution returns more rows than the limit. Please update the data source specification. | not started |  |
| `TOO_MANY_COLUMNS` | The data execution returns more columns than the limit. Please update the data source specification. | not started |  |
| `TOO_MANY_CELLS` | The data execution returns more cells than the limit. Please update the data source specification. | not started |  |
| `ENGINE` | Data execution engine error. Use DataExecutionStatus.getErrorMessage() for details. | not started |  |
| `PARAMETER_INVALID` | Invalid data execution parameter. The source cell must exist and contain only a number or text. Please update the data source specification. | not started |  |
| `UNSUPPORTED_DATA_TYPE` | The data execution returns unsupported data type. Please update the data source specification. For BigQuery, ARRAY or STRUCT type is not supported. | not started |  |
| `DUPLICATE_COLUMN_NAMES` | The data execution returns duplicate column names. Please update the data source specification. | not started |  |
| `INTERRUPTED` | The data execution is interrupted. Please refresh later. | not started |  |
| `OTHER` | Other errors. | not started |  |
| `TOO_MANY_CHARS_PER_CELL` | The data execution returns values that exceed the maximum characters allowed in a single cell. Please update the data source specification. | not started |  |
| `DATA_NOT_FOUND` | The database referenced by the data source is not found. Please update the data source specification. | not started |  |
| `PERMISSION_DENIED` | The user does not have access to the database referenced by the data source. Please update the data source specification or contact the owner of the billing project to request access. | not started |  |

## Enum: [DataExecutionState](https://developers.google.com/apps-script/reference/spreadsheet/data-execution-state)

An enumeration of data execution states.

**Class Progress:** 0/5 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DATA_EXECUTION_STATE_UNSUPPORTED` | A data execution state is not supported in Apps Script. | not started |  |
| `RUNNING` | The data execution has started and is running. | not started |  |
| `SUCCESS` | The data execution is completed and successful. | not started |  |
| `ERROR` | The data execution is completed and has errors. | not started |  |
| `NOT_STARTED` | The data execution has not started. | not started |  |

## Enum: [BorderStyle](https://developers.google.com/apps-script/reference/spreadsheet/border-style)

Styles that can be set on a range using Range.setBorder(top, left, bottom, right, vertical, horizontal, color, style).

**Class Progress:** 0/6 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DOTTED` | Dotted line borders. | not started |  |
| `DASHED` | Dashed line borders. | not started |  |
| `SOLID` | Thin solid line borders. | not started |  |
| `SOLID_MEDIUM` | Medium solid line borders. | not started |  |
| `SOLID_THICK` | Thick solid line borders. | not started |  |
| `DOUBLE` | Two solid line borders. | not started |  |

## Enum: [CopyPasteType](https://developers.google.com/apps-script/reference/spreadsheet/copy-paste-type)

An enumeration of possible special paste types.

**Class Progress:** 0/8 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `PASTE_NORMAL` | Paste values, formulas, formats and merges. | not started |  |
| `PASTE_NO_BORDERS` | Paste values, formulas, formats and merges but without borders. | not started |  |
| `PASTE_FORMAT` | Paste the format only. | not started |  |
| `PASTE_FORMULA` | Paste the formulas only. | not started |  |
| `PASTE_DATA_VALIDATION` | Paste the data validation only. | not started |  |
| `PASTE_VALUES` | Paste the values ONLY without formats, formulas or merges. | not started |  |
| `PASTE_CONDITIONAL_FORMATTING` | Paste the color rules only. | not started |  |
| `PASTE_COLUMN_WIDTHS` | Paste the column widths only. | not started |  |

## Enum: [DataSourceParameterType](https://developers.google.com/apps-script/reference/spreadsheet/data-source-parameter-type)

An enumeration of data source parameter types.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DATA_SOURCE_PARAMETER_TYPE_UNSUPPORTED` | A data source parameter type that is not supported in Apps Script. | not started |  |
| `CELL` | The data source parameter is valued based on a cell. | not started |  |

## Enum: [DataSourceRefreshScope](https://developers.google.com/apps-script/reference/spreadsheet/data-source-refresh-scope)

An enumeration of scopes for refreshes.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DATA_SOURCE_REFRESH_SCOPE_UNSUPPORTED` | The data source refresh scope is unsupported. | not started |  |
| `ALL_DATA_SOURCES` | The refresh applies to all data sources in the spreadsheet. | not started |  |

## Enum: [DataSourceType](https://developers.google.com/apps-script/reference/spreadsheet/data-source-type)

An enumeration of data source types.

**Class Progress:** 0/3 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DATA_SOURCE_TYPE_UNSUPPORTED` | A data source type that is not supported in Apps Script. | not started |  |
| `BIGQUERY` | A BigQuery data source. | not started |  |
| `LOOKER` | A Looker data source. | not started |  |

## Enum: [DateTimeGroupingRuleType](https://developers.google.com/apps-script/reference/spreadsheet/date-time-grouping-rule-type)

The types of date-time grouping rule.

**Class Progress:** 0/16 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `UNSUPPORTED` | A date-time grouping rule type that is not supported. | not started |  |
| `SECOND` | Group date-time by second, from 0 to 59. | not started |  |
| `MINUTE` | Group date-time by minute, from 0 to 59. | not started |  |
| `HOUR` | Group date-time by hour using a 24-hour system, from 0 to 23. | not started |  |
| `HOUR_MINUTE` | Group date-time by hour and minute using a 24-hour system, for example 19:45. | not started |  |
| `HOUR_MINUTE_AMPM` | Group date-time by hour and minute using a 12-hour system, for example 7:45 PM. | not started |  |
| `DAY_OF_WEEK` | Group date-time by day of week, for example Sunday. | not started |  |
| `DAY_OF_YEAR` | Group date-time by day of year, from 1 to 366. | not started |  |
| `DAY_OF_MONTH` | Group date-time by day of month, from 1 to 31. | not started |  |
| `DAY_MONTH` | Group date-time by day and month, for example 22-Nov. | not started |  |
| `MONTH` | Group date-time by month, for example Nov. | not started |  |
| `QUARTER` | Group date-time by quarter, for example Q1 (which represents Jan-Mar). | not started |  |
| `YEAR` | Group date-time by year, for example 2008. | not started |  |
| `YEAR_MONTH` | Group date-time by year and month, for example 2008-Nov. | not started |  |
| `YEAR_QUARTER` | Group date-time by year and quarter, for example 2008 Q4 . | not started |  |
| `YEAR_MONTH_DAY` | Group date-time by year, month, and day, for example 2008-11-22. | not started |  |

## Enum: [DataValidationCriteria](https://developers.google.com/apps-script/reference/spreadsheet/data-validation-criteria)

An enumeration representing the data validation criteria that can be set on a range.

**Class Progress:** 0/28 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DATE_AFTER` | Requires a date that is after the given value. | not started |  |
| `DATE_BEFORE` | Requires a date that is before the given value. | not started |  |
| `DATE_BETWEEN` | Requires a date that is between the given values. | not started |  |
| `DATE_EQUAL_TO` | Requires a date that is equal to the given value. | not started |  |
| `DATE_IS_VALID_DATE` | Requires a date. | not started |  |
| `DATE_NOT_BETWEEN` | Requires a date that is not between the given values. | not started |  |
| `DATE_ON_OR_AFTER` | Require a date that is on or after the given value. | not started |  |
| `DATE_ON_OR_BEFORE` | Requires a date that is on or before the given value. | not started |  |
| `NUMBER_BETWEEN` | Requires a number that is between the given values. | not started |  |
| `NUMBER_EQUAL_TO` | Requires a number that is equal to the given value. | not started |  |
| `NUMBER_GREATER_THAN` | Require a number that is greater than the given value. | not started |  |
| `NUMBER_GREATER_THAN_OR_EQUAL_TO` | Requires a number that is greater than or equal to the given value. | not started |  |
| `NUMBER_LESS_THAN` | Requires a number that is less than the given value. | not started |  |
| `NUMBER_LESS_THAN_OR_EQUAL_TO` | Requires a number that is less than or equal to the given value. | not started |  |
| `NUMBER_NOT_BETWEEN` | Requires a number that is not between the given values. | not started |  |
| `NUMBER_NOT_EQUAL_TO` | Requires a number that is not equal to the given value. | not started |  |
| `TEXT_CONTAINS` | Requires that the input contains the given value. | not started |  |
| `TEXT_DOES_NOT_CONTAIN` | Requires that the input does not contain the given value. | not started |  |
| `TEXT_EQUAL_TO` | Requires that the input is equal to the given value. | not started |  |
| `TEXT_IS_VALID_EMAIL` | Requires that the input is in the form of an email address. | not started |  |
| `TEXT_IS_VALID_URL` | Requires that the input is in the form of a URL. | not started |  |
| `VALUE_IN_LIST` | Requires that the input is equal to one of the given values. | not started |  |
| `VALUE_IN_RANGE` | Requires that the input is equal to a value in the given range. | not started |  |
| `CUSTOM_FORMULA` | Requires that the input makes the given formula evaluate to true. | not started |  |
| `CHECKBOX` | Requires that the input is a custom value or a boolean; rendered as a checkbox. | not started |  |
| `DATE_AFTER_RELATIVE` | Requires a date that is after the relative date value. | not started |  |
| `DATE_BEFORE_RELATIVE` | Requires a date that is before the relative date value. | not started |  |
| `DATE_EQUAL_TO_RELATIVE` | Requires a date that is equal to the relative date value. | not started |  |

## Enum: [Dimension](https://developers.google.com/apps-script/reference/spreadsheet/dimension)

An enumeration of possible directions along which data can be stored in a spreadsheet.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `COLUMNS` | The column (vertical) dimension. | not started |  |
| `ROWS` | The row (horizontal) dimension. | not started |  |

## Enum: [Direction](https://developers.google.com/apps-script/reference/spreadsheet/direction)

An enumeration representing the possible directions that one can move within a spreadsheet using the arrow keys.

**Class Progress:** 0/4 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `UP` | The direction of decreasing row indices. | not started |  |
| `DOWN` | The direction of increasing row indices. | not started |  |
| `PREVIOUS` | The direction of decreasing column indices. | not started |  |
| `NEXT` | The direction of increasing column indices. | not started |  |

## Enum: [GroupControlTogglePosition](https://developers.google.com/apps-script/reference/spreadsheet/group-control-toggle-position)

An enumeration representing the possible positions that a group control toggle can have.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `BEFORE` | The position where the control toggle is before the group (at lower indices). | not started |  |
| `AFTER` | The position where the control toggle is after the group (at higher indices). | not started |  |

## Enum: [FrequencyType](https://developers.google.com/apps-script/reference/spreadsheet/frequency-type)

An enumeration of frequency types.

**Class Progress:** 0/4 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `FREQUENCY_TYPE_UNSUPPORTED` | The frequency type is unsupported. | not started |  |
| `DAILY` | Refresh daily. | not started |  |
| `WEEKLY` | Refresh weekly, on given days of the week. | not started |  |
| `MONTHLY` | Refresh monthly, on given days of the month. | not started |  |

## Enum: [DeveloperMetadataVisibility](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-visibility)

An enumeration of the types of developer metadata visibility.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DOCUMENT` | Document-visible metadata is accessible from any developer project with access to the document. | not started |  |
| `PROJECT` | Project-visible metadata is only visible to and accessible by the developer project that created the metadata. Do not use project-visible developer metadata as a security mechanism or to store secrets. It can be exposed to users with view access to the document. | not started |  |

## Enum: [InterpolationType](https://developers.google.com/apps-script/reference/spreadsheet/interpolation-type)

An enumeration representing the interpolation options for calculating a value to be used in a GradientCondition in a ConditionalFormatRule.

**Class Progress:** 0/5 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `NUMBER` | Use the number as as specific interpolation point for a gradient condition. | not started |  |
| `PERCENT` | Use the number as a percentage interpolation point for a gradient condition. | not started |  |
| `PERCENTILE` | Use the number as a percentile interpolation point for a gradient condition. | not started |  |
| `MIN` | Infer the minimum number as a specific interpolation point for a gradient condition. | not started |  |
| `MAX` | Infer the maximum number as a specific interpolation point for a gradient condition. | not started |  |

## Enum: [PivotTableSummarizeFunction](https://developers.google.com/apps-script/reference/spreadsheet/pivot-table-summarize-function)

An enumeration of functions that summarize pivot table data.

**Class Progress:** 0/14 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `CUSTOM` | A custom function, this value is only valid for calculated fields. | not started |  |
| `SUM` | The SUM function | not started |  |
| `COUNTA` | The COUNTA function | not started |  |
| `COUNT` | The COUNT function | not started |  |
| `COUNTUNIQUE` | The COUNTUNIQUE function | not started |  |
| `AVERAGE` | The AVERAGE function | not started |  |
| `MAX` | The MAX function | not started |  |
| `MIN` | The MIN function | not started |  |
| `MEDIAN` | The MEDIAN function | not started |  |
| `PRODUCT` | The PRODUCT function | not started |  |
| `STDEV` | The STDEV function | not started |  |
| `STDEVP` | The STDEVP function | not started |  |
| `VAR` | The VAR function | not started |  |
| `VARP` | The VARP function | not started |  |

## Enum: [ProtectionType](https://developers.google.com/apps-script/reference/spreadsheet/protection-type)

An enumeration representing the parts of a spreadsheet that can be protected from edits.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `RANGE` | Protection for a range. | not started |  |
| `SHEET` | Protection for a sheet. | not started |  |

## Enum: [RecalculationInterval](https://developers.google.com/apps-script/reference/spreadsheet/recalculation-interval)

An enumeration representing the possible intervals used in spreadsheet recalculation.

**Class Progress:** 0/3 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `ON_CHANGE` | Recalculate only when values are changed. | not started |  |
| `MINUTE` | Recalculate when values are changed, and every minute. | not started |  |
| `HOUR` | Recalculate when values are changed, and every hour. | not started |  |

## Enum: [DeveloperMetadataLocationType](https://developers.google.com/apps-script/reference/spreadsheet/developer-metadata-location-type)

An enumeration of the types of developer metadata location types.

**Class Progress:** 0/4 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `SPREADSHEET` | The location type for developer metadata associated with the top-level spreadsheet. | not started |  |
| `SHEET` | The location type for developer metadata associated with a whole sheet. | not started |  |
| `ROW` | The location type for developer metadata associated with a row. | not started |  |
| `COLUMN` | The location type for developer metadata associated with a column. | not started |  |

## Enum: [PivotValueDisplayType](https://developers.google.com/apps-script/reference/spreadsheet/pivot-value-display-type)

An enumeration of ways to display a pivot value as a function of another value.

**Class Progress:** 0/4 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `DEFAULT` | Default. Displays pivot values as the actual value and not as a function of another value. | not started |  |
| `PERCENT_OF_ROW_TOTAL` | Displays pivot values as a percent of the total for that row. | not started |  |
| `PERCENT_OF_COLUMN_TOTAL` | Displays pivot values as a percent of the total for that column. | not started |  |
| `PERCENT_OF_GRAND_TOTAL` | Displays pivot values as a percent of the grand total. | not started |  |

## Enum: [RelativeDate](https://developers.google.com/apps-script/reference/spreadsheet/relative-date)

An enumeration representing the relative date options for calculating a value to be used in date-based BooleanCriteria.

**Class Progress:** 0/6 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `TODAY` | Dates compared against the current date. | not started |  |
| `TOMORROW` | Dates compared against the date after the current date. | not started |  |
| `YESTERDAY` | Dates compared against the date before the current date. | not started |  |
| `PAST_WEEK` | Dates that fall within the past week period. | not started |  |
| `PAST_MONTH` | Dates that fall within the past month period. | not started |  |
| `PAST_YEAR` | Dates that fall within the past year period. | not started |  |

## Enum: [ThemeColorType](https://developers.google.com/apps-script/reference/spreadsheet/theme-color-type)

An enum which describes various color entries supported in themes.

**Class Progress:** 0/10 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `UNSUPPORTED` | Represents a theme color that is not supported. | not started |  |
| `TEXT` | Represents the text color. | not started |  |
| `BACKGROUND` | Represents the color to use for chart's background. | not started |  |
| `ACCENT1` | Represents the first accent color. | not started |  |
| `ACCENT2` | Represents the second accent color. | not started |  |
| `ACCENT3` | Represents the third accent color. | not started |  |
| `ACCENT4` | Represents the fourth accent color. | not started |  |
| `ACCENT5` | Represents the fifth accent color. | not started |  |
| `ACCENT6` | Represents the sixth accent color. | not started |  |
| `HYPERLINK` | Represents the color to use for hyperlinks. | not started |  |

## Enum: [TextDirection](https://developers.google.com/apps-script/reference/spreadsheet/text-direction)

An enumerations of text directions.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `LEFT_TO_RIGHT` | Left-to-right text direction. | not started |  |
| `RIGHT_TO_LEFT` | Right-to-left text direction. | not started |  |

## Enum: [TextToColumnsDelimiter](https://developers.google.com/apps-script/reference/spreadsheet/text-to-columns-delimiter)

An enumeration of the types of preset delimiters that can split a column of text into multiple columns.

**Class Progress:** 0/4 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `COMMA` | "," delimiter. | not started |  |
| `SEMICOLON` | ";" delimiter. | not started |  |
| `PERIOD` | "." delimiter. | not started |  |
| `SPACE` | " " delimiter. | not started |  |

## Enum: [SortOrder](https://developers.google.com/apps-script/reference/spreadsheet/sort-order)

An enumeration representing the sort order.

**Class Progress:** 0/2 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `ASCENDING` | Ascending sort order. | not started |  |
| `DESCENDING` | Descending sort order. | not started |  |

## Enum: [SheetType](https://developers.google.com/apps-script/reference/spreadsheet/sheet-type)

The different types of sheets that can exist in a spreadsheet.

**Class Progress:** 0/3 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `GRID` | A sheet containing a grid. This is the default type. | not started |  |
| `OBJECT` | A sheet containing a single embedded object such as an EmbeddedChart. | not started |  |
| `DATASOURCE` | A sheet containing a DataSource. | not started |  |

## Enum: [ValueType](https://developers.google.com/apps-script/reference/spreadsheet/value-type)

An enumeration of value types returned by Range.getValue() and Range.getValues() from the Range class of the Spreadsheet service. The enumeration values listed below are in addition to Number, Boolean, Date, or String.

**Class Progress:** 0/1 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `IMAGE` | The value type when the cell contains an image. | not started |  |

## Enum: [WrapStrategy](https://developers.google.com/apps-script/reference/spreadsheet/wrap-strategy)

An enumeration of the strategies used to handle cell text wrapping.

**Class Progress:** 0/3 completed

| Property | Description | Status | Implementation |
| --- | --- | --- | --- |
| `WRAP` | Wrap lines that are longer than the cell width onto a new line. Single words that are longer than a line are wrapped at the character level. | not started |  |
| `OVERFLOW` | Overflow lines into the next cell, so long as that cell is empty. If the next cell over is non-empty, this behaves the same as CLIP. | not started |  |
| `CLIP` | Clip lines that are longer than the cell width. | not started |  |
