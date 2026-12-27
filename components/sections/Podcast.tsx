'use client';
import { useRef, useState } from 'react';
import { VideoYouTube } from '@/components/media/VideoYouTube';
import { Foto } from '@/components/ui';
import type { Episodio } from '@/data/types';

const duracion = (d: string) => { const p = d.split(':').map(Number); return p.length === 3 ? `${p[0]} h ${p[1]} min` : `${p[0]} min`; };

/** El último capítulo en grande y los demás al costado. Al elegir uno, pasa a la pantalla grande. */
export function Podcast({ lista, titulo = 'Todos los capítulos' }: { lista: Episodio[]; titulo?: string }) {
  const [id, setId] = useState(lista[0].id);
  const pantalla = useRef<HTMLDivElement>(null);
  const e = lista.find((x) => x.id === id)!;
  const elegir = (nuevo: string) => {
    setId(nuevo);
    if (matchMedia('(max-width: 63.99rem)').matches) pantalla.current?.scrollIntoView({ block: 'start' });
  };
  return (
    <div className="podcast">
      <div ref={pantalla} className="podcast-pantalla">
        <div className="podcast-actual" key={e.id}>
          <VideoYouTube id={e.youtubeId!} titulo={`${e.titulo}, con ${e.invitado}`} portada={e.miniatura} />
          <div className="podcast-ficha">
            <p className="podcast-num t-poster" aria-hidden>#{e.numero}</p>
            <div aria-live="polite">
              <p className="t-chico">{e.id === lista[0].id ? 'El último capítulo' : `Capítulo ${e.numero}`}{e.duracion && `, ${duracion(e.duracion)}`}</p>
              <h3 className="t-l">{e.invitado}</h3>
              <p>{e.titulo}</p>
            </div>
            {e.frase && <blockquote className="t-m">“{e.frase}”</blockquote>}
          </div>
        </div>
      </div>
      <div className="podcast-lista">
        <h3 className="t-m">{titulo}</h3>
        <ol>
          {lista.map((x) => (
            <li key={x.id}>
              <button aria-pressed={x.id === id} onClick={() => elegir(x.id)}>
                <Foto img={{ ...x.miniatura, alt: '' }} sizes="8rem" />
                <span><strong>{x.invitado}</strong><span>{x.titulo}</span></span>
                {x.id === id ? <span className="onda" aria-hidden><i /><i /><i /><i /></span> : <span className="podcast-n" aria-hidden>#{x.numero}</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
