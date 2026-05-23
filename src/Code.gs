/**
 * Public entry points used by Google Sheets menu and Apps Script triggers.
 */

function onOpen(e) {
  try {
    SpreadsheetApp.getUi()
      .createMenu(TRADING_API_MENU_NAME)
      .addItem("Update All Sheets", "updateAllFromTradingApi")
      .addSeparator()
      .addItem("Update MT5 Stock", "updateMt5StockFromTradingApi")
      .addItem("Update ID Stock", "updateIdStockFromTradingApi")
      .addItem("Update Forex", "updateForexFromTradingApi")
      .addItem("Update Crypto", "updateCryptoFromTradingApi")
      .addSeparator()
      .addItem("Create Hourly Trigger", "createHourlyTradingApiTrigger")
      .addItem("Delete Triggers", "deleteTradingApiTriggers")
      .addToUi();
  } catch (err) {
    Logger.log("onOpen skipped because spreadsheet UI is not available: " + err);
  }
}

function updateAllFromTradingApi() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    SHEET_CONFIGS.forEach(function(config) {
      updateSheetFromTradingApi_(config);
    });

    showToast_("All trading sheets updated from Trading API", TRADING_API_MENU_NAME, 5);
  } finally {
    lock.releaseLock();
  }
}

function updateMt5StockFromTradingApi() {
  updateOneConfigByAssetKey_("mt5_stock");
}

function updateIdStockFromTradingApi() {
  updateOneConfigByAssetKey_("id_stock");
}

function updateForexFromTradingApi() {
  updateOneConfigByAssetKey_("forex");
}

function updateCryptoFromTradingApi() {
  updateOneConfigByAssetKey_("crypto");
}
