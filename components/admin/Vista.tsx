'use client';
import Link from 'next/link';
import { useEffect, useState, type ComponentType } from 'react';
import { ArrowLeft } from '@/components/ui/iconos';
import { getDisciplina, getSede } from '@/lib/content';
import { leerQuery } from '@/lib/query';
import { lugar } from './Marco';
import { aplicar, canalPanel, cargarArchivos, leerEstado } from './datos';

type Paginas = typeof import('@/components/views') & typeof import('@/components/views/Links');
const vistas: Record<string, keyof Paginas> = { '/': 'Inicio', '/nosotros': 'Nosotros', '/entrenamiento': 'Entrenamiento', '/planes': 'Planes', '/sedes': 'Sedes', '/profes': 'Profes', '/cuchame': 'Cuchame', '/eventos': 'Eventos', '/beneficios': 'Beneficios', '/tienda': 'Tienda', '/mural': 'MuralPerros', '/contacto': 'Contacto', '/links': 'Links' };

/** La web real, con el borrador del panel aplicado. Se actualiza sola mientras se edita. */
export function Vista() {
  const [ruta, setRuta] = useState('/');
  const [paginas, setPaginas] = useState<Paginas>();
  const [, refrescar] = useState(0);
  const [suelta, setSuelta] = useState(false);

  useEffect(() => {
    setSuelta(!!process.env.NEXT_PUBLIC_COPIA || window.self === window.top);
    setRuta(leerQuery().get('p') || '/');
    const poner = async () => { const { borrador } = await leerEstado(); await cargarArchivos(borrador); aplicar(borrador); refrescar((n) => n + 1); };
    // Las páginas se cargan después de aplicar los cambios.
    poner().then(async () => setPaginas({ ...(await import('@/components/views')), ...(await import('@/components/views/Links')) }));
    const canal = canalPanel();
    if (canal) canal.onmessage = ({ data }) => { if (data.ir) setRuta(data.ir); else poner(); };
    return () => canal?.close();
  }, []);

  // Los links internos cambian de página sin salir de la vista previa.
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
      if (!a || a.closest('.vista-barra') || a.target === '_blank' || a.getAttribute('href')!.startsWith('#') || a.origin !== location.origin) return;
      e.preventDefault(); e.stopPropagation();
      setRuta((a.pathname.slice((process.env.NEXT_PUBLIC_BASE ?? '').length).replace(/(.)\/$/, '$1') || '/') + a.hash);
    };
    document.addEventListener('click', clic, true);
    return () => document.removeEventListener('click', clic, true);
  }, []);

  const [pagina, ancla] = ruta.split('#');
  const lista = !!paginas;
  useEffect(() => { if (window.parent !== window) window.parent.postMessage({ viendo: pagina }, location.origin); }, [pagina]);
  useEffect(() => {
    if (!lista) return;
    const el = ancla && document.getElementById(ancla);
    if (el) el.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
  }, [pagina, ancla, lista]);

  if (!paginas) return <p className="vista-espera" role="status">Preparando la vista previa…</p>;
  const [, tipo, id] = pagina.split('/');
  const s = tipo === 'sedes' && id ? getSede(id) : undefined;
  const d = tipo === 'entrenamiento' && id ? getDisciplina(id) : undefined;
  const Pagina = paginas[vistas[pagina] ?? 'NoEncontrada'] as ComponentType;
  return (
    <>
      {s ? <paginas.SedeVista s={s} /> : d ? <paginas.DisciplinaVista d={d} /> : <Pagina key={pagina} />}
      {suelta && <div className="vista-barra"><Link href="/admin"><ArrowLeft size={20} aria-hidden />Volver al panel</Link><span>{lugar(pagina)}: borrador</span></div>}
    </>
  );
}
