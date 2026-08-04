// Plantillas de cartas. Cada cuenta recibe una VARIANTE distinta (estructura y
// redacción diferentes) para que ninguna disputa parezca generada en masa: los
// burós descartan como "frívolas" las cartas idénticas. Los hechos específicos
// (relato y petición) los escribe el usuario y son OBLIGATORIOS: sin ellos no
// se genera la carta.

import { nombreBuro } from './buros.js';
import { TIPOS_DISPUTA } from './plazos.js';

export const MIN_RELATO = 40;

export function validarHechos(disputa) {
  const errores = [];
  const relato = (disputa.relato_hechos || '').trim();
  const peticion = (disputa.peticion || '').trim();
  if (relato.length < MIN_RELATO) {
    errores.push(
      `El relato de hechos es obligatorio (mínimo ${MIN_RELATO} caracteres). ` +
        'Escribe con tus palabras qué pasó con esta cuenta específica: las cartas genéricas se descartan como frívolas.'
    );
  }
  if (peticion.length < 10) {
    errores.push('La petición es obligatoria: qué pides exactamente (borrar la cuenta, corregir el monto, etc.).');
  }
  return errores;
}

function descCuenta(c) {
  const partes = [];
  if (c.acreedor_original) partes.push(`acreedor original ${c.acreedor_original}`);
  if (c.cobrador_actual) partes.push(`reportada actualmente por ${c.cobrador_actual}`);
  if (c.numero_parcial) partes.push(`número de cuenta parcial ${c.numero_parcial}`);
  if (c.monto) partes.push(`monto reportado $${Number(c.monto).toFixed(2)}`);
  return partes.join(', ');
}

function idBloque(a) {
  const l = [];
  if (a.nombre) l.push(`Nombre: ${a.nombre}`);
  if (a.direccion || a.ciudad_estado_zip) l.push(`Dirección: ${[a.direccion, a.ciudad_estado_zip].filter(Boolean).join(', ')}`);
  if (a.fecha_nacimiento) l.push(`Fecha de nacimiento: ${a.fecha_nacimiento}`);
  if (a.ssn_ultimos4) l.push(`Últimos 4 del SSN: ${a.ssn_ultimos4}`);
  return l;
}

