'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { ChevronDown } from '@/components/ui/iconos';
import { IsotipoVivo } from '@/components/ui/IsotipoVivo';
import { Redes } from '@/components/ui/Redes';
import { nav } from '@/data/site';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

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
  const enlace = (h: string) => { const n = nav.find((x) => x.href === h)!; return <Link href={n.href} aria-current={actual(n.href)}><Rueda>{n.label}</Rueda></Link>; };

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
            <Link href="/" className="nav-logo" onClick={cerrarMenu} aria-label="La Cucha, ir al inicio"><IsotipoVivo key={ruta} alto={36} /></Link>
            <nav className="nav-links" aria-label="Principal">
              {enlace('/')}
              {enlace('/entrenamiento')}
              {enlace('/planes')}
              {enlace('/sedes')}
              <Desplegable key={ruta} items={comunidad} actual={actual} />
              {enlace('/beneficios')}
              {enlace('/tienda')}
            </nav>
            <Link className="btn nav-cta" href="/contacto">Clase de prueba</Link>
            <button ref={boton} className="nav-abrir" onClick={() => setAbierto((x) => !x)} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} aria-controls="menu"><Hueso /><Hueso /></button>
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
                    {['/', '/entrenamiento', '/planes', '/sedes', '/tienda'].map(fila)}
                    <m.li className="menu-grupo">
                      <m.p id="menu-comunidad" variants={nota}>Comunidad</m.p>
                      <ul aria-labelledby="menu-comunidad">
                        {[...comunidad, ...nav.filter((n) => n.href === '/beneficios')].map((n) => <li key={n.href}><Link href={n.href} aria-current={actual(n.href)} onClick={cerrarMenu}><m.span variants={nota}>{n.label}</m.span></Link></li>)}
                      </ul>
                    </m.li>
                  </m.ul>
                </nav>
                <m.div className="menu-pie" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.4, ease }}>
                  <div className="botones">
                    <Link className="btn" href="/contacto" onClick={cerrarMenu}>Clase de prueba</Link>
                    <a className="btn btn-linea" href={canal(getSedes()[0], '¡Hola! Quiero hacer una consulta.').url} target="_blank" rel="noopener">Escribinos</a>
                  </div>
                  <Redes sinWhatsApp />
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
        </header>
      </MotionConfig>
    </LazyMotion>
  );
}

/** Dos huesos apilados son el menú; abiertos se cruzan en X. */
const Hueso = () => <svg viewBox="0 0 34 12" aria-hidden><path d="M5 4h24v4H5z" /><circle cx="4" cy="3.5" r="3.2" /><circle cx="4" cy="8.5" r="3.2" /><circle cx="30" cy="3.5" r="3.2" /><circle cx="30" cy="8.5" r="3.2" /></svg>;

/** La palabra gira y aparece en naranja. No cambia ni la fuente ni el ancho. */
const Rueda = ({ children }: { children: string }) => <span className="rueda"><span data-t={children}>{children}</span></span>;

function Desplegable({ items, actual }: { items: typeof nav; actual: (h: string) => 'page' | undefined }) {
  const [ver, setVer] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const fijo = useRef(false);
  const espera = useRef(0);
  const cerrar = () => { fijo.current = false; setVer(false); };
  // Con el mouse se abre al pasar y se cierra al salir, con un margen para no perderlo en el camino.
  // Un clic lo deja fijo hasta tocar afuera, elegir una página o apretar Escape.
  const entrar = (e: React.PointerEvent) => { if (e.pointerType === 'mouse') { clearTimeout(espera.current); setVer(true); } };
  const salir = (e: React.PointerEvent) => { if (e.pointerType === 'mouse' && !fijo.current) { clearTimeout(espera.current); espera.current = window.setTimeout(() => { if (!fijo.current) setVer(false); }, 220); } };
  useEffect(() => {
    const afuera = (e: PointerEvent) => { if (!caja.current?.contains(e.target as Node)) cerrar(); };
    addEventListener('pointerdown', afuera);
    return () => { removeEventListener('pointerdown', afuera); clearTimeout(espera.current); };
  }, []);
  return (
    <div ref={caja} className="desplegable" onPointerEnter={entrar} onPointerLeave={salir}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) cerrar(); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { cerrar(); e.currentTarget.querySelector('button')?.focus(); }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault(); setVer(true);
        const c = e.currentTarget;
        requestAnimationFrame(() => { const l = [...c.querySelectorAll('a')]; const n = l.indexOf(document.activeElement as HTMLAnchorElement); l.at(e.key === 'ArrowDown' ? (n + 1) % l.length : n <= 0 ? -1 : n - 1)?.focus(); });
      }}>
      <button aria-expanded={ver} aria-controls="comunidad" data-actual={items.some((n) => actual(n.href)) || undefined}
        onClick={(e) => { if ((e.nativeEvent as PointerEvent).pointerType === 'mouse' || !ver) { fijo.current = true; setVer(true); } else cerrar(); }}><Rueda>Comunidad</Rueda><ChevronDown size={15} strokeWidth={2.6} aria-hidden /></button>
      <AnimatePresence>
        {ver && (
          <m.div id="comunidad" className="desplegable-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2, ease }}>
            <ul>{items.map((n) => <li key={n.href}><Link href={n.href} aria-current={actual(n.href)} onClick={cerrar}><strong>{n.label}</strong><span>{n.nota}</span></Link></li>)}</ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
