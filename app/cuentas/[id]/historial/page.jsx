'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

// Expediente imprimible: toda la evidencia de la cuenta en orden cronológico,
// listo para adjuntar a una queja CFPB o entregar a un abogado.
export default function Expediente() {
  const { id } = useParams();
  const [x, setX] = useState(null);

  useEffect(() => {
    fetch(`/api/cuentas/${id}/historial`).then((r) => r.json()).then(setX);
  }, [id]);

  if (!x) return <p>Cargando…</p>;
  if (x.error) return <div className="aviso error">{x.error}</div>;

  const c = x.cuenta;

  return (
    <div>
      <div className="acciones no-imprimir">
        <button className="boton" onClick={() => window.print()}>🖨️ Imprimir expediente</button>
      </div>

      <h1>Expediente: {c.acreedor_original}{c.numero_parcial ? ` (${c.numero_parcial})` : ''}</h1>
      <p className="ayuda">Generado para escalar a CFPB / Fiscal General / abogado. Incluye cronología completa y envíos certificados.</p>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>1. Datos de la cuenta disputada</h2>
        <p className="dato"><b>Acreedor original:</b> {c.acreedor_original}</p>
        <p className="dato"><b>Cobrador actual:</b> {c.cobrador_actual || '—'}</p>
        <p className="dato"><b>Número parcial:</b> {c.numero_parcial || '—'}</p>
        <p className="dato"><b>Monto reportado:</b> ${Number(c.monto).toFixed(2)}</p>
        <p className="dato"><b>Apertura reportada:</b> {c.fecha_apertura || '—'}</p>
        <p className="dato"><b>Primera morosidad (DOFD):</b> {c.fecha_primera_morosidad || '—'}</p>
        <p className="dato"><b>Burós donde aparece:</b> {c.buros.join(', ') || '—'}</p>
        <p className="dato"><b>Primer contacto del cobrador:</b> {c.fecha_primer_contacto_cobrador || '—'}</p>
        <p className="dato"><b>Motivo de disputa:</b> {c.motivo_disputa || '—'}</p>
        <p className="dato"><b>Estado actual:</b> {c.estado}</p>
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>2. Disputas enviadas (todas por correo certificado con acuse)</h2>
        {x.disputas.map((d) => (
          <div key={d.id} style={{ borderBottom: '1px solid var(--borde)', paddingBottom: 10, marginBottom: 10 }}>
            <p className="dato"><b>Disputa #{d.id}:</b> {d.tipo_nombre} → {d.buro_nombre}</p>
            <p className="dato"><b>Enviada:</b> {d.fecha_envio || 'pendiente'} · <b>Recibida:</b> {d.fecha_recepcion || '—'} · <b>Certificado USPS:</b> {d.certificado_usps || '—'}</p>
            <p className="dato"><b>Fecha límite legal:</b> {d.fecha_limite || '—'} {d.info_adicional_fecha ? `(extendida a 45 días por información adicional el ${d.info_adicional_fecha})` : ''}</p>
            <p className="dato"><b>Resultado:</b> {d.resultado}{d.respuesta_recibida ? ` (${d.respuesta_recibida})` : ''}{d.notas_respuesta ? ` — ${d.notas_respuesta}` : ''}</p>
            <p className="dato"><b>Relato de hechos presentado:</b> {d.relato_hechos}</p>
            <p className="dato"><b>Petición:</b> {d.peticion}</p>
            {d.documentos.length > 0 && (
              <p className="dato"><b>Evidencia archivada:</b> {d.documentos.map((doc) => doc.nombre).join('; ')}</p>
            )}
          </div>
        ))}
        {x.disputas.length === 0 && <p className="ayuda">Sin disputas registradas.</p>}
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>3. Cronología completa</h2>
        <table>
          <thead><tr><th>Fecha (UTC)</th><th>Evento</th><th>Detalle</th></tr></thead>
          <tbody>
            {x.eventos.map((e) => (
              <tr key={e.id}><td>{e.creado_en}</td><td>{e.tipo}</td><td>{e.detalle}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
