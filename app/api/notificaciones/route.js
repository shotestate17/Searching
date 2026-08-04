import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = getDb();
  return Response.json(db.prepare('SELECT * FROM notificaciones ORDER BY id DESC LIMIT 200').all());
}

export async function PATCH() {
  const db = getDb();
  db.prepare('UPDATE notificaciones SET leida = 1').run();
  return Response.json({ ok: true });
}
