'use client';
import Image from 'next/image';
import { useState } from 'react';
import { colores } from '@/data/merch';
import type { ColorId, Prenda } from '@/data/types';
import { Desliza } from '@/components/media/Desliza';
import { Boton, Foto } from '@/components/ui';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

const paleta = Object.keys(colores) as ColorId[];
const nombrar = (p: Prenda, c: ColorId) => `${p.nombre.toLowerCase()} ${colores[c].nombre[p.genero ?? 'm']}`;
const consultar = (que: string) => canal(getSedes()[0], `¡Hola! Quiero consultar por ${que} de La Cucha.`).url;

export const ImagenPrenda = ({ prenda, color, alt = '' }: { prenda: string; color: ColorId; alt?: string }) => (
  <span className="prenda-img" data-prenda={prenda}><Image key={color} src={`${process.env.NEXT_PUBLIC_BASE ?? ''}/tienda/${prenda}-${color}.webp`} alt={alt} fill sizes="(min-width: 64rem) 33vw, 80vw" /></span>
);

function Colores({ prenda, color, elegir }: { prenda: Prenda; color: ColorId; elegir: (c: ColorId) => void }) {
  return (
    <div className="colores" role="group" aria-label={`Color: ${prenda.nombre.toLowerCase()}`}>
      {paleta.map((c) => <button key={c} aria-pressed={c === color} aria-label={colores[c].nombre[prenda.genero ?? 'm']} onClick={() => elegir(c)}><i style={{ background: colores[c].muestra }} /></button>)}
    </div>
  );
}

type Zona = NonNullable<Prenda['zona']>;
const todas = [['arriba', 'Arriba'], ['abajo', 'Abajo'], ['pies', 'Pies']] as const;

/** Elegís una prenda por parte del cuerpo y se arma sobre la mesa. El mensaje de consulta sale escrito. */
export function ArmadorConjunto({ prendas }: { prendas: Prenda[] }) {
  const [elegidas, setSel] = useState<Record<Zona, { id: string; color: ColorId } | null>>({
    arriba: { id: 'buzo', color: 'naranja' }, abajo: { id: 'short', color: 'negro' }, pies: { id: 'medias', color: 'crudo' },
  });
  // Si una prenda se quita del catálogo, deja de estar puesta.
  const partes = todas.filter(([z]) => prendas.some((p) => p.zona === z));
  const sel = Object.fromEntries(todas.map(([z]) => [z, prendas.some((p) => p.id === elegidas[z]?.id) ? elegidas[z] : null])) as typeof elegidas;
  const puestas = partes.flatMap(([z]) => { const s = sel[z]; return s ? [{ ...s, zona: z, p: prendas.find((x) => x.id === s.id)! }] : []; });
  const lista = new Intl.ListFormat('es', { type: 'conjunction' }).format(puestas.map((x) => nombrar(x.p, x.color)));
  const sorpresa = () => {
    const azar = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
    setSel(Object.fromEntries(partes.map(([z]) => [z, { id: azar(prendas.filter((p) => p.zona === z)).id, color: azar(paleta) }])) as typeof sel);
  };
  return (
    <div className="conjunto">
      <div className="conjunto-mesa" role="img" aria-label={lista ? `Conjunto: ${lista}` : 'Conjunto vacío'}>
        {puestas.map((x) => <span key={`${x.zona}-${x.id}-${x.color}`} className={`puesta puesta-${x.zona}`}><ImagenPrenda prenda={x.id} color={x.color} /></span>)}
      </div>
      <div className="conjunto-opciones">
        <h2 className="t-xl">Armá tu <b>conjunto.</b></h2>
        {partes.map(([z, titulo]) => {
          const s = sel[z];
          return (
            <fieldset key={z}>
              <legend className="t-m">{titulo}</legend>
              <div className="filtros">
                {prendas.filter((p) => p.zona === z).map((p) => <button key={p.id} aria-pressed={s?.id === p.id} onClick={() => setSel({ ...sel, [z]: { id: p.id, color: s?.color ?? 'negro' } })}>{p.nombre}</button>)}
                <button aria-pressed={!s} onClick={() => setSel({ ...sel, [z]: null })}>Nada</button>
              </div>
              {s && <Colores prenda={prendas.find((p) => p.id === s.id)!} color={s.color} elegir={(color) => setSel({ ...sel, [z]: { ...s, color } })} />}
            </fieldset>
          );
        })}
        <p className="t-lead" aria-live="polite">{lista ? <>Elegiste {lista}.</> : 'Elegí al menos una prenda. Descalzo se entrena, desnudo no.'}</p>
        <div className="botones">
          {lista && <Boton href={consultar(`este conjunto: ${lista},`)}>Consultá por este conjunto</Boton>}
          <button className="btn btn-linea" onClick={sorpresa}>Sorprendeme</button>
        </div>
      </div>
    </div>
  );
}

export function CatalogoPrendas({ prendas }: { prendas: Prenda[] }) {
  return <Desliza etiqueta="Prendas" ancho="78%"><ul className="catalogo">{prendas.map((p, i) => <FichaPrenda key={p.id} p={p} inicial={paleta[i % paleta.length]} />)}</ul></Desliza>;
}

function FichaPrenda({ p, inicial }: { p: Prenda; inicial: ColorId }) {
  const [color, setColor] = useState(inicial);
  return (
    <li className="prenda">
      {p.foto?.src ? <div className="prenda-foto prenda-real"><Foto img={p.foto} sizes="(min-width: 64rem) 33vw, 80vw" /></div>
        : <div className="prenda-foto" data-color={color}><ImagenPrenda prenda={p.id} color={color} alt={`${p.nombre} de La Cucha, diseño ilustrativo, color ${color}`} /></div>}
      <div className="prenda-datos"><h3 className="t-l">{p.nombre}</h3>{p.foto?.src ? null : <Colores prenda={p} color={color} elegir={setColor} />}</div>
      <p>{p.bajada}</p>
      {!!p.precio && <p className="t-m">${p.precio.toLocaleString('es-AR')}</p>}
      {p.foto?.src ? <a className="link" href={consultar(`lo de la tienda (${p.nombre.toLowerCase()})`)} target="_blank" rel="noopener">Consultá por {p.nombre.toLowerCase()}</a>
        : <a className="link" href={consultar(`${p.genero === 'm' ? 'el' : p.genero === 'f' ? 'la' : 'las'} ${nombrar(p, color)}`)} target="_blank" rel="noopener">Consultá por {p.genero === 'm' ? 'este' : p.genero === 'f' ? 'esta' : 'estas'} {p.nombre.toLowerCase()}</a>}
    </li>
  );
}
