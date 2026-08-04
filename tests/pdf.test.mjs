import test from 'node:test';
import assert from 'node:assert/strict';
import { construirCarta } from '../lib/plantillas.js';
import { cartaPdf } from '../lib/pdf.js';
import { BUROS, destinatarioDisputa } from '../lib/buros.js';

const ajustes = { nombre: 'María Pérez', direccion: '123 Main St', ciudad_estado_zip: 'Miami, FL 33101', ssn_ultimos4: '4321', fecha_nacimiento: '1990-05-01' };
const cuenta = { acreedor_original: 'Banco Alfa', cobrador_actual: '', numero_parcial: 'XXXX-9911', monto: 100, plantilla_variante: 2, direccion_cobrador: '' };
const disputa = {
  tipo: 'buro_611', buro: 'experian',
  relato_hechos: 'Pagué esta cuenta por completo en enero de 2025 con cheque de caja número 00123; conservo el recibo sellado por el banco.',
  peticion: 'Que corrijan el saldo a $0 y marquen la cuenta como pagada.',
  fecha_envio: '2026-06-01', fecha_recepcion: '', fecha_limite: '2026-07-01', certificado_usps: '9407 1118 9956 0000 0000 01',
};

test('genera un PDF válido con hoja de dirección', async () => {
  const carta = construirCarta({ clase: 'disputa', cuenta, disputa, ajustes, fecha: '2026-08-04' });
  const buf = await cartaPdf({
    carta,
    destinatario: destinatarioDisputa(disputa, cuenta),
    adjuntos: ['recibo-cheque.pdf', 'reporte-marcado.pdf'],
    tracking: disputa.certificado_usps,
  });
  assert.ok(Buffer.isBuffer(buf));
  assert.ok(buf.length > 2000, `PDF demasiado pequeño: ${buf.length} bytes`);
  assert.equal(buf.subarray(0, 5).toString(), '%PDF-');
  // Dos páginas: carta + hoja de dirección.
  const texto = buf.toString('latin1');
  const paginas = (texto.match(/\/Type\s*\/Page[^s]/g) || []).length;
  assert.ok(paginas >= 2, `Se esperaban ≥2 páginas, hay ${paginas}`);
});

test('las direcciones de los tres burós están completas', () => {
  for (const clave of ['equifax', 'experian', 'transunion']) {
    const b = BUROS[clave];
    assert.ok(b.lineas.length >= 3);
    assert.ok(b.lineas.some((l) => /P\.O\. Box/i.test(l)));
    assert.ok(b.lineas.some((l) => /\d{5}/.test(l)));
  }
});

test('destinatario de carta al cobrador usa la dirección de la cuenta', () => {
  const c = { ...cuenta, cobrador_actual: 'Cobranzas Beta LLC', direccion_cobrador: '500 Collection Ave\nDallas, TX 75201' };
  const dest = destinatarioDisputa({ ...disputa, buro: 'cobrador' }, c);
  assert.equal(dest.lineas[0], 'Cobranzas Beta LLC');
  assert.ok(dest.lineas.includes('Dallas, TX 75201'));
});
