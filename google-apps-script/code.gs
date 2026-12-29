// RSVP -> Google Sheet, for Deshani & Sampath's wedding invitation
const SPREADSHEET_ID = '1DNfOT8UHg2hC7mG07r0DxqeVEHEd1_krdmm5AGU0LHc';
const TAB_NAME = 'RSVP';
const HEADERS = ['Timestamp', 'Full Name', 'Guests', 'Wish'];

// Run this once from the editor: it asks for permission and creates the RSVP tab.
function setup() {
  getRsvpTab();
}

// Receives each RSVP from the website
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // guests replying at the same moment are saved one by one

    const payload = JSON.parse((e && e.parameter && e.parameter.payload) || '{}');
    const fullName = cleanText(payload.fullName);
    if (!fullName) {
      return jsonResponse({ ok: false, error: 'Full name is required.' });
    }

    getRsvpTab().appendRow([
      new Date(),
      fullName,
      Number(payload.guests) || 1,
      cleanText(payload.dietaryNotes), // the guest's wish
    ]);
    SpreadsheetApp.flush();

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check that it is running
function doGet() {
  return jsonResponse({ ok: true, message: 'RSVP service is running' });
}

function getRsvpTab() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const tab = spreadsheet.getSheetByName(TAB_NAME) || spreadsheet.insertSheet(TAB_NAME);
  if (tab.getLastRow() === 0) {
    tab.appendRow(HEADERS);
    tab.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    tab.setFrozenRows(1);
  }
  return tab;
}

// Trims the text and stops anything a guest types from running as a formula
function cleanText(value) {
  const text = String(value === null || value === undefined ? '' : value).trim().slice(0, 1000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
