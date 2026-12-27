'use client';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Beneficio, CategoriaBeneficio } from '@/data/types';
import { Enlace } from '@/components/ui';
import { urlWhatsApp } from '@/lib/contacto';

const plano = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Anima el cambio de lista donde el navegador lo permite; si no, cambia y listo. */
const conTransicion = (f: () => void) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return f();
  document.startViewTransition(() => flushSync(f));
};

export function DirectorioBeneficios({ lista }: { lista: Beneficio[] }) {
  const [cat, setCat] = useState<CategoriaBeneficio | null>(null);
  const [q, setQ] = useState('');
  // Sólo aparecen los rubros que tienen al menos una marca.
  const cats = useMemo(() => [...new Set(lista.map((b) => b.categoria))].sort((a, b) => a.localeCompare(b)), [lista]);
  const visibles = lista.filter((b) => (!cat || b.categoria === cat) && plano(`${b.marca} ${b.descripcion ?? ''}`).includes(plano(q.trim())));
  const limpiar = () => conTransicion(() => { setCat(null); setQ(''); });
  const elegir = (c: CategoriaBeneficio | null) => conTransicion(() => setCat(c));
  return (
    <div className="grid gap-8">
      <div className="campo max-w-xl"><label htmlFor="buscar">Buscá una marca</label><input id="buscar" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="filtros" role="group" aria-label="Filtrar por rubro">
        <button aria-pressed={!cat} onClick={() => elegir(null)}>Todos</button>
        {cats.map((c) => <button key={c} aria-pressed={cat === c} onClick={() => elegir(cat === c ? null : c)}>{c}</button>)}
      </div>
      <p aria-live="polite" className="font-semibold">{visibles.length === 1 ? '1 marca' : `${visibles.length} marcas`}</p>
      {visibles.length === 0 ? (
        <div><p className="t-lead">No hay marcas que coincidan con esa búsqueda.</p><button className="btn btn-tinta mt-5" onClick={limpiar}>Limpiar filtros</button></div>
      ) : (
        <ul className="marcas">{visibles.map((b) => (
          <li className="marca" key={b.id} style={{ viewTransitionName: `marca-${b.id}` }}>
            {b.logo?.src && <Image src={b.logo.src} alt={b.logo.alt} width={160} height={64} style={{ objectFit: 'contain', objectPosition: 'left', height: 64, width: 'auto' }} />}
            <div><h3 className="t-m">{b.marca}</h3><p className="t-chico">{b.categoria}</p></div>
            <p className="t-m text-rojo">{b.beneficio}</p>
            {b.descripcion && <p>{b.descripcion}</p>}
            {b.comoUsarlo && <p className="t-chico"><strong>Cómo usarlo: </strong>{b.comoUsarlo}</p>}
            {b.cupon && <p>Cupón: <strong className="select-all">{b.cupon}</strong></p>}
            <div className="flex flex-wrap gap-x-5">
              {b.web && <Enlace href={b.web}>Web</Enlace>}
              {b.instagram && <Enlace href={`https://www.instagram.com/${b.instagram}/`}>Instagram</Enlace>}
              {b.whatsapp && <Enlace href={urlWhatsApp(b.whatsapp, '¡Hola! Les escribo por los beneficios de La Cucha.')}>WhatsApp</Enlace>}
              {b.enlace && <Enlace href={b.enlace}>Consultar</Enlace>}
            </div>
          </li>
        ))}</ul>
      )}
    </div>
  );
}
