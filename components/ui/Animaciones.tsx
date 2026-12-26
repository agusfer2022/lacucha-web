'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const QUE = '.t-xl, .foto:not(.pieza):not(.panel .foto), .corte.abre, .remera, .portada, .cuchame-titulo';

/**
 * Aparición al bajar, una sola vez. Sólo se oculta lo que todavía está fuera de pantalla:
 * sin JavaScript o con movimiento reducido, todo se ve desde el principio.
 */
export function Animaciones() {
  const ruta = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.classList.remove('espera');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -12% 0px' });
    const els = [...document.querySelectorAll('main ' + QUE.split(', ').join(', main '))].filter((el) => el.getBoundingClientRect().top > innerHeight);
    els.forEach((el) => { el.classList.add('espera'); io.observe(el); });
    return () => { io.disconnect(); els.forEach((el) => el.classList.remove('espera')); };
  }, [ruta]);
  return null;
}
