/**
 * Shared utility helpers.
 */

function showToast_(message, title, seconds) {
  try {
    SpreadsheetApp.getActiveSpreadsheet().toast(message, title, seconds);
  } catch (err) {
    Logger.log(message);
  }
}
