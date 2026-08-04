// Motor del semáforo: recalcula plazos, detecta cambios de color, marca en rojo
// las cuentas vencidas, deja lista la carta de seguimiento y dispara la
// notificación por email. Se ejecuta al cargar el panel y con `npm run check`.

import { calcularFechaLimite, colorSemaforo, limiteSolicitarValidacion, hoy as hoyFn } from './plazos.js';
import { nombreBuro } from './buros.js';
import { registrarEvento } from './db.js';
import { notificar } from './mailer.js';

const ETIQUETA = {
  verde: 'VERDE (dentro de plazo)',
  amarillo: 'AMARILLO (faltan 5 días o menos)',
  rojo: 'ROJO (vencido sin respuesta)',
  resuelto: 'RESUELTO',
};

export async function revisarSemaforo(db, fechaHoy = hoyFn()) {
  const cambios = [];

  // 1) Disputas enviadas: recalcular límite y color.
  const disputas = db
    .prepare(
      `SELECT d.*, c.acreedor_original, c.cobrador_actual, c.numero_parcial
       FROM disputas d JOIN cuentas c ON c.id = d.cuenta_id
       WHERE d.fecha_envio != ''`
    )
    .all();

  for (const d of disputas) {
    const { fecha_limite } = calcularFechaLimite(d);
    if (fecha_limite && fecha_limite !== d.fecha_limite) {
      db.prepare('UPDATE disputas SET fecha_limite = ? WHERE id = ?').run(fecha_limite, d.id);
      d.fecha_limite = fecha_limite;
    }

    const color = colorSemaforo(d, fechaHoy);
    if (color === d.color_actual) continue;

    db.prepare('UPDATE disputas SET color_actual = ? WHERE id = ?').run(color, d.id);
    const ref = `${d.acreedor_original}${d.numero_parcial ? ` (${d.numero_parcial})` : ''} — ${nombreBuro(d.buro)}`;
    registrarEvento(db, {
      cuenta_id: d.cuenta_id,
      disputa_id: d.id,
      tipo: 'cambio_color',
      detalle: `${d.color_actual} → ${color}. Límite: ${d.fecha_limite}`,
    });

    if (color === 'rojo') {
      // Plazo vencido sin verificación: el item debe borrarse.
      db.prepare("UPDATE cuentas SET estado = 'vencida_sin_respuesta' WHERE id = ?").run(d.cuenta_id);
      registrarEvento(db, {
        cuenta_id: d.cuenta_id,
        disputa_id: d.id,
        tipo: 'carta_seguimiento_generada',
        detalle: 'Plazo vencido sin respuesta: carta de seguimiento (exigencia de eliminación §611(a)(5)(A)) lista para imprimir.',
      });
      await notificar(db, {
        asunto: `🔴 VENCIDO sin respuesta: ${ref}`,
        cuerpo:
          `La disputa sobre ${ref} venció el ${d.fecha_limite} sin respuesta.\n` +
          `Por ley (FCRA §611(a)(5)(A)) el item debe eliminarse.\n` +
          `La cuenta quedó marcada en ROJO y la carta de seguimiento exigiendo la eliminación ya está generada en la app — imprímela y envíala por correo certificado.`,
      });
    } else {
      await notificar(db, {
        asunto: `${color === 'amarillo' ? '🟡' : '🟢'} Cambio de color: ${ref}`,
        cuerpo: `La disputa sobre ${ref} pasó de ${ETIQUETA[d.color_actual] || d.color_actual} a ${ETIQUETA[color] || color}. Fecha límite: ${d.fecha_limite || '—'}.`,
      });
    }
    cambios.push({ disputa_id: d.id, de: d.color_actual, a: color });
  }

  // 2) Ventana FDCPA: pedir validación dentro de 30 días del primer contacto.
  const cuentas = db
    .prepare(
      `SELECT * FROM cuentas
       WHERE cobrador_actual != '' AND fecha_primer_contacto_cobrador != ''
       AND id NOT IN (SELECT cuenta_id FROM disputas WHERE tipo = 'validacion_fdcpa')`
    )
    .all();

  for (const c of cuentas) {
    const limite = limiteSolicitarValidacion(c.fecha_primer_contacto_cobrador);
    const color = colorSemaforo({ fecha_limite: limite, resultado: 'sin_respuesta' }, fechaHoy);
    if (color === c.color_validacion) continue;
    db.prepare('UPDATE cuentas SET color_validacion = ? WHERE id = ?').run(color, c.id);
    registrarEvento(db, {
      cuenta_id: c.id,
      tipo: 'cambio_color_validacion',
      detalle: `Ventana para solicitar validación de deuda: ${color}. Límite: ${limite}`,
    });
    if (c.color_validacion) {
      // Solo notificar transiciones reales (no la primera asignación de verde).
      await notificar(db, {
        asunto: `${color === 'rojo' ? '🔴' : color === 'amarillo' ? '🟡' : '🟢'} Validación de deuda — ${c.cobrador_actual}`,
        cuerpo:
          `La ventana de 30 días para pedir validación de deuda a ${c.cobrador_actual} ` +
          `(cuenta ${c.acreedor_original}${c.numero_parcial ? ` ${c.numero_parcial}` : ''}) está en ${ETIQUETA[color] || color}. ` +
          `Debes enviarla antes del ${limite}.`,
      });
    } else if (color !== 'verde') {
      await notificar(db, {
        asunto: `${color === 'rojo' ? '🔴' : '🟡'} Validación de deuda — ${c.cobrador_actual}`,
        cuerpo:
          `Atención: la ventana de 30 días para pedir validación de deuda a ${c.cobrador_actual} ` +
          `vence el ${limite} (${ETIQUETA[color] || color}).`,
      });
    }
    cambios.push({ cuenta_id: c.id, validacion: true, a: color });
  }

  return cambios;
}
