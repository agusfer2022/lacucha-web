import { useEffect, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BarraMovil } from '@/components/layout/BarraMovil';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import * as V from '@/components/views';
import type { ReactNode } from 'react';
import { useRuta } from './ruta';

const vistas: Record<string, () => ReactNode> = {
  '/': () => <V.Inicio />, '/nosotros': () => <V.Nosotros />, '/entrenamiento': () => <V.Entrenamiento />, '/sedes': () => <V.Sedes />,
  '/profes': () => <V.Profes />, '/cuchame': () => <V.Cuchame />, '/eventos': () => <V.Eventos />, '/beneficios': () => <V.Beneficios />, '/contacto': () => <V.Contacto />,
};
function vista(ruta: string) {
  const slug = ruta.split('/')[2];
  const d = slug && V.getDisciplina(slug);
  const s = slug && V.getSede(slug);
  return d ? <V.DisciplinaVista d={d} /> : s ? <V.SedeVista s={s} /> : vistas[ruta]();
}
function App() {
  const ruta = useRuta();
  useLayoutEffect(() => { scrollTo({ top: 0, behavior: 'instant' }); }, [ruta]);
  useEffect(() => { document.documentElement.lang = 'es-AR'; }, []);
  return <><a className="saltar" href="#contenido">Ir al contenido</a><Nav /><main id="contenido" key={ruta}>{vista(ruta)}</main><Footer /><BarraMovil /></>;
}
createRoot(document.getElementById('app')!).render(<App />);
