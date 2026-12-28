'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const ease = 'cubic-bezier(.2,.8,.2,1)';
const rebote = 'cubic-bezier(.3,1.6,.5,1)';
type Receta = { que: string; de: Keyframe; a?: Keyframe; ms: number; curva?: string };

/** Qué se anima y cómo entra. Cada elemento usa la primera receta que le corresponde. */
const recetas: Receta[] = [
  { que: '.t-xl, .t-cierre', de: { clipPath: 'inset(0 -5% 100% -5%)', transform: 'translateY(45%)' }, a: { clipPath: 'inset(-20% -5% -20% -5%)', transform: 'none' }, ms: 800 },
  { que: '.dibujo:not(.links *, .historia *, .valores *, .wa-panel *, .figu *, .mural *)', de: { transform: 'translateY(35%)', clipPath: 'inset(0 -20% 35% -20%)', opacity: 0 }, a: { transform: 'none', clipPath: 'inset(-20%)', opacity: 1 }, ms: 800 },
  { que: '.cuchame-titulo, .sede h3', de: { fontStretch: '62%', opacity: 0 }, a: { fontStretch: '125%', opacity: 1 }, ms: 1000 },
  { que: '.corte.abre > .pieza-a', de: { transform: 'translate(-14%, -14%)', opacity: 0 }, ms: 900 },
  { que: '.corte.abre > .pieza-b', de: { transform: 'translate(14%, 14%)', opacity: 0 }, ms: 900 },
  { que: '.panel', de: { clipPath: 'inset(100% 0 0 0)' }, a: { clipPath: 'inset(0)' }, ms: 850 },
  { que: '.foto:not(.mural *, .pieza, .sede-foto *, .podcast *, .links *, .historia *), .portada:not(.podcast *), .podcast-actual, .mapa', de: { clipPath: 'polygon(0 0, 0 0, 0 0)' }, a: { clipPath: 'polygon(0 0, 200% 0, 0 200%)' }, ms: 1000 },
  { que: '.remera', de: { transform: 'translateY(3.5rem) rotate(-7deg)', opacity: 0 }, ms: 800 },
  { que: '.sede:nth-child(odd)', de: { clipPath: 'inset(0 100% 0 0)' }, a: { clipPath: 'inset(0)' }, ms: 900 },
  { que: '.sede:nth-child(even)', de: { clipPath: 'inset(0 0 0 100%)' }, a: { clipPath: 'inset(0)' }, ms: 900 },
  { que: '.mapa svg', de: { transform: 'scale(.2) rotate(-12deg)', opacity: 0 }, ms: 700, curva: rebote },
  { que: '.hito:nth-of-type(odd) .hito-img', de: { transform: 'translateX(-40%) rotate(-6deg)', opacity: 0 }, ms: 1000 },
  { que: '.hito:nth-of-type(even) .hito-img', de: { transform: 'translateX(40%) rotate(6deg)', opacity: 0 }, ms: 1000 },
  { que: '.hito:nth-of-type(odd) .hito-texto', de: { transform: 'translateX(4rem) rotate(0deg)', opacity: 0 }, ms: 800 },
  { que: '.hito:nth-of-type(even) .hito-texto', de: { transform: 'translateX(-4rem) rotate(0deg)', opacity: 0 }, ms: 800 },
  { que: '.palabra', de: { transform: 'translateY(70%) rotate(5deg)', opacity: 0 }, ms: 650, curva: rebote },
  { que: '.planilla-hoja section, .valores-plan tr, .constancia li, .logros > div, .planilla-guia > div', de: { transform: 'translateY(2rem)', opacity: 0 }, ms: 600 },
  { que: '.pieza-mural', de: { transform: 'translateY(-3rem) rotate(-8deg)', opacity: 0 }, ms: 800, curva: rebote },
  { que: '.figu', de: { transform: 'translateY(4rem) rotate(4deg)', opacity: 0 }, ms: 800, curva: rebote },
  { que: '.valores li', de: { transform: 'translateX(-3rem)', opacity: 0 }, ms: 700 },
  { que: '.links li', de: { transform: 'translateY(1rem)', opacity: 0 }, ms: 600 },
  { que: '.podcast-lista li', de: { transform: 'translateX(3rem)', opacity: 0 }, ms: 600 },
  { que: '.lista li, .tipos li, .pasos li, .evento, details', de: { clipPath: 'inset(-1px 100% -1px 0)' }, a: { clipPath: 'inset(-1px 0 -1px 0)' }, ms: 700 },
  { que: '.cupon', de: { transform: 'translateX(-12%) rotate(-3deg)', opacity: 0 }, ms: 800 },
  { que: '.conjunto-mesa, .prenda-foto', de: { clipPath: 'inset(100% 0 0 0)' }, a: { clipPath: 'inset(0)' }, ms: 800 },
  { que: '.marca, .rubros li, .via', de: { transform: 'translateY(2.5rem)', opacity: 0 }, ms: 600 },
  { que: '.btn, .link, .tira-ctl button, .filtros button, .reels-temas button', de: { transform: 'translateY(1.1rem)', opacity: 0 }, ms: 500 },
  { que: '.t-lead:not(.historia *), :is(.t-l, .t-m):not(.podcast-actual *, .figu *), .texto > p, .sede dl > div, .sec dl:not(.figu dl) > div, .campo, .remera-actual .texto, .pie li, .pie address, .pie img', de: { transform: 'translateY(1.1rem)', opacity: 0 }, ms: 500 },
];
const todo = recetas.map((r) => r.que).join(',');

