/**
 * Financial Report Updater configuration.
 *
 * This script reads cached market data from the Trading API and writes only the
 * API-provided fields back into selected Google Sheet tabs.
 */

const TRADING_API_BASE_URL = "https://trading-api.sqnsportfolio.com";
const TRADING_API_MENU_NAME = "Trading API";
const TRADING_API_TRIGGER_HANDLER = "updateAllFromTradingApi";

const SHEET_CONFIGS = [
  {
    name: "MT5 Stock",
    gid: 1243629676,
    endpoint: "/markets/stocks/mt5",
    assetKey: "mt5_stock",
    headerRow: 2,
    symbolHeaders: ["Symbol", "Ticker", "Pair"],
    apiFields: [
      "Current Price",
      "Yield %",
      "Market Cap",
      "Low 52W",
      "High 52W",
      "P/E Ratio",
      "EPS",
      "1Y Target"
    ],
    lastUpdatedHeader: "Last Updated"
  },
  {
    name: "ID Stock",
    gid: 1892685403,
    endpoint: "/markets/stocks/id",
    assetKey: "id_stock",
    headerRow: 2,
    symbolHeaders: ["Symbol", "Ticker", "Pair"],
    apiFields: [
      "Current Price",
      "Annual Return % (5Y)",
      "Yield %",
      "Market Cap",
      "Low 52W",
      "High 52W",
      "P/E Ratio",
      "EPS",
      "1Y Target"
    ],
    lastUpdatedHeader: "Last Updated"
  },
  {
    name: "Forex",
    gid: 1994520215,
    endpoint: "/markets/forex",
    assetKey: "forex",
    headerRow: 2,
    symbolHeaders: ["Symbol", "Pair", "Ticker"],
    apiFields: [
      "Current Price",
      "Low 52W",
      "High 52W"
    ],
    lastUpdatedHeader: "Last Updated"
  },
  {
    name: "Crypto",
    gid: 2048821090,
    endpoint: "/markets/crypto",
    assetKey: "crypto",
    headerRow: 2,
    symbolHeaders: ["Symbol", "Pair", "Ticker"],
    apiFields: [
      "Current Price",
      "Low 52W",
      "High 52W"
    ],
    lastUpdatedHeader: "Last Updated"
  }
];
