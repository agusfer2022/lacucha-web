'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { ChevronDown, Instagram, WhatsApp } from '@/components/ui/iconos';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';
import { IsotipoVivo } from '@/components/ui/IsotipoVivo';
import { nav, site } from '@/data/site';

const ease = [0.2, 0.8, 0.2, 1] as const;
const lista = { cerrado: {}, abierto: { transition: { staggerChildren: 0.045, delayChildren: 0.16 } } };
const palabra = { cerrado: { y: '110%' }, abierto: { y: 0, transition: { duration: 0.5, ease } } };
const nota = { cerrado: { opacity: 0, x: 16 }, abierto: { opacity: 1, x: 0, transition: { duration: 0.4, ease } } };
const linea = { cerrado: { scaleX: 0 }, abierto: { scaleX: 1, transition: { duration: 0.5, ease } } };

export function Nav() {
  const ruta = usePathname().replace(/(.)\/$/, '$1');
  const [abierto, setAbierto] = useState(false);
  const [bajo, setBajo] = useState(false);
  const cabecera = useRef<HTMLElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const barra = useRef<HTMLElement>(null);
  // La marca viaja al ítem que mirás y vuelve al de la página en la que estás.
  const marcar = (el?: Element | null) => {
    const b = barra.current;
    const e = (el ?? b?.querySelector(':scope > [aria-current], :scope > .desplegable:has([data-actual])')) as HTMLElement | null | undefined;
    b?.querySelectorAll('[data-marca]').forEach((x) => x.removeAttribute('data-marca'));
    e?.setAttribute('data-marca', '');
    b?.style.setProperty('--mx', `${e?.offsetLeft ?? 0}px`);
    b?.style.setProperty('--mw', `${e?.offsetWidth ?? 0}px`);
  };
  useEffect(() => {
    marcar();
    const f = () => marcar();
    document.fonts?.ready.then(f);
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, [ruta]);

  useEffect(() => {
    const f = () => setBajo(window.scrollY > 40);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);

  useEffect(() => setAbierto(false), [ruta]);

  // Menú: bloquea el scroll, mantiene el foco adentro y cierra con Escape o al pasar a escritorio.
  useEffect(() => {
    if (!abierto) return;
    const volver = boton.current;
    document.body.style.overflow = 'hidden';
    const fondo = document.querySelectorAll<HTMLElement>('main, footer, .barra-movil');
    fondo.forEach((e) => { e.inert = true; });
    const ancho = matchMedia('(min-width: 64rem)');
    const cerrar = () => setAbierto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrar();
      if (e.key !== 'Tab') return;
      const l = [volver, ...(cabecera.current?.querySelectorAll<HTMLElement>('.menu a') ?? [])];
      const [a, z] = [l[0], l[l.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z?.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a?.focus(); }
    };
    addEventListener('keydown', tecla);
    ancho.addEventListener('change', cerrar);
    return () => { document.body.style.overflow = ''; fondo.forEach((e) => { e.inert = false; }); removeEventListener('keydown', tecla); ancho.removeEventListener('change', cerrar); volver?.focus(); };
  }, [abierto]);

  const actual = (h: string) => (ruta === h || ruta.startsWith(`${h}/`) ? 'page' as const : undefined);
  const comunidad = nav.filter((n) => n.comunidad);
  const enlace = (h: string) => { const n = nav.find((x) => x.href === h)!; return <Link href={n.href} aria-current={actual(n.href)}><span>{n.label}</span></Link>; };

  const cerrarMenu = () => setAbierto(false);
  // Tocar la página en la que ya estás no navega: te lleva arriba.
  const subir = (e: React.MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a:not([target])');
    if (a && a.pathname === location.pathname) scrollTo({ top: 0, behavior: 'instant' });
  };
  const fila = (h: string) => {
    const n = nav.find((x) => x.href === h)!;
    return (
      <m.li key={h}>
        <Link href={h} aria-current={actual(h)} onClick={cerrarMenu}>
          <span className="menu-nombre"><m.span variants={palabra}>{n.label}</m.span></span>
          <m.span className="menu-nota" variants={nota}>{n.nota}</m.span>
        </Link>
        <m.i variants={linea} />
      </m.li>
    );
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <header ref={cabecera} className="nav" data-solida={bajo || abierto} onClick={subir}>
          <div className="nav-in">
            <Link href="/" className="nav-logo" onClick={cerrarMenu} aria-label="La Cucha, ir al inicio"><IsotipoVivo key={ruta} alto={42} /></Link>
            <nav ref={barra} className="nav-links" aria-label="Principal" onPointerOver={(e) => marcar((e.target as Element).closest('.nav-links > a, .desplegable'))} onPointerLeave={() => marcar()} onFocus={(e) => marcar(e.target.closest('.nav-links > a, .desplegable'))} onBlur={() => marcar()}>
              <i className="nav-marca" aria-hidden />
              {enlace('/')}
              {enlace('/entrenamiento')}
              {enlace('/planes')}
              {enlace('/sedes')}
              <Desplegable key={ruta} items={comunidad} actual={actual} />
              {enlace('/beneficios')}
              {enlace('/tienda')}
            </nav>
            <a className="nav-wa" href={canal(getSedes()[0], '¡Hola! Quiero hacer una consulta.').url} target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp, se abre en otra pestaña"><WhatsApp size={24} /></a>
            <Link className="btn nav-cta" href="/contacto">Clase de prueba</Link>
            <button ref={boton} className="nav-abrir" onClick={() => setAbierto((x) => !x)} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} aria-controls="menu"><span aria-hidden>{abierto ? 'Cerrar' : 'Menú'}</span><b aria-hidden><i /><i /></b></button>
          </div>

          <AnimatePresence>
            {abierto && (
              <m.div id="menu" className="menu"
                initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 0, 100% 0)' }}
                animate={{ clipPath: 'polygon(-120% 0, 100% 0, 100% 220%, 100% 220%)' }}
                exit={{ clipPath: 'polygon(100% 0, 100% 0, 100% 0, 100% 0)', transition: { duration: 0.35, ease } }}
                transition={{ duration: 0.6, ease }}>
                <nav aria-label="Menú">
                  <m.ul variants={lista} initial="cerrado" animate="abierto">
                    {['/', '/entrenamiento', '/planes', '/sedes'].map(fila)}
                    <m.li className="menu-grupo">
                      <m.p id="menu-comunidad" variants={nota}>Comunidad</m.p>
                      <ul aria-labelledby="menu-comunidad">
                        {comunidad.map((n) => <li key={n.href}><Link href={n.href} aria-current={actual(n.href)} onClick={cerrarMenu}><span className="menu-nombre"><m.span variants={palabra}>{n.label}</m.span></span></Link></li>)}
                      </ul>
                      <m.i variants={linea} />
                    </m.li>
                    {['/beneficios', '/tienda'].map(fila)}
                  </m.ul>
                </nav>
                <m.div className="menu-pie" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.4, ease }}>
                  <Link className="btn" href="/contacto" onClick={cerrarMenu}>Reservá tu clase de prueba</Link>
                  <div><Link href="/contacto" aria-current={actual('/contacto')} onClick={cerrarMenu}>Contacto</Link><a href={site.instagram.url} target="_blank" rel="noopener"><Instagram size={22} /> @{site.instagram.usuario}</a></div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
        </header>
      </MotionConfig>
    </LazyMotion>
  );
}

