// Respuestas del tablero de Las Camelias (v3, 18/12/2026): Verificaciones y revisión del Calendario.
// Va en la planilla «Las Camelias · Respuestas del tablero»: Extensiones > Apps Script, reemplazar todo por este código y guardar.
// Para actualizar sin cambiar la URL: Implementar > Administrar implementaciones > lápiz > Versión: «Nueva versión» > Implementar.
// Primera vez: Implementar > Nueva implementación > Aplicación web · Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario.
// Hoja «Verificaciones»: una fila por respuesta (fecha, quién, id y título de la pregunta, respuesta).
// Hoja «Calendario»: una fila por revisión de un posteo (fecha, quién, id, posteo, día de publicación, estado, comentario).
// Las hojas se crean solas la primera vez que llega algo. Queda todo el historial.

const HOJAS = {
  verificaciones: { nombre: 'Verificaciones', cols: ['Fecha', 'Quién', 'id', 'Pregunta', 'Respuesta'] },
  calendario: { nombre: 'Calendario', cols: ['Fecha', 'Quién', 'id', 'Posteo', 'Publicación', 'Estado', 'Comentario'] }
};
const ESTADOS = ['Aprobado', 'Pide cambios', 'Comentario', 'Corregido'];

function hoja_(k) {
  const ss = SpreadsheetApp.getActiveSpreadsheet(), def = HOJAS[k];
  let h = ss.getSheetByName(def.nombre);
  if (!h) { h = ss.insertSheet(def.nombre); h.appendRow(def.cols); h.setFrozenRows(1); h.getRange(1, 1, 1, def.cols.length).setFontWeight('bold'); }
  return h;
}

function limpio_(v, max) {
  const s = String(v == null ? '' : v).slice(0, max).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function filas_(k) {
  const v = hoja_(k).getDataRange().getValues();
  v.shift();
  const f = x => x instanceof Date ? x.toISOString() : String(x);
  return v.filter(r => r[2]).map(r => k === 'calendario'
    ? { fecha: f(r[0]), quien: String(r[1]), id: String(r[2]), posteo: String(r[3]), publicacion: String(r[4]), estado: String(r[5]), comentario: String(r[6]) }
    : { fecha: f(r[0]), quien: String(r[1]), id: String(r[2]), pregunta: String(r[3]), respuesta: String(r[4]) });
}

function doGet() {
  return salida_({ ok: true, filas: filas_('verificaciones'), calendario: filas_('calendario') });
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return salida_({ ok: false, error: 'formato' }); }
  const k = d && d.hoja === 'calendario' ? 'calendario' : 'verificaciones';
  const id = limpio_(d && d.id, 40);
  const quien = limpio_(d.quien || 'Sin nombre', 80);
  let fila;
  if (k === 'calendario') {
    const estado = ESTADOS.indexOf(d.estado) >= 0 ? d.estado : 'Comentario';
    const com = limpio_(d.comentario, 4000);
    if (!id || (estado !== 'Aprobado' && estado !== 'Corregido' && !com)) return salida_({ ok: false, error: 'vacío' });
    fila = [new Date(), quien, id, limpio_(d.posteo, 200), limpio_(d.publicacion, 60), estado, com];
  } else {
    const resp = limpio_(d && d.respuesta, 4000);
    if (!id || !resp) return salida_({ ok: false, error: 'vacío' });
    fila = [new Date(), quien, id, limpio_(d.pregunta, 200), resp];
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    hoja_(k).appendRow(fila);
    return salida_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
