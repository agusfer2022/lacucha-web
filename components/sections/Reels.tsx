'use client';
import { useEffect, useRef, useState } from 'react';
import { Tira } from '@/components/media/Tira';
import { Foto } from '@/components/ui';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from '@/components/ui/iconos';
import { archivo } from '@/lib/archivo';
import type { VideoCorto } from '@/data/types';


/** Carrusel de Reels. Los que tienen `video` se reproducen acá, de a uno; el resto abre en su red. */
export function Reels({ videos }: { videos: VideoCorto[] }) {
  const temas = [...new Set(videos.map((v) => v.categoria))];
  const [tema, setTema] = useState<string>();
  const [activo, setActivo] = useState<string>();
  const [mudo, setMudo] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const lista = videos.filter((v) => !tema || v.categoria === tema);

  useEffect(() => {
    const vs = [...(caja.current?.querySelectorAll('video') ?? [])];
    vs.forEach((v) => { if (v.dataset.id === activo) v.play().catch(() => setActivo(undefined)); else v.pause(); });
    // Se frena al salir de la pantalla.
    const v = vs.find((x) => x.dataset.id === activo);
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setActivo(undefined); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [activo]);

  // Los que se ven en pantalla muestran un adelanto mudo de seis segundos.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      const v = target as HTMLVideoElement;
      if (isIntersecting) v.play().catch(() => {}); else if (!v.paused) v.pause();
    }), { threshold: 0.35 });
    caja.current?.querySelectorAll('.reel-previa').forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [tema]);

  const elegir = (t?: string) => { setTema(t); setActivo(undefined); caja.current?.querySelector('.tira')?.scrollTo({ left: 0 }); };
  const items = (copia: boolean) => lista.map((v) => {
          const id = copia ? `${v.id}-copia` : v.id;
          const on = activo === id;
          return (
            <li key={id} className={`tira-reel tira-video${copia ? ' copia' : ''}`} aria-hidden={copia || undefined}>
              <article className="reel tinta" data-on={on || undefined}>
                {v.miniatura && <Foto img={v.miniatura} sizes="(min-width: 48rem) 22vw, 62vw" />}
                {v.video && <video className="reel-previa" src={archivo(v.video.replace('/videos/', '/videos/previa-'))} muted loop playsInline preload="none" aria-hidden tabIndex={-1} onPlaying={(e) => { e.currentTarget.dataset.anda = ''; }} />}
                {v.video && <video src={archivo(v.video)} data-id={id} muted={mudo} loop playsInline preload="none" />}
                {v.video
                  ? <button className="reel-tapa" onClick={() => setActivo(on ? undefined : id)} aria-label={`${on ? 'Pausar' : 'Reproducir'}: ${v.titulo}`}><span className="reel-play">{on ? <Pause fill="currentColor" size={13} aria-hidden /> : <Play fill="currentColor" size={13} aria-hidden />}</span></button>
                  : <a className="reel-tapa" href={v.url} target="_blank" rel="noopener" aria-label={`${v.titulo}, se abre en ${v.plataforma === 'youtube' ? 'YouTube' : 'Instagram'}`}><span className="reel-play"><ArrowRight size={15} aria-hidden /></span></a>}
                {on && <button className="reel-mudo" onClick={() => setMudo((x) => !x)} aria-label={mudo ? 'Activar sonido' : 'Silenciar'}>{mudo ? <VolumeX size={20} aria-hidden /> : <Volume2 size={20} aria-hidden />}</button>}
                <div className="reel-texto"><strong>{v.titulo}</strong><span>{v.autor ? `Con ${v.autor}` : v.categoria}</span></div>
              </article>
            </li>
          );
        });
  return (
    <div ref={caja}>
      <Tira etiqueta="Reels de La Cucha" copia={items(true)} encabezado={
        <div>
          <h2 className="t-xl">Mirá, probá y <b><mark className="en-papel">compartí.</mark></b></h2>
          <div className="reels-temas" role="group" aria-label="Filtrar videos">
            {[undefined, ...temas].map((t) => <button key={t ?? 'todos'} aria-pressed={tema === t} onClick={() => elegir(t)}>{t ?? 'Todos'}</button>)}
          </div>
        </div>
      }>
        {items(false)}
      </Tira>
    </div>
  );
}
