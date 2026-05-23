# Troubleshooting

## Error: Cannot call SpreadsheetApp.getUi() from this context

Do not manually run `onOpen` from the Apps Script editor.

Use one of these instead:

```text
updateAllFromTradingApi
updateMt5StockFromTradingApi
updateIdStockFromTradingApi
updateForexFromTradingApi
updateCryptoFromTradingApi
```

Or reload the Google Sheet and use the `Trading API` menu.

## Menu does not appear

1. Save the Apps Script project.
2. Go back to the Google Sheet.
3. Reload the page.
4. Wait a few seconds.
5. Check the top menu for `Trading API`.

## No rows update

Check these items:

1. The API endpoint returns data.
2. The sheet has a `Symbol`, `Pair`, or `Ticker` column.
3. Header row is correct.
4. Symbols in the sheet match symbols returned by the API.

If your header is on row 1 instead of row 2, change each config:

```javascript
headerRow: 2
```

into:

```javascript
headerRow: 1
```

## API request failed

Test endpoint in browser or PowerShell:

```powershell
curl.exe "https://trading-api.sqnsportfolio.com/markets/crypto"
```

If this fails, fix the Trading API first.

## Trigger not working

In Apps Script:

```text
Triggers → Project triggers
```

Delete old triggers, then run from the sheet menu:

```text
Trading API → Create Hourly Trigger
```
