import { getDb, registrarEvento } from '@/lib/db';
import { calcularFechaLimite } from '@/lib/plazos';
import { revisarSemaforo } from '@/lib/semaforo';

export const dynamic = 'force-dynamic';

const CAMPOS = ['buro', 'fecha_envio', 'fecha_recepcion', 'certificado_usps', 'info_adicional_fecha', 'relato_hechos', 'peticion'];

export async function GET(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  const d = db.prepare(
    `SELECT d.*, c.acreedor_original, c.cobrador_actual, c.numero_parcial, c.plantilla_variante
     FROM disputas d JOIN cuentas c ON c.id = d.cuenta_id WHERE d.id = ?`
  ).get(id);
  if (!d) return Response.json({ error: 'No existe' }, { status: 404 });
  const documentos = db.prepare('SELECT id, nombre, mime, tamano, subido_en FROM documentos WHERE disputa_id = ?').all(id);
  const eventos = db.prepare('SELECT * FROM eventos WHERE disputa_id = ? ORDER BY id DESC').all(id);
  return Response.json({ ...d, documentos, eventos });
}

export async function PATCH(req, { params }) {
  const { id } = await params;
  const db = getDb();
  const d = db.prepare('SELECT * FROM disputas WHERE id = ?').get(id);
  if (!d) return Response.json({ error: 'No existe' }, { status: 404 });
  const b = await req.json();

  const sets = [];
  const vals = [];
  for (const k of CAMPOS) {
    if (k in b) {
      sets.push(`${k} = ?`);
      vals.push(b[k] ?? '');
    }
  }
  if (sets.length) db.prepare(`UPDATE disputas SET ${sets.join(', ')} WHERE id = ?`).run(...vals, id);

  // Recalcular límite con los nuevos datos (envío, acuse, info adicional).
  // Los cambios de color los decide el motor del semáforo, con sus efectos.
  const nd = db.prepare('SELECT * FROM disputas WHERE id = ?').get(id);
  const { fecha_limite } = calcularFechaLimite(nd);
  db.prepare('UPDATE disputas SET fecha_limite = ? WHERE id = ?').run(fecha_limite, id);

  const cambios = Object.keys(b).join(', ');
  registrarEvento(db, {
    cuenta_id: d.cuenta_id,
    disputa_id: d.id,
    tipo: 'disputa_actualizada',
    detalle: `Campos: ${cambios}.` + (fecha_limite && fecha_limite !== d.fecha_limite ? ` Nueva fecha límite: ${fecha_limite}.` : ''),
  });
  await revisarSemaforo(db);
  return Response.json(db.prepare('SELECT * FROM disputas WHERE id = ?').get(id));
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  const d = db.prepare('SELECT * FROM disputas WHERE id = ?').get(id);
  if (d) {
    db.prepare('DELETE FROM disputas WHERE id = ?').run(id);
    registrarEvento(db, { cuenta_id: d.cuenta_id, tipo: 'disputa_eliminada', detalle: `Disputa #${id} eliminada.` });
  }
  return Response.json({ ok: true });
}
