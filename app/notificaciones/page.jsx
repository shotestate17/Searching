'use client';

import { useEffect, useState } from 'react';

export default function Notificaciones() {
  const [items, setItems] = useState(null);

  const cargar = () => fetch('/api/notificaciones').then((r) => r.json()).then(setItems);
  useEffect(() => { cargar(); }, []);

  const marcarLeidas = async () => {
    await fetch('/api/notificaciones', { method: 'PATCH' });
    cargar();
  };

  if (!items) return <p>Cargando…</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Notificaciones</h1>
        <button className="boton secundario chico" onClick={marcarLeidas}>Marcar todas como leídas</button>
      </div>
      <p className="ayuda">
        Cada cambio de color del semáforo genera una notificación aquí y, si configuraste SMTP en <code>.env</code>,
        también un email. Los intentos de envío y sus errores quedan registrados.
      </p>
      <div className="tarjeta">
        {items.length === 0 ? (
          <p>No hay notificaciones todavía.</p>
        ) : (
          <ul className="linea-tiempo">
            {items.map((n) => (
              <li key={n.id} style={{ opacity: n.leida ? 0.6 : 1 }}>
                <div className="fecha">
                  {n.creado_en} · {n.email_enviado
                    ? '📧 email enviado'
                    : `sin email (${n.error_email || 'SMTP no configurado'})`}
                </div>
                <div><b>{n.asunto}</b></div>
                <div style={{ whiteSpace: 'pre-wrap' }}>{n.cuerpo}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
