'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { Instagram, Menu, X } from '@/components/ui/iconos';
import { Logo } from '@/components/ui/Logo';
import { nav, site } from '@/data/site';
import { getSedes } from '@/lib/content';

export function Nav() {
  const ruta = usePathname().replace(/(.)\/$/, '$1');
  const [abierto, setAbierto] = useState(false);
  const [bajo, setBajo] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const f = () => setBajo(window.scrollY > 40);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);

  useEffect(() => setAbierto(false), [ruta]);

  // Menú modal: bloquea el scroll, atrapa el foco y cierra con Escape.
  useEffect(() => {
    if (!abierto) return;
    const volver = boton.current;
    document.body.style.overflow = 'hidden';
    const focos = () => [...(menu.current?.querySelectorAll<HTMLElement>('a,button') ?? [])];
    focos()[0]?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierto(false);
      if (e.key !== 'Tab') return;
      const l = focos();
      const [a, z] = [l[0], l[l.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    addEventListener('keydown', tecla);
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', tecla); volver?.focus(); };
  }, [abierto]);

  const actual = (h: string) => (ruta === h || ruta.startsWith(`${h}/`) ? 'page' as const : undefined);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <header className="nav" data-solida={bajo}>
          <div className="caja nav-in">
            <Link href="/" className="nav-logo" aria-label="La Cucha, ir al inicio"><Logo variante="isotipo-blanco" alto={46} decorativo /></Link>
            <nav className="nav-links" aria-label="Principal">
              {nav.map((n) => <Link key={n.href} href={n.href} aria-current={actual(n.href)}>{n.label}</Link>)}
            </nav>
            <Link className="btn" href="/contacto">Clase de prueba</Link>
            <button ref={boton} className="nav-abrir" onClick={() => setAbierto(true)} aria-label="Abrir menú" aria-expanded={abierto}><Menu size={30} /></button>
          </div>
        </header>

        <AnimatePresence>
          {abierto && (
            <m.div ref={menu} className="menu" role="dialog" aria-modal="true" aria-label="Menú"
              initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 0, 100% 0)' }}
              animate={{ clipPath: 'polygon(-120% 0, 100% 0, 100% 220%, 100% 220%)' }}
              exit={{ clipPath: 'polygon(100% 0, 100% 0, 100% 0, 100% 0)' }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}>
              <div className="menu-arriba">
                <Link href="/" onClick={() => setAbierto(false)} aria-label="La Cucha, ir al inicio"><Logo variante="isotipo-blanco" alto={46} decorativo /></Link>
                <button className="nav-abrir" style={{ display: 'grid' }} onClick={() => setAbierto(false)} aria-label="Cerrar menú"><X size={32} /></button>
              </div>
              <nav className="menu-links t-poster" aria-label="Menú">
                {[...nav, { href: '/contacto', label: 'Contacto' }].map((n) => (
                  <Link key={n.href} href={n.href} aria-current={actual(n.href)} onClick={() => setAbierto(false)}>{n.label}</Link>
                ))}
              </nav>
              <a href={site.instagram.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-[var(--gut)] pb-6 font-semibold"><Instagram size={22} /> @{site.instagram.usuario}</a>
              <div className="menu-sedes">
                {getSedes().map((s) => <Link key={s.id} href={`/sedes/${s.id}`} onClick={() => setAbierto(false)}><strong>{s.nombre}</strong>{s.direccion}</Link>)}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}
