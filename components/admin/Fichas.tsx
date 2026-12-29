'use client';
import { useState, type ReactNode } from 'react';
import { Plus } from 'lucide-react';
import type { Beneficio, CategoriaBeneficio, Imagen, Prenda, Profe, Remera, SedeId } from '@/data/types';
import { grupos } from '@/lib/beneficios';
import { numero, plata } from './formato';
import { Acciones, Campo, Elegir, Foco, Listo, Mini, mover, Soltar, Texto, Tilde } from './campos';
import { beneficioListo, linkWeb, numeroWhatsApp, prendaLista, profeListo, usuarioInstagram, type Ocultable } from './datos';
import { nuevoId, type Editor } from './Secciones';

/** Tarjeta que se despliega para editar, con sus botones para ordenar y quitar al lado. */
function Ficha({ id, abierta, abrir, img, mini, titulo, nota, falta, acciones, children }: {
  id: string; abierta?: string; abrir: (f: (a?: string) => string | undefined) => void; img?: Imagen; mini?: boolean; titulo: string; nota?: string; falta?: string; acciones: ReactNode; children: ReactNode;
}) {
  return (
    <div className="pn-fila">
      <details className="pn-caja" open={abierta === id} onToggle={(x) => { const o = x.currentTarget.open; abrir((a) => (o ? id : a === id ? undefined : a)); }}>
        <summary>{mini !== false && <Mini img={img} />}<strong>{titulo}</strong><small>{falta ?? nota}</small></summary>
        {children}
        <div className="pn-fin"><Listo falta={falta} /></div>
      </details>
      {acciones}
    </div>
  );
}
const Mostrar = ({ x, cambiar }: { x: { oculto?: boolean }; cambiar: (n: { oculto?: boolean }) => void }) => <Tilde label="Mostrar en la web" checked={!x.oculto} onChange={(si) => cambiar({ oculto: si ? undefined : true })} />;
const FotoFicha = ({ img, texto, onChange }: { img?: Imagen; texto: string; onChange: (i: Imagen) => void }) => (
  <>
    {img?.src && <><p className="pn-ayuda">Tocá la parte más importante de la foto, así no se corta.</p><Foco img={img} onChange={(foco) => onChange({ ...img, foco })} /></>}
    <Soltar que="foto" texto={img?.src ? 'Cambiar foto' : texto} listo={() => 'Foto cargada.'} onFoto={(src) => onChange({ src, alt: img?.alt ?? '' })} />
  </>
);
const errorInstagram = (t?: string) => (t && !usuarioInstagram(t) ? 'Escribí sólo el usuario, por ejemplo: lacuchateam' : undefined);

