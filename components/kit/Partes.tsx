'use client';
import { useState } from 'react';

/** Índice del kit. Baja con código y no con "#", para que también ande en la copia que navega con "#". */
export function Indice({ items, className = 'kit-indice' }: { items: [string, string][]; className?: string }) {
  return <nav className={className} aria-label="Secciones de esta página"><ul>{items.map(([id, t]) => <li key={id}><button type="button" onClick={() => { const s = document.getElementById(id); s?.scrollIntoView(); s?.focus({ preventScroll: true }); }}>{t}</button></li>)}</ul></nav>;
}

/** El código del color. Al tocarlo se copia. */
export function Copiar({ texto }: { texto: string }) {
  const [aviso, setAviso] = useState('');
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setAviso('Copiado'); } catch { setAviso('No se pudo copiar'); }
    setTimeout(() => setAviso(''), 1600);
  };
  return <button type="button" className="kit-copiar" onClick={copiar} aria-label={`Copiar ${texto}`}><span role="status">{aviso || texto}</span></button>;
}

export function Filtros() {
  const [i, setI] = useState(0);
  return <div className="filtros">{['Todos', 'Tutoriales', 'Recovery'].map((t, n) => <button type="button" key={t} aria-pressed={n === i} onClick={() => setI(n)}>{t}</button>)}</div>;
}
