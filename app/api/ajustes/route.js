import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = getDb();
  return Response.json(db.prepare('SELECT * FROM ajustes WHERE id = 1').get());
}

export async function PUT(req) {
  const db = getDb();
  const b = await req.json();
  db.prepare(
    `UPDATE ajustes SET nombre = ?, direccion = ?, ciudad_estado_zip = ?,
     ssn_ultimos4 = ?, fecha_nacimiento = ?, email_notificaciones = ? WHERE id = 1`
  ).run(
    b.nombre || '', b.direccion || '', b.ciudad_estado_zip || '',
    b.ssn_ultimos4 || '', b.fecha_nacimiento || '', b.email_notificaciones || ''
  );
  return Response.json(db.prepare('SELECT * FROM ajustes WHERE id = 1').get());
}
