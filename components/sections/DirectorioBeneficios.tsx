'use client';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { fotos } from '@/data/images';
import type { Beneficio } from '@/data/types';
import { Desliza } from '@/components/media/Desliza';
import { Boton, Enlace, Foto } from '@/components/ui';
import { Dibujo, type NombreDibujo } from '@/components/ui/Dibujo';
import { Search } from '@/components/ui/iconos';
import { buscarBeneficios, grupoDe, grupos, valorDe, viaDe, type Grupo, type Via } from '@/lib/beneficios';
import { urlWhatsApp } from '@/lib/contacto';

/** Anima el cambio de lista donde el navegador lo permite; si no, cambia y listo. */
const conTransicion = (f: () => void) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return f();
  document.startViewTransition(() => flushSync(f));
};
const vias: Record<Via, { titulo: string; texto: string; dibujo: NombreDibujo }> = {
  cupon: { titulo: 'Usá el cupón', texto: 'En tiendas online, al pagar.', dibujo: 'pesa' },
  planificacion: { titulo: 'Mostrá tu planificación', texto: 'En el local o al reservar.', dibujo: 'mensaje' },
  contacto: { titulo: 'Escribiles', texto: 'Contales que entrenás en La Cucha.', dibujo: 'cucha-dedo' },
};
const dibujos: Record<Grupo, NombreDibujo> = { cuerpo: 'bandas', comida: 'salto', estilo: 'cucho-parado', mas: 'cucha-parada' };
const ideas = ['Me duele la espalda', 'Quiero comer mejor', 'Corte de pelo', 'Algo para mi perro', 'Un tatuaje', 'Zapatillas', '2x1'];

function Cupon({ codigo, chico = false }: { codigo: string; chico?: boolean }) {
  const [estado, setEstado] = useState<'' | 'ok' | 'no'>('');
  const copiar = async () => {
    try { await navigator.clipboard.writeText(codigo); setEstado('ok'); } catch { setEstado('no'); }
    setTimeout(() => setEstado(''), 2500);
  };
  return (
    <div className={chico ? 'codigo codigo-chico' : 'codigo'}>
      <strong>{codigo}</strong>
      <button onClick={copiar} aria-label={`Copiar el cupón ${codigo}`}>{estado === 'ok' ? 'Copiado' : 'Copiar'}</button>
      <span className="sr-only" role="status">{estado === 'ok' ? 'Cupón copiado' : estado === 'no' ? 'No se pudo copiar. Seleccioná el texto del cupón.' : ''}</span>
    </div>
  );
}

function Marca({ b }: { b: Beneficio }) {
  const via = viaDe(b), v = valorDe(b);
  const [nombre, ...resto] = b.marca.split(/: | \| /);
  return (
    <li className={`marca marca-${via}`} style={{ viewTransitionName: `marca-${b.id}` }}>
      <p className="valor t-poster">{v.hasta && <small>Hasta</small>}{v.texto}</p>
      <div className="marca-cuerpo">
        {b.logo?.src && <Image src={b.logo.src} alt={b.logo.alt} width={160} height={64} style={{ objectFit: 'contain', objectPosition: 'left', height: 64, width: 'auto' }} />}
        <div><h4 className="t-m">{nombre}</h4><p className="t-chico">{resto.join(', ') || b.categoria}</p></div>
        <p className="marca-beneficio">{b.beneficio}</p>
        {b.comoUsarlo && <p className="t-chico">{b.comoUsarlo}</p>}
        {b.cupon && <Cupon codigo={b.cupon} chico />}
        {b.descripcion && <p className="t-chico">{b.descripcion}</p>}
        <div className="marca-links">
          {b.web && <Enlace href={b.web}>{via === 'cupon' ? 'Ir a la tienda' : 'Web'}</Enlace>}
          {b.whatsapp && <Enlace href={urlWhatsApp(b.whatsapp, '¡Hola! Les escribo por los beneficios de La Cucha.')}>WhatsApp</Enlace>}
          {b.enlace && <Enlace href={b.enlace}>Consultar</Enlace>}
          {b.instagram && <Enlace href={`https://www.instagram.com/${b.instagram}/`}>Instagram</Enlace>}
        </div>
      </div>
    </li>
  );
}