// ---------------------------------------------------------------------------
// §611 — disputa al buró. Seis variantes con estructura y redacción distintas.
// d = { cuenta, disputa, ajustes, buroNombre }
// ---------------------------------------------------------------------------
export const VARIANTES_611 = [
  (d) => [
    `Les escribo para disputar formalmente una cuenta que aparece en mi expediente de crédito de ${d.buroNombre}. La cuenta en cuestión es: ${descCuenta(d.cuenta)}.`,
    `Estos son los hechos, tal como los viví: ${d.disputa.relato_hechos}`,
    `Por lo anterior, y conforme a la sección 611 del Fair Credit Reporting Act (15 U.S.C. §1681i), solicito: ${d.disputa.peticion}`,
    'Espero que realicen una investigación razonable — no una simple comparación automatizada de datos — y que me envíen por escrito los resultados, junto con una copia actualizada de mi expediente si se hace cualquier cambio.',
    'Esta carta se envía por correo certificado con acuse de recibo. Adjunto copia de los documentos que sustentan lo anterior.',
  ],
  (d) => [
    `Después de revisar con detalle mi reporte de crédito de ${d.buroNombre}, encontré información sobre una cuenta que no es exacta y que me está causando un perjuicio real. Me refiero a: ${descCuenta(d.cuenta)}.`,
    `Lo que ocurrió con esta cuenta es lo siguiente: ${d.disputa.relato_hechos}`,
    `No estoy pidiendo un favor: la ley me da derecho a que lo que se reporta sobre mí sea exacto y verificable. En ejercicio de ese derecho bajo 15 U.S.C. §1681i, pido concretamente: ${d.disputa.peticion}`,
    'Si el furnisher no puede verificar la información con documentación real, la ley exige que el dato se elimine. Solicito los resultados de la investigación por escrito.',
    'Envío esta disputa por correo certificado con acuse de recibo y conservo copia de todo lo enviado.',
  ],
  (d) => [
    `Me dirijo a ustedes en relación con mi expediente de crédito. Al revisarlo detecté un registro que disputo por inexacto: ${descCuenta(d.cuenta)}.`,
    `Para que entiendan por qué esta información es incorrecta, les explico lo que realmente sucedió: ${d.disputa.relato_hechos}`,
    'Les recuerdo que la sección 611(a) del FCRA les obliga a realizar una reinvestigación razonable y gratuita de la información disputada, normalmente dentro de los 30 días siguientes a la recepción de esta carta.',
    `En concreto, lo que solicito es: ${d.disputa.peticion}`,
    'Al terminar la investigación, pido notificación escrita del resultado y, si el dato se modifica o elimina, una copia gratuita de mi expediente corregido. Esta carta viaja por correo certificado con acuse de recibo.',
  ],
  (d) => [
    `La presente es una disputa formal bajo el Fair Credit Reporting Act respecto a la siguiente cuenta reportada en mi expediente de ${d.buroNombre}: ${descCuenta(d.cuenta)}.`,
    `Fundamento de la disputa, en mis propias palabras: ${d.disputa.relato_hechos}`,
    `Petición concreta: ${d.disputa.peticion}`,
    'Pido que la reinvestigación sea sustantiva: que se contacte al furnisher, se revisen documentos originales y no se limite a confirmar electrónicamente los mismos datos que estoy disputando. Si la información no puede verificarse, debe eliminarse conforme a §1681i(a)(5).',
    'Adjunto identificación y evidencia. El envío se realiza por correo certificado con acuse de recibo para dejar constancia de la fecha de recepción.',
  ],
  (d) => [
    `Tengo motivos fundados para disputar una cuenta que ${d.buroNombre} incluye en mi historial crediticio: ${descCuenta(d.cuenta)}.`,
    `Esta cuenta me consta de primera mano, y lo que se reporta no corresponde con la realidad. Los hechos son estos: ${d.disputa.relato_hechos}`,
    `Con base en mis derechos bajo 15 U.S.C. §1681i, requiero lo siguiente: ${d.disputa.peticion}`,
    'Quedo a la espera de la notificación escrita del resultado dentro del plazo legal. Si realizan cualquier corrección, solicito también copia actualizada de mi expediente sin costo.',
    'Esta comunicación se envía por correo certificado con acuse de recibo; el número de rastreo queda registrado como evidencia.',
  ],
  (d) => [
    `Por medio de la presente ejerzo mi derecho a disputar información inexacta en mi expediente de crédito. El registro disputado es: ${descCuenta(d.cuenta)}.`,
    `Explico la situación real de esta cuenta: ${d.disputa.relato_hechos}`,
    'No se trata de una disputa genérica: describo hechos concretos y verificables de mi propia experiencia con esta cuenta, y aporto la documentación que tengo disponible.',
    `Lo que pido conforme a la sección 611 del FCRA es: ${d.disputa.peticion}`,
    'Agradezco confirmación escrita de la recepción de esta disputa y del resultado de la reinvestigación. Envío por correo certificado con acuse de recibo.',
  ],
];

// ---------------------------------------------------------------------------
// §623 — disputa directa al furnisher. Tres variantes.
// ---------------------------------------------------------------------------
export const VARIANTES_623 = [
  (d) => [
    `Les escribo directamente como furnisher de información sobre la cuenta: ${descCuenta(d.cuenta)}, que ustedes reportan a los burós de crédito.`,
    `La información que están reportando es inexacta. Los hechos son: ${d.disputa.relato_hechos}`,
    `Conforme a la sección 623(a)(8) del FCRA y su reglamento (12 C.F.R. §1022.43), esta es una disputa directa. Solicito: ${d.disputa.peticion}`,
    'Deben investigar y responderme dentro del plazo aplicable (normalmente 30 días desde la recepción). Si no pueden verificar la exactitud del dato con registros reales, deben corregirlo o dejar de reportarlo y notificar a cada buró al que lo enviaron.',
    'Esta carta se envía por correo certificado con acuse de recibo.',
  ],
  (d) => [
    `Me dirijo a ustedes porque son quienes suministran a los burós de crédito la información de esta cuenta: ${descCuenta(d.cuenta)}.`,
    `Lo que reportan no refleja lo que realmente ocurrió: ${d.disputa.relato_hechos}`,
    `En ejercicio de mi derecho de disputa directa bajo FCRA §623(a)(8), pido específicamente: ${d.disputa.peticion}`,
    'Les recuerdo su obligación de realizar una investigación razonable, revisar toda la información que les aporto y corregir ante cada buró cualquier dato que no puedan sustentar con documentación.',
    'El envío se hace por correo certificado con acuse de recibo y conservo copia íntegra de esta comunicación.',
  ],
  (d) => [
    `La presente constituye una disputa directa de la información que ustedes, como furnisher, reportan sobre la cuenta: ${descCuenta(d.cuenta)}.`,
    `Fundamento fáctico de mi disputa: ${d.disputa.relato_hechos}`,
    `Petición: ${d.disputa.peticion}`,
    'Conforme al FCRA §623 y 12 C.F.R. §1022.43, deben acusar recibo, investigar con la documentación original de la cuenta y comunicarme el resultado por escrito. Reportar información que saben o deberían saber inexacta viola la ley federal.',
    'Envío por correo certificado con acuse de recibo. Adjunto los documentos de soporte listados al final.',
  ],
];

