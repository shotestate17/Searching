import { getDb, registrarEvento } from '@/lib/db';
import { hoy } from '@/lib/plazos';
import { notificar } from '@/lib/mailer';
import { nombreBuro } from '@/lib/buros';

export const dynamic = 'force-dynamic';

const RESULTADOS = ['verificado', 'borrado', 'actualizado', 'sin_respuesta'];

// Registra la respuesta del buró/cobrador. Si el resultado es "verificado",
// genera automáticamente la solicitud de Method of Verification (§611(a)(7)).
export async function POST(req, { params }) {
  const { id } = await params;
  const db = getDb();
  const d = db.prepare(
    `SELECT d.*, c.acreedor_original, c.numero_parcial FROM disputas d
     JOIN cuentas c ON c.id = d.cuenta_id WHERE d.id = ?`
  ).get(id);
  if (!d) return Response.json({ error: 'No existe' }, { status: 404 });

  const b = await req.json();
  if (!RESULTADOS.includes(b.resultado)) {
    return Response.json({ error: `Resultado inválido. Usa: ${RESULTADOS.join(', ')}` }, { status: 400 });
  }

  const fecha = b.fecha_respuesta || hoy();
  const color = b.resultado === 'sin_respuesta' ? d.color_actual : 'resuelto';
  db.prepare(
    'UPDATE disputas SET resultado = ?, respuesta_recibida = ?, notas_respuesta = ?, color_actual = ? WHERE id = ?'
  ).run(b.resultado, b.resultado === 'sin_respuesta' ? '' : fecha, b.notas || '', color, id);

  const ref = `${d.acreedor_original}${d.numero_parcial ? ` (${d.numero_parcial})` : ''} — ${nombreBuro(d.buro)}`;
  registrarEvento(db, {
    cuenta_id: d.cuenta_id,
    disputa_id: d.id,
    tipo: 'respuesta_registrada',
    detalle: `Resultado: ${b.resultado} (${fecha}).${b.notas ? ` Notas: ${b.notas}` : ''}`,
  });

  let mov = null;
  if (b.resultado === 'borrado') {
    db.prepare("UPDATE cuentas SET estado = 'borrada' WHERE id = ?").run(d.cuenta_id);
    await notificar(db, { asunto: `✅ BORRADO: ${ref}`, cuerpo: `El item fue eliminado tras la disputa. Guarda la carta de resultado como evidencia.` });
  } else if (b.resultado === 'actualizado') {
    db.prepare("UPDATE cuentas SET estado = 'actualizada' WHERE id = ?").run(d.cuenta_id);
    await notificar(db, { asunto: `✏️ ACTUALIZADO: ${ref}`, cuerpo: `El item fue actualizado. Revisa tu reporte para confirmar el cambio exacto.` });
  } else if (b.resultado === 'verificado') {
    db.prepare("UPDATE cuentas SET estado = 'verificada' WHERE id = ?").run(d.cuenta_id);

    // Generación automática de la solicitud MOV (§611(a)(7)) sobre la misma cuenta y buró.
    const r = db.prepare(
      `INSERT INTO disputas (cuenta_id, buro, tipo, relato_hechos, peticion, color_actual)
       VALUES (?, ?, 'mov_611a7', ?, ?, 'verde')`
    ).run(
      d.cuenta_id, d.buro, d.relato_hechos,
      'Descripción completa del método de verificación: con quién hablaron, cuándo, y qué documentos originales revisaron.'
    );
    mov = db.prepare('SELECT * FROM disputas WHERE id = ?').get(r.lastInsertRowid);
    registrarEvento(db, {
      cuenta_id: d.cuenta_id,
      disputa_id: mov.id,
      tipo: 'mov_generada',
      detalle: `Respuesta "verificado" en disputa #${d.id}: se generó automáticamente la solicitud de método de verificación (FCRA §611(a)(7)).`,
    });
    await notificar(db, {
      asunto: `⚠️ VERIFICADO: ${ref} — solicitud MOV generada`,
      cuerpo:
        `El buró respondió "verificado". La app generó automáticamente la solicitud de Method of Verification ` +
        `(FCRA §611(a)(7)) preguntando con quién hablaron, cuándo y qué documentos revisaron. ` +
        `Imprímela desde la disputa #${mov.id} y envíala por correo certificado.`,
    });
  }

  return Response.json({ disputa: db.prepare('SELECT * FROM disputas WHERE id = ?').get(id), mov });
}
