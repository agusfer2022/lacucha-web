'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Boton, Foto } from '@/components/ui';
import { frasesPortada as frases } from '@/data/frases';
import { site } from '@/data/site';

const base = process.env.NEXT_PUBLIC_BASE ?? '';
const largo = (l: string[]) => Math.max(...l.map((x) => x.length));

/** Portada: las frases de La Cucha rotan a todo el ancho, cada una con su foto o video. La barra de progreso marca el ritmo. */
export function Portada() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [listo, setListo] = useState(false);
  const fondo = useRef<HTMLDivElement>(null);
  const ir = (n: number) => setI(n % frases.length);

  // El resto de las fotos se carga después de la primera, para no demorarla.
  useEffect(() => { const t = setTimeout(() => setListo(true), 1200); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    fondo.current?.querySelectorAll('video').forEach((v) => {
      if (Number(v.dataset.n) === i && !pausa && !quieto) v.play().catch(() => {});
      else v.pause();
    });
  }, [i, pausa, listo]);

  return (
    <section className="hero tinta" data-pausa={pausa || undefined}>
      <div className="hero-foto" ref={fondo} aria-hidden>
        {frases.map((f, n) => (n === 0 || listo) && (
          <div key={n} className="hero-capa" data-activa={n === i || undefined}>
            <Foto img={{ ...f.foto, alt: '' }} sizes="(min-width: 48rem) 64vw, 100vw" prioridad={n === 0} />
            {f.video && <video src={base + f.video} data-n={n} muted loop playsInline preload="none" />}
          </div>
        ))}
      </div>
      <div className="hero-pie">
        <h1 className="sr-only">{site.nombreLargo}. {site.lema}</h1>
        <div className="hero-frases" aria-hidden>
          {frases.map((f, n) => (
            <p key={n} className="t-poster" data-activa={n === i || undefined}
              style={{ '--c': largo(f.renglones.map((r) => r.join(' '))), '--n': f.renglones.length, '--cm': largo(f.renglones.flat()), '--nm': f.renglones.flat().length } as CSSProperties}>
              {f.renglones.map((r, k) => <span key={k} style={{ '--k': k } as CSSProperties}>{r.map((x, j) => <span key={j}>{x} </span>)}</span>)}
            </p>
          ))}
        </div>
        <div className="hero-fila">
          <p className="t-lead">Un espacio para entrenar, descubrir de qué sos capaz y formar parte de algo más grande.</p>
          <div className="botones"><Boton href="/contacto">Quiero entrenar</Boton><Boton href="/nosotros" tono="linea">Conocé La Cucha</Boton></div>
        </div>
        <div className="hero-ctl" role="group" aria-label="Frases de La Cucha">
          <button className="hero-pausa" onClick={() => setPausa((x) => !x)} aria-label={pausa ? 'Reanudar las frases' : 'Pausar las frases'}><i /></button>
          {frases.map((f, n) => (
            <button key={n} onClick={() => ir(n)} aria-label={f.renglones.flat().join(' ')} aria-current={n === i || undefined}>
              <i onAnimationEnd={() => ir(n + 1)} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
