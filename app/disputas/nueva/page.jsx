'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const TIPOS = [
  ['buro_611', 'Disputa al buró (FCRA §611) — el buró tiene 30 días desde que recibe'],
  ['furnisher_623', 'Disputa directa al furnisher (FCRA §623)'],
  ['validacion_fdcpa', 'Validación de deuda (FDCPA §809) — pídela dentro de 30 días del primer contacto'],
];

function FormularioDisputa() {
  const router = useRouter();
  const sp = useSearchParams();
  const [cuentas, setCuentas] = useState([]);
  const [f, setF] = useState({
    cuenta_id: sp.get('cuenta') || '',
    tipo: sp.get('tipo') || 'buro_611',
    buro: '',
    relato_hechos: '',
    peticion: '',
    fecha_envio: '',
    fecha_recepcion: '',
    certificado_usps: '',
  });
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    fetch('/api/cuentas').then((r) => r.json()).then(setCuentas);
  }, []);

  const cuenta = cuentas.find((c) => String(c.id) === String(f.cuenta_id));
  const esBuro = f.tipo === 'buro_611';
  const destinos = esBuro
    ? (cuenta?.buros?.length ? cuenta.buros : ['equifax', 'experian', 'transunion'])
    : ['cobrador'];

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError('');
    const cuerpo = { ...f, buro: esBuro ? f.buro : 'cobrador' };
    const r = await fetch('/api/disputas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo),
    });
    const j = await r.json();
    setGuardando(false);
    if (!r.ok) return setError(j.error || 'Error al guardar');
    router.push(`/disputas/${j.id}`);
  };

  return (
    <div>
      <h1>Nueva disputa</h1>
      <div className="aviso info">
        La carta usa la variante de redacción asignada a la cuenta, pero los <b>hechos los escribes tú</b>.
        Los burós descartan como “frívolas” las disputas idénticas producidas en masa: cuenta lo que pasó con
        <i> esta</i> cuenta, con detalles que solo tú conoces.
      </div>
      <div className="tarjeta">
        <form className="formulario" onSubmit={guardar}>
          <div className="campo">
            <label>Cuenta *</label>
            <select value={f.cuenta_id} onChange={set('cuenta_id')} required>
              <option value="">— Elige la cuenta —</option>
              {cuentas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.acreedor_original}{c.numero_parcial ? ` (${c.numero_parcial})` : ''}{c.cobrador_actual ? ` — ${c.cobrador_actual}` : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="campo">
            <label>Tipo de disputa *</label>
            <select value={f.tipo} onChange={set('tipo')}>
              {TIPOS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </div>
          {esBuro ? (
            <div className="campo">
              <label>Buró destinatario *</label>
              <select value={f.buro} onChange={set('buro')} required>
                <option value="">— Elige el buró —</option>
                {destinos.map((b) => <option key={b} value={b}>{b === 'equifax' ? 'Equifax' : b === 'experian' ? 'Experian' : 'TransUnion'}</option>)}
              </select>
              {cuenta && !cuenta.buros?.length && <span className="ayuda">Esta cuenta no tiene burós marcados; se muestran los tres.</span>}
            </div>
          ) : (
            <div className="aviso info">
              Destinatario: <b>{cuenta?.cobrador_actual || cuenta?.acreedor_original || 'el cobrador de la cuenta'}</b>
              {!cuenta?.direccion_cobrador && ' — agrega su dirección en la cuenta para que salga en la carta y el sobre.'}
            </div>
          )}
          <div className="campo">
            <label>Relato de hechos — TUS palabras, específicas de esta cuenta *</label>
            <textarea
              value={f.relato_hechos}
              onChange={set('relato_hechos')}
              placeholder="Ej.: Nunca abrí una cuenta con este acreedor. En marzo de 2025 pedí mi reporte y apareció este saldo. Llamé al número que reporta el buró el 12/03 y no supieron darme el contrato original…"
              required
              minLength={40}
            />
            <span className="ayuda">Mínimo 40 caracteres. Detalles concretos: fechas, llamadas, pagos, documentos que tienes.</span>
          </div>
          <div className="campo">
            <label>Petición concreta *</label>
            <textarea
              value={f.peticion}
              onChange={set('peticion')}
              style={{ minHeight: 60 }}
              placeholder="Ej.: que eliminen la cuenta por no ser mía / que corrijan el monto a $0 por estar pagada…"
              required
            />
          </div>
          <div className="campo">
            <label>Fecha de envío (déjala vacía si aún no la mandas)</label>
            <input type="date" value={f.fecha_envio} onChange={set('fecha_envio')} />
            <span className="ayuda">El plazo de 30 días corre desde que el destinatario RECIBE; registra el acuse cuando llegue.</span>
          </div>
          <div className="campo">
            <label>Número de certificado USPS (tracking)</label>
            <input type="text" value={f.certificado_usps} onChange={set('certificado_usps')} placeholder="9407 XXXX XXXX XXXX XXXX XX" />
          </div>
          {error && <div className="aviso error">{error}</div>}
          <div>
            <button className="boton" disabled={guardando}>{guardando ? 'Guardando…' : 'Crear disputa'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function NuevaDisputa() {
  return (
    <Suspense fallback={<p>Cargando…</p>}>
      <FormularioDisputa />
    </Suspense>
  );
}
