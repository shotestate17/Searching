import test from 'node:test';
import assert from 'node:assert/strict';
import {
  construirCarta,
  validarHechos,
  VARIANTES_611,
  VARIANTES_623,
  VARIANTES_VALIDACION,
  MIN_RELATO,
} from '../lib/plantillas.js';

const ajustes = {
  nombre: 'María Pérez',
  direccion: '123 Main St',
  ciudad_estado_zip: 'Miami, FL 33101',
  ssn_ultimos4: '4321',
  fecha_nacimiento: '1990-05-01',
};

const cuenta = (extra = {}) => ({
  acreedor_original: 'Banco Alfa',
  cobrador_actual: 'Cobranzas Beta LLC',
  numero_parcial: 'XXXX-9911',
  monto: 1543.21,
  plantilla_variante: 0,
  ...extra,
});

const disputa = (extra = {}) => ({
  tipo: 'buro_611',
  buro: 'equifax',
  relato_hechos:
    'Nunca abrí esta cuenta. En marzo de 2026 revisé mi reporte y apareció este saldo que no reconozco; llamé al banco y no encontraron contrato a mi nombre.',
  peticion: 'Que eliminen la cuenta completa de mi expediente por no ser mía.',
  fecha_envio: '2026-06-01',
  fecha_recepcion: '2026-06-04',
  fecha_limite: '2026-07-04',
  certificado_usps: '9407111899560000000001',
  ...extra,
});

test('rechaza cartas sin hechos específicos (anti-frívolas)', () => {
  const errores = validarHechos({ relato_hechos: 'no es mía', peticion: '' });
  assert.equal(errores.length, 2);
  assert.throws(
    () => construirCarta({ clase: 'disputa', cuenta: cuenta(), disputa: disputa({ relato_hechos: 'corto' }), ajustes, fecha: '2026-08-04' }),
    (e) => e.code === 'HECHOS_INSUFICIENTES'
  );
});

test(`el mínimo de relato es ${MIN_RELATO} caracteres`, () => {
  assert.ok(validarHechos({ relato_hechos: 'x'.repeat(MIN_RELATO - 1), peticion: 'borrar la cuenta ya' }).length === 1);
  assert.ok(validarHechos({ relato_hechos: 'x'.repeat(MIN_RELATO), peticion: 'borrar la cuenta ya' }).length === 0);
});

test('cada variante §611 produce texto distinto (una carta por cuenta, lenguaje distinto)', () => {
  const textos = VARIANTES_611.map((_, i) =>
    construirCarta({
      clase: 'disputa',
      cuenta: cuenta({ plantilla_variante: i }),
      disputa: disputa(),
      ajustes,
      fecha: '2026-08-04',
    }).parrafos.join('\n')
  );
  const unicos = new Set(textos);
  assert.equal(unicos.size, VARIANTES_611.length);
  // Los primeros párrafos (la "voz" de la carta) también deben diferir.
  const aperturas = new Set(textos.map((t) => t.split('\n')[0]));
  assert.equal(aperturas.size, VARIANTES_611.length);
});

test('hay variantes suficientes para los tres tipos de carta', () => {
  assert.ok(VARIANTES_611.length >= 6);
  assert.ok(VARIANTES_623.length >= 3);
  assert.ok(VARIANTES_VALIDACION.length >= 3);
});

test('la carta incluye los hechos del usuario y la identificación', () => {
  const carta = construirCarta({ clase: 'disputa', cuenta: cuenta(), disputa: disputa(), ajustes, fecha: '2026-08-04' });
  const texto = carta.parrafos.join(' ');
  assert.ok(texto.includes('Nunca abrí esta cuenta'));
  assert.ok(texto.includes('Banco Alfa'));
  assert.ok(texto.includes('XXXX-9911'));
  assert.ok(carta.identificacion.some((l) => l.includes('4321')));
  assert.ok(carta.asunto.includes('611'));
});

test('carta MOV pregunta con quién, cuándo y qué documentos', () => {
  const carta = construirCarta({
    clase: 'mov',
    cuenta: cuenta(),
    disputa: disputa({ tipo: 'mov_611a7' }),
    ajustes,
    fecha: '2026-08-04',
  });
  const texto = carta.parrafos.join(' ');
  assert.ok(texto.includes('611(a)(7)'));
  assert.ok(/con qué persona|Con qué persona/i.test(texto));
  assert.ok(/fecha exacta/i.test(texto));
  assert.ok(/documentos originales/i.test(texto));
  assert.ok(/furnisher contactado/i.test(texto));
});

test('carta de seguimiento exige eliminación citando §611(a)(5)(A)', () => {
  const carta = construirCarta({ clase: 'seguimiento', cuenta: cuenta(), disputa: disputa(), ajustes, fecha: '2026-08-04' });
  const texto = carta.parrafos.join(' ');
  assert.ok(texto.includes('1681i(a)(5)(A)'));
  assert.ok(/ELIMINARSE|eliminación/i.test(texto));
  assert.ok(texto.includes('2026-07-04')); // fecha límite vencida
  assert.ok(texto.includes('9407111899560000000001')); // certificado USPS
});

test('validación FDCPA cita §1692g y exige cesar el cobro', () => {
  const carta = construirCarta({
    clase: 'disputa',
    cuenta: cuenta(),
    disputa: disputa({ tipo: 'validacion_fdcpa', buro: 'cobrador' }),
    ajustes,
    fecha: '2026-08-04',
  });
  const texto = carta.parrafos.join(' ');
  assert.ok(texto.includes('1692g'));
  assert.ok(/cadena de (cesión|titularidad)/i.test(texto));
});

test('dos cuentas distintas nunca comparten la misma redacción', () => {
  const a = construirCarta({ clase: 'disputa', cuenta: cuenta({ plantilla_variante: 0 }), disputa: disputa(), ajustes, fecha: '2026-08-04' });
  const b = construirCarta({
    clase: 'disputa',
    cuenta: cuenta({ plantilla_variante: 1, acreedor_original: 'Banco Gamma', numero_parcial: 'XXXX-1177' }),
    disputa: disputa({ relato_hechos: 'Esta cuenta la pagué por completo en enero de 2025 con cheque de caja; tengo el recibo y aún así la reportan con saldo.' }),
    ajustes,
    fecha: '2026-08-04',
  });
  assert.notEqual(a.parrafos[0], b.parrafos[0]);
});
