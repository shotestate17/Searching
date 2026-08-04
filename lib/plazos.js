// Lógica de plazos FCRA / FDCPA. Fechas como cadenas 'YYYY-MM-DD' (sin zona horaria).

export function parseFecha(s) {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function fmtFecha(utcMs) {
  const d = new Date(utcMs);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

export function sumarDias(fecha, dias) {
  const t = parseFecha(fecha);
  if (t === null) return '';
  return fmtFecha(t + dias * 86400000);
}

// diasEntre('2026-01-01','2026-01-31') === 30
export function diasEntre(desde, hasta) {
  const a = parseFecha(desde);
  const b = parseFecha(hasta);
  if (a === null || b === null) return null;
  return Math.round((b - a) / 86400000);
}

export function hoy() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export const TIPOS_DISPUTA = {
  buro_611: 'Disputa al buró (FCRA §611)',
  furnisher_623: 'Disputa directa al furnisher (FCRA §623)',
  validacion_fdcpa: 'Solicitud de validación de deuda (FDCPA §809)',
  mov_611a7: 'Solicitud de método de verificación (FCRA §611(a)(7))',
};

/**
 * Fecha límite de una disputa.
 * - Buró (§611): 30 días desde que RECIBE. Si se envía información adicional
 *   dentro de esos 30 días, el plazo se extiende a 45 días.
 * - Furnisher (§623): 30 días desde recepción.
 * - Validación FDCPA: tras enviar la solicitud, el cobrador debe cesar el cobro
 *   hasta validar; se usa una ventana de seguimiento de 30 días.
 * - MOV (§611(a)(7)): el buró tiene 15 días para responder.
 * Base = fecha_recepcion (acuse); si aún no hay acuse, se estima con fecha_envio.
 */
export function calcularFechaLimite({ tipo, fecha_envio, fecha_recepcion, info_adicional_fecha }) {
  const base = fecha_recepcion || fecha_envio;
  if (!parseFecha(base)) return { fecha_limite: '', estimada: false };
  const estimada = !fecha_recepcion;

  let dias;
  if (tipo === 'mov_611a7') {
    dias = 15;
  } else if (tipo === 'buro_611' || tipo === 'furnisher_623' || tipo === 'validacion_fdcpa') {
    dias = 30;
  } else {
    dias = 30;
  }

  // Extensión a 45 días si se mandó información adicional dentro de la ventana de 30.
  if ((tipo === 'buro_611' || tipo === 'furnisher_623') && parseFecha(info_adicional_fecha)) {
    const delta = diasEntre(base, info_adicional_fecha);
    if (delta !== null && delta >= 0 && delta <= 30) dias = 45;
  }

  return { fecha_limite: sumarDias(base, dias), estimada };
}

// La solicitud de validación de deuda debe enviarse dentro de 30 días
// del primer contacto del cobrador (FDCPA §809(b)).
export function limiteSolicitarValidacion(fecha_primer_contacto) {
  if (!parseFecha(fecha_primer_contacto)) return '';
  return sumarDias(fecha_primer_contacto, 30);
}

/**
 * Semáforo:
 *  - 'resuelto'  → ya hay resultado registrado.
 *  - 'verde'     → faltan más de 5 días.
 *  - 'amarillo'  → faltan 5 días o menos (incluye el día del vencimiento).
 *  - 'rojo'      → venció sin respuesta.
 */
export function colorSemaforo({ fecha_limite, resultado }, fechaHoy) {
  if (resultado && resultado !== 'sin_respuesta') return 'resuelto';
  if (!parseFecha(fecha_limite)) return 'verde';
  const dias = diasEntre(fechaHoy, fecha_limite);
  if (dias === null) return 'verde';
  if (dias < 0) return 'rojo';
  if (dias <= 5) return 'amarillo';
  return 'verde';
}

export function diasRestantes(fecha_limite, fechaHoy) {
  return diasEntre(fechaHoy, fecha_limite);
}
