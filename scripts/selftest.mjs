// Auto-test end-to-end: arranca la app compilada (next start) contra una base
// de datos temporal y ejercita el flujo completo por HTTP:
// cuentas → disputas → plazos/semáforo → cartas PDF → respuesta "verificado"
// (MOV automática) → vencido (rojo + carta de seguimiento) → documentos →
// notificaciones → expediente.
//
// Uso: npm run build && npm run selftest

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PORT = process.env.SELFTEST_PORT || 3123;
const BASE = `http://127.0.0.1:${PORT}`;
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'disputas-selftest-'));

let fallos = 0;
let pruebas = 0;
function ok(cond, nombre, extra = '') {
  pruebas++;
  if (cond) {
    console.log(`  ✔ ${nombre}`);
  } else {
    fallos++;
    console.error(`  ✘ ${nombre}${extra ? ` — ${extra}` : ''}`);
  }
}

function fecha(diasDesdeHoy) {
  const d = new Date(Date.now() + diasDesdeHoy * 86400000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

async function json(metodo, ruta, cuerpo) {
  const r = await fetch(BASE + ruta, {
    method: metodo,
    headers: cuerpo ? { 'Content-Type': 'application/json' } : undefined,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  let j = null;
  try { j = await r.json(); } catch {}
  return { status: r.status, j };
}

if (!fs.existsSync(path.join(process.cwd(), '.next'))) {
  console.error('Primero compila: npm run build');
  process.exit(1);
}

// El puerto debe estar libre: si algo ya responde, estaríamos probando contra
// un servidor ajeno (con otra base de datos) y los resultados no valdrían.
try {
  await fetch(`${BASE}/api/ajustes`, { signal: AbortSignal.timeout(1500) });
  console.error(`El puerto ${PORT} ya está ocupado por otro servidor. Ciérralo o usa SELFTEST_PORT.`);
  process.exit(1);
} catch {}

console.log(`Iniciando servidor de prueba en :${PORT} (datos en ${DATA_DIR})…`);
// detached: el servidor y sus workers quedan en su propio grupo de procesos,
// para poder matarlos a todos al final (next start crea un hijo next-server).
const server = spawn('npx', ['next', 'start', '-p', String(PORT)], {
  env: { ...process.env, DATA_DIR, NODE_ENV: 'production' },
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: true,
});
let logServer = '';
server.stdout.on('data', (d) => (logServer += d));
server.stderr.on('data', (d) => (logServer += d));

async function esperarServidor() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`${BASE}/api/ajustes`);
      if (r.ok) return true;
    } catch {}
    await new Promise((res) => setTimeout(res, 500));
  }
  return false;
}

