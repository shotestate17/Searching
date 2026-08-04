import fs from 'node:fs';
import path from 'node:path';
import { getDb, registrarEvento, uploadsDir } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  return Response.json(
    db.prepare('SELECT id, nombre, mime, tamano, subido_en FROM documentos WHERE disputa_id = ?').all(id)
  );
}

// Sube un documento escaneado (multipart/form-data, campo "archivo").
export async function POST(req, { params }) {
  const { id } = await params;
  const db = getDb();
  const d = db.prepare('SELECT * FROM disputas WHERE id = ?').get(id);
  if (!d) return Response.json({ error: 'Disputa no encontrada' }, { status: 404 });

  const form = await req.formData();
  const archivo = form.get('archivo');
  if (!archivo || typeof archivo === 'string') {
    return Response.json({ error: 'Adjunta el archivo en el campo "archivo"' }, { status: 400 });
  }

  const dir = path.join(uploadsDir(), String(id));
  fs.mkdirSync(dir, { recursive: true });
  const seguro = archivo.name.replace(/[^\w.\-]+/g, '_').slice(-120) || 'documento';
  const ruta = path.join(dir, `${Date.now()}-${seguro}`);
  fs.writeFileSync(ruta, Buffer.from(await archivo.arrayBuffer()));

  const r = db.prepare(
    'INSERT INTO documentos (disputa_id, nombre, ruta, mime, tamano) VALUES (?, ?, ?, ?, ?)'
  ).run(id, archivo.name, ruta, archivo.type || '', archivo.size || 0);
  registrarEvento(db, {
    cuenta_id: d.cuenta_id,
    disputa_id: d.id,
    tipo: 'documento_subido',
    detalle: `${archivo.name} (${archivo.size || 0} bytes)`,
  });
  return Response.json(
    db.prepare('SELECT id, nombre, mime, tamano, subido_en FROM documentos WHERE id = ?').get(r.lastInsertRowid),
    { status: 201 }
  );
}
