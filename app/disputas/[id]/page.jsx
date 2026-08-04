'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const TIPOS = {
  buro_611: 'Disputa al buró (FCRA §611)',
  furnisher_623: 'Disputa directa al furnisher (FCRA §623)',
  validacion_fdcpa: 'Validación de deuda (FDCPA §809)',
  mov_611a7: 'Método de verificación (FCRA §611(a)(7))',
};
const COLOR_TXT = { verde: '🟢 En plazo', amarillo: '🟡 Faltan ≤ 5 días', rojo: '🔴 VENCIDO sin respuesta', resuelto: 'Resuelta' };

export default function DetalleDisputa() {
  const { id } = useParams();
  const [d, setD] = useState(null);
  const [track, setTrack] = useState({ fecha_envio: '', fecha_recepcion: '', certificado_usps: '', info_adicional_fecha: '' });
  const [resp, setResp] = useState({ resultado: 'verificado', fecha_respuesta: '', notas: '' });
  const [msg, setMsg] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

  const cargar = useCallback(async () => {
    const j = await fetch(`/api/disputas/${id}`).then((r) => r.json());
    setD(j);
    if (!j.error) {
      setTrack({
        fecha_envio: j.fecha_envio,
        fecha_recepcion: j.fecha_recepcion,
        certificado_usps: j.certificado_usps,
        info_adicional_fecha: j.info_adicional_fecha,
      });
    }
  }, [id]);

  useEffect(() => { cargar(); }, [cargar]);

  if (!d) return <p>Cargando…</p>;
  if (d.error) return <div className="aviso error">{d.error}</div>;

  const guardarTracking = async (e) => {
    e.preventDefault();
    setMsg(null);
    const r = await fetch(`/api/disputas/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(track),
    });
    if (r.ok) {
      setMsg(['ok', 'Guardado. La fecha límite se recalculó.']);
      cargar();
    } else {
      setMsg(['error', (await r.json()).error || 'Error']);
    }
  };

  const registrarRespuesta = async (e) => {
    e.preventDefault();
    setMsg(null);
    const r = await fetch(`/api/disputas/${id}/respuesta`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resp),
    });
    const j = await r.json();
    if (r.ok) {
      setMsg(['ok', j.mov
        ? `Respuesta registrada. Como fue "verificado", se generó automáticamente la solicitud MOV (disputa #${j.mov.id}).`
        : 'Respuesta registrada.']);
      cargar();
    } else {
      setMsg(['error', j.error || 'Error']);
    }
  };

  const subirDoc = async (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setSubiendo(true);
    const fd = new FormData();
    fd.append('archivo', archivo);
    await fetch(`/api/disputas/${id}/documentos`, { method: 'POST', body: fd });
    setSubiendo(false);
    e.target.value = '';
    cargar();
  };

  const borrarDoc = async (docId) => {
    if (!confirm('¿Eliminar este documento?')) return;
    await fetch(`/api/documentos/${docId}`, { method: 'DELETE' });
    cargar();
  };

  const esMov = d.tipo === 'mov_611a7';

  return (
    <div>
      <h1>Disputa #{d.id} — {d.acreedor_original}{d.numero_parcial ? ` (${d.numero_parcial})` : ''}</h1>
      <p>
        <span className={`chip ${d.color_actual}`}>{COLOR_TXT[d.color_actual] || d.color_actual}</span>{' '}
        <b>{TIPOS[d.tipo] || d.tipo}</b> → {d.buro} · <Link href={`/cuentas/${d.cuenta_id}`}>ver cuenta</Link>
      </p>

      {msg && <div className={`aviso ${msg[0]}`}>{msg[1]}</div>}

      {d.color_actual === 'rojo' && (
        <div className="aviso error">
          🔴 El plazo venció el <b>{d.fecha_limite}</b> sin respuesta. Por FCRA §611(a)(5)(A) el item debe <b>eliminarse</b>.
          Imprime la carta de seguimiento y envíala por correo certificado.
        </div>
      )}

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>📄 Cartas (PDF con hoja de dirección incluida)</h2>
        <div className="acciones">
          {!esMov && <a className="boton" href={`/api/disputas/${d.id}/carta?clase=disputa`}>Descargar carta de disputa</a>}
          {esMov && <a className="boton" href={`/api/disputas/${d.id}/carta?clase=mov`}>Descargar solicitud MOV</a>}
          {d.color_actual === 'rojo' && (
            <a className="boton peligro" href={`/api/disputas/${d.id}/carta?clase=seguimiento`}>Carta de seguimiento (exigir borrado)</a>
          )}
        </div>
        <p className="ayuda">
          El PDF incluye al final una hoja con la dirección del destinatario para el sobre. Envío SIEMPRE por
          correo certificado con acuse de recibo; registra abajo el número de certificado.
        </p>
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>✉️ Envío certificado y plazos</h2>
        <p className="dato"><b>Fecha límite calculada:</b> {d.fecha_limite || '— (se calcula al registrar el envío)'}
          {d.fecha_limite && !d.fecha_recepcion && <span className="ayuda"> (estimada desde el envío; registra el acuse para la fecha exacta)</span>}
        </p>
        <form className="formulario" onSubmit={guardarTracking}>
          <div className="campo">
            <label>Fecha de envío</label>
            <input type="date" value={track.fecha_envio} onChange={(e) => setTrack({ ...track, fecha_envio: e.target.value })} />
          </div>
          <div className="campo">
            <label>Número de certificado USPS</label>
            <input type="text" value={track.certificado_usps} onChange={(e) => setTrack({ ...track, certificado_usps: e.target.value })} />
          </div>
          <div className="campo">
            <label>Fecha de recepción (del acuse de recibo verde)</label>
            <input type="date" value={track.fecha_recepcion} onChange={(e) => setTrack({ ...track, fecha_recepcion: e.target.value })} />
            <span className="ayuda">El plazo de 30 días corre desde esta fecha.</span>
          </div>
          <div className="campo">
            <label>Fecha en que mandaste información ADICIONAL (si aplica)</label>
            <input type="date" value={track.info_adicional_fecha} onChange={(e) => setTrack({ ...track, info_adicional_fecha: e.target.value })} />
            <span className="ayuda">Si fue dentro de los 30 días, el plazo del buró se extiende a 45.</span>
          </div>
          <div><button className="boton">Guardar y recalcular plazo</button></div>
        </form>
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>📥 Registrar respuesta recibida</h2>
        {d.resultado !== 'sin_respuesta' ? (
          <div className="aviso info">
            Resultado registrado: <b>{d.resultado}</b> el {d.respuesta_recibida}.{d.notas_respuesta ? ` Notas: ${d.notas_respuesta}` : ''}
          </div>
        ) : (
          <form className="formulario" onSubmit={registrarRespuesta}>
            <div className="campo">
              <label>Resultado</label>
              <select value={resp.resultado} onChange={(e) => setResp({ ...resp, resultado: e.target.value })}>
                <option value="verificado">Verificado (genera solicitud MOV automática)</option>
                <option value="borrado">Borrado</option>
                <option value="actualizado">Actualizado</option>
              </select>
            </div>
            <div className="campo">
              <label>Fecha de la respuesta</label>
              <input type="date" value={resp.fecha_respuesta} onChange={(e) => setResp({ ...resp, fecha_respuesta: e.target.value })} />
            </div>
            <div className="campo">
              <label>Notas (qué dice exactamente la carta del buró)</label>
              <textarea value={resp.notas} onChange={(e) => setResp({ ...resp, notas: e.target.value })} style={{ minHeight: 70 }} />
            </div>
            <div><button className="boton">Registrar respuesta</button></div>
          </form>
        )}
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>📎 Documentos escaneados de esta disputa</h2>
        <p className="ayuda">Guarda aquí: la carta enviada firmada, el recibo del correo certificado, el acuse verde, y la respuesta del buró.</p>
        <input type="file" onChange={subirDoc} disabled={subiendo} className="no-imprimir" />
        {d.documentos.length > 0 && (
          <table style={{ marginTop: 10 }}>
            <thead><tr><th>Archivo</th><th>Tamaño</th><th>Subido</th><th></th></tr></thead>
            <tbody>
              {d.documentos.map((doc) => (
                <tr key={doc.id}>
                  <td><a href={`/api/documentos/${doc.id}`} target="_blank">{doc.nombre}</a></td>
                  <td>{(doc.tamano / 1024).toFixed(1)} KB</td>
                  <td>{doc.subido_en}</td>
                  <td><button className="boton chico peligro" onClick={() => borrarDoc(doc.id)}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>Historial de esta disputa</h2>
        <ul className="linea-tiempo">
          {d.eventos.map((e) => (
            <li key={e.id}>
              <div className="fecha">{e.creado_en} — {e.tipo}</div>
              <div>{e.detalle}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
