// Receives the booking form, saves each request as a row in a private Google Sheet and emails the artist.
// Setup steps are in README.md, "Connect the booking form".

var OWNER_EMAIL = 'name@example.com';   // where new requests are emailed
var SHEET_NAME = 'Requests';

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return ContentService.createTextOutput('ok');           // spam trap field was filled
  if (!p.name || !p.phone || p.consent !== 'yes') return ContentService.createTextOutput('missing');

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) sh.appendRow(['Received', 'Name', 'Phone', 'Email', 'Treatment', 'When', 'Notes', 'Language']);

  var row = [new Date(), p.name, p.phone, p.email, p.treatment, p.when, p.notes, p.lang].map(safe);
  sh.appendRow(row);

  MailApp.sendEmail({
    to: OWNER_EMAIL,
    subject: 'New booking request from ' + clean(p.name),
    body: 'Name: ' + clean(p.name) + '\nPhone: ' + clean(p.phone) + '\nEmail: ' + clean(p.email) +
          '\nTreatment: ' + clean(p.treatment) + '\nWhen: ' + clean(p.when) + '\nNotes: ' + clean(p.notes) +
          '\nLanguage: ' + clean(p.lang)
  });
  return ContentService.createTextOutput('ok');
}

function clean(v) { return String(v || '').slice(0, 1000); }
// Stops a cell that starts with = + - @ from being run as a spreadsheet formula.
function safe(v) { v = (v instanceof Date) ? v : clean(v); return (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v; }
