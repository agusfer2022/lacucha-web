import { Fragment } from 'react';
import { Desliza } from '@/components/media/Desliza';
import { Foto } from '@/components/ui';
import { Dibujo } from '@/components/ui/Dibujo';
import type { Hito } from '@/data/types';

/**
 * Línea de tiempo: imagen y texto se cruzan de lado en cada hito, con frases grandes en el medio.
 * La línea se pinta con el scroll y Cucho corre en la punta (`--avance` y `.falta`, en Animaciones).
 */
export function Historia({ hitos }: { hitos: Hito[] }) {
  return (
    <Desliza etiqueta="La historia de La Cucha" ancho="80%" cucho><div className="historia">
      <span className="historia-linea" aria-hidden><Dibujo nombre="correr" className="historia-cucho" /></span>
      {hitos.map((h) => (
        <Fragment key={h.titulo}>
          <article className="hito">
            <div className={`hito-img ${h.dibujo?.fondo ?? ''}`}>
              {h.dibujo ? <Dibujo nombre={h.dibujo.nombre} /> : h.foto && <Foto img={h.foto} sizes="(min-width: 64rem) 36vw, 80vw" />}
            </div>
            <div className="hito-texto">
              {h.anio && <p className="anio">{h.anio}</p>}
              <h3>{h.titulo}</h3>
              <p className="t-lead">{h.texto}</p>
            </div>
          </article>
          {h.frase && <Frase {...h.frase} />}
        </Fragment>
      ))}
    </div></Desliza>
  );
}

function Frase({ texto, autor }: { texto: string; autor?: string }) {
  const palabras = (autor ? `“${texto.replace(/\.$/, '')}”` : texto).split(' ');
  return (
    <figure className="frase">
      <blockquote>{palabras.map((p, i) => <Fragment key={i}><span className="palabra">{p}</span> </Fragment>)}</blockquote>
      {autor && <figcaption>{autor}</figcaption>}
    </figure>
  );
}
