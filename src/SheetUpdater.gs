/**
 * Sheet update orchestration.
 */

function updateOneConfigByAssetKey_(assetKey) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const config = SHEET_CONFIGS.find(function(item) {
      return item.assetKey === assetKey;
    });

    if (!config) {
      throw new Error("Config not found for assetKey: " + assetKey);
    }

    updateSheetFromTradingApi_(config);
  } finally {
    lock.releaseLock();
  }
}

function updateSheetFromTradingApi_(config) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = findSheetByGid_(ss, config.gid);

  if (!sheet) {
    throw new Error("Sheet not found for gid: " + config.gid + " / " + config.name);
  }

  const payload = fetchTradingApi_(config.endpoint);
  const apiRows = extractApiRows_(payload, config.assetKey);
  const apiUpdatedAt = extractApiUpdatedAt_(payload, config.assetKey);

  if (!apiRows.length) {
    throw new Error("API returned no rows for " + config.name);
  }

  const apiSymbolMap = buildApiSymbolMap_(apiRows);

  const headers = getHeaders_(sheet, config.headerRow);
  const symbolCol = findFirstColumn_(headers, config.symbolHeaders);

  if (!symbolCol) {
    throw new Error(
      "Could not find symbol column in " +
      config.name +
      ". Expected one of: " +
      config.symbolHeaders.join(", ")
    );
  }

  const targetColumns = {};

  config.apiFields.forEach(function(field) {
    targetColumns[field] = ensureColumn_(sheet, config.headerRow, field);
  });

  const lastUpdatedCol = ensureColumn_(sheet, config.headerRow, config.lastUpdatedHeader);

  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();

  if (lastRow <= config.headerRow) {
    return;
  }

  const dataRange = sheet.getRange(
    config.headerRow + 1,
    1,
    lastRow - config.headerRow,
    lastCol
  );

  const values = dataRange.getValues();

  let updatedCount = 0;
  let skippedCount = 0;

  for (let r = 0; r < values.length; r++) {
    const sheetSymbolRaw = values[r][symbolCol - 1];
    const symbolCandidates = buildSheetSymbolCandidates_(sheetSymbolRaw);

    if (!symbolCandidates.length) {
      skippedCount++;
      continue;
    }

    let apiRow = null;

    for (let i = 0; i < symbolCandidates.length; i++) {
      if (apiSymbolMap[symbolCandidates[i]]) {
        apiRow = apiSymbolMap[symbolCandidates[i]];
        break;
      }
    }

    if (!apiRow) {
      skippedCount++;
      continue;
    }

    let rowChanged = false;

    config.apiFields.forEach(function(field) {
      if (Object.prototype.hasOwnProperty.call(apiRow, field)) {
        const apiValue = apiRow[field];

        if (apiValue !== null && apiValue !== undefined && apiValue !== "") {
          values[r][targetColumns[field] - 1] = apiValue;
          rowChanged = true;
        }
      }
    });

    if (rowChanged && apiUpdatedAt) {
      values[r][lastUpdatedCol - 1] = apiUpdatedAt;
    }

    if (rowChanged) {
      updatedCount++;
    }
  }

  dataRange.setValues(values);

  showToast_(
    config.name + " updated: " + updatedCount + " rows. Skipped: " + skippedCount,
    TRADING_API_MENU_NAME,
    5
  );

  Logger.log(config.name + " updated: " + updatedCount + " rows. Skipped: " + skippedCount);
}
