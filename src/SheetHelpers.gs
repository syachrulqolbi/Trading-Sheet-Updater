/**
 * Google Sheets helpers.
 */

function findSheetByGid_(spreadsheet, gid) {
  const sheets = spreadsheet.getSheets();

  for (let i = 0; i < sheets.length; i++) {
    if (String(sheets[i].getSheetId()) === String(gid)) {
      return sheets[i];
    }
  }

  return null;
}

function getHeaders_(sheet, headerRow) {
  const lastCol = sheet.getLastColumn();

  return sheet
    .getRange(headerRow, 1, 1, lastCol)
    .getValues()[0]
    .map(function(value) {
      return String(value || "").trim();
    });
}

function findFirstColumn_(headers, aliases) {
  const normalizedHeaders = {};

  headers.forEach(function(header, index) {
    normalizedHeaders[String(header).trim().toLowerCase()] = index + 1;
  });

  for (let i = 0; i < aliases.length; i++) {
    const key = String(aliases[i]).trim().toLowerCase();

    if (normalizedHeaders[key]) {
      return normalizedHeaders[key];
    }
  }

  return null;
}

function ensureColumn_(sheet, headerRow, columnName) {
  const headers = getHeaders_(sheet, headerRow);
  const existingCol = findFirstColumn_(headers, [columnName]);

  if (existingCol) {
    return existingCol;
  }

  const newCol = sheet.getLastColumn() + 1;
  sheet.getRange(headerRow, newCol).setValue(columnName);

  return newCol;
}
