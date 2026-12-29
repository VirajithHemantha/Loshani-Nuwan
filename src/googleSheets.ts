type SheetName = 'rsvp' | 'wish';

type SheetPayload = Record<string, string | number>;

// Web app URL of google-apps-script/code.gs (Apps Script > Deploy)
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx3zlnrlJ3-_Dj9_Uz6vDzBNgIZeioxMcYywjbutxlDfnyze3-3Lyd6WKU2GpPln8Q/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL in src/googleSheets.ts');
  }

  // A form-encoded body avoids a CORS preflight, so the script's reply can be read
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, payload: JSON.stringify(payload) }),
  });
  const result = await response.json();
  if (!result.ok) {
    throw new Error(result.error || 'The RSVP was not saved');
  }
}
