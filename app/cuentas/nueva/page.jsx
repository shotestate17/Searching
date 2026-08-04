'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const VACIO = {
  acreedor_original: '', cobrador_actual: '', direccion_cobrador: '', numero_parcial: '',
  monto: '', fecha_apertura: '', fecha_primera_morosidad: '', buros: [],
  motivo_disputa: '', fecha_primer_contacto_cobrador: '',
};

export default function NuevaCuenta() {
  const router = useRouter();
  const [f, setF] = useState(VACIO);
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggleBuro = (b) => () =>
    setF({ ...f, buros: f.buros.includes(b) ? f.buros.filter((x) => x !== b) : [...f.buros, b] });

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError('');
    const r = await fetch('/api/cuentas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(f),
    });
    const j = await r.json();
    setGuardando(false);
    if (!r.ok) return setError(j.error || 'Error al guardar');
    router.push(`/cuentas/${j.id}`);
  };

  return (
    <div>
      <h1>Nueva cuenta</h1>
      <div className="tarjeta">
        <form className="formulario" onSubmit={guardar}>
          <div className="campo">
            <label>Acreedor original *</label>
            <input type="text" value={f.acreedor_original} onChange={set('acreedor_original')} required />
          </div>
          <div className="campo">
            <label>Cobrador actual (si la deuda fue vendida o asignada)</label>
            <input type="text" value={f.cobrador_actual} onChange={set('cobrador_actual')} />
          </div>
          <div className="campo">
            <label>Dirección del cobrador (para cartas §623 / validación)</label>
            <textarea value={f.direccion_cobrador} onChange={set('direccion_cobrador')} placeholder={'Calle y número\nCiudad, Estado ZIP'} style={{ minHeight: 60 }} />
          </div>
          <div className="campo">
            <label>Fecha del PRIMER contacto del cobrador</label>
            <input type="date" value={f.fecha_primer_contacto_cobrador} onChange={set('fecha_primer_contacto_cobrador')} />
            <span className="ayuda">Crítico: solo tienes 30 días desde este contacto para pedir validación de deuda (FDCPA §809). La app te avisará.</span>
          </div>
          <div className="campo">
            <label>Número parcial de cuenta</label>
            <input type="text" value={f.numero_parcial} onChange={set('numero_parcial')} placeholder="p. ej. XXXX-1234" />
          </div>
          <div className="campo">
            <label>Monto reportado ($)</label>
            <input type="number" step="0.01" value={f.monto} onChange={set('monto')} />
          </div>
          <div className="campo">
            <label>Fecha de apertura reportada</label>
            <input type="date" value={f.fecha_apertura} onChange={set('fecha_apertura')} />
          </div>
          <div className="campo">
            <label>Fecha de primera morosidad (DOFD)</label>
            <input type="date" value={f.fecha_primera_morosidad} onChange={set('fecha_primera_morosidad')} />
            <span className="ayuda">Determina cuándo el item debe caer del reporte (7 años + 180 días).</span>
          </div>
          <div className="campo">
            <label>Buró(s) donde aparece</label>
            <div className="checks">
              {['equifax', 'experian', 'transunion'].map((b) => (
                <label key={b}>
                  <input type="checkbox" checked={f.buros.includes(b)} onChange={toggleBuro(b)} />
                  {b === 'equifax' ? 'Equifax' : b === 'experian' ? 'Experian' : 'TransUnion'}
                </label>
              ))}
            </div>
          </div>
          <div className="campo">
            <label>Motivo de disputa</label>
            <textarea value={f.motivo_disputa} onChange={set('motivo_disputa')} placeholder="No es mía / monto incorrecto / ya pagada / re-envejecida / duplicada…" />
          </div>
          {error && <div className="aviso error">{error}</div>}
          <div>
            <button className="boton" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar cuenta'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
