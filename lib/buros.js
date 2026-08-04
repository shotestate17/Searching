// Direcciones postales de disputa de los tres burós principales.
// Todo se envía por correo certificado con acuse de recibo — nunca en línea.

export const BUROS = {
  equifax: {
    clave: 'equifax',
    nombre: 'Equifax',
    lineas: [
      'Equifax Information Services LLC',
      'P.O. Box 740256',
      'Atlanta, GA 30374-0256',
    ],
  },
  experian: {
    clave: 'experian',
    nombre: 'Experian',
    lineas: [
      'Experian',
      'P.O. Box 4500',
      'Allen, TX 75013',
    ],
  },
  transunion: {
    clave: 'transunion',
    nombre: 'TransUnion',
    lineas: [
      'TransUnion LLC',
      'Consumer Dispute Center',
      'P.O. Box 2000',
      'Chester, PA 19016-2000',
    ],
  },
};

export function nombreBuro(clave) {
  return BUROS[clave]?.nombre || clave;
}

// Destinatario de una disputa: buró, o el cobrador/furnisher de la cuenta.
export function destinatarioDisputa(disputa, cuenta) {
  if (BUROS[disputa.buro]) {
    const b = BUROS[disputa.buro];
    return { nombre: b.nombre, lineas: b.lineas };
  }
  const nombre = cuenta.cobrador_actual || cuenta.acreedor_original;
  const lineas = [nombre, ...(cuenta.direccion_cobrador || '').split('\n').map((l) => l.trim()).filter(Boolean)];
  return { nombre, lineas };
}