// ---------------------------------------------------------------------------
// FDCPA §809 — solicitud de validación de deuda al cobrador. Tres variantes.
// ---------------------------------------------------------------------------
export const VARIANTES_VALIDACION = [
  (d) => [
    `He recibido comunicación de ustedes respecto a una supuesta deuda: ${descCuenta(d.cuenta)}. Esta carta se envía dentro de los 30 días siguientes a su primer contacto.`,
    `Contexto de mi solicitud: ${d.disputa.relato_hechos}`,
    'Conforme al Fair Debt Collection Practices Act, 15 U.S.C. §1692g, DISPUTO esta deuda y solicito validación completa: (1) prueba documental de que la deuda existe y su desglose; (2) prueba de que ustedes son dueños de la deuda o están autorizados a cobrarla, incluida la cadena de cesión desde el acreedor original; (3) copia del contrato o instrumento firmado que la originó; (4) constancia de su licencia para cobrar en mi estado, si aplica.',
    `Adicionalmente: ${d.disputa.peticion}`,
    'Mientras no validen la deuda, la ley les prohíbe continuar gestiones de cobro y reportar o mantener el reporte de esta cuenta ante los burós sin marcarla como disputada. Esta carta viaja por correo certificado con acuse de recibo.',
  ],
  (d) => [
    `En respuesta a su primer contacto sobre una supuesta obligación (${descCuenta(d.cuenta)}), ejerzo dentro del plazo de 30 días mi derecho de validación bajo 15 U.S.C. §1692g(b).`,
    `Las circunstancias que motivan esta solicitud son: ${d.disputa.relato_hechos}`,
    'Solicito que suspendan toda actividad de cobro hasta entregarme: verificación documental de la deuda y de cada cargo e interés; identificación del acreedor original con su dirección; evidencia de la cadena de titularidad completa; y copia de cualquier contrato que me vincule con ustedes.',
    `También pido: ${d.disputa.peticion}`,
    'Cualquier reporte de esta cuenta a los burós sin la anotación de "en disputa", o la continuación del cobro sin validar, constituye una violación del FDCPA. Correo certificado con acuse de recibo.',
  ],
  (d) => [
    `Esta carta es mi solicitud formal y oportuna de validación de deuda, enviada dentro de los 30 días de su primera comunicación sobre la cuenta: ${descCuenta(d.cuenta)}.`,
    `Explico mi situación con esta supuesta deuda: ${d.disputa.relato_hechos}`,
    'Bajo el FDCPA §809(b), la deuda queda DISPUTADA. Exijo validación real — no una simple carta repitiendo el saldo —: documentos originales, desglose contable completo, prueba de titularidad y autoridad para cobrar.',
    `Petición adicional: ${d.disputa.peticion}`,
    'Hasta que cumplan, deben cesar el cobro. Tomen nota de que guardo registro certificado de esta solicitud y de la fecha en que la reciben.',
  ],
];

