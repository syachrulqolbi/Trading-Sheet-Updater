/**
 * Symbol matching helpers.
 *
 * These candidates make matching tolerant between sheet symbols and API symbols,
 * for example BTCUSD vs BTC-USD, BBCA vs BBCA.JK, and AZN.LSE vs AZN.L.
 */

function buildApiSymbolCandidates_(symbol) {
  const raw = String(symbol || "").toUpperCase().trim();

  if (!raw) {
    return [];
  }

  const candidates = [
    normalizeSymbol_(raw),
    normalizeSymbol_(raw.replace(/\.JK$/, "")),
    normalizeSymbol_(raw.replace(/\.L$/, "")),
    normalizeSymbol_(raw.replace(/\.LSE$/, "")),
    normalizeSymbol_(raw.replace(/=X$/, "")),
    normalizeSymbol_(raw.replace(/-USD$/, "USD")),
    normalizeSymbol_(raw.replace(/USD=X$/, "USD"))
  ];

  return uniqueNonEmpty_(candidates);
}

function buildSheetSymbolCandidates_(symbol) {
  const raw = String(symbol || "").toUpperCase().trim();

  if (!raw) {
    return [];
  }

  const candidates = [
    normalizeSymbol_(raw),
    normalizeSymbol_(raw.replace(/\.JK$/, "")),
    normalizeSymbol_(raw + ".JK"),
    normalizeSymbol_(raw.replace(/\.LSE$/, "")),
    normalizeSymbol_(raw.replace(/\.L$/, "")),
    normalizeSymbol_(raw + ".LSE"),
    normalizeSymbol_(raw + ".L"),
    normalizeSymbol_(raw.replace(/=X$/, "")),
    normalizeSymbol_(raw + "=X"),
    normalizeSymbol_(raw.replace(/-USD$/, "USD")),
    normalizeSymbol_(raw.replace(/USD=X$/, "USD"))
  ];

  return uniqueNonEmpty_(candidates);
}

function normalizeSymbol_(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value)
    .toUpperCase()
    .trim()
    .replace(/[\s\/\-_.]/g, "");
}

function uniqueNonEmpty_(values) {
  const seen = {};
  const result = [];

  values.forEach(function(value) {
    if (value && !seen[value]) {
      seen[value] = true;
      result.push(value);
    }
  });

  return result;
}
