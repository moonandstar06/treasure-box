/**
 * Treasure Box group wall: Google Apps Script backend.
 * Paste this into Extensions > Apps Script of a new Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 */

const SHEET_ID = '1201O0C1ppGf0T3mf-nksimSYmq03z44cMaYbiildXXE'; // your Treasure Box Wall sheet
const SHEET_NAME = 'Wall';
const TYPES = ['gift', 'hard', 'surprise', 'word'];

function getSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Updated', 'Name', 'Type', 'Text', 'Device']);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Read the wall
function doGet() {
  const rows = getSheet_().getDataRange().getValues().slice(1);
  const items = rows
    .filter(r => r[3] !== '' && TYPES.indexOf(String(r[2])) >= 0)
    .map(r => ({
      updated: new Date(r[0]).toISOString(),
      name: String(r[1]),
      type: String(r[2]),
      text: unguard_(String(r[3]))
    }))
    .sort((a, b) => b.updated.localeCompare(a.updated));
  return json_({ ok: true, items: items });
}

// Replace one lady's shared slips with what she sends
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse(e.postData.contents);
    const device = String(body.device || '').slice(0, 64);
    const name = String(body.name || '').trim().slice(0, 40);
    if (!device || !name) return json_({ ok: false, error: 'Missing name' });

    const items = (body.items || [])
      .filter(i => TYPES.indexOf(i.type) >= 0 && String(i.text || '').trim())
      .slice(0, TYPES.length)
      .map(i => ({ type: i.type, text: String(i.text).trim().slice(0, 500) }));

    const sh = getSheet_();
    const data = sh.getDataRange().getValues();
    const oldTimes = {};
    for (let r = data.length - 1; r >= 1; r--) {
      if (String(data[r][4]) === device) {
        oldTimes[data[r][2] + '|' + unguard_(String(data[r][3]))] = data[r][0];
        sh.deleteRow(r + 1);
      }
    }
    const now = new Date();
    items.forEach(i => {
      const kept = oldTimes[i.type + '|' + i.text];
      sh.appendRow([kept || now, guard_(name), i.type, guard_(i.text), device]);
    });
    return json_({ ok: true, count: items.length });
  } catch (err) {
    return json_({ ok: false, error: 'Bad request' });
  } finally {
    lock.releaseLock();
  }
}

// Stop text that starts with = + - @ from turning into a formula
function guard_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }
function unguard_(s) { return s; } // Sheets hides the leading ' on read

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
