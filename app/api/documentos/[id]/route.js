import fs from 'node:fs';
import { getDb, registrarEvento } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documentos WHERE id = ?').get(id);
  if (!doc || !fs.existsSync(doc.ruta)) return Response.json({ error: 'No existe' }, { status: 404 });
  const buf = fs.readFileSync(doc.ruta);
  return new Response(buf, {
    headers: {
      'Content-Type': doc.mime || 'application/octet-stream',
      'Content-Disposition': `inline; filename="${encodeURIComponent(doc.nombre)}"`,
    },
  });
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documentos WHERE id = ?').get(id);
  if (doc) {
    try { fs.unlinkSync(doc.ruta); } catch {}
    db.prepare('DELETE FROM documentos WHERE id = ?').run(id);
    registrarEvento(db, { disputa_id: doc.disputa_id, tipo: 'documento_eliminado', detalle: doc.nombre });
  }
  return Response.json({ ok: true });
}
