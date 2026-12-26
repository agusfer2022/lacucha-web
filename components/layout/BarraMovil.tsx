'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Instagram, MessageCircle } from '@/components/ui/iconos';
import { getSedes } from '@/lib/content';
import { canal, mensajePrueba } from '@/lib/contacto';

/** CTA fijo en mobile. Aparece al dejar atrás el hero y se esconde en Contacto. */
export function BarraMovil() {
  const ruta = usePathname().replace(/(.)\/$/, '$1');
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  if (ruta === '/contacto') return null;
  const sedes = getSedes();
  const sede = sedes.find((s) => ruta.endsWith(s.id));
  const c = canal(sede ?? sedes.find((s) => s.whatsapp), mensajePrueba(sede));
  return (
    <div className="barra-movil" data-visible={visible} inert={!visible}>
      <Link className="btn" href={sede ? `/contacto?sede=${sede.id}` : '/contacto'}>Reservá tu clase de prueba</Link>
      <a href={c.url} target="_blank" rel="noopener" aria-label={c.tipo === 'whatsapp' ? 'Escribinos por WhatsApp' : 'Escribinos por Instagram'}>
        {c.tipo === 'whatsapp' ? <MessageCircle size={26} /> : <Instagram size={26} />}
      </a>
    </div>
  );
}
