/**
 * Trigger management.
 */

function createHourlyTradingApiTrigger() {
  deleteTradingApiTriggers();

  ScriptApp.newTrigger(TRADING_API_TRIGGER_HANDLER)
    .timeBased()
    .everyHours(1)
    .create();

  showToast_("Hourly Trading API trigger created", TRADING_API_MENU_NAME, 5);
}

function deleteTradingApiTriggers() {
  const handlerNames = [
    "updateAllFromTradingApi",
    "updateMt5StockFromTradingApi",
    "updateIdStockFromTradingApi",
    "updateForexFromTradingApi",
    "updateCryptoFromTradingApi"
  ];

  const triggers = ScriptApp.getProjectTriggers();

  triggers.forEach(function(trigger) {
    if (handlerNames.indexOf(trigger.getHandlerFunction()) !== -1) {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  showToast_("Trading API triggers deleted", TRADING_API_MENU_NAME, 5);
}
