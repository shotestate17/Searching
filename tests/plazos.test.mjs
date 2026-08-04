import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularFechaLimite,
  colorSemaforo,
  limiteSolicitarValidacion,
  diasEntre,
  sumarDias,
} from '../lib/plazos.js';

test('buró §611: 30 días desde la recepción', () => {
  const { fecha_limite, estimada } = calcularFechaLimite({
    tipo: 'buro_611',
    fecha_envio: '2026-01-02',
    fecha_recepcion: '2026-01-05',
    info_adicional_fecha: '',
  });
  assert.equal(fecha_limite, '2026-02-04');
  assert.equal(estimada, false);
});

test('buró §611 sin acuse: estima 30 días desde el envío', () => {
  const { fecha_limite, estimada } = calcularFechaLimite({
    tipo: 'buro_611',
    fecha_envio: '2026-01-02',
    fecha_recepcion: '',
    info_adicional_fecha: '',
  });
  assert.equal(fecha_limite, '2026-02-01');
  assert.equal(estimada, true);
});

test('info adicional dentro de 30 días extiende a 45', () => {
  const { fecha_limite } = calcularFechaLimite({
    tipo: 'buro_611',
    fecha_envio: '',
    fecha_recepcion: '2026-01-05',
    info_adicional_fecha: '2026-01-20',
  });
  assert.equal(fecha_limite, sumarDias('2026-01-05', 45));
  assert.equal(fecha_limite, '2026-02-19');
});

test('info adicional en el día 30 exacto también extiende', () => {
  const { fecha_limite } = calcularFechaLimite({
    tipo: 'buro_611',
    fecha_recepcion: '2026-01-05',
    info_adicional_fecha: '2026-02-04',
  });
  assert.equal(fecha_limite, '2026-02-19');
});

test('info adicional FUERA de los 30 días NO extiende', () => {
  const { fecha_limite } = calcularFechaLimite({
    tipo: 'buro_611',
    fecha_recepcion: '2026-01-05',
    info_adicional_fecha: '2026-02-10',
  });
  assert.equal(fecha_limite, '2026-02-04');
});

test('MOV §611(a)(7): 15 días', () => {
  const { fecha_limite } = calcularFechaLimite({
    tipo: 'mov_611a7',
    fecha_recepcion: '2026-03-01',
  });
  assert.equal(fecha_limite, '2026-03-16');
});

test('validación de deuda: solicitar dentro de 30 días del primer contacto', () => {
  assert.equal(limiteSolicitarValidacion('2026-07-10'), '2026-08-09');
  assert.equal(limiteSolicitarValidacion(''), '');
});

test('semáforo: verde > 5 días, amarillo ≤ 5, rojo vencido', () => {
  const d = { fecha_limite: '2026-08-10', resultado: 'sin_respuesta' };
  assert.equal(colorSemaforo(d, '2026-08-01'), 'verde'); // faltan 9
});

test('semáforo: tabla de fronteras', () => {
  const d = { fecha_limite: '2026-08-10', resultado: 'sin_respuesta' };
  assert.equal(diasEntre('2026-08-05', '2026-08-10'), 5);
  assert.equal(colorSemaforo(d, '2026-08-05'), 'amarillo'); // faltan exactamente 5
  assert.equal(colorSemaforo(d, '2026-08-10'), 'amarillo'); // día del vencimiento
  assert.equal(colorSemaforo(d, '2026-08-11'), 'rojo');     // vencido
  assert.equal(colorSemaforo(d, '2026-08-04'), 'verde');    // faltan 6
});

test('semáforo: resultado registrado → resuelto', () => {
  assert.equal(
    colorSemaforo({ fecha_limite: '2020-01-01', resultado: 'borrado' }, '2026-08-01'),
    'resuelto'
  );
});