function Desplegable({ items, actual }: { items: typeof nav; actual: (h: string) => 'page' | undefined }) {
  const [ver, setVer] = useState(false);
  const mouse = (v: boolean) => (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setVer(v); };
  return (
    <div className="desplegable" onPointerEnter={mouse(true)} onPointerLeave={mouse(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setVer(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setVer(false); e.currentTarget.querySelector('button')?.focus(); }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault(); setVer(true);
        const caja = e.currentTarget;
        requestAnimationFrame(() => { const l = [...caja.querySelectorAll('a')]; const n = l.indexOf(document.activeElement as HTMLAnchorElement); l.at(e.key === 'ArrowDown' ? (n + 1) % l.length : n <= 0 ? -1 : n - 1)?.focus(); });
      }}>
      <button aria-expanded={ver} aria-controls="comunidad" data-actual={items.some((n) => actual(n.href)) || undefined}
        onClick={(e) => setVer((x) => (e.detail && matchMedia('(hover: hover)').matches ? true : !x))}><span>Comunidad</span> <ChevronDown size={18} strokeWidth={2.6} aria-hidden /></button>
      <AnimatePresence>
        {ver && (
          <m.div id="comunidad" className="desplegable-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2, ease }}>
            <ul>{items.map((n) => <li key={n.href}><Link href={n.href} aria-current={actual(n.href)}><strong>{n.label}</strong><span>{n.nota}</span></Link></li>)}</ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
