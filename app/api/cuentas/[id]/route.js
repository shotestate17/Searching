import { getDb, registrarEvento } from '@/lib/db';
import { limiteSolicitarValidacion } from '@/lib/plazos';

export const dynamic = 'force-dynamic';

const CAMPOS = [
  'acreedor_original', 'cobrador_actual', 'direccion_cobrador', 'numero_parcial',
  'monto', 'fecha_apertura', 'fecha_primera_morosidad', 'motivo_disputa',
  'estado', 'fecha_primer_contacto_cobrador',
];

export async function GET(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  const c = db.prepare('SELECT * FROM cuentas WHERE id = ?').get(id);
  if (!c) return Response.json({ error: 'No existe' }, { status: 404 });
  const disputas = db.prepare('SELECT * FROM disputas WHERE cuenta_id = ? ORDER BY id DESC').all(id);
  const eventos = db.prepare('SELECT * FROM eventos WHERE cuenta_id = ? ORDER BY id DESC').all(id);
  return Response.json({
    ...c,
    buros: JSON.parse(c.buros || '[]'),
    disputas,
    eventos,
    limite_validacion: c.fecha_primer_contacto_cobrador
      ? limiteSolicitarValidacion(c.fecha_primer_contacto_cobrador)
      : '',
  });
}

export async function PATCH(req, { params }) {
  const { id } = await params;
  const db = getDb();
  const c = db.prepare('SELECT * FROM cuentas WHERE id = ?').get(id);
  if (!c) return Response.json({ error: 'No existe' }, { status: 404 });
  const b = await req.json();
  const sets = [];
  const vals = [];
  for (const k of CAMPOS) {
    if (k in b) {
      sets.push(`${k} = ?`);
      vals.push(k === 'monto' ? Number(b[k]) || 0 : b[k] ?? '');
    }
  }
  if ('buros' in b) {
    sets.push('buros = ?');
    vals.push(JSON.stringify(b.buros || []));
  }
  if (sets.length) {
    db.prepare(`UPDATE cuentas SET ${sets.join(', ')} WHERE id = ?`).run(...vals, id);
    registrarEvento(db, { cuenta_id: Number(id), tipo: 'cuenta_actualizada', detalle: `Campos: ${Object.keys(b).join(', ')}` });
  }
  return Response.json(db.prepare('SELECT * FROM cuentas WHERE id = ?').get(id));
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  const db = getDb();
  db.prepare('DELETE FROM cuentas WHERE id = ?').run(id);
  return Response.json({ ok: true });
}
