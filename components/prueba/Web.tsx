'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Cabecera } from '@/components/ui';
import { leerPrecios, type Precios } from './base';

const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`;
/** La tabla de Planes, con los precios leídos de la base cada vez que se abre. */
export function Web() {
  const [precios, setPrecios] = useState<Precios>();
  const [error, setError] = useState(false);
  useEffect(() => {
    const leer = () => leerPrecios().then((p) => { setPrecios(p.valor); setError(false); }, () => setError(true));
    leer();
    // Al volver a esta pestaña se ve lo último, sin recargar.
    const f = () => { if (!document.hidden) leer(); };
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  }, []);
  return (
    <><Cabecera dibujo="barra" titulo="Planes, versión de prueba" bajada="Estos precios vienen de la base de datos y son sólo para probar. Los de la web no cambian." />
    <section className="papel sec"><div className="caja">
      {precios ? (
        <>
          <table className="valores-plan">
            <caption className="sr-only">Valores mensuales según las veces por semana</caption>
            <thead><tr><th scope="col">Por semana</th><th scope="col">En efectivo</th><th scope="col">Precio de lista</th></tr></thead>
            <tbody>{precios.filas.map((p) => <tr key={p.dias}><th scope="row"><b>{p.dias}</b> veces</th><td>{pesos(p.efectivo)}</td><td>{pesos(p.lista)}</td></tr>)}</tbody>
          </table>
          <div className="valores-pie"><p>Valores vigentes desde {precios.vigencia}.</p><Link className="link" href="/prueba/panel">Ir al panel de prueba</Link></div>
        </>
      ) : <p role="status">{error ? 'No pudimos traer los precios. Revisá la conexión y volvé a cargar la página.' : 'Buscando los precios…'}</p>}
    </div></section></>
  );
}
