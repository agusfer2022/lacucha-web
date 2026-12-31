'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, WhatsApp, X } from '@/components/ui/iconos';
import { Dibujo } from '@/components/ui/Dibujo';
import { getSedes } from '@/lib/content';
import { canal, mensajePrueba } from '@/lib/contacto';

/** La consulta más probable en cada página. Lo que no está acá usa la de horarios. */
const segunRuta: [string, string, string][] = [
  ['/tienda', 'Consultar por la ropa', '¡Hola! Quiero consultar por la ropa de La Cucha.'],
  ['/beneficios', 'Preguntar por un beneficio', '¡Hola! Tengo una consulta sobre los beneficios.'],
  ['/entrenamiento', '¿Qué entrenamiento va conmigo?', '¡Hola! No sé qué entrenamiento va conmigo. ¿Me ayudan?'],
  ['/eventos', 'Preguntar por los talleres', '¡Hola! Quiero saber cuáles son los próximos talleres.'],
  ['/cuchame', 'Proponer a alguien para Cuchame', '¡Hola! Quiero proponer a alguien para Cuchame.'],
];

/** WhatsApp flotante, que contrasta con la sección que tiene debajo y abre consultas ya escritas. En mobile suma el CTA fijo. */
export function BarraMovil() {
  const ruta = usePathname().replace(/(.)\/$/, '$1');
  const [visible, setVisible] = useState(false);
  const [chico, setChico] = useState(false);
  const [fondo, setFondo] = useState('');
  const [abierto, setAbierto] = useState(false);
  const wa = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      setVisible(scrollY > innerHeight * 0.7);
      setChico(scrollY > 240 || ruta === '/planes'); // En Planes taparía los valores.
      const r = boton.current?.getBoundingClientRect();
      if (!r?.width) return;
      const abajo = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2).find((e) => !wa.current?.contains(e) && e.closest('main, .pie'));
      setFondo(abajo?.closest('.pared') ? 'pared' : '');
    };
    const f = () => { pedido ||= requestAnimationFrame(medir); };
    f();
    addEventListener('scroll', f, { passive: true });
    addEventListener('resize', f);
    return () => { cancelAnimationFrame(pedido); removeEventListener('scroll', f); removeEventListener('resize', f); };
  }, [ruta]);

  useEffect(() => setAbierto(false), [ruta]);
  useEffect(() => {
    if (!abierto) return;
    const volver = document.activeElement as HTMLElement | null;
    wa.current?.querySelector<HTMLElement>('.wa-panel a')?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAbierto(false); volver?.focus(); } };
    const afuera = (e: PointerEvent) => { if (!(e.target as Element).closest('.wa-zona, .barra-movil')) setAbierto(false); };
    addEventListener('keydown', tecla);
    addEventListener('pointerdown', afuera);
    return () => { removeEventListener('keydown', tecla); removeEventListener('pointerdown', afuera); };
  }, [abierto]);

  const sedes = getSedes();
  const sede = sedes.find((s) => ruta.endsWith(s.id));
  const url = (m: string) => canal(sede ?? sedes.find((s) => s.whatsapp), m).url;
  const extra = segunRuta.find(([r]) => ruta.startsWith(r));
  const consultas: [string, string][] = [
    ['Quiero una clase de prueba', mensajePrueba(sede)],
    extra ? [extra[1], extra[2]] : ['¿Qué horarios tienen?', `¡Hola! Quiero saber los horarios${sede ? ` de ${sede.nombre}` : ''}.`],
    ['Otra consulta', '¡Hola! Tengo una duda.'],
  ];
  const alternar = () => setAbierto((x) => !x);
  const conBarra = ruta !== '/contacto';
  return (
    <>
      <div className="wa-zona" ref={wa}>
        {abierto && (
          <div id="wa-panel" className="wa-panel papel" role="dialog" aria-label="Escribinos por WhatsApp">
            <div className="wa-saludo pared"><p><strong>¡Hola!</strong> ¿En qué te ayudamos?</p><Dibujo nombre="cucha-dedo" /></div>
            <ul>{consultas.map(([t, m]) => <li key={t}><a href={url(m)} target="_blank" rel="noopener" onClick={() => setAbierto(false)}>{t}<ArrowRight size={20} aria-hidden /></a></li>)}</ul>
          </div>
        )}
        <button ref={boton} className="wa" data-fondo={fondo} data-chico={chico || undefined} onClick={alternar} aria-expanded={abierto} aria-controls="wa-panel" aria-label={abierto ? 'Cerrar WhatsApp' : 'Escribinos por WhatsApp'}>
          {abierto ? <X size={28} aria-hidden /> : <WhatsApp size={30} />}<span aria-hidden>Escribinos</span>
        </button>
      </div>
      {conBarra && <div className="barra-movil" data-visible={visible} inert={!visible}>
        <Link className="btn" href={sede ? `/contacto?sede=${sede.id}` : '/contacto'}>Reservá tu clase de prueba</Link>
        <button onClick={alternar} aria-expanded={abierto} aria-controls="wa-panel" aria-label={abierto ? 'Cerrar WhatsApp' : 'Escribinos por WhatsApp'}>{abierto ? <X size={26} aria-hidden /> : <WhatsApp size={26} />}</button>
      </div>}
    </>
  );
}
