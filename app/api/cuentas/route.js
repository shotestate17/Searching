import { getDb, registrarEvento } from '@/lib/db';
import { VARIANTES_611 } from '@/lib/plantillas';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = getDb();
  const cuentas = db.prepare('SELECT * FROM cuentas ORDER BY id DESC').all();
  const disputas = db.prepare('SELECT * FROM disputas').all();
  const porCuenta = {};
  for (const d of disputas) (porCuenta[d.cuenta_id] ||= []).push(d);
  return Response.json(
    cuentas.map((c) => ({ ...c, buros: JSON.parse(c.buros || '[]'), disputas: porCuenta[c.id] || [] }))
  );
}

export async function POST(req) {
  const db = getDb();
  const b = await req.json();
  if (!b.acreedor_original?.trim()) {
    return Response.json({ error: 'El acreedor original es obligatorio' }, { status: 400 });
  }
  // Cada cuenta recibe una variante de plantilla distinta (rotación) para que
  // ninguna carta repita la redacción de otra.
  const n = db.prepare('SELECT COUNT(*) AS n FROM cuentas').get().n;
  const variante = n % VARIANTES_611.length;

  const r = db.prepare(
    `INSERT INTO cuentas (acreedor_original, cobrador_actual, direccion_cobrador, numero_parcial,
      monto, fecha_apertura, fecha_primera_morosidad, buros, motivo_disputa,
      fecha_primer_contacto_cobrador, plantilla_variante, estado)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'activa')`
  ).run(
    b.acreedor_original.trim(), b.cobrador_actual || '', b.direccion_cobrador || '',
    b.numero_parcial || '', Number(b.monto) || 0, b.fecha_apertura || '',
    b.fecha_primera_morosidad || '', JSON.stringify(b.buros || []),
    b.motivo_disputa || '', b.fecha_primer_contacto_cobrador || '', variante
  );
  registrarEvento(db, {
    cuenta_id: r.lastInsertRowid,
    tipo: 'cuenta_creada',
    detalle: `Cuenta ${b.acreedor_original} registrada. Variante de carta #${variante + 1}.`,
  });
  return Response.json(db.prepare('SELECT * FROM cuentas WHERE id = ?').get(r.lastInsertRowid), { status: 201 });
}
