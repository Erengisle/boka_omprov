// ============================================================
//  KONFIGURATION – fyll i dessa två värden innan deploy
// ============================================================
const SPREADSHEET_ID = 'KLISTRA_IN_DITT_SPREADSHEET_ID_HÄR';
const TEACHER_EMAIL  = 'KLISTRA_IN_DIN_EPOSTADRESS_HÄR';

// ============================================================
//  WEBB-APP
// ============================================================
function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Boka Omprov')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ============================================================
//  DATAHÄMTNING
// ============================================================
function getClasses() {
  const rows = _getSheet('Elever').getDataRange().getValues().slice(1);
  return [...new Set(rows.map(r => r[0]).filter(Boolean))].sort();
}

function getStudentsByClass(className) {
  const rows = _getSheet('Elever').getDataRange().getValues().slice(1);
  return rows
    .filter(r => r[0] === className)
    .map(r => ({ name: String(r[1]), email: String(r[2]) }))
    .sort((a, b) => a.name.localeCompare(b.name, 'sv'));
}

function getCourses() {
  const rows = _getSheet('Kurser').getDataRange().getValues().slice(1);
  return [...new Set(rows.map(r => r[0]).filter(Boolean))].sort();
}

function getAreasByCourse(course) {
  const rows = _getSheet('Kurser').getDataRange().getValues().slice(1);
  return rows
    .filter(r => r[0] === course && r[1])
    .map(r => String(r[1]))
    .sort((a, b) => a.localeCompare(b, 'sv'));
}

function getOverview() {
  const rows = _getSheet('Omprov').getDataRange().getValues();
  if (rows.length <= 1) return [];
  return rows.slice(1).map(r => ({
    className:   r[0],
    studentName: r[1],
    studentEmail:r[2],
    course:      r[3],
    area:        r[4],
    start:       r[5] ? new Date(r[5]).toISOString() : '',
    end:         r[6] ? new Date(r[6]).toISOString() : '',
    examType:    r[7],
    bookedAt:    r[8] ? new Date(r[8]).toISOString() : ''
  }));
}

// ============================================================
//  BOKNING
// ============================================================
function bookExam(data) {
  try {
    const { className, studentName, studentEmail, course, area, date, startTime, endTime, examType } = data;

    if (!studentEmail || !studentEmail.includes('@'))
      throw new Error('Ogiltig e-postadress för eleven.');

    const [y, mo, d]  = date.split('-').map(Number);
    const [sh, sm]    = startTime.split(':').map(Number);
    const [eh, em]    = endTime.split(':').map(Number);
    const start       = new Date(y, mo - 1, d, sh, sm);
    const end         = new Date(y, mo - 1, d, eh, em);

    if (end <= start) throw new Error('Sluttiden måste vara efter starttiden.');

    const title = `Omprov – ${studentName} (${course})`;
    const desc  = `Elev: ${studentName}\nKlass: ${className}\nKurs: ${course}\nOmråde: ${area}\nTyp: ${examType}`;

    CalendarApp.getDefaultCalendar().createEvent(title, start, end, {
      description: desc,
      guests: studentEmail,
      sendInvites: true
    });

    _getSheet('Omprov').appendRow([
      className, studentName, studentEmail,
      course, area, start, end, examType, new Date()
    ]);

    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
}

// ============================================================
//  SETUP – kör EN gång för att skapa flikar med rubriker
// ============================================================
function setupSheets() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  _ensureSheet(ss, 'Elever',  ['Klass', 'Namn', 'E-post']);
  _ensureSheet(ss, 'Kurser',  ['Kurs', 'Område']);
  _ensureSheet(ss, 'Omprov',  ['Klass', 'Namn', 'E-post', 'Kurs', 'Område', 'Start', 'Slut', 'Typ', 'Bokad']);

  SpreadsheetApp.getUi().alert('Flikar skapade/bekräftade!');
}

// ============================================================
//  INTERNA HJÄLPFUNKTIONER
// ============================================================
function _getSheet(name) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(name);
  if (!sheet) throw new Error(`Fliken "${name}" saknas. Kör setupSheets() först.`);
  return sheet;
}

function _ensureSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}
