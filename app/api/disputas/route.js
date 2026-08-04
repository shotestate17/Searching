import { getDb, registrarEvento } from '@/lib/db';
import { calcularFechaLimite, TIPOS_DISPUTA } from '@/lib/plazos';
import { validarHechos } from '@/lib/plantillas';
import { nombreBuro } from '@/lib/buros';
import { revisarSemaforo } from '@/lib/semaforo';

export const dynamic = 'force-dynamic';

export async function GET() {
  const db = getDb();
  const rows = db.prepare(
    `SELECT d.*, c.acreedor_original, c.cobrador_actual, c.numero_parcial
     FROM disputas d JOIN cuentas c ON c.id = d.cuenta_id ORDER BY d.id DESC`
  ).all();
  return Response.json(rows);
}

export async function POST(req) {
  const db = getDb();
  const b = await req.json();
  const cuenta = db.prepare('SELECT * FROM cuentas WHERE id = ?').get(b.cuenta_id);
  if (!cuenta) return Response.json({ error: 'Cuenta no encontrada' }, { status: 400 });
  if (!TIPOS_DISPUTA[b.tipo]) return Response.json({ error: 'Tipo de disputa inválido' }, { status: 400 });
  if (!b.buro) return Response.json({ error: 'Indica el buró o destinatario' }, { status: 400 });

  // Hechos específicos obligatorios desde el inicio: sin relato propio no hay carta.
  const errores = validarHechos(b);
  if (errores.length) return Response.json({ error: errores.join(' ') }, { status: 400 });

  const { fecha_limite } = calcularFechaLimite(b);

  // Se crea en verde: el motor del semáforo es el único que cambia colores,
  // para que toda transición (amarillo/rojo) dispare notificación y efectos.
  const r = db.prepare(
    `INSERT INTO disputas (cuenta_id, buro, tipo, fecha_envio, fecha_recepcion, certificado_usps,
      info_adicional_fecha, fecha_limite, relato_hechos, peticion, color_actual)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'verde')`
  ).run(
    b.cuenta_id, b.buro, b.tipo, b.fecha_envio || '', b.fecha_recepcion || '',
    b.certificado_usps || '', b.info_adicional_fecha || '', fecha_limite,
    (b.relato_hechos || '').trim(), (b.peticion || '').trim()
  );

  db.prepare("UPDATE cuentas SET estado = 'en_disputa' WHERE id = ? AND estado = 'activa'").run(b.cuenta_id);
  registrarEvento(db, {
    cuenta_id: b.cuenta_id,
    disputa_id: r.lastInsertRowid,
    tipo: 'disputa_creada',
    detalle: `${TIPOS_DISPUTA[b.tipo]} → ${nombreBuro(b.buro)}.` +
      (b.fecha_envio ? ` Enviada ${b.fecha_envio}, límite ${fecha_limite}.` : ' Pendiente de envío.') +
      (b.certificado_usps ? ` Certificado USPS ${b.certificado_usps}.` : ''),
  });

  // Revisión inmediata: si la disputa registrada ya está por vencer o vencida,
  // el semáforo lo detecta ahora mismo (notificación + carta de seguimiento).
  await revisarSemaforo(db);
  return Response.json(db.prepare('SELECT * FROM disputas WHERE id = ?').get(r.lastInsertRowid), { status: 201 });
}
