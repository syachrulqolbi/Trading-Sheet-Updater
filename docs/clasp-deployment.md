# clasp Deployment Guide

This is optional. Use this workflow if you want to manage Apps Script code from GitHub instead of manually pasting code in the Apps Script editor.

## 1. Install Node.js

Install Node.js LTS on your computer.

## 2. Install dependencies

```bash
npm install
```

## 3. Login to Google

```bash
npm run login
```

## 4. Create Apps Script project

Open Google Sheet:

```text
Extensions → Apps Script
```

Copy the script ID from Apps Script settings.

## 5. Create `.clasp.json`

Copy:

```bash
cp .clasp.json.example .clasp.json
```

Edit `.clasp.json`:

```json
{
  "scriptId": "YOUR_SCRIPT_ID",
  "rootDir": "."
}
```

## 6. Push code

```bash
npm run push
```

## 7. Open Apps Script

```bash
npm run open
```

## 8. Reload Google Sheet

Return to Google Sheets and reload the page.

You should see:

```text
Trading API
```

## Notes

Only these files are pushed by `.claspignore`:

```text
src/**
appsscript.json
```