/**
 * Cada bloque entra una sola vez, al llegar con el scroll, y los hermanos entran escalonados.
 * Sin JavaScript o con movimiento reducido, todo se ve desde el principio.
 */
export function Animaciones() {
  const ruta = usePathname();
  const primera = useRef(true);
  const [paso, setPaso] = useState({ ruta, n: 0 });
  if (paso.ruta !== ruta) setPaso({ ruta, n: paso.n + 1 });

  useEffect(() => {
    const carga = primera.current;
    primera.current = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver((es) => {
      const turno = new Map<Element | null, number>();
      for (const { target, isIntersecting } of es) {
        if (!isIntersecting) continue;
        io.unobserve(target);
        for (const el of grupos.get(target) ?? []) {
          const r = recetas.find((x) => el.matches(x.que))!;
          const i = turno.get(el.parentElement) ?? 0;
          turno.set(el.parentElement, i + 1);
          el.classList.remove('espera');
          el.animate([r.de, r.a ?? { transform: 'none', opacity: 1 }], { duration: r.ms, delay: Math.min(i, 7) * 75, easing: r.curva ?? ease, fill: 'backwards' });
        }
      }
    }, { rootMargin: '100000px 0px -9% 0px' }); // Lo que quedó arriba cuenta como visto.

    // Los carruseles entran completos: sus fotos laterales no esperan a que alguien deslice.
    // El pie también: en pantallas altas su último renglón nunca pasaría el margen de abajo.
    const grupos = new Map<Element, HTMLElement[]>();
    document.querySelectorAll<HTMLElement>(todo).forEach((el) => {
      if (el.closest('.nav, .barra-movil, .hero, .cab')) return;
      if (carga && el.getBoundingClientRect().top < innerHeight) return;
      const disparador = el.closest('.tira, .desliza-lista') ?? el.closest('.paneles') ?? el.closest('.corte') ?? el.closest('.pie') ?? el;
      grupos.set(disparador, [...(grupos.get(disparador) ?? []), el]);
      el.classList.add('espera');
    });
    grupos.forEach((_, d) => io.observe(d));

    // Movimiento atado al scroll: fondo del inicio y línea de tiempo.
    const raiz = document.documentElement;
    const linea = document.querySelector<HTMLElement>('.historia');
    let pedido = 0;
    const mover = () => {
      pedido = 0;
      raiz.style.setProperty('--salida', String(Math.min(1, scrollY / innerHeight)));
      if (!linea) return;
      const { top, height } = linea.getBoundingClientRect();
      const punta = innerHeight * 0.6;
      linea.style.setProperty('--avance', String(Math.max(0, Math.min(1, (punta - top) / height))));
      const alMedio = innerWidth >= 1024;
      linea.querySelectorAll('.hito').forEach((h) => {
        const r = h.getBoundingClientRect();
        h.classList.toggle('falta', r.top + (alMedio ? r.height / 2 : 0) > punta);
      });
    };
    const alScroll = () => { pedido ||= requestAnimationFrame(mover); };
    mover();
    addEventListener('scroll', alScroll, { passive: true });
    addEventListener('resize', alScroll);

    return () => {
      io.disconnect();
      cancelAnimationFrame(pedido);
      removeEventListener('scroll', alScroll);
      removeEventListener('resize', alScroll);
      document.querySelectorAll('.espera').forEach((el) => el.classList.remove('espera'));
    };
  }, [ruta]);

  // En pantallas táctiles, la foto de cada sede aparece cuando pasa por el centro.
  useEffect(() => {
    if (!matchMedia('(hover: none)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('activa', e.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' });
    document.querySelectorAll('.sede').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ruta]);

  // Cortina diagonal al cambiar de página. No aparece en la primera carga.
  return paso.n > 0 ? <div key={paso.n} className="cortina" aria-hidden /> : null;
}
