'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const ESTADOS = {
  activa: ['gris', 'Activa'],
  en_disputa: ['verde', 'En disputa'],
  vencida_sin_respuesta: ['rojo', 'VENCIDA — exigir borrado'],
  verificada: ['amarillo', 'Verificada (pedir MOV)'],
  borrada: ['verde', 'Borrada ✔'],
  actualizada: ['gris', 'Actualizada'],
};

export default function Cuentas() {
  const [cuentas, setCuentas] = useState(null);

  useEffect(() => {
    fetch('/api/cuentas').then((r) => r.json()).then(setCuentas);
  }, []);

  if (!cuentas) return <p>Cargando…</p>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Cuentas</h1>
        <Link className="boton" href="/cuentas/nueva">+ Nueva cuenta</Link>
      </div>

      <div className="tarjeta">
        {cuentas.length === 0 ? (
          <p>No hay cuentas registradas. Empieza dando de alta la cuenta que quieres disputar.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Acreedor original</th><th>Cobrador actual</th><th>No. parcial</th><th>Monto</th><th>Burós</th><th>Disputas</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {cuentas.map((c) => {
                const [color, texto] = ESTADOS[c.estado] || ['gris', c.estado];
                return (
                  <tr key={c.id}>
                    <td><Link href={`/cuentas/${c.id}`}>{c.acreedor_original}</Link></td>
                    <td>{c.cobrador_actual || '—'}</td>
                    <td>{c.numero_parcial || '—'}</td>
                    <td>${Number(c.monto).toFixed(2)}</td>
                    <td>{c.buros.join(', ') || '—'}</td>
                    <td>{c.disputas.length}</td>
                    <td><span className={`chip ${color}`}>{texto}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
