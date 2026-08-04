import { getDb, registrarEvento } from '@/lib/db';
import { construirCarta } from '@/lib/plantillas';
import { destinatarioDisputa } from '@/lib/buros';
import { cartaPdf } from '@/lib/pdf';
import { hoy } from '@/lib/plazos';

export const dynamic = 'force-dynamic';

// GET /api/disputas/[id]/carta?clase=disputa|mov|seguimiento
export async function GET(req, { params }) {
  const { id } = await params;
  const clase = new URL(req.url).searchParams.get('clase') || 'disputa';
  const db = getDb();

  const disputa = db.prepare('SELECT * FROM disputas WHERE id = ?').get(id);
  if (!disputa) return Response.json({ error: 'No existe' }, { status: 404 });
  const cuenta = db.prepare('SELECT * FROM cuentas WHERE id = ?').get(disputa.cuenta_id);
  const ajustes = db.prepare('SELECT * FROM ajustes WHERE id = 1').get();

  if (clase === 'mov' && disputa.tipo !== 'mov_611a7') {
    return Response.json({ error: 'Esta disputa no es una solicitud MOV' }, { status: 400 });
  }
  if (clase === 'seguimiento' && disputa.color_actual !== 'rojo') {
    return Response.json({ error: 'La carta de seguimiento aplica cuando el plazo venció sin respuesta (rojo)' }, { status: 400 });
  }

  let carta;
  try {
    carta = construirCarta({
      clase: clase === 'disputa' && disputa.tipo === 'mov_611a7' ? 'mov' : clase,
      cuenta,
      disputa,
      ajustes,
      fecha: hoy(),
    });
  } catch (e) {
    if (e.code === 'HECHOS_INSUFICIENTES') return Response.json({ error: e.message }, { status: 422 });
    throw e;
  }

  const adjuntos = db.prepare('SELECT nombre FROM documentos WHERE disputa_id = ?').all(id).map((x) => x.nombre);
  const pdf = await cartaPdf({
    carta,
    destinatario: destinatarioDisputa(disputa, cuenta),
    adjuntos,
    tracking: disputa.certificado_usps,
  });

  registrarEvento(db, {
    cuenta_id: cuenta.id,
    disputa_id: disputa.id,
    tipo: 'carta_generada',
    detalle: `PDF generado (${clase}). Asunto: ${carta.asunto}`,
  });

  return new Response(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="carta-${clase}-disputa${id}.pdf"`,
    },
  });
}
