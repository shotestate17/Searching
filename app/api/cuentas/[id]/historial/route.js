import { getDb } from '@/lib/db';
import { TIPOS_DISPUTA } from '@/lib/plazos';
import { nombreBuro } from '@/lib/buros';

export const dynamic = 'force-dynamic';

// Expediente completo de una cuenta: para escalar a CFPB o a un abogado.
export async function GET(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  const cuenta = db.prepare('SELECT * FROM cuentas WHERE id = ?').get(id);
  if (!cuenta) return Response.json({ error: 'No existe' }, { status: 404 });

  const disputas = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ? ORDER BY id').all(id).map((d) => ({
    ...d,
    tipo_nombre: TIPOS_DISPUTA[d.tipo] || d.tipo,
    buro_nombre: nombreBuro(d.buro),
    documentos: db.prepare('SELECT id, nombre, tamano, subido_en FROM documentos WHERE disputa_id = ?').all(d.id),
  }));
  const eventos = db.prepare('SELECT * FROM eventos WHERE cuenta_id = ? ORDER BY id').all(id);

  return Response.json({ cuenta: { ...cuenta, buros: JSON.parse(cuenta.buros || '[]') }, disputas, eventos });
}
