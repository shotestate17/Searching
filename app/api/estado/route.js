import { getDb } from '@/lib/db';
import { revisarSemaforo } from '@/lib/semaforo';
import { hoy, diasRestantes, limiteSolicitarValidacion, TIPOS_DISPUTA } from '@/lib/plazos';
import { nombreBuro } from '@/lib/buros';

export const dynamic = 'force-dynamic';

// GET: ejecuta la revisión del semáforo (detecta cambios → notifica) y
// devuelve todo lo que el panel necesita: colores, vencimientos y calendario.
export async function GET() {
  const db = getDb();
  const fechaHoy = hoy();
  const cambios = await revisarSemaforo(db, fechaHoy);

  const disputas = db.prepare(
    `SELECT d.*, c.acreedor_original, c.cobrador_actual, c.numero_parcial, c.estado AS cuenta_estado
     FROM disputas d JOIN cuentas c ON c.id = d.cuenta_id ORDER BY d.fecha_limite`
  ).all().map((d) => ({
    ...d,
    tipo_nombre: TIPOS_DISPUTA[d.tipo] || d.tipo,
    buro_nombre: nombreBuro(d.buro),
    dias_restantes: d.fecha_limite ? diasRestantes(d.fecha_limite, fechaHoy) : null,
  }));

  // Ventanas FDCPA pendientes (cuenta con cobrador, sin solicitud de validación).
  const validaciones = db.prepare(
    `SELECT * FROM cuentas
     WHERE cobrador_actual != '' AND fecha_primer_contacto_cobrador != ''
     AND id NOT IN (SELECT cuenta_id FROM disputas WHERE tipo = 'validacion_fdcpa')`
  ).all().map((c) => {
    const limite = limiteSolicitarValidacion(c.fecha_primer_contacto_cobrador);
    return {
      cuenta_id: c.id,
      acreedor_original: c.acreedor_original,
      cobrador_actual: c.cobrador_actual,
      fecha_limite: limite,
      color: c.color_validacion || 'verde',
      dias_restantes: diasRestantes(limite, fechaHoy),
    };
  });

  const resumen = { verde: 0, amarillo: 0, rojo: 0, resuelto: 0 };
  for (const d of disputas) if (d.fecha_envio) resumen[d.color_actual] = (resumen[d.color_actual] || 0) + 1;
  for (const v of validaciones) resumen[v.color] = (resumen[v.color] || 0) + 1;

  return Response.json({ hoy: fechaHoy, cambios, disputas, validaciones, resumen });
}
