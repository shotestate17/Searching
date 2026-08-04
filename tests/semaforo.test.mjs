import test from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../lib/db.js';
import { revisarSemaforo } from '../lib/semaforo.js';

function sembrar(db) {
  const c = db.prepare(
    `INSERT INTO cuentas (acreedor_original, cobrador_actual, numero_parcial, buros, fecha_primer_contacto_cobrador)
     VALUES ('Banco Alfa', 'Cobranzas Beta', 'XXXX-1', '["equifax"]', '')`
  ).run();
  return c.lastInsertRowid;
}

test('cambio verde → amarillo → rojo con notificación y carta de seguimiento', async () => {
  const db = openDb();
  const cuentaId = sembrar(db);
  db.prepare(
    `INSERT INTO disputas (cuenta_id, buro, tipo, fecha_envio, fecha_recepcion, fecha_limite, relato_hechos, peticion, color_actual)
     VALUES (?, 'equifax', 'buro_611', '2026-01-02', '2026-01-05', '', 'relato suficientemente largo para pasar validación de hechos', 'que borren la cuenta', 'verde')`
  ).run(cuentaId);

  // Día 1: dentro de plazo — recalcula límite (2026-02-04), sigue verde, sin cambios de color.
  let cambios = await revisarSemaforo(db, '2026-01-10');
  assert.equal(cambios.length, 0);
  let d = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ?').get(cuentaId);
  assert.equal(d.fecha_limite, '2026-02-04');
  assert.equal(d.color_actual, 'verde');

  // Faltan 5 días → amarillo + notificación.
  cambios = await revisarSemaforo(db, '2026-01-30');
  assert.equal(cambios.length, 1);
  d = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ?').get(cuentaId);
  assert.equal(d.color_actual, 'amarillo');
  let notifs = db.prepare('SELECT * FROM notificaciones').all();
  assert.equal(notifs.length, 1);
  assert.ok(notifs[0].asunto.includes('Cambio de color'));

  // Vencido → rojo, cuenta marcada, carta de seguimiento generada, notificación.
  cambios = await revisarSemaforo(db, '2026-02-05');
  assert.equal(cambios.length, 1);
  d = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ?').get(cuentaId);
  assert.equal(d.color_actual, 'rojo');
  const cuenta = db.prepare('SELECT * FROM cuentas WHERE id = ?').get(cuentaId);
  assert.equal(cuenta.estado, 'vencida_sin_respuesta');
  const eventos = db.prepare("SELECT * FROM eventos WHERE tipo = 'carta_seguimiento_generada'").all();
  assert.equal(eventos.length, 1);
  notifs = db.prepare('SELECT * FROM notificaciones ORDER BY id').all();
  assert.equal(notifs.length, 2);
  assert.ok(notifs[1].asunto.includes('VENCIDO'));
  assert.ok(notifs[1].cuerpo.includes('§611(a)(5)(A)'));

  // Repetir el mismo día no duplica notificaciones.
  cambios = await revisarSemaforo(db, '2026-02-05');
  assert.equal(cambios.length, 0);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM notificaciones').get().n, 2);
});

test('extensión a 45 días al registrar información adicional', async () => {
  const db = openDb();
  const cuentaId = sembrar(db);
  db.prepare(
    `INSERT INTO disputas (cuenta_id, buro, tipo, fecha_envio, fecha_recepcion, info_adicional_fecha, fecha_limite, color_actual)
     VALUES (?, 'equifax', 'buro_611', '2026-01-02', '2026-01-05', '2026-01-25', '2026-02-04', 'verde')`
  ).run(cuentaId);
  await revisarSemaforo(db, '2026-01-26');
  const d = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ?').get(cuentaId);
  assert.equal(d.fecha_limite, '2026-02-19'); // 45 días desde recepción
});

test('ventana FDCPA: aviso de solicitar validación a tiempo', async () => {
  const db = openDb();
  db.prepare(
    `INSERT INTO cuentas (acreedor_original, cobrador_actual, fecha_primer_contacto_cobrador)
     VALUES ('Banco Alfa', 'Cobranzas Beta', '2026-07-10')`
  ).run();

  // Verde al inicio (primera asignación, sin notificación).
  await revisarSemaforo(db, '2026-07-15');
  let c = db.prepare('SELECT * FROM cuentas').get();
  assert.equal(c.color_validacion, 'verde');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM notificaciones').get().n, 0);

  // A 5 días del límite (2026-08-09) → amarillo + notificación.
  await revisarSemaforo(db, '2026-08-04');
  c = db.prepare('SELECT * FROM cuentas').get();
  assert.equal(c.color_validacion, 'amarillo');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM notificaciones').get().n, 1);

  // Vencido → rojo + notificación.
  await revisarSemaforo(db, '2026-08-10');
  c = db.prepare('SELECT * FROM cuentas').get();
  assert.equal(c.color_validacion, 'rojo');
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM notificaciones').get().n, 2);

  // Si ya existe la solicitud de validación, deja de vigilarse.
  db.prepare(
    `INSERT INTO disputas (cuenta_id, buro, tipo) VALUES (?, 'cobrador', 'validacion_fdcpa')`
  ).run(c.id);
  const cambios = await revisarSemaforo(db, '2026-08-20');
  assert.equal(cambios.length, 0);
});

test('disputa resuelta no cambia de color aunque pase el tiempo', async () => {
  const db = openDb();
  const cuentaId = sembrar(db);
  db.prepare(
    `INSERT INTO disputas (cuenta_id, buro, tipo, fecha_envio, fecha_recepcion, fecha_limite, resultado, respuesta_recibida, color_actual)
     VALUES (?, 'equifax', 'buro_611', '2026-01-02', '2026-01-05', '2026-02-04', 'borrado', '2026-01-28', 'resuelto')`
  ).run(cuentaId);
  const cambios = await revisarSemaforo(db, '2026-06-01');
  assert.equal(cambios.length, 0);
  const d = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ?').get(cuentaId);
  assert.equal(d.color_actual, 'resuelto');
});
