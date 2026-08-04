'use client';

import { useState } from 'react';
import Link from 'next/link';

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

function clave(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export default function Calendario({ eventos, hoy }) {
  const [hy, hm] = hoy.split('-').map(Number);
  const [vista, setVista] = useState({ y: hy, m: hm - 1 });

  const porFecha = {};
  for (const e of eventos) (porFecha[e.fecha] ||= []).push(e);

  const primerDia = new Date(Date.UTC(vista.y, vista.m, 1));
  // Lunes = 0
  const offset = (primerDia.getUTCDay() + 6) % 7;
  const diasEnMes = new Date(Date.UTC(vista.y, vista.m + 1, 0)).getUTCDate();
  const diasMesAnterior = new Date(Date.UTC(vista.y, vista.m, 0)).getUTCDate();

  const celdas = [];
  for (let i = 0; i < offset; i++) {
    celdas.push({ dia: diasMesAnterior - offset + 1 + i, fuera: true });
  }
  for (let d = 1; d <= diasEnMes; d++) {
    celdas.push({ dia: d, fecha: clave(vista.y, vista.m, d) });
  }
  while (celdas.length % 7 !== 0) {
    celdas.push({ dia: celdas.length - offset - diasEnMes + 1, fuera: true });
  }

  const mover = (delta) => {
    let m = vista.m + delta;
    let y = vista.y;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setVista({ y, m });
  };

  return (
    <div className="calendario">
      <div className="cal-cabecera">
        <button className="boton chico secundario" onClick={() => mover(-1)}>← Anterior</button>
        <b>{MESES[vista.m]} {vista.y}</b>
        <button className="boton chico secundario" onClick={() => mover(1)}>Siguiente →</button>
      </div>
      <div className="cal-grid">
        {DIAS.map((d) => <div key={d} className="cal-dia-nombre">{d}</div>)}
        {celdas.map((c, i) => (
          <div key={i} className={`cal-celda${c.fuera ? ' fuera' : ''}${c.fecha === hoy ? ' hoy' : ''}`}>
            <div className="cal-num">{c.dia}</div>
            {!c.fuera && (porFecha[c.fecha] || []).map((e, j) => (
              <Link key={j} href={e.href} className={`cal-evento ${e.color}`} title={e.titulo}>
                {e.titulo}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
