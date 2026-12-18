// Respuestas de las preguntas del tablero de Las Camelias.
// 1. Crear una planilla de Google nueva (por ejemplo «Las Camelias · Respuestas del tablero»).
// 2. Extensiones > Apps Script. Reemplazar todo por este código y guardar.
// 3. Implementar > Nueva implementación > tipo «Aplicación web»:
//    Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario.
// 4. Copiar la URL que termina en /exec y pasársela a Claude (va en URL_ENVIO de preguntas.html).
// Cada envío es una fila nueva: fecha, nombre y una columna por pregunta. Queda el historial.

const HOJA = 'Respuestas';

function limpio_(v, max) {
  const s = String(v == null ? '' : v).slice(0, max).trim();
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function salida_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return salida_({ ok: false, error: 'formato' }); }
  const r = d && d.respuestas;
  if (!r || typeof r !== 'object') return salida_({ ok: false, error: 'vacío' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let h = ss.getSheetByName(HOJA);
    if (!h) { h = ss.insertSheet(HOJA); h.appendRow(['Fecha', 'Nombre']); h.setFrozenRows(1); }
    const cab = h.getRange(1, 1, 1, h.getLastColumn()).getValues()[0];
    const fila = [new Date(), limpio_(d.nombre || 'Sin nombre', 80)];
    Object.keys(r).slice(0, 40).forEach(preg => {
      const k = limpio_(preg, 200);
      let i = cab.indexOf(k);
      if (i < 0) { cab.push(k); i = cab.length - 1; h.getRange(1, i + 1).setValue(k); }
      const v = r[preg];
      const txt = typeof v === 'object' ? Object.keys(v).map(c => c + ': ' + v[c]).join('\n') : String(v);
      fila[i] = limpio_(txt, 4000);
    });
    for (let i = 0; i < cab.length; i++) if (fila[i] === undefined) fila[i] = '';
    h.appendRow(fila);
    return salida_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