try {
  if (!(await esperarServidor())) {
    console.error('El servidor no arrancó.\n' + logServer);
    process.exit(1);
  }
  console.log('Servidor listo.\n');

  // ---- Ajustes -------------------------------------------------------------
  console.log('1) Ajustes del consumidor');
  let r = await json('PUT', '/api/ajustes', {
    nombre: 'María Pérez',
    direccion: '123 Main St Apt 4',
    ciudad_estado_zip: 'Miami, FL 33101',
    ssn_ultimos4: '4321',
    fecha_nacimiento: '1990-05-01',
    email_notificaciones: 'maria@example.com',
  });
  ok(r.status === 200 && r.j.nombre === 'María Pérez', 'guardar ajustes');

  // ---- Cuentas -------------------------------------------------------------
  console.log('2) Cuentas');
  r = await json('POST', '/api/cuentas', {
    acreedor_original: 'Banco Alfa',
    cobrador_actual: 'Cobranzas Beta LLC',
    direccion_cobrador: '500 Collection Ave\nDallas, TX 75201',
    numero_parcial: 'XXXX-9911',
    monto: 1543.21,
    fecha_apertura: '2022-03-15',
    fecha_primera_morosidad: '2023-01-10',
    buros: ['equifax', 'experian'],
    motivo_disputa: 'La cuenta no es mía',
    fecha_primer_contacto_cobrador: fecha(-27), // ventana FDCPA: quedan 3 días → amarillo
  });
  const cuentaA = r.j;
  ok(r.status === 201, 'crear cuenta A (con cobrador, ventana FDCPA por vencer)');

  r = await json('POST', '/api/cuentas', {
    acreedor_original: 'Tienda Gamma',
    numero_parcial: 'XXXX-1177',
    monto: 310.0,
    buros: ['transunion'],
    motivo_disputa: 'Saldo incorrecto: ya está pagada',
  });
  const cuentaB = r.j;
  ok(r.status === 201, 'crear cuenta B');
  ok(cuentaA.plantilla_variante !== cuentaB.plantilla_variante, 'variantes de carta distintas por cuenta');

  r = await json('POST', '/api/cuentas', { acreedor_original: '' });
  ok(r.status === 400, 'rechaza cuenta sin acreedor');

  // ---- Disputas y validación anti-frívolas --------------------------------
  console.log('3) Disputas');
  r = await json('POST', '/api/disputas', {
    cuenta_id: cuentaA.id, tipo: 'buro_611', buro: 'equifax',
    relato_hechos: 'no es mía', peticion: 'bórrenla',
  });
  ok(r.status === 400, 'rechaza disputa sin hechos específicos (anti-frívola)');

  // Disputa A: recibida hace 26 días → límite en 4 días → AMARILLO.
  r = await json('POST', '/api/disputas', {
    cuenta_id: cuentaA.id, tipo: 'buro_611', buro: 'equifax',
    relato_hechos: 'Nunca abrí ninguna cuenta con Banco Alfa. En marzo de 2026 pedí mi reporte y apareció este saldo; llamé el 12 de marzo y no pudieron mostrarme contrato firmado.',
    peticion: 'Que eliminen la cuenta completa de mi expediente por no ser mía.',
    fecha_envio: fecha(-28), fecha_recepcion: fecha(-26),
    certificado_usps: '9407 1118 9956 0001 0001 01',
  });
  const dispA = r.j;
  ok(r.status === 201, 'crear disputa A (§611 Equifax)');
  ok(dispA.fecha_limite === fecha(4), `fecha límite = recepción + 30 (${dispA.fecha_limite})`, `esperada ${fecha(4)}`);

  // Disputa B: recibida hace 40 días → VENCIDA (rojo).
  r = await json('POST', '/api/disputas', {
    cuenta_id: cuentaB.id, tipo: 'buro_611', buro: 'transunion',
    relato_hechos: 'Pagué el total de esta cuenta el 15 de enero de 2025 con cheque de caja número 00123 del banco XYZ; conservo recibo sellado y estado de cuenta en cero.',
    peticion: 'Que actualicen el saldo a $0 o eliminen el registro por estar pagado.',
    fecha_envio: fecha(-42), fecha_recepcion: fecha(-40),
    certificado_usps: '9407 1118 9956 0002 0002 02',
  });
  const dispB = r.j;
  ok(r.status === 201, 'crear disputa B (§611 TransUnion, ya vencida)');

  // ---- Semáforo ------------------------------------------------------------
  console.log('4) Semáforo y notificaciones');
  r = await json('GET', '/api/estado');
  ok(r.status === 200, 'revisar estado');
  const eA = r.j.disputas.find((d) => d.id === dispA.id);
  const eB = r.j.disputas.find((d) => d.id === dispB.id);
  ok(eA?.color_actual === 'amarillo', `disputa A en amarillo (${eA?.color_actual}, faltan ${eA?.dias_restantes})`);
  ok(eB?.color_actual === 'rojo', `disputa B en rojo (${eB?.color_actual})`);
  ok(eB?.cuenta_estado === 'vencida_sin_respuesta', 'cuenta B marcada vencida_sin_respuesta');
  const val = r.j.validaciones.find((v) => v.cuenta_id === cuentaA.id);
  ok(val?.color === 'amarillo', `ventana FDCPA de cuenta A en amarillo (${val?.color})`);

  let notifs = (await json('GET', '/api/notificaciones')).j;
  ok(notifs.length >= 3, `notificaciones generadas por cambios de color (${notifs.length})`);
  ok(notifs.some((n) => n.asunto.includes('VENCIDO')), 'notificación de vencido');
  ok(notifs.every((n) => n.email_enviado === 0 && n.error_email), 'sin SMTP: intento de email registrado con motivo');

  const histB = (await json('GET', `/api/cuentas/${cuentaB.id}/historial`)).j;
  ok(histB.eventos.some((e) => e.tipo === 'carta_seguimiento_generada'), 'evento: carta de seguimiento generada al vencer');

  // Idempotencia: segunda revisión sin cambios no duplica notificaciones.
  await json('GET', '/api/estado');
  const notifs2 = (await json('GET', '/api/notificaciones')).j;
  ok(notifs2.length === notifs.length, 'revisión repetida no duplica notificaciones');

  // ---- Cartas PDF ----------------------------------------------------------
  console.log('5) Cartas PDF');
  let pdf = await fetch(`${BASE}/api/disputas/${dispA.id}/carta?clase=disputa`);
  let buf = Buffer.from(await pdf.arrayBuffer());
  ok(pdf.status === 200 && buf.subarray(0, 5).toString() === '%PDF-' && buf.length > 2000,
    `carta de disputa A en PDF (${buf.length} bytes)`);

  pdf = await fetch(`${BASE}/api/disputas/${dispB.id}/carta?clase=seguimiento`);
  buf = Buffer.from(await pdf.arrayBuffer());
  ok(pdf.status === 200 && buf.subarray(0, 5).toString() === '%PDF-',
    `carta de seguimiento (vencido) en PDF (${buf.length} bytes)`);

  pdf = await fetch(`${BASE}/api/disputas/${dispA.id}/carta?clase=seguimiento`);
  ok(pdf.status === 400, 'carta de seguimiento rechazada si la disputa no está en rojo');

  // ---- Respuesta "verificado" → MOV automática -----------------------------
  console.log('6) Respuesta del buró');
  r = await json('POST', `/api/disputas/${dispA.id}/respuesta`, {
    resultado: 'verificado', fecha_respuesta: fecha(0),
    notas: 'Carta de Equifax: "la cuenta fue verificada como exacta".',
  });
  ok(r.status === 200 && r.j.mov?.tipo === 'mov_611a7', 'respuesta "verificado" genera solicitud MOV automática');
  const movId = r.j.mov.id;

  pdf = await fetch(`${BASE}/api/disputas/${movId}/carta?clase=mov`);
  buf = Buffer.from(await pdf.arrayBuffer());
  const textoPdf = buf.toString('latin1');
  ok(pdf.status === 200 && buf.subarray(0, 5).toString() === '%PDF-', `carta MOV en PDF (${buf.length} bytes)`);
  ok(pdf.headers.get('content-type') === 'application/pdf', 'content-type application/pdf');

  r = await json('POST', `/api/disputas/${dispB.id}/respuesta`, { resultado: 'borrado', fecha_respuesta: fecha(0) });
  ok(r.status === 200 && r.j.mov === null, 'respuesta "borrado" no genera MOV');
  const cuentaB2 = (await json('GET', `/api/cuentas/${cuentaB.id}`)).j;
  ok(cuentaB2.estado === 'borrada', 'cuenta B pasa a estado "borrada"');

  // ---- Documentos ----------------------------------------------------------
  console.log('7) Documentos escaneados');
  const fd = new FormData();
  fd.append('archivo', new Blob([Buffer.from('%PDF-1.4 recibo certificado simulado')], { type: 'application/pdf' }), 'acuse-recibo.pdf');
  let up = await fetch(`${BASE}/api/disputas/${dispA.id}/documentos`, { method: 'POST', body: fd });
  const doc = await up.json();
  ok(up.status === 201 && doc.nombre === 'acuse-recibo.pdf', 'subir documento escaneado');
  const descarga = await fetch(`${BASE}/api/documentos/${doc.id}`);
  const contenido = Buffer.from(await descarga.arrayBuffer()).toString();
  ok(descarga.status === 200 && contenido.includes('recibo certificado simulado'), 'descargar documento');

  // ---- Expediente ----------------------------------------------------------
  console.log('8) Expediente para escalar');
  const histA = (await json('GET', `/api/cuentas/${cuentaA.id}/historial`)).j;
  ok(histA.eventos.some((e) => e.tipo === 'mov_generada'), 'expediente registra la MOV automática');
  ok(histA.eventos.some((e) => e.tipo === 'respuesta_registrada'), 'expediente registra la respuesta');
  ok(histA.eventos.some((e) => e.tipo === 'documento_subido'), 'expediente registra el documento');
  ok(histA.disputas.length === 2, 'expediente lista disputa original + MOV');

  // ---- Extensión 30 → 45 días ---------------------------------------------
  console.log('9) Extensión por información adicional');
  const disp3 = (await json('POST', '/api/disputas', {
    cuenta_id: cuentaB.id, tipo: 'buro_611', buro: 'transunion',
    relato_hechos: 'Además del pago total en enero de 2025, el 3 de febrero envié copia del cheque de caja al buró como complemento de mi disputa anterior.',
    peticion: 'Que eliminen el registro pagado de mi expediente.',
    fecha_envio: fecha(-10), fecha_recepcion: fecha(-9),
  })).j;
  ok(disp3.fecha_limite === fecha(21), 'límite inicial: 30 días');
  r = await json('PATCH', `/api/disputas/${disp3.id}`, { info_adicional_fecha: fecha(-2) });
  ok(r.j.fecha_limite === fecha(36), `info adicional dentro de 30 días extiende a 45 (${r.j.fecha_limite})`, `esperada ${fecha(36)}`);

  // ---- Páginas principales responden --------------------------------------
  console.log('10) Páginas de la interfaz');
  for (const ruta of ['/', '/cuentas', '/cuentas/nueva', `/cuentas/${cuentaA.id}`, '/disputas/nueva', `/disputas/${dispA.id}`, '/notificaciones', '/ajustes', `/cuentas/${cuentaA.id}/historial`]) {
    const pg = await fetch(BASE + ruta);
    ok(pg.status === 200, `GET ${ruta}`);
  }
} catch (e) {
  fallos++;
  console.error('Excepción en el selftest:', e);
} finally {
  try { process.kill(-server.pid, 'SIGTERM'); } catch { server.kill('SIGTERM'); }
  await new Promise((res) => setTimeout(res, 500));
  try { process.kill(-server.pid, 'SIGKILL'); } catch {}
  fs.rmSync(DATA_DIR, { recursive: true, force: true });
}

console.log(`\nResultado: ${pruebas - fallos}/${pruebas} pruebas OK${fallos ? ` — ${fallos} FALLARON` : ''}`);
process.exit(fallos ? 1 : 0);
