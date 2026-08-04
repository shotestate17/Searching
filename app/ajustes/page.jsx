'use client';

import { useEffect, useState } from 'react';

export default function Ajustes() {
  const [f, setF] = useState(null);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    fetch('/api/ajustes').then((r) => r.json()).then(setF);
  }, []);

  if (!f) return <p>Cargando…</p>;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    const r = await fetch('/api/ajustes', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    });
    setMsg(r.ok ? ['ok', 'Ajustes guardados. Estos datos salen en el encabezado de cada carta.'] : ['error', 'Error al guardar']);
  };

  return (
    <div>
      <h1>Ajustes</h1>
      <p className="ayuda">Tus datos aparecen como remitente e identificación en cada carta y en la hoja del sobre.</p>
      <div className="tarjeta">
        <form className="formulario" onSubmit={guardar}>
          <div className="campo">
            <label>Nombre completo (como aparece en tu reporte)</label>
            <input type="text" value={f.nombre} onChange={set('nombre')} />
          </div>
          <div className="campo">
            <label>Dirección (calle y número)</label>
            <input type="text" value={f.direccion} onChange={set('direccion')} />
          </div>
          <div className="campo">
            <label>Ciudad, Estado y ZIP</label>
            <input type="text" value={f.ciudad_estado_zip} onChange={set('ciudad_estado_zip')} />
          </div>
          <div className="campo">
            <label>Últimos 4 del SSN</label>
            <input type="text" value={f.ssn_ultimos4} onChange={set('ssn_ultimos4')} maxLength={4} placeholder="1234" />
            <span className="ayuda">Solo los últimos 4 — los burós los piden para ubicar tu expediente.</span>
          </div>
          <div className="campo">
            <label>Fecha de nacimiento</label>
            <input type="date" value={f.fecha_nacimiento} onChange={set('fecha_nacimiento')} />
          </div>
          <div className="campo">
            <label>Email para notificaciones del semáforo</label>
            <input type="email" value={f.email_notificaciones} onChange={set('email_notificaciones')} placeholder="tu@correo.com" />
            <span className="ayuda">Además configura SMTP en el archivo <code>.env</code> (ver <code>.env.example</code>). Sin SMTP, las alertas quedan solo dentro de la app.</span>
          </div>
          {msg && <div className={`aviso ${msg[0]}`}>{msg[1]}</div>}
          <div><button className="boton">Guardar</button></div>
        </form>
      </div>
    </div>
  );
}
