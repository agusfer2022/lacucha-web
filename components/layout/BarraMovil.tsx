'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Instagram, WhatsApp } from '@/components/ui/iconos';
import { getSedes } from '@/lib/content';
import { canal, mensajePrueba } from '@/lib/contacto';

/** WhatsApp flotante en todas las páginas, y CTA fijo en mobile al dejar atrás el hero (salvo en Contacto). */
export function BarraMovil() {
  const ruta = usePathname().replace(/(.)\/$/, '$1');
  const [visible, setVisible] = useState(false);
  const [arriba, setArriba] = useState(true);
  useEffect(() => {
    const f = () => { setVisible(window.scrollY > window.innerHeight * 0.7); setArriba(window.scrollY < 180); };
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  const sedes = getSedes();
  const sede = sedes.find((s) => ruta.endsWith(s.id));
  const c = canal(sede ?? sedes.find((s) => s.whatsapp), mensajePrueba(sede));
  const Icono = c.tipo === 'whatsapp' ? WhatsApp : Instagram;
  const red = c.tipo === 'whatsapp' ? 'WhatsApp' : 'Instagram';
  const conBarra = ruta !== '/contacto';
  return (
    <>
      <a className="wa" data-portada={ruta === '/' && arriba} href={c.url} target="_blank" rel="noopener" aria-label={`Escribinos por ${red}`}><Icono size={28} /><span aria-hidden>Escribinos</span></a>
      {conBarra && <div className="barra-movil" data-visible={visible} inert={!visible}>
        <Link className="btn" href={sede ? `/contacto?sede=${sede.id}` : '/contacto'}>Reservá tu clase de prueba</Link>
        <a href={c.url} target="_blank" rel="noopener" aria-label={`Escribinos por ${red}`}><Icono size={26} /></a>
      </div>}
    </>
  );
}
