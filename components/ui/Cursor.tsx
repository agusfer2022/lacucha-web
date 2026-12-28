'use client';
import { useEffect, useRef } from 'react';
import { ArrowRight, Dog, Headphones, Play } from '@/components/ui/iconos';

/** Qué dice el cursor sobre cada cosa. El primero que coincide gana. */
const palabras: [string, string][] = [
  ['.reel-tapa', 'Ver'],
  ['.portada', 'Escuchar'],
  ['.libre a, .libre button', 'Colgar'],
  ['.sede-foto, .paneles a, .panel', 'Entrar'],
];
const activo = 'a, button, label, summary, select, [role="button"]';

/**
 * Acompaña al cursor del sistema, que no se oculta. Crece sobre lo que se puede tocar y cada clic deja una huella.
 * Sólo con mouse y sin movimiento reducido.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, pedido = 0, visto = false;
    const paso = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      pedido = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(paso) : 0;
    };
    const mover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      if (!visto) { visto = true; cx = x; cy = y; }
      const t = e.target as Element;
      const palabra = palabras.find(([q]) => t.closest?.(q))?.[1] ?? '';
      el.dataset.estado = palabra ? 'palabra' : t.closest?.('input, textarea') && !t.closest('label') ? 'oculto' : t.closest?.(activo) && !t.closest('.nav') ? 'activo' : 'libre';
      if (palabra) el.dataset.palabra = palabra;
      el.toggleAttribute('data-sobre-pared', !!t.closest?.('.pared, .btn'));
      pedido ||= requestAnimationFrame(paso);
    };
    const salir = () => { el.dataset.estado = 'oculto'; };
    let lado = 1;
    const huella = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button) return;
      const h = el.nextElementSibling!.cloneNode(true) as SVGElement;
      lado = -lado;
      h.style.cssText = `display:block;left:${e.clientX}px;top:${e.clientY}px;--giro:${lado * 16}deg`;
      h.addEventListener('animationend', () => h.remove());
      document.body.append(h);
    };
    addEventListener('pointermove', mover, { passive: true });
    addEventListener('pointerdown', huella);
    document.documentElement.addEventListener('pointerleave', salir);
    return () => { cancelAnimationFrame(pedido); removeEventListener('pointermove', mover); removeEventListener('pointerdown', huella); document.documentElement.removeEventListener('pointerleave', salir); };
  }, []);
  return (
    <>
      <div ref={ref} className="cursor" data-estado="oculto" aria-hidden><i /><span>{([['Ver', Play], ['Escuchar', Headphones], ['Colgar', Dog], ['Entrar', ArrowRight]] as const).map(([p, Icono]) => <b key={p} data-p={p}><Icono size={18} />{p}</b>)}</span></div>
      <svg className="huella" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="8" cy="17" rx="4" ry="5.5" /><ellipse cx="16" cy="9" rx="4" ry="6" /><ellipse cx="25" cy="9" rx="4" ry="6" /><ellipse cx="33" cy="17" rx="4" ry="5.5" /><path d="M20.5 18c5 0 10 6 10 11 0 4-3 5.500-5.500 5.500-2 0-3-1-4.500-1s-2.500 1-4.500 1c-2.500 0-5.500-1.500-5.500-5.500 0-5 5-11 10-11z" /></svg>
    </>
  );
}