/* ───────── Profes ───────── */
const nombresSede: [SedeId, string][] = [['villa-urquiza', 'Villa Urquiza'], ['florida', 'Florida']];
export function Profes({ v, set }: Editor<'profes'>) {
  const [abierta, abrir] = useState<string>();
  const cambiar = (id: string, n: Partial<Ocultable<Profe>>) => set((a) => a.map((p) => (p.id === id ? { ...p, ...n } : p)));
  const quitar = (p: Profe) => set((a) => a.filter((x) => x.id !== p.id), `Quitaste a ${p.apodo || p.nombre || 'un profe sin nombre'}.`);
  const sumar = () => {
    const id = nuevoId();
    set((a) => [{ id, nombre: '', especialidades: [], formacion: [], sedes: [], disciplinas: [], estado: 'verificado' }, ...a], 'Ficha nueva. Completá los datos acá abajo.');
    abrir(id);
  };
  return (
    <>
      <div className="botones"><button className="btn" onClick={sumar}><Plus size={20} aria-hidden />Sumar un profe</button></div>
      {v.map((p, i) => {
        const nombre = p.nombre || 'Profe sin nombre';
        const acciones = <Acciones nombre={nombre} i={i} total={v.length} onMover={(d) => set(mover(v, i, d), `${nombre}: ahora va en el lugar ${i + d + 1}.`)} onBorrar={() => quitar(p)} />;
        if (p.ejemplo) return <div key={p.id} className="pn-fila"><div className="pn-caja"><strong>Ficha de ejemplo: {p.habilidad?.toLowerCase()}</strong><p className="pn-ayuda">Muestra cómo queda una ficha completa. Quitala cuando cargues al equipo.</p></div>{acciones}</div>;
        return (
          <Ficha key={p.id} id={p.id} abierta={abierta} abrir={abrir} img={p.retrato} titulo={p.apodo ? `${p.apodo}, ${nombre}` : nombre} acciones={acciones}
            falta={!profeListo(p) ? 'Falta el nombre.' : undefined}
            nota={p.oculto ? 'Oculto en la web' : p.sedes.map((s) => nombresSede.find(([x]) => x === s)![1]).join(' y ') || 'Falta la sede'}>
            <FotoFicha img={p.retrato} texto="Subir foto" onChange={(retrato) => cambiar(p.id, { retrato })} />
            <div className="pn-dos"><Campo label="Nombre y apellido" value={p.nombre} onChange={(x) => cambiar(p.id, { nombre: x })} /><Campo label="Apodo" value={p.apodo ?? ''} onChange={(x) => cambiar(p.id, { apodo: x || undefined })} /></div>
            <Campo label="Habilidad" value={p.habilidad ?? ''} onChange={(x) => cambiar(p.id, { habilidad: x || undefined })} placeholder="Ej.: verticales" />
            <div role="group" aria-label="Sedes">{nombresSede.map(([s, t]) => <Tilde key={s} label={t} checked={p.sedes.includes(s)} onChange={(si) => cambiar(p.id, { sedes: nombresSede.map(([x]) => x).filter((x) => (x === s ? si : p.sedes.includes(x))) })} />)}</div>
            <Campo label="Horarios" value={p.horarios ?? ''} onChange={(x) => cambiar(p.id, { horarios: x || undefined })} placeholder="Ej.: lunes a viernes, a la mañana" />
            <Campo label="Formación" value={p.formacion.join(', ')} onChange={(x) => cambiar(p.id, { formacion: x ? x.split(', ') : [] })} ayuda="Títulos o cursos, separados con comas." />
            <Campo label="Instagram" value={p.instagram ?? ''} onChange={(x) => cambiar(p.id, { instagram: x || undefined })} placeholder="usuario" error={errorInstagram(p.instagram)} autoCapitalize="none" />
            <Texto label="Frase" filas={2} value={p.filosofia ?? ''} onChange={(x) => cambiar(p.id, { filosofia: x || undefined })} ayuda="Opcional." />
            <Mostrar x={p} cambiar={(n) => cambiar(p.id, n)} />
          </Ficha>
        );
      })}
    </>
  );
}

