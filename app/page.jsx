'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Calendario from './components/Calendario';

const COLOR_TXT = { verde: 'En plazo', amarillo: '≤ 5 días', rojo: 'VENCIDO', resuelto: 'Resuelto' };

export default function Panel() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/estado')
      .then((r) => r.json())
      .then(setDatos)
      .catch((e) => setError(String(e)));
  }, []);

  if (error) return <div className="aviso error">Error cargando el panel: {error}</div>;
  if (!datos) return <p>Cargando…</p>;

  const abiertas = datos.disputas.filter((d) => d.fecha_envio && d.resultado === 'sin_respuesta');
  const pendientes = datos.disputas.filter((d) => !d.fecha_envio);

  const eventosCalendario = [
    ...abiertas.map((d) => ({
      fecha: d.fecha_limite,
      color: d.color_actual,
      titulo: `${d.acreedor_original} · ${d.buro_nombre}`,
      href: `/disputas/${d.id}`,
    })),
    ...datos.validaciones.map((v) => ({
      fecha: v.fecha_limite,
      color: v.color,
      titulo: `Pedir validación: ${v.cobrador_actual}`,
      href: `/cuentas/${v.cuenta_id}`,
    })),
  ].filter((e) => e.fecha);

  return (
    <div>
      <h1>Panel de disputas</h1>

      {datos.cambios.length > 0 && (
        <div className="aviso info">
          Se detectaron {datos.cambios.length} cambio(s) de semáforo en esta revisión — se generó notificación.
          {' '}<Link href="/notificaciones">Ver notificaciones</Link>
        </div>
      )}

      <div className="fila-resumen">
        <div className="kpi verde"><div className="num">{datos.resumen.verde || 0}</div><div className="etq">🟢 Verde — dentro de plazo</div></div>
        <div className="kpi amarillo"><div className="num">{datos.resumen.amarillo || 0}</div><div className="etq">🟡 Amarillo — faltan ≤ 5 días</div></div>
        <div className="kpi rojo"><div className="num">{datos.resumen.rojo || 0}</div><div className="etq">🔴 Rojo — vencido sin respuesta</div></div>
        <div className="kpi"><div className="num">{datos.resumen.resuelto || 0}</div><div className="etq">Resueltas</div></div>
      </div>

      {datos.validaciones.length > 0 && (
        <div className="tarjeta">
          <h2 style={{ marginTop: 0 }}>⏳ Ventana FDCPA: solicitar validación de deuda (30 días desde el primer contacto)</h2>
          <table>
            <thead><tr><th>Cobrador</th><th>Cuenta</th><th>Enviar antes de</th><th>Días</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {datos.validaciones.map((v) => (
                <tr key={v.cuenta_id}>
                  <td>{v.cobrador_actual}</td>
                  <td>{v.acreedor_original}</td>
                  <td>{v.fecha_limite}</td>
                  <td>{v.dias_restantes}</td>
                  <td><span className={`chip ${v.color}`}>{COLOR_TXT[v.color] || v.color}</span></td>
                  <td><Link className="boton chico" href={`/disputas/nueva?cuenta=${v.cuenta_id}&tipo=validacion_fdcpa`}>Crear solicitud</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>Vencimientos activos</h2>
        {abiertas.length === 0 ? (
          <p className="ayuda">No hay disputas enviadas esperando respuesta. <Link href="/disputas/nueva">Crea una disputa</Link>.</p>
        ) : (
          <table>
            <thead><tr><th>Semáforo</th><th>Cuenta</th><th>Destinatario</th><th>Tipo</th><th>Enviada</th><th>Límite</th><th>Días</th><th>Certificado USPS</th></tr></thead>
            <tbody>
              {abiertas.map((d) => (
                <tr key={d.id}>
                  <td><span className={`chip ${d.color_actual}`}>{COLOR_TXT[d.color_actual] || d.color_actual}</span></td>
                  <td><Link href={`/disputas/${d.id}`}>{d.acreedor_original}{d.numero_parcial ? ` (${d.numero_parcial})` : ''}</Link></td>
                  <td>{d.buro_nombre}</td>
                  <td>{d.tipo_nombre}</td>
                  <td>{d.fecha_envio}</td>
                  <td>{d.fecha_limite || '—'}</td>
                  <td>{d.dias_restantes ?? '—'}</td>
                  <td>{d.certificado_usps || <span className="ayuda">sin registrar</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {pendientes.length > 0 && (
        <div className="tarjeta">
          <h2 style={{ marginTop: 0 }}>📬 Cartas por enviar (imprime y lleva al correo certificado)</h2>
          <table>
            <thead><tr><th>Cuenta</th><th>Destinatario</th><th>Tipo</th><th></th></tr></thead>
            <tbody>
              {pendientes.map((d) => (
                <tr key={d.id}>
                  <td>{d.acreedor_original}{d.numero_parcial ? ` (${d.numero_parcial})` : ''}</td>
                  <td>{d.buro_nombre}</td>
                  <td>{d.tipo_nombre}</td>
                  <td><Link className="boton chico" href={`/disputas/${d.id}`}>Abrir y generar PDF</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="tarjeta">
        <h2 style={{ marginTop: 0 }}>📅 Calendario de vencimientos</h2>
        <Calendario eventos={eventosCalendario} hoy={datos.hoy} />
      </div>
    </div>
  );
}
