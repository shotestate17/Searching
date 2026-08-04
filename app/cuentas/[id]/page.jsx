'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

const ESTADOS = {
  activa: ['gris', 'Activa'],
  en_disputa: ['verde', 'En disputa'],
  vencida_sin_respuesta: ['rojo', 'VENCIDA sin respuesta — el item debe borrarse'],
  verificada: ['amarillo', 'Verificada — pide el método de verificación'],
  borrada: ['verde', 'Borrada ✔'],
  actualizada: ['gris', 'Actualizada'],
};

const TIPOS = {
  buro_611: 'Buró §611',
  furnisher_623: 'Furnisher §623',
  validacion_fdcpa: 'Validación FDCPA',
  mov_611a7: 'MOV §611(a)(7)',
};

export default function DetalleCuenta() {
  const { id } = useParams();
  const router = useRouter();
  const [c, setC] = useState(null);

  const cargar = useCallback(() => {
    fetch(`/api/cuentas/${id}`).then((r) => r.json()).then(setC);
  }, [id]);

  useEffect(() => { cargar(); }, [cargar]);

  if (!c) return <p>Cargando…</p>;
  if (c.error) return <div className="aviso error">{c.error}</div>;

  const [color, estadoTxt] = ESTADOS[c.estado] || ['gris', c.estado];
  const necesitaValidacion =
    c.cobrador_actual && c.fecha_primer_contacto_cobrador &&
    !c.disputas.some((d) => d.tipo === 'validacion_fdcpa');

  const eliminar = async () => {
    if (!confirm('¿Eliminar esta cuenta con todas sus disputas y documentos? Esta acción no se puede deshacer.')) return;
    await fetch(`/api/cuentas/${id}`, { method: 'DELETE' });
    router.push('/cuentas');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <h1 style={{ margin: 0 }}>{c.acreedor_original}</h1>
        <span className={`chip ${color}`}>{estadoTxt}</span>
      </div>

      <div className="acciones">
        <Link className="boton" href={`/disputas/nueva?cuenta=${c.id}`}>+ Nueva disputa</Link>
        <Link className="boton secundario" href={`/cuentas/${c.id}/historial`}>📁 Expediente completo (CFPB / abogado)</Link>
        <button className="boton peligro chico" onClick={eliminar}>Eliminar cuenta</button>
      </div>

      {necesitaValidacion && (
        <div className="aviso warn">
          ⏳ Esta cuenta tiene cobrador y aún NO has pedido validación de deuda. Debes enviarla antes del{' '}
          <b>{c.limite_validacion}</b> (30 días desde el primer contacto).{' '}
          <Link href={`/disputas/nueva?cuenta=${c.id}&tipo=validacion_fdcpa`}>Crear solicitud ahora</Link>.
        </div>
      )}

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>Datos de la cuenta</h2>
        <p className="dato"><b>Cobrador actual:</b> {c.cobrador_actual || '—'}</p>
        <p className="dato"><b>Número parcial:</b> {c.numero_parcial || '—'}</p>
        <p className="dato"><b>Monto:</b> ${Number(c.monto).toFixed(2)}</p>
        <p className="dato"><b>Apertura reportada:</b> {c.fecha_apertura || '—'}</p>
        <p className="dato"><b>Primera morosidad:</b> {c.fecha_primera_morosidad || '—'}</p>
        <p className="dato"><b>Burós:</b> {c.buros.join(', ') || '—'}</p>
        <p className="dato"><b>Primer contacto del cobrador:</b> {c.fecha_primer_contacto_cobrador || '—'}</p>
        <p className="dato"><b>Motivo de disputa:</b> {c.motivo_disputa || '—'}</p>
        <p className="dato"><b>Variante de carta asignada:</b> #{(c.plantilla_variante % 6) + 1} <span className="ayuda">(cada cuenta usa redacción distinta para evitar el descarte por "frívola")</span></p>
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>Disputas de esta cuenta</h2>
        {c.disputas.length === 0 ? (
          <p className="ayuda">Sin disputas todavía.</p>
        ) : (
          <table>
            <thead><tr><th>#</th><th>Tipo</th><th>Destino</th><th>Enviada</th><th>Límite</th><th>Resultado</th><th>Semáforo</th></tr></thead>
            <tbody>
              {c.disputas.map((d) => (
                <tr key={d.id}>
                  <td><Link href={`/disputas/${d.id}`}>#{d.id}</Link></td>
                  <td>{TIPOS[d.tipo] || d.tipo}</td>
                  <td>{d.buro}</td>
                  <td>{d.fecha_envio || 'por enviar'}</td>
                  <td>{d.fecha_limite || '—'}</td>
                  <td>{d.resultado}</td>
                  <td><span className={`chip ${d.color_actual}`}>{d.color_actual}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>Historial de eventos</h2>
        <ul className="linea-tiempo">
          {c.eventos.map((e) => (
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