/* ───────── Beneficios ───────── */
const rubros = Object.values(grupos).flatMap((g) => g.rubros).sort((a, b) => a.localeCompare(b)).map((r) => [r, r] as const);
const plano = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const hoy = () => new Date().toISOString().slice(0, 10);
export function Beneficios({ v, set }: Editor<'beneficios'>) {
  const [abierta, abrir] = useState<string>();
  const [q, setQ] = useState('');
  const cambiar = (id: string, n: Partial<Ocultable<Beneficio>>) => set((a) => a.map((b) => (b.id === id ? { ...b, ...n } : b)));
  const sumar = () => {
    const id = nuevoId();
    setQ('');
    set((a) => [{ id, marca: '', categoria: 'Accesorios', beneficio: '', estado: 'verificado' }, ...a], 'Marca nueva. Completá los datos acá abajo.');
    abrir(id);
  };
  const lista = v.filter((b) => b.id === abierta || plano(`${b.marca} ${b.categoria} ${b.beneficio}`).includes(plano(q.trim())));
  return (
    <>
      <div className="botones"><button className="btn" onClick={sumar}><Plus size={20} aria-hidden />Sumar una marca</button></div>
      <Campo label="Buscar" type="search" value={q} onChange={setQ} placeholder="Marca, rubro o descuento" />
      <p className="pn-ayuda" role="status">{lista.length === 1 ? '1 marca' : `${lista.length} marcas`}</p>
      {lista.map((b) => {
        const nombre = b.marca || 'Marca sin nombre', vencido = !!b.vence && b.vence < hoy();
        return (
          <Ficha key={b.id} id={b.id} abierta={abierta} abrir={abrir} mini={false} titulo={nombre} acciones={<Acciones nombre={nombre} onBorrar={() => set((a) => a.filter((x) => x.id !== b.id), `Quitaste ${nombre}.`)} />}
            falta={!b.marca.trim() ? 'Falta la marca.' : !beneficioListo(b) ? 'Falta el descuento.' : undefined}
            nota={b.oculto ? 'Oculto en la web' : vencido ? 'Venció: ya no se ve en la web' : b.beneficio}>
            <Campo label="Marca o profesional" value={b.marca} onChange={(marca) => cambiar(b.id, { marca })} />
            <Texto label="Descuento" filas={2} value={b.beneficio} onChange={(beneficio) => cambiar(b.id, { beneficio })} ayuda="Con las condiciones acordadas. El porcentaje o el 2x1 sale en grande solo." />
            <Elegir label="Rubro" value={b.categoria} onChange={(c) => cambiar(b.id, { categoria: c as CategoriaBeneficio })} opciones={rubros} />
            <Texto label="Cómo se usa" filas={2} value={b.comoUsarlo ?? ''} onChange={(x) => cambiar(b.id, { comoUsarlo: x || undefined })} ayuda="Ej.: mostrando la planificación." />
            <div className="pn-dos"><Campo label="Cupón" value={b.cupon ?? ''} onChange={(x) => cambiar(b.id, { cupon: x.toUpperCase() || undefined })} autoCapitalize="characters" /><Campo label="Vence" type="date" value={b.vence ?? ''} onChange={(x) => cambiar(b.id, { vence: x || undefined })} ayuda="Ese día es el último en la web." /></div>
            <Texto label="Qué ofrece" filas={3} value={b.descripcion ?? ''} onChange={(x) => cambiar(b.id, { descripcion: x || undefined })} ayuda="Opcional." />
            <Campo label="Web" type="url" value={b.web ?? ''} onChange={(x) => cambiar(b.id, { web: x || undefined })} error={b.web && !linkWeb(b.web) ? 'Ese link no parece completo.' : undefined} />
            <div className="pn-dos"><Campo label="Instagram" value={b.instagram ?? ''} onChange={(x) => cambiar(b.id, { instagram: x || undefined })} placeholder="usuario" error={errorInstagram(b.instagram)} autoCapitalize="none" /><Campo label="WhatsApp" type="tel" value={b.whatsapp ?? ''} onChange={(x) => cambiar(b.id, { whatsapp: x || undefined })} placeholder="11 2345 6789" error={b.whatsapp && !numeroWhatsApp(b.whatsapp) ? 'Escribilo con la característica, sin 0 ni 15.' : undefined} /></div>
            {b.enlace !== undefined && <Campo label="Otro link para consultar" type="url" value={b.enlace} onChange={(enlace) => cambiar(b.id, { enlace })} error={b.enlace && !linkWeb(b.enlace) ? 'Ese link no parece completo.' : undefined} />}
            <Mostrar x={b} cambiar={(n) => cambiar(b.id, n)} />
          </Ficha>
        );
      })}
    </>
  );
}

