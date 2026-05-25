# Financial Report Updater

A professional Google Apps Script project that syncs cached market data from the Trading API into a Google Sheets trading workbook.

The updater reads only from public Trading API `GET /markets/...` endpoints and writes only API-provided values into the sheet, plus a `Last Updated` column.

## What this project does

- Updates MT5 stock, ID stock, forex, and crypto sheets from the Trading API.
- Writes only the fields returned by the API.
- Adds or reuses a `Last Updated` column per sheet.
- Uses separate asset timestamps from `updated_at_by_asset` when available.
- Adds a custom Google Sheets menu named `Trading API`.
- Supports one-click manual update from the sheet menu.
- Supports an hourly Apps Script trigger for automatic sheet updates.
- Keeps the API cache refresh separate from the sheet update process.

## Architecture

```text
Cloud Scheduler
└── refreshes Trading API cache
    ├── /refresh/crypto
    ├── /refresh/forex
    ├── /refresh/stocks/id
    └── /refresh/stocks/mt5

Google Sheets Apps Script
└── reads cached Trading API data
    ├── GET /markets/crypto
    ├── GET /markets/forex
    ├── GET /markets/stocks/id
    └── GET /markets/stocks/mt5

Google Sheet
└── writes API fields + Last Updated
```

## Trading API base URL

```text
https://trading-api.sqnsportfolio.com
```

Configured in:

```text
src/Config.gs
```

## Supported sheets

| Sheet | GID | API endpoint | Asset key |
|---|---:|---|---|
| MT5 Stock | `1243629676` | `/markets/stocks/mt5` | `mt5_stock` |
| ID Stock | `1892685403` | `/markets/stocks/id` | `id_stock` |
| Forex | `1994520215` | `/markets/forex` | `forex` |
| Crypto | `2048821090` | `/markets/crypto` | `crypto` |

## Fields written by the updater

### MT5 stock

```text
Current Price
Yield %
Market Cap
Low 52W
High 52W
P/E Ratio
EPS
1Y Target
Last Updated
```

### ID stock

```text
Current Price
Annual Return % (5Y)
Yield %
Market Cap
Low 52W
High 52W
P/E Ratio
EPS
1Y Target
Last Updated
```

### Forex

```text
Current Price
Low 52W
High 52W
Last Updated
```

### Crypto

```text
Current Price
Low 52W
High 52W
Last Updated
```

## Repository structure

```text
financial-report-updater/
├── src/
│   ├── Code.gs           # Public entry points and Google Sheets menu
│   ├── Config.gs         # API URL, sheet GIDs, endpoints, and field config
│   ├── ApiClient.gs      # Trading API request and response helpers
│   ├── SheetUpdater.gs   # Main sheet update logic
│   ├── SheetHelpers.gs   # Google Sheets helper functions
│   ├── Symbols.gs        # Symbol matching and normalization helpers
│   ├── Triggers.gs       # Hourly trigger create/delete helpers
│   └── Utils.gs          # Shared utilities
├── docs/
│   ├── setup.md
│   ├── clasp-deployment.md
│   └── troubleshooting.md
├── tests/
│   └── README.md
├── scripts/
│   └── README.md
├── appsscript.json
├── package.json
├── .claspignore
├── .clasp.json.example
├── .gitignore
├── LICENSE
└── README.md
```

## Manual Apps Script setup

1. Open the Google Sheet.
2. Go to `Extensions → Apps Script`.
3. Create the same `.gs` files as the `src/` folder.
4. Copy each file content into Apps Script.
5. Save the project.
6. Return to the Google Sheet and refresh the page.
7. Use the new `Trading API` menu.

Detailed setup is in:

```text
docs/setup.md
```

## Menu actions

After reloading the Google Sheet, the script creates this menu:

```text
Trading API
├── Update All Sheets
├── Update MT5 Stock
├── Update ID Stock
├── Update Forex
├── Update Crypto
├── Create Hourly Trigger
└── Delete Triggers
```

## Optional clasp workflow

Install dependencies:

```bash
npm install
```

Login:

```bash
npm run login
```

Copy `.clasp.json.example` to `.clasp.json`, then add your Apps Script ID.

Push code:

```bash
npm run push
```

Open Apps Script:

```bash
npm run open
```

Detailed clasp workflow is in:

```text
docs/clasp-deployment.md
```

## Permissions

The project uses these Apps Script scopes:

```text
spreadsheets.currentonly
script.external_request
script.scriptapp
script.container.ui
```

These are required to update the active spreadsheet, fetch API data, create/delete triggers, and create the Google Sheets menu.

## Notes

- Do not manually run `onOpen` from the Apps Script editor.
- Run `updateAllFromTradingApi` from the Apps Script editor if you need manual testing.
- The recommended user flow is to reload the Google Sheet and use the `Trading API` menu.
- Cloud Scheduler should refresh the Trading API cache separately.
- This Apps Script should only read cached API values and write them into the sheet.

## Disclaimer

This project only syncs market data from your Trading API into Google Sheets. It does not provide trading advice, investment advice, or execution automation.
