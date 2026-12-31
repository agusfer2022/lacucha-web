'use client';
import { useState } from 'react';

export function CopiarLink({ url, nombre }: { url: string; nombre: string }) {
  const [aviso, setAviso] = useState('');
  const copiar = async () => {
    try { await navigator.clipboard.writeText(url); setAviso('Copiado'); } catch { setAviso('No se pudo'); }
    setTimeout(() => setAviso(''), 1800);
  };
  return <button type="button" onClick={copiar} aria-label={`Copiar el link de ${nombre}`}><span role="status">{aviso || 'Copiar'}</span></button>;
}
