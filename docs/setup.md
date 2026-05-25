# Setup Guide

This guide sets up the Financial Report Updater manually inside Google Sheets.

## 1. Open Google Sheet

Open your trading workbook:

```text
https://docs.google.com/spreadsheets/d/1o1exoHTCrfG45V-mLuaDNPhMt_yWwAuGl06bLZYD_Kk/edit
```

## 2. Open Apps Script

In Google Sheets:

```text
Extensions → Apps Script
```

## 3. Create script files

Create these files in Apps Script:

```text
Code.gs
Config.gs
ApiClient.gs
SheetUpdater.gs
SheetHelpers.gs
Symbols.gs
Triggers.gs
Utils.gs
```

Copy the matching code from the repo `src/` folder into each Apps Script file.

## 4. Save project

Project name:

```text
Financial Report Updater
```

## 5. Reload Google Sheet

Go back to the Google Sheet and reload the page:

```text
Ctrl + R
```

## 6. Use menu

A new menu should appear:

```text
Trading API
```

Use:

```text
Trading API → Update All Sheets
```

## 7. Authorize permissions

On first run, Google will ask for authorization.

Choose your account, then allow access.

## 8. Create hourly trigger

From Google Sheet menu:

```text
Trading API → Create Hourly Trigger
```

This creates one hourly trigger that runs:

```text
updateAllFromTradingApi
```

## 9. Verify trigger

In Apps Script:

```text
Triggers → Project triggers
```

You should see an hourly trigger for:

```text
updateAllFromTradingApi
```
