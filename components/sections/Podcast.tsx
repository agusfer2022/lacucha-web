'use client';
import { useRef, useState } from 'react';
import { VideoYouTube } from '@/components/media/VideoYouTube';
import { Desliza } from '@/components/media/Desliza';
import { Headphones, X } from '@/components/ui/iconos';
import { Foto } from '@/components/ui';
import type { Episodio } from '@/data/types';

const duracion = (d: string) => { const p = d.split(':').map(Number); return p.length === 3 ? `${p[0]} h ${p[1]} min` : `${p[0]} min`; };

const Onda = () => <span className="onda" aria-hidden><i /><i /><i /><i /></span>;

/** El último capítulo en grande y los demás al costado. Al elegir uno pasa a la pantalla grande y empieza a sonar. */
export function Podcast({ lista, titulo = 'Todos los capítulos' }: { lista: Episodio[]; titulo?: string }) {
  const [id, setId] = useState(lista[0].id);
  const [suena, setSuena] = useState(false);
  const pantalla = useRef<HTMLDivElement>(null);
  const e = lista.find((x) => x.id === id)!;
  const elegir = (nuevo: string) => {
    if (nuevo === id && suena) { setSuena(false); return; }
    setId(nuevo); setSuena(true);
    if (matchMedia('(max-width: 63.99rem)').matches) pantalla.current?.scrollIntoView({ block: 'start' });
  };
  return (
    <div className="podcast">
      <div ref={pantalla} className="podcast-pantalla">
        <div className="podcast-actual" key={e.id}>
          <VideoYouTube id={e.youtubeId!} titulo={`${e.titulo}, con ${e.invitado}`} portada={e.miniatura} activo={suena} alActivar={() => setSuena(true)} />
          <div className="podcast-ficha">
            <p className="podcast-num t-poster" aria-hidden>#{e.numero}</p>
            <div aria-live="polite">
              <p className="t-chico">{e.id === lista[0].id ? 'El último capítulo' : `Capítulo ${e.numero}`}{e.duracion && `, ${duracion(e.duracion)}`}</p>
              <h3 className="t-l">{e.invitado}</h3>
              <p>{e.titulo}</p>
            </div>
            {e.frase && <blockquote className="t-m">“{e.frase}”</blockquote>}
            <button className="btn escuchar" onClick={() => elegir(e.id)}>{suena ? <><X size={22} aria-hidden />Cortar</> : <><Headphones size={22} aria-hidden />Escuchar el capítulo</>}</button>
          </div>
        </div>
      </div>
      <div className="podcast-lista">
        <h3 className="t-m">{titulo}</h3>
        <Desliza etiqueta={titulo} ancho="44%"><ol>
          {lista.map((x) => (
            <li key={x.id}>
              <button aria-pressed={x.id === id} aria-label={`${x.id === id && suena ? 'Cortar' : 'Escuchar'} el capítulo ${x.numero}, ${x.invitado}: ${x.titulo}`} onClick={() => elegir(x.id)}>
                <Foto img={{ ...x.miniatura, alt: '' }} sizes="8rem" />
                <span><strong>{x.invitado}</strong><span>{x.titulo}</span></span>
                <span className="podcast-n" aria-hidden>#{x.numero}</span>
                <span className="podcast-oir" aria-hidden>{x.id === id && suena ? <Onda /> : <Headphones size={22} />}</span>
              </button>
            </li>
          ))}
        </ol></Desliza>
      </div>
    </div>
  );
}