/* ───────── Tienda ───────── */
export function Tienda({ v, set }: Editor<'tienda'>) {
  const [abierta, abrir] = useState<string>();
  const prenda = (id: string, n: Partial<Ocultable<Prenda>>) => set((a) => ({ ...a, prendas: a.prendas.map((p) => (p.id === id ? { ...p, ...n } : p)) }));
  const remera = (id: string, n: Partial<Remera>) => set((a) => ({ ...a, remeras: a.remeras.map((r) => (r.id === id ? { ...r, ...n } : r)) }));
  const sumarPrenda = () => { const id = nuevoId(); set((a) => ({ ...a, prendas: [{ id, nombre: '', bajada: '' }, ...a.prendas] }), 'Prenda nueva. Completá los datos acá abajo.'); abrir(id); };
  return (
    <>
      <div className="botones"><button className="btn" onClick={sumarPrenda}><Plus size={20} aria-hidden />Sumar una prenda</button></div>
      {v.prendas.map((p, i) => {
        const nombre = p.nombre || 'Prenda sin nombre';
        return (
          <Ficha key={p.id} id={p.id} abierta={abierta} abrir={abrir} img={p.foto?.src ? p.foto : p.zona && { src: `/tienda/tela-${p.id}-negra.webp`, alt: '' }} titulo={nombre}
            falta={!p.nombre.trim() ? 'Falta el nombre.' : !prendaLista(p) ? 'Falta la foto.' : undefined}
            nota={p.oculto ? 'Oculta en la web' : p.precio ? `$${plata(p.precio)}` : 'Sin precio: se consulta'}
            acciones={<Acciones nombre={nombre} i={i} total={v.prendas.length} onMover={(d) => set({ ...v, prendas: mover(v.prendas, i, d) }, `${nombre}: ahora va en el lugar ${i + d + 1}.`)} onBorrar={() => set((a) => ({ ...a, prendas: a.prendas.filter((x) => x.id !== p.id) }), `Quitaste ${nombre}.`)} />}>
            <FotoFicha img={p.foto} texto="Subir foto real" onChange={(foto) => prenda(p.id, { foto })} />
            {p.zona && (p.foto?.src ? <button type="button" className="link" onClick={() => prenda(p.id, { foto: undefined })}>Volver al mockup</button> : <p className="pn-ayuda">Hoy cuelga un mockup con efecto de tela. Con una foto real, pasa al catálogo y se deja de elegir el color.</p>)}
            <div className="pn-dos"><Campo label="Nombre" value={p.nombre} onChange={(x) => prenda(p.id, { nombre: x })} /><Campo label="Precio" className="pn-plata" inputMode="numeric" value={plata(p.precio ?? 0)} onChange={(x) => prenda(p.id, { precio: numero(x) || undefined })} ayuda="Opcional." /></div>
            <Campo label="Descripción corta" value={p.bajada} onChange={(bajada) => prenda(p.id, { bajada })} />
            <Mostrar x={p} cambiar={(n) => prenda(p.id, n)} />
          </Ficha>
        );
      })}
      <h2 className="t-m">Remeras de otros años</h2>
      <Soltar que="foto" varios className="grande" texto="Elegí fotos o arrastralas acá" listo={(n) => (n === 1 ? 'Remera agregada.' : `${n} remeras agregadas.`)} onFoto={(src) => set((a) => {
        // Primero ocupa los lugares reservados.
        const libre = a.remeras.find((r) => !r.imagen.src);
        const imagen = { src, alt: 'Remera de La Cucha' };
        return { ...a, remeras: libre ? a.remeras.map((r) => (r === libre ? { ...r, imagen } : r)) : [...a.remeras, { id: nuevoId() + a.remeras.length, imagen }] };
      })} />
      {v.remeras.some((r) => !r.imagen.src) && <p className="pn-ayuda">Hay {v.remeras.filter((r) => !r.imagen.src).length} lugares con una silueta, a la espera de fotos.</p>}
      <ul className="pn-fotos">{v.remeras.map((r, i) => (
        <li key={r.id} className="pn-caja"><Mini img={r.imagen} />
          <Campo label="Año" inputMode="numeric" maxLength={4} value={r.anio ? String(r.anio) : ''} onChange={(x) => remera(r.id, { anio: numero(x) || undefined })} />
          <Campo label="Nombre" value={r.nombre ?? ''} onChange={(x) => remera(r.id, { nombre: x || undefined })} />
          <Acciones nombre={r.nombre || `remera ${i + 1}`} onBorrar={() => set((a) => ({ ...a, remeras: a.remeras.filter((x) => x.id !== r.id) }), `Quitaste ${r.nombre || 'la remera'}.`)} /></li>
      ))}</ul>
    </>
  );
}
