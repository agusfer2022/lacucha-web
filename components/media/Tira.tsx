'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from '@/components/ui/iconos';

const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Galería horizontal: scroll nativo, botones y teclado.
 * Con `copia` (los mismos ítems, con la clase `copia`) avanza sola y sin fin. Se detiene con el mouse encima,
 * al tocarla o al enfocarla, y queda quieta después de usar las flechas.
 */
export function Tira({ encabezado, etiqueta, children, copia }: { encabezado: ReactNode; etiqueta: string; children: ReactNode; copia?: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const manual = useRef(false);
  const mover = (s: number) => {
    const t = ref.current;
    if (!t) return;
    manual.current = true;
    // Hacia atrás desde el principio: se pasa a la copia para que siga habiendo fotos.
    const vuelta = Number(t.dataset.vuelta ?? 0);
    if (vuelta && s < 0 && t.scrollLeft < t.clientWidth * 0.7) t.scrollLeft += vuelta;
    if (vuelta && s > 0 && t.scrollLeft >= vuelta) t.scrollLeft -= vuelta;
    t.scrollBy({ left: s * t.clientWidth * 0.7, behavior: quieto() ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const t = ref.current;
    if (!t || !copia || quieto()) return;
    let pedido = 0, antes = 0, pos = 0, encima = false, toque = 0, visible = false;
    const medir = () => {
      const l = [...t.children].filter((x) => !x.classList.contains('copia')) as HTMLElement[];
      const a = l[0], z = l[l.length - 1];
      const vuelta = a ? z.offsetLeft + z.offsetWidth - a.offsetLeft + parseFloat(getComputedStyle(t).columnGap) : 0;
      // Con pocos ítems, la copia se vería al lado del original: ahí no hay vuelta.
      if (vuelta > t.clientWidth) t.dataset.vuelta = String(vuelta); else delete t.dataset.vuelta;
      t.querySelectorAll('.copia :is(a, button)').forEach((x) => x.setAttribute('tabindex', '-1'));
    };
    const paso = (ahora: number) => {
      pedido = visible ? requestAnimationFrame(paso) : 0;
      const dt = Math.min(50, ahora - antes);
      antes = ahora;
      const vuelta = Number(t.dataset.vuelta ?? 0);
      const frena = !vuelta || manual.current || encima || ahora < toque || t.contains(document.activeElement) || t.querySelector('[data-on]');
      t.toggleAttribute('data-anda', !frena);
      if (frena) return;
      if (Math.abs(t.scrollLeft - pos) > 2) pos = t.scrollLeft;
      pos += dt * 0.045;
      if (pos >= vuelta) pos -= vuelta;
      t.scrollLeft = pos;
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !pedido) { antes = performance.now(); pedido = requestAnimationFrame(paso); } });
    const entra = (e: PointerEvent) => { if (e.pointerType === 'mouse') encima = true; };
    const sale = () => { encima = false; };
    const toca = () => { toque = performance.now() + 4000; };
    const ro = new ResizeObserver(medir);
    const mo = new MutationObserver(medir);
    io.observe(t); ro.observe(t); mo.observe(t, { childList: true });
    t.addEventListener('pointerenter', entra); t.addEventListener('pointerleave', sale);
    t.addEventListener('touchstart', toca, { passive: true }); t.addEventListener('touchend', toca, { passive: true }); t.addEventListener('wheel', toca, { passive: true });
    return () => {
      cancelAnimationFrame(pedido); io.disconnect(); ro.disconnect(); mo.disconnect();
      t.removeEventListener('pointerenter', entra); t.removeEventListener('pointerleave', sale);
      t.removeEventListener('touchstart', toca); t.removeEventListener('touchend', toca); t.removeEventListener('wheel', toca);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="caja titulo-fila">
        {encabezado}
        <div className="tira-ctl">
          <button onClick={() => mover(-1)} aria-label="Anteriores"><ArrowLeft /></button>
          <button onClick={() => mover(1)} aria-label="Siguientes"><ArrowRight /></button>
        </div>
      </div>
      <ul ref={ref} className="tira" tabIndex={0} aria-label={etiqueta}>{children}{copia}</ul>
    </>
  );
}
