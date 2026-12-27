'use client';
import { useState } from 'react';
import { Foto } from '@/components/ui';
import type { Imagen } from '@/data/types';
import { Play } from '@/components/ui/iconos';

/** Portada real del episodio. No carga nada de YouTube hasta que alguien aprieta play. */
export function VideoYouTube({ id, titulo, portada }: { id: string; titulo: string; portada?: Imagen }) {
  const [activo, setActivo] = useState(false);
  if (activo) return <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>;
  return (
    <button className="portada" onClick={() => setActivo(true)} aria-label={`Reproducir ${titulo}`}>
      <Foto img={portada ?? { alt: '' }} className="portada-foto" sizes="(min-width: 64rem) 60vw, 100vw" />
      <span className="play"><Play fill="currentColor" aria-hidden /></span>
    </button>
  );
}
