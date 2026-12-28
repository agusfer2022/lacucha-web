'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from '@/components/ui/iconos';
import { Dibujo } from '@/components/ui/Dibujo';

/**
 * En el celular convierte una lista en un carrusel; en pantallas grandes no cambia nada (ver `.desliza`).
 * Recibe un solo hijo: la lista. Con `pestanas`, arriba van los nombres de cada tarjeta. Con `cucho`, corre sobre la barra.
 */
export function Desliza({ children, etiqueta, ancho, pestanas, cucho }: { children: ReactNode; etiqueta: string; ancho?: string; pestanas?: string[]; cucho?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [{ i, n }, setEstado] = useState({ i: 0, n: 0 });

  // Una por columna: el mural tiene dos filas.
  const tarjetas = (t: Element) => ([...t.children] as HTMLElement[]).filter((x) => x.offsetWidth && getComputedStyle(x).position !== 'absolute')
    .filter((x, k, l) => l.findIndex((y) => Math.abs(y.offsetLeft - x.offsetLeft) < 8) === k);
  const lugar = (t: HTMLElement, x: HTMLElement) => x.offsetLeft - parseFloat(getComputedStyle(t).paddingLeft);

  useEffect(() => {
    const t = ref.current?.querySelector<HTMLElement>(':scope > .desliza-lista')?.firstElementChild as HTMLElement | null;
    if (!t) return;
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const l = tarjetas(t);
      const alFinal = t.scrollLeft > 0 && t.scrollLeft >= t.scrollWidth - t.clientWidth - 4;
      const cerca = l.reduce((m, x, k) => (Math.abs(lugar(t, x) - t.scrollLeft) < Math.abs(lugar(t, l[m]) - t.scrollLeft) ? k : m), 0);
      const nuevo = { i: alFinal ? l.length - 1 : cerca, n: t.scrollWidth > t.clientWidth + 4 ? l.length : 0 };
      setEstado((v) => (v.i === nuevo.i && v.n === nuevo.n ? v : nuevo));
      // Sólo recibe foco cuando de verdad se desliza.
      if (nuevo.n) { t.tabIndex = 0; t.setAttribute('aria-label', etiqueta); if (t.tagName === 'DIV') t.setAttribute('role', 'group'); }
      else { t.removeAttribute('tabindex'); t.removeAttribute('aria-label'); if (t.tagName === 'DIV') t.removeAttribute('role'); }
    };
    const pedir = () => { pedido ||= requestAnimationFrame(medir); };
    const ro = new ResizeObserver(pedir), mo = new MutationObserver(pedir);
    ro.observe(t); mo.observe(t, { childList: true });
    t.addEventListener('scroll', pedir, { passive: true });
    medir();
    return () => { cancelAnimationFrame(pedido); ro.disconnect(); mo.disconnect(); t.removeEventListener('scroll', pedir); };
  }, [etiqueta]);

  const ir = (k: number) => {
    const t = ref.current?.querySelector(':scope > .desliza-lista')?.firstElementChild as HTMLElement;
    const x = tarjetas(t)[k];
    if (x) t.scrollTo({ left: lugar(t, x), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  return (
    <div ref={ref} className={`desliza${pestanas ? ' con-pestanas' : ''}${cucho ? ' con-cucho' : ''}`} style={{ '--ancho': ancho, '--va': n > 1 ? i / (n - 1) : 0, '--parte': n ? 1 / n : 1 } as CSSProperties}>
      {pestanas && <div className="desliza-pestanas" role="group" aria-label={etiqueta}>{pestanas.map((p, k) => <button key={p} aria-pressed={k === i} onClick={() => ir(k)}>{p}</button>)}</div>}
      <div className="desliza-lista">{children}</div>
      {!pestanas && n > 1 && <div className="desliza-pie">
        <span className="desliza-barra" aria-hidden><i />{cucho && <Dibujo nombre="correr" />}</span>
        <span className="desliza-n" aria-hidden>{i + 1}/{n}</span>
        <button onClick={() => ir(i - 1)} disabled={i === 0} aria-label={`Anterior: ${etiqueta}`}><ArrowLeft size={20} aria-hidden /></button>
        <button onClick={() => ir(i + 1)} disabled={i === n - 1} aria-label={`Siguiente: ${etiqueta}`}><ArrowRight size={20} aria-hidden /></button>
      </div>}
    </div>
  );
}
