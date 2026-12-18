// Verificaciones del tablero de Las Camelias.
// Va en la planilla «Las Camelias · Respuestas del tablero»: Extensiones > Apps Script, reemplazar todo por este código y guardar.
// Para actualizar sin cambiar la URL: Implementar > Administrar implementaciones > lápiz > Versión: «Nueva versión» > Implementar.
// Primera vez: Implementar > Nueva implementación > Aplicación web · Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario.
// Cada respuesta es una fila de la hoja «Verificaciones»: fecha, quién, id y título de la pregunta, respuesta. Queda el historial.

const HOJA = 'Verificaciones';
const COLS = ['Fecha', 'Quién', 'id', 'Pregunta', 'Respuesta'];

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(HOJA);
  if (!h) { h = ss.insertSheet(HOJA); h.appendRow(COLS); h.setFrozenRows(1); }
  return h;
}

function limpio_(v, max) {
  const s = String(v == null ? '' : v).slice(0, max).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const v = hoja_().getDataRange().getValues();
  v.shift();
  const filas = v.filter(r => r[2]).map(r => ({
    fecha: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
    quien: String(r[1]), id: String(r[2]), pregunta: String(r[3]), respuesta: String(r[4])
  }));
  return salida_({ ok: true, filas: filas });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return salida_({ ok: false, error: 'formato' }); }
  const id = limpio_(d && d.id, 40);
  const resp = limpio_(d && d.respuesta, 4000);
  if (!id || !resp) return salida_({ ok: false, error: 'vacío' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    hoja_().appendRow([new Date(), limpio_(d.quien || 'Sin nombre', 80), id, limpio_(d.pregunta, 200), resp]);
    return salida_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
