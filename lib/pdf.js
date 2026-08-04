// Generación de PDF con pdfkit: carta lista para imprimir + hoja final con la
// dirección del destinatario (buró o cobrador) para el sobre.

import PDFDocument from 'pdfkit';

export function cartaPdf({ carta, destinatario, adjuntos = [], tracking = '' }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'LETTER', margins: { top: 72, bottom: 72, left: 72, right: 72 } });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const ancho = doc.page.width - 144;

    // Remitente
    doc.font('Helvetica').fontSize(10);
    for (const l of carta.remitente.lineas) doc.text(l);
    doc.moveDown();
    doc.text(carta.fecha);
    doc.moveDown();

    // Destinatario
    for (const l of destinatario.lineas) doc.text(l);
    doc.moveDown();

    doc.font('Helvetica-Bold').fontSize(10).text('ENVÍO POR CORREO CERTIFICADO CON ACUSE DE RECIBO');
    if (tracking) doc.font('Helvetica').text(`No. de certificado USPS: ${tracking}`);
    doc.moveDown();

    // Asunto
    doc.font('Helvetica-Bold').fontSize(11).text(`Asunto: ${carta.asunto}`, { width: ancho });
    doc.moveDown();

    // Identificación del consumidor
    if (carta.identificacion.length) {
      doc.font('Helvetica').fontSize(10);
      for (const l of carta.identificacion) doc.text(l, { width: ancho });
      doc.moveDown();
    }

    doc.font('Helvetica').fontSize(11).text('A quien corresponda:', { width: ancho });
    doc.moveDown(0.5);

    for (const p of carta.parrafos) {
      doc.text(p, { width: ancho, align: 'justify' });
      doc.moveDown(0.7);
    }

    if (adjuntos.length) {
      doc.moveDown(0.3);
      doc.font('Helvetica-Bold').text('Documentos adjuntos:', { width: ancho });
      doc.font('Helvetica');
      for (const a of adjuntos) doc.text(`• ${a}`, { width: ancho, indent: 12 });
      doc.moveDown();
    }

    doc.moveDown();
    doc.text('Atentamente,', { width: ancho });
    doc.moveDown(3);
    doc.text('_________________________');
    doc.text(carta.remitente.nombre || '');

    // ---- Hoja de dirección para el sobre ----
    doc.addPage();
    doc.font('Helvetica').fontSize(9).fillColor('#666666')
      .text('HOJA DE DIRECCIÓN — recorta o copia para el sobre. No la incluyas dentro de la carta.', { width: ancho });
    doc.moveDown(2);

    doc.fillColor('black').fontSize(10).font('Helvetica');
    doc.text('REMITENTE:', { continued: false });
    for (const l of carta.remitente.lineas) doc.text(l);

    doc.moveDown(6);
    doc.font('Helvetica-Bold').fontSize(16);
    doc.text('DESTINATARIO:', 180);
    doc.moveDown(0.5);
    for (const l of destinatario.lineas) doc.text(l, 180);

    doc.moveDown(4);
    doc.font('Helvetica-Bold').fontSize(12).fillColor('#b91c1c');
    doc.text('CORREO CERTIFICADO — ACUSE DE RECIBO (CERTIFIED MAIL / RETURN RECEIPT REQUESTED)', 72, doc.y, { width: ancho, align: 'center' });
    if (tracking) {
      doc.moveDown(0.5);
      doc.fillColor('black').font('Helvetica').fontSize(11)
        .text(`Tracking USPS: ${tracking}`, { width: ancho, align: 'center' });
    }

    doc.end();
  });
}
