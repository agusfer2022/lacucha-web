'use client';
import { useState } from 'react';
import { Play } from '@/components/ui/iconos';

/** Portada gráfica con el número de episodio. No carga nada de YouTube hasta que alguien aprieta play. */
export function VideoYouTube({ id, titulo, numero, tono = 'pared' }: { id: string; titulo: string; numero?: number; tono?: string }) {
  const [activo, setActivo] = useState(false);
  if (activo) return <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>;
  return (
    <button className="portada" onClick={() => setActivo(true)} aria-label={`Reproducir ${titulo}`}>
      <span className={`ph ph-${tono}`} aria-hidden />
      {numero !== undefined && <span className="num t-poster" aria-hidden>{numero}</span>}
      <span className="play"><Play fill="currentColor" aria-hidden /></span>
    </button>
  );
}