export function DirectorioBeneficios({ lista }: { lista: Beneficio[] }) {
  const [q, setQ] = useState('');
  const [grupo, setGrupo] = useState<Grupo | null>(null);
  const [via, setVia] = useState<Via | null>(null);
  const cuenta = useMemo(() => ({
    via: (v: Via) => lista.filter((b) => viaDe(b) === v).length,
    grupo: (g: Grupo) => lista.filter((b) => grupoDe(b) === g).length,
  }), [lista]);
  // El cupón compartido es el que más se repite. Otra marca puede tener un código propio.
  const veces = (c?: string) => lista.filter((b) => b.cupon === c).length;
  const comun = lista.map((b) => b.cupon).filter((c) => !!c).sort((a, b) => veces(b) - veces(a))[0];
  const cupones = lista.filter((b) => comun && b.cupon === comun);
  const hallados = buscarBeneficios(lista, q);
  const visibles = hallados.filter((b) => (!grupo || grupoDe(b) === grupo) && (!via || viaDe(b) === via));
  const buscando = q.trim() !== '';
  const cambiar = (f: () => void) => conTransicion(f);
  const limpiar = () => cambiar(() => { setQ(''); setGrupo(null); setVia(null); });
  const irAVia = (v: Via) => { cambiar(() => { setQ(''); setGrupo(null); setVia(via === v ? null : v); }); document.getElementById('buscador')?.scrollIntoView(); };
  // Al buscar manda la relevancia. Sin búsqueda, cada grupo va del descuento más alto al más bajo.
  const bloques = buscando ? [{ g: null, items: visibles }]
    : (Object.keys(grupos) as Grupo[]).map((g) => ({ g, items: visibles.filter((b) => grupoDe(b) === g).sort((a, b) => valorDe(b).orden - valorDe(a).orden) })).filter((x) => x.items.length);

  return (
    <div className="beneficios">
      <h2 className="t-xl">Tres maneras de <b><mark className="raya">usarlos.</mark></b></h2>
      <div className="cupon-fila">
        {comun && <div className="cupon pared">
          <div><p className="t-m">El cupón de La Cucha</p><Cupon codigo={comun} /></div>
          <p>Sirve en {new Intl.ListFormat('es').format(cupones.map((b) => b.marca.split(':')[0]))}.</p>
        </div>}
        <Foto img={fotos.estocada} sizes="(min-width: 64rem) 36vw, 100vw" className="cupon-foto" />
      </div>
      <Desliza etiqueta="Maneras de usarlos" ancho="78%"><ul className="vias">
        {(Object.keys(vias) as Via[]).map((v) => (
          <li key={v} className={`via via-${v}`}>
            <button aria-pressed={via === v} onClick={() => irAVia(v)}>
              <Dibujo nombre={vias[v].dibujo} />
              <span className="t-l">{vias[v].titulo}</span><span>{vias[v].texto}</span><span className="via-n">Ver {cuenta.via(v)} marcas</span>
            </button>
          </li>
        ))}
      </ul></Desliza>

      <div id="buscador" className="buscador tinta" role="search">
        <label htmlFor="buscar" className="t-l">¿Qué andás necesitando?</label>
        <div className="buscador-campo"><Search size={28} aria-hidden /><input id="buscar" type="search" autoComplete="off" placeholder="Espalda, helado, 20%…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="ideas" role="group" aria-label="Búsquedas sugeridas">{ideas.map((x) => <button key={x} aria-pressed={q === x} onClick={() => cambiar(() => { setQ(q === x ? '' : x); setGrupo(null); setVia(null); })}>{x}</button>)}</div>
        <div className="filtros" role="group" aria-label="Filtrar por tema">
          <button aria-pressed={!grupo} onClick={() => cambiar(() => setGrupo(null))}>Todos</button>
          {(Object.keys(grupos) as Grupo[]).map((g) => <button key={g} aria-pressed={grupo === g} onClick={() => cambiar(() => setGrupo(grupo === g ? null : g))}>{grupos[g].nombre} <span>{cuenta.grupo(g)}</span></button>)}
        </div>
      </div>

      <div className="resultado">
        <p aria-live="polite" className="t-m">
          {visibles.length === 0 ? 'Todavía no hay un descuento para eso.' : `${visibles.length} ${visibles.length === 1 ? 'descuento' : 'descuentos'}${buscando ? ` para “${q.trim()}”` : ''}${via ? `. ${vias[via].titulo}.` : ''}`}
        </p>
        {(buscando || grupo || via) && <button className="link" onClick={limpiar}>Ver todos</button>}
      </div>

      {visibles.length === 0 ? (
        <div className="sin-descuento">
          <Dibujo nombre="cucha-dedo" />
          <div><h3 className="t-l">{hallados.length ? 'Hay, pero no con esos filtros.' : 'No encontramos nada así.'}</h3>
            <p className="t-lead">{hallados.length ? 'Sacá los filtros y lo ves.' : 'Probá con otra palabra o contanos qué te gustaría que sumemos.'}</p>
            <div className="botones"><button className="btn btn-tinta" onClick={hallados.length ? () => cambiar(() => { setGrupo(null); setVia(null); }) : limpiar}>{hallados.length ? 'Sacar filtros' : 'Ver todos'}</button>{!hallados.length && <Boton href="/contacto?motivo=consulta" tono="linea">Contanos</Boton>}</div></div>
        </div>
      ) : bloques.map(({ g, items }) => (
        <section key={g ?? 'busqueda'} className="bloque">
          {g ? <header><h3 className="t-l">{grupos[g].nombre}</h3><Dibujo nombre={dibujos[g]} /></header> : <h3 className="sr-only">Resultados</h3>}
          <Desliza key={items.map((b) => b.id).join()} etiqueta={g ? grupos[g].nombre : 'Resultados'} ancho="80%"><ul className="marcas">{items.map((b) => <Marca key={b.id} b={b} />)}</ul></Desliza>
        </section>
      ))}
    </div>
  );
}
