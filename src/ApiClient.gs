/**
 * Trading API client and API payload helpers.
 */

function fetchTradingApi_(endpoint) {
  const url = TRADING_API_BASE_URL.replace(/\/$/, "") + endpoint;

  const response = UrlFetchApp.fetch(url, {
    method: "get",
    muteHttpExceptions: true,
    headers: {
      "Accept": "application/json"
    }
  });

  const status = response.getResponseCode();
  const body = response.getContentText();

  if (status < 200 || status >= 300) {
    throw new Error("API request failed. Status: " + status + ". Body: " + body);
  }

  return JSON.parse(body);
}

function extractApiRows_(payload, assetKey) {
  if (Array.isArray(payload.data)) {
    return payload.data;
  }

  if (payload.data && Array.isArray(payload.data[assetKey])) {
    return payload.data[assetKey];
  }

  return [];
}

function extractApiUpdatedAt_(payload, assetKey) {
  if (payload.updated_at_by_asset && payload.updated_at_by_asset[assetKey]) {
    return payload.updated_at_by_asset[assetKey];
  }

  if (payload.updated_at) {
    return payload.updated_at;
  }

  return "";
}

function buildApiSymbolMap_(apiRows) {
  const map = {};

  apiRows.forEach(function(row) {
    const rawSymbol = row.symbol || row.Symbol || row.Pair || row.Ticker || row.ticker;
    const candidates = buildApiSymbolCandidates_(rawSymbol);

    candidates.forEach(function(candidate) {
      if (candidate) {
        map[candidate] = row;
      }
    });
  });

  return map;
}
