/** @OnlyCurrentDoc */
// Ghisa Workout: incollare in Estensioni → Apps Script di un foglio Google
const PAROLA = 'CAMBIAMI';   // scegli una parola segreta lunga
const GIORNI = 60;           // giorni di storico conservati

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const q = JSON.parse(e.postData.contents);
    if (PAROLA === 'CAMBIAMI' || q.token !== PAROLA) return out({ok: false, error: 'Parola segreta errata o non impostata'});
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = name => ss.getSheetByName(name) || ss.insertSheet(name);
    const rows = sh => sh.getLastRow() ? sh.getDataRange().getValues().map(r => r.map(String)) : [];
    const last = rows(sheet('Backup')).map(r => r[0]).join('');
    const history = rows(sheet('Storico'));
    if (q.action === 'restore') {
      const found = q.day ? history.find(r => r[0] === q.day) : null;
      const text = q.day ? (found ? found.slice(1).join('') : '') : last;
      return out(text ? {ok: true, data: JSON.parse(text)} : {ok: false, error: 'Nessuna copia trovata'});
    }
    const d = q.data;
    if (!d || !d.w || !d.ex || !d.sc || !d.log || !q.sheets) return out({ok: false, error: 'Dati non validi'});
    const text = JSON.stringify(d);
    const now = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'yyyy-MM-dd HH:mm:ss');
    const day = now.slice(0, 10);
    const keep = history.filter(r => r[0] !== day);
    // se i dati si dimezzano di colpo, metti da parte la copia precedente
    if (last && text.length < last.length / 2) keep.push(['salvato ' + now].concat(cut(last)));
    keep.push([day].concat(cut(text)));
    keep.sort((a, b) => b[0].localeCompare(a[0]));
    q.sheets.forEach(([name, data]) => write(sheet(name), data));
    write(sheet('Backup'), cut(text).map(c => [c]));
    write(sheet('Storico'), keep.slice(0, GIORNI));
    return out({ok: true, sheet: ss.getUrl()});
  } catch (err) {
    return out({ok: false, error: String(err)});
  } finally {
    lock.releaseLock();
  }
}
// una cella contiene al massimo 50.000 caratteri
function cut(text) { return text.match(/[\s\S]{1,45000}/gu); }
function write(sh, data) {
  const width = Math.max(...data.map(r => r.length));
  if (sh.getMaxRows() < data.length) sh.insertRowsAfter(sh.getMaxRows(), data.length - sh.getMaxRows());
  if (sh.getMaxColumns() < width) sh.insertColumnsAfter(sh.getMaxColumns(), width - sh.getMaxColumns());
  sh.clearContents();
  const full = data.map(r => r.concat(Array(width - r.length).fill('')));
  const range = sh.getRange(1, 1, full.length, width);
  range.setNumberFormats(full.map(r => r.map(v => typeof v === 'number' ? 'General' : '@')));
  // l'apostrofo impedisce che un testo venga letto come numero o formula
  range.setValues(full.map(r => r.map(v => typeof v === 'string' && v ? "'" + v : v)));
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