// ---------------------------------------------------------------------------
// MOV — método de verificación (§611(a)(7)) tras un "verificado".
// ---------------------------------------------------------------------------
export function cartaMOV(d) {
  return [
    `Recibí su notificación indicando que la siguiente cuenta fue "verificada" tras mi disputa: ${descCuenta(d.cuenta)}.`,
    'Conforme a la sección 611(a)(7) del FCRA (15 U.S.C. §1681i(a)(7)), solicito la descripción del procedimiento utilizado para determinar la exactitud de la información, la cual deben proporcionar dentro de los 15 días siguientes a esta solicitud. En concreto exijo saber:',
    '1. El nombre, dirección y número de teléfono del furnisher contactado durante la reinvestigación.',
    '2. Con qué persona hablaron o de quién obtuvieron respuesta, y en qué fecha exacta.',
    '3. Qué documentos originales revisaron para "verificar" la cuenta (contrato firmado, estados de cuenta, historial de pagos), y copia de los que estén en su poder.',
    '4. Si la "verificación" se limitó a un cotejo electrónico automatizado (e-OSCAR/ACDV) sin revisión de documentos originales.',
    `Recuerdo el contexto de mi disputa original: ${d.disputa.relato_hechos}`,
    'Si no pueden describir un procedimiento de verificación real, la información no está verificada y debe eliminarse conforme a §1681i(a)(5)(A). Esta solicitud se envía por correo certificado con acuse de recibo.',
  ];
}

// ---------------------------------------------------------------------------
// Seguimiento — plazo vencido sin respuesta: exigir eliminación.
// ---------------------------------------------------------------------------
export function cartaSeguimiento(d) {
  return [
    `El ${d.disputa.fecha_envio} les envié por correo certificado (acuse/rastreo USPS ${d.disputa.certificado_usps || 'registrado'}) una disputa sobre la cuenta: ${descCuenta(d.cuenta)}.${d.disputa.fecha_recepcion ? ` Su oficina la recibió el ${d.disputa.fecha_recepcion}.` : ''}`,
    `El plazo legal para completar la reinvestigación venció el ${d.disputa.fecha_limite} sin que yo recibiera resultado alguno.`,
    'La ley es clara: si la reinvestigación no se completa dentro del plazo de la sección 611(a)(1) del FCRA, la información disputada debe ELIMINARSE de mi expediente (15 U.S.C. §1681i(a)(5)(A)). No es opcional.',
    `Reitero brevemente el fondo de mi disputa: ${d.disputa.relato_hechos}`,
    'Exijo por tanto la eliminación inmediata del registro, confirmación escrita de la eliminación y copia actualizada gratuita de mi expediente. De no recibirla en 10 días, presentaré queja ante la CFPB y la oficina del Fiscal General de mi estado, y evaluaré acciones legales por incumplimiento intencional (§1681n).',
    'Esta carta también se envía por correo certificado con acuse de recibo.',
  ];
}

// ---------------------------------------------------------------------------
// Constructor general de la carta.
// ---------------------------------------------------------------------------
export function construirCarta({ clase, cuenta, disputa, ajustes, fecha }) {
  const buroNombre = nombreBuro(disputa.buro);
  const d = { cuenta, disputa, ajustes, buroNombre };

  let parrafos;
  let asunto;
  const ref = `Ref: ${cuenta.acreedor_original}${cuenta.numero_parcial ? ` — cuenta ${cuenta.numero_parcial}` : ''}`;

  if (clase === 'mov') {
    parrafos = cartaMOV(d);
    asunto = `Solicitud de método de verificación — FCRA §611(a)(7). ${ref}`;
  } else if (clase === 'seguimiento') {
    parrafos = cartaSeguimiento(d);
    asunto = `Plazo vencido — exigencia de eliminación bajo FCRA §611(a)(5)(A). ${ref}`;
  } else {
    const errores = validarHechos(disputa);
    if (errores.length) {
      const e = new Error(errores.join(' '));
      e.code = 'HECHOS_INSUFICIENTES';
      throw e;
    }
    let variantes;
    if (disputa.tipo === 'furnisher_623') variantes = VARIANTES_623;
    else if (disputa.tipo === 'validacion_fdcpa') variantes = VARIANTES_VALIDACION;
    else variantes = VARIANTES_611;
    const idx = Math.abs(Number(cuenta.plantilla_variante) || 0) % variantes.length;
    parrafos = variantes[idx](d);
    asunto = `${TIPOS_DISPUTA[disputa.tipo] || 'Disputa'}. ${ref}`;
  }

  return {
    asunto,
    fecha,
    parrafos,
    identificacion: idBloque(ajustes),
    remitente: {
      nombre: ajustes.nombre || '',
      lineas: [ajustes.nombre, ajustes.direccion, ajustes.ciudad_estado_zip].filter(Boolean),
    },
  };
}
