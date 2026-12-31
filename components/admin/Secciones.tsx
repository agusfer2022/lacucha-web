'use client';
import { useRef, useState } from 'react';
import { Check, Lock, Plus, X } from 'lucide-react';
import type { Evento, SedeId, TipoEvento } from '@/data/types';
import { numero, plata } from './formato';
import { linkMal } from './cambios';
import { Acciones, Caja, Campo, Elegir, Foco, Listo, Mini, mover, Soltar, Texto, Tilde, useAvisos } from './campos';
import { codigoInstagram, codigoYouTube, eventoListo, fotoOriginal, tituloYouTube, type Clave, type Contenido, type Pendiente, type Usuario } from './datos';

export interface Editor<K extends Clave> { v: Contenido[K]; set: (v: Contenido[K] | ((actual: Contenido[K]) => Contenido[K]), deshacer?: string) => void }
export const nuevoId = () => Date.now().toString(36);

/* ───────── Precios ───────── */
export function Precios({ v, set }: Editor<'precios'>) {
  const poner = (i: number, k: 'efectivo' | 'lista', t: string) => set({ ...v, filas: v.filas.map((f, j) => (j === i ? { ...f, [k]: numero(t) } : f)) });
  const [suba, setSuba] = useState('');
  const pct = Number(suba.replace(',', '.'));
  const aplicarSuba = () => {
    const r = (n: number) => Math.round((n * (1 + pct / 100)) / 1000) * 1000;
    set({ ...v, filas: v.filas.map((f) => ({ ...f, efectivo: r(f.efectivo), lista: r(f.lista) })) }, pct > 0 ? `Todos los precios subieron un ${suba}%.` : `Todos los precios bajaron un ${suba.replace('-', '')}%.`);
    setSuba('');
  };
  return (
    <>
      <Campo label="Valores vigentes desde" value={v.vigencia} onChange={(vigencia) => set({ ...v, vigencia })} placeholder="Ej.: enero de 2027" />
      {v.filas.map((f, i) => (
        <Caja key={f.dias} titulo={`${f.dias} veces por semana`}>
          <div className="pn-dos">
            <Campo label="En efectivo" inputMode="numeric" value={plata(f.efectivo)} onChange={(t) => poner(i, 'efectivo', t)} pesos error={!f.efectivo ? 'Falta el precio.' : undefined} />
            <Campo label="Precio de lista" inputMode="numeric" value={plata(f.lista)} onChange={(t) => poner(i, 'lista', t)} pesos error={!f.lista ? 'Falta el precio.' : f.lista < f.efectivo ? 'Quedó más bajo que en efectivo.' : undefined} />
          </div>
        </Caja>
      ))}
      <div className="pn-caja pn-linea">
        <Campo label="Aumentar todos los precios" inputMode="decimal" value={suba} onChange={(t) => setSuba(t.replace(/[^\d,.-]/g, ''))} placeholder="Ej.: 10" ayuda="Escribí el porcentaje. Se redondea a mil pesos." />
        <button type="button" className="btn btn-linea" disabled={!pct} onClick={aplicarSuba}>Aplicar</button>
      </div>
    </>
  );
}

/* ───────── Horarios ───────── */
export function Horarios({ v, set }: Editor<'sedes'>) {
  return ([['villa-urquiza', 'Villa Urquiza'], ['florida', 'Florida']] as [SedeId, string][]).map(([id, nombre]) => {
    const s = v[id];
    const poner = (n: Partial<typeof s>) => set({ ...v, [id]: { ...s, ...n } });
    return (
      <Caja key={id} titulo={nombre}>
        {s.turnos.map((t, i) => {
          const turno = (n: Partial<typeof t>) => poner({ turnos: s.turnos.map((x, j) => (j === i ? { ...x, ...n } : x)) });
          return (
            <div key={t.dias} className="pn-turno">
              <Tilde label={t.dias} checked={t.abierto} onChange={(abierto) => turno({ abierto })} />
              {t.abierto ? <span className="pn-horas"><input type="time" aria-label={`${t.dias}, abre`} value={t.abre} onChange={(e) => turno({ abre: e.target.value })} /> a <input type="time" aria-label={`${t.dias}, cierra`} value={t.cierra} onChange={(e) => turno({ cierra: e.target.value })} aria-invalid={t.cierra <= t.abre || undefined} /></span> : <span className="pn-ayuda">Cerrado</span>}
              {t.abierto && t.cierra <= t.abre && <p className="pn-error">El cierre tiene que ser después de la apertura.</p>}
            </div>
          );
        })}
        <Texto label="Presentación de la sede" value={s.intro} onChange={(intro) => poner({ intro })} />
      </Caja>
    );
  });
}

/* ───────── Eventos ───────── */
const tipos: TipoEvento[] = ['Workshop', 'Clínica', 'Clase especial', 'Encuentro', 'Evento'];
export function Eventos({ v, set }: Editor<'eventos'>) {
  const [abierto, setAbierto] = useState<string>();
  const cambiar = (id: string, n: Partial<Evento>) => set((a) => ({ ...a, lista: a.lista.map((e) => (e.id === id ? { ...e, ...n } : e)) }));
  const agregar = (ejemplo: boolean) => {
    const id = nuevoId();
    const en2 = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
    set({ ...v, lista: [{ id, tipo: 'Workshop', titulo: ejemplo ? 'Evento de ejemplo' : '', fecha: `${en2}T10:00:00-03:00`, sede: 'villa-urquiza', descripcion: ejemplo ? 'Acá va de qué se trata, para quién es y qué hay que traer.' : '', cupos: 'disponibles', estado: 'verificado' }, ...v.lista] }, ejemplo ? 'Evento de ejemplo agregado.' : 'Evento nuevo. Completá los datos acá abajo.');
    setAbierto(id);
  };
  return (
    <>
      <div className="botones"><button type="button" className="btn" onClick={() => agregar(false)}><Plus size={20} aria-hidden />Nuevo evento</button><button type="button" className="btn btn-linea" onClick={() => agregar(true)}>Cargar uno de ejemplo</button></div>
      {!v.lista.length && <p className="pn-vacio">Todavía no hay eventos. Mientras tanto, la web dice “La próxima se está armando”.</p>}
      {v.lista.map((e) => {
        const [dia, hora] = [e.fecha.slice(0, 10), e.fecha.slice(11, 16)];
        const paso = Date.parse(e.fecha) < Date.now();
        return (
          <details key={e.id} className="pn-caja" open={abierto === e.id} onToggle={(x) => { const o = x.currentTarget.open; setAbierto((a) => (o ? e.id : a === e.id ? undefined : a)); }}>
            <summary><strong>{e.titulo || 'Sin título'}</strong><small>{!eventoListo(e) ? 'Falta el título para que se vea' : paso ? 'Ya pasó' : `${dia.split('-').reverse().join('/')}, ${hora}`}</small></summary>
            <Campo label="Título" value={e.titulo} onChange={(titulo) => cambiar(e.id, { titulo })} ayuda={!e.titulo.trim() ? 'Hasta que tenga título, no se ve en la web.' : undefined} />
            <div className="pn-dos">
              <Campo label="Día" type="date" value={dia} onChange={(d) => cambiar(e.id, { fecha: `${d}T${hora || '10:00'}:00-03:00` })} ayuda={paso ? 'Esa fecha ya pasó: va al archivo.' : undefined} />
              <Campo label="Hora" type="time" value={hora} onChange={(h) => cambiar(e.id, { fecha: `${dia}T${h || '10:00'}:00-03:00` })} />
              <Elegir label="Tipo" value={e.tipo} onChange={(t) => cambiar(e.id, { tipo: t as TipoEvento })} opciones={tipos.map((t) => [t, t])} />
              <Elegir label="Sede" value={e.sede ?? ''} onChange={(s) => cambiar(e.id, { sede: s as SedeId })} opciones={[['villa-urquiza', 'Villa Urquiza'], ['florida', 'Florida']]} />
            </div>
            <Campo label="A cargo de" value={e.aCargoDe ?? ''} onChange={(aCargoDe) => cambiar(e.id, { aCargoDe })} ayuda="Opcional." />
            <Texto label="De qué se trata" value={e.descripcion} onChange={(descripcion) => cambiar(e.id, { descripcion })} />
            <Campo label="Link para anotarse" type="url" value={e.inscripcion ?? ''} onChange={(l) => cambiar(e.id, { inscripcion: l || undefined })} placeholder="https://" error={linkMal(e.inscripcion) ? 'El link tiene que empezar con https://' : undefined} />
            <Elegir label="Lugares" value={e.cupos} onChange={(c) => cambiar(e.id, { cupos: c as Evento['cupos'] })} opciones={[['disponibles', 'Hay lugar'], ['ultimos', 'Últimos lugares'], ['agotados', 'Agotado']]} />
            <div className="pn-fin"><Listo falta={!eventoListo(e) ? 'Falta el título.' : undefined} /><Acciones texto nombre={e.titulo || 'el evento'} onBorrar={() => set({ ...v, lista: v.lista.filter((x) => x.id !== e.id) }, `Quitaste ${e.titulo ? `“${e.titulo}”` : 'el evento'}.`)} /></div>
          </details>
        );
      })}
    </>
  );
}

/* ───────── Página de links ───────── */
export function BotonesLinks({ v, set }: Editor<'links'>) {
  return (
    <>
      <Campo label="Frase de arriba" value={v.intro} onChange={(intro) => set({ ...v, intro })} ayuda="Va debajo del logo." />
      {v.botones.map((b, i) => {
        const poner = (n: Partial<typeof b>) => set({ ...v, botones: v.botones.map((x, j) => (j === i ? { ...x, ...n } : x)) });
        return (
          <Caja key={b.id} titulo={['Botón principal', 'Segundo botón', 'Tercer botón'][i]}>
            <Tilde label="Mostrar este botón" checked={!b.oculto} onChange={(si) => poner({ oculto: !si })} />
            {!b.oculto && <>
              <Campo label="Texto" value={b.texto} onChange={(texto) => poner({ texto })} error={!b.texto.trim() ? 'Falta el texto.' : undefined} />
              {b.id === 'turnos' && <Campo label="Texto chico" value={b.nota ?? ''} onChange={(nota) => poner({ nota })} />}
              <Campo label="Link que abre" type="url" value={b.url} onChange={(url) => poner({ url: url.trim() })} placeholder="https://" error={!b.url || linkMal(b.url) ? 'El link tiene que empezar con https://' : undefined} />
              {b.id !== 'turnos' && <Tilde label="Etiqueta “Nuevo”" checked={b.nuevo} onChange={(nuevo) => poner({ nuevo })} />}
            </>}
          </Caja>
        );
      })}
      <p className="pn-ayuda">Las direcciones, el último capítulo de Cuchame y las redes se toman solos del sitio web.</p>
    </>
  );
}

/* ───────── Portada ───────── */
export function Frases({ v, set, fotos, irAFotos }: Editor<'portada'> & { fotos: Contenido['fotos']; irAFotos: () => void }) {
  return (
    <>
      {v.map((t, i) => {
        const largo = Math.max(...t.split('\n').map((l) => l.length));
        return (
          <div key={i} className="pn-caja pn-frase">
            <Mini img={fotos[['hero', 'emblema', 'ronda', 'dominadas', 'muralPerro'][i]]} />
            {i === 0
              ? <div><strong>Se mejora o se mejora</strong><p className="pn-ayuda"><Lock size={15} aria-hidden /> Es el lema: queda fijo.</p></div>
              : <Texto label={`Frase ${i + 1}`} value={t} onChange={(n) => set(v.map((x, j) => (j === i ? n.split('\n').slice(0, 4).join('\n') : x)))} ayuda={largo > 18 ? 'Hay un renglón largo: la letra se va a ver más chica.' : 'Hasta cuatro renglones cortos.'} />}
          </div>
        );
      })}
      <button type="button" className="link" onClick={irAFotos}>Cambiar las fotos de portada</button>
    </>
  );
}

/* ───────── Fotos ───────── */
const grupos: [string, string, string][] = [
  // nombre, página, primera foto del grupo
  ['Portada', '/', 'hero'], ['Inicio', '/', 'bandas'], ['Nosotros', '/nosotros', 'bulgaraKettlebell'], ['Entrenamiento', '/entrenamiento', 'acondicionamiento'], ['Sedes', '/sedes', 'fachada'],
];
export function Fotos({ v, set, irA }: Editor<'fotos'> & { irA: (p: string) => void }) {
  const claves = Object.keys(v).filter((k) => k !== 'estocada');
  const [g, setG] = useState(0);
  const [k, setK] = useState<string>();
  const dialogo = useRef<HTMLDialogElement>(null);
  const cortes = [...grupos.map(([, , c]) => claves.indexOf(c)), claves.length];
  const poner = (c: string, n: object) => set((a) => ({ ...a, [c]: { ...a[c], ...n } }));
  const cambiada = (c: string) => JSON.stringify(v[c]) !== JSON.stringify(fotoOriginal(c));
  return (
    <>
      <div className="pn-pestanas" role="group" aria-label="Página">{grupos.map(([n, p], i) => <button type="button" key={n} aria-pressed={g === i} onClick={() => { setG(i); irA(p); }}>{n}</button>)}</div>
      <ul className="pn-fotos">
        {claves.slice(cortes[g], cortes[g + 1]).map((c) => (
          <li key={c}>
            <Soltar que="foto" texto="Cambiar" onFoto={(src) => poner(c, { src, foco: '50% 50%' })}>
              <button type="button" className="pn-abrir" onClick={() => { setK(c); dialogo.current?.showModal(); }} aria-label={`Editar: ${v[c].alt}`}><Mini img={v[c]} />{cambiada(c) && <b>Cambiada</b>}</button>
            </Soltar>
          </li>
        ))}
      </ul>
      <dialog ref={dialogo} className="pn-dialogo" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} aria-labelledby="pn-foto">
        {k && <div>
          <header><h2 id="pn-foto" className="t-m">Editar foto</h2><button type="button" onClick={() => dialogo.current?.close()} aria-label="Cerrar"><X size={24} aria-hidden /></button></header>
          <p className="pn-ayuda">Tocá la parte más importante, por ejemplo la cara. Así no se corta en ninguna pantalla.</p>
          <Foco img={v[k]} onChange={(foco) => poner(k, { foco })} />
          <Soltar que="foto" texto="Cambiar foto" onFoto={(src) => poner(k, { src, foco: '50% 50%' })} />
          <Campo label="Qué se ve en la foto" value={v[k].alt} onChange={(alt) => poner(k, { alt })} ayuda="Lo leen Google y las personas que no ven la imagen." />
          <div className="botones"><button type="button" className="btn" onClick={() => dialogo.current?.close()}>Listo</button>{cambiada(k) && <button type="button" className="btn btn-linea" onClick={() => { set({ ...v, [k]: fotoOriginal(k) }, 'Volvió la foto original.'); dialogo.current?.close(); }}>Volver a la original</button>}</div>
        </div>}
      </dialog>
    </>
  );
}

/* ───────── Cuchame ───────── */
export function Cuchame({ v, set }: Editor<'episodios'>) {
  const [link, setLink] = useState('');
  const [aviso, setAviso] = useState<{ t: string; error?: boolean }>();
  const [abierto, setAbierto] = useState<string>();
  const orden = [...v].sort((a, b) => (b.numero ?? 0) - (a.numero ?? 0));
  const cambiar = (id: string, n: object) => set((a) => a.map((e) => (e.id === id ? { ...e, ...n } : e)));
  const agregar = async (l: string) => {
    const id = codigoYouTube(l);
    if (!id) return setAviso({ t: 'Ese link no es de un video de YouTube. Copialo desde el botón Compartir del video.', error: true });
    if (v.some((e) => e.youtubeId === id)) return setAviso({ t: 'Ese capítulo ya está cargado.', error: true });
    setAviso({ t: 'Buscando el capítulo…' });
    const titulo = await tituloYouTube(id);
    const n = Math.max(-1, ...v.map((e) => e.numero ?? 0)) + 1;
    set((a) => [{ id: `cuchame-${id}`, numero: n, titulo: titulo ?? '', invitado: '', temas: [], youtubeId: id, miniatura: { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: '' }, estado: 'verificado' }, ...a], `Capítulo #${n} agregado.`);
    setAbierto(`cuchame-${id}`); setLink('');
    setAviso({ t: titulo ? 'Trajimos la portada y el título. Falta escribir quién vino.' : 'Trajimos la portada. Falta escribir quién vino y el tema.' });
  };
  return (
    <>
      <form className="pn-caja pn-linea" noValidate onSubmit={(e) => { e.preventDefault(); agregar(link); }}>
        <Campo label="Agregar un capítulo" type="url" value={link} onChange={setLink} placeholder="Pegá el link de YouTube" /><button className="btn" disabled={!link}>Agregar</button>
        <p role="status" className={aviso?.error ? 'pn-error' : 'pn-ayuda'}>{aviso?.t ?? 'La portada se completa sola.'}</p>
      </form>
      {orden.map((e) => (
        <details key={e.id} className="pn-caja" open={abierto === e.id} onToggle={(x) => { const o = x.currentTarget.open; setAbierto((a) => (o ? e.id : a === e.id ? undefined : a)); }}>
          <summary><Mini img={e.miniatura} className="ancha" /><strong>#{e.numero} {e.invitado || 'Sin nombre'}</strong><small>{e.titulo}</small></summary>
          <Campo label="Quién vino" value={e.invitado ?? ''} onChange={(invitado) => cambiar(e.id, { invitado })} />
          <Campo label="Tema" value={e.titulo} onChange={(titulo) => cambiar(e.id, { titulo })} />
          <Texto label="Frase destacada" filas={2} value={e.frase ?? ''} onChange={(frase) => cambiar(e.id, { frase: frase || undefined })} ayuda="Opcional." />
          <Soltar que="foto" texto="Cambiar portada" listo={() => 'Portada cambiada.'} onFoto={(src) => cambiar(e.id, { miniatura: { src, alt: '' } })} />
          <div className="pn-fin"><Listo /><Acciones texto nombre={`el capítulo #${e.numero}`} onBorrar={() => set(v.filter((x) => x.id !== e.id), `Quitaste el capítulo #${e.numero}.`)} /></div>
        </details>
      ))}
    </>
  );
}

/* ───────── Reels ───────── */
export function Reels({ v, set }: Editor<'reels'>) {
  const [link, setLink] = useState('');
  const [aviso, setAviso] = useState<{ t: string; error?: boolean }>();
  const [abierto, setAbierto] = useState<string>();
  const cambiar = (id: string, n: object) => set((a) => a.map((e) => (e.id === id ? { ...e, ...n } : e)));
  const sumar = (n: object, aviso?: string) => { const id = nuevoId(); set((a) => [{ id, titulo: '', categoria: 'Tutoriales', plataforma: 'instagram', url: 'https://www.instagram.com/lacuchateam/reels/', estado: 'verificado', ...n }, ...a], aviso); setAbierto(id); };
  const conLink = () => {
    const c = codigoInstagram(link);
    if (!c) return setAviso({ t: codigoYouTube(link) ? 'Ese link es de YouTube. Los capítulos se cargan en Cuchame.' : 'Ese link no es de un reel de Instagram.', error: true });
    sumar({ url: `https://www.instagram.com/reel/${c}/` }, 'Reel agregado.');
    setLink(''); setAviso({ t: 'Ponele un título y sumale una portada o el video: Instagram no deja tomarlos del link.' });
  };
  return (
    <>
      <div className="pn-caja">
        <strong>Agregar un reel</strong>
        <Soltar que="video" className="grande" texto="Elegí el video o arrastralo acá" listo={() => 'Reel agregado. Ponele un título.'} onVideo={(video, portada) => { sumar({ video, miniatura: { src: portada, alt: '' } }); setAviso(undefined); }} />
        <form className="pn-linea" noValidate onSubmit={(e) => { e.preventDefault(); conLink(); }}><Campo label="O pegá el link de Instagram" type="url" value={link} onChange={setLink} placeholder="https://www.instagram.com/reel/…" /><button className="btn btn-linea" disabled={!link}>Agregar</button></form>
        <p role="status" className={aviso?.error ? 'pn-error' : 'pn-ayuda'}>{aviso?.t ?? 'Si subís el video, se mueve solo en la web. Si pegás el link, se abre en Instagram.'}</p>
      </div>
      {v.map((r, i) => {
        const nombre = r.titulo || 'Reel sin título';
        return (
            <details key={r.id} className="pn-caja" open={abierto === r.id} onToggle={(x) => { const o = x.currentTarget.open; setAbierto((a) => (o ? r.id : a === r.id ? undefined : a)); }}>
              <summary><Mini img={r.miniatura} className="alta" /><strong>{nombre}</strong><small>{r.video ? 'Se reproduce en la web' : 'Se abre en Instagram'}</small></summary>
              <Campo label="Título" value={r.titulo} onChange={(titulo) => cambiar(r.id, { titulo })} />
              <Elegir label="Tema" value={r.categoria} onChange={(categoria) => cambiar(r.id, { categoria })} opciones={['Tutoriales', 'Recovery', 'Cuchame', 'Comunidad'].map((c) => [c, c])} />
              <Soltar que="ambos" texto="Cambiar video o portada" listo={() => 'Reel actualizado.'} onFoto={(src) => cambiar(r.id, { miniatura: { src, alt: '' } })} onVideo={(video, portada) => cambiar(r.id, { video, miniatura: { src: portada, alt: '' } })} />
              <Campo label="Link de Instagram" type="url" value={r.url} onChange={(url) => cambiar(r.id, { url })} error={linkMal(r.url) ? 'El link tiene que empezar con https://' : undefined} />
              <div className="pn-fin"><Listo /><Acciones texto nombre={nombre} i={i} total={v.length} onMover={(d) => set(mover(v, i, d), `${nombre}: ahora va en el lugar ${i + d + 1}.`)} onBorrar={() => set(v.filter((x) => x.id !== r.id), `Quitaste “${nombre}”.`)} /></div>
            </details>
        );
      })}
    </>
  );
}

/* ───────── Mural ───────── */
export function MuralMascotas({ v, set, pendientes, resolver }: Editor<'mural'> & { pendientes: Pendiente[]; resolver: (p: Pendiente, aprobar: boolean) => void }) {
  return (
    <>
      <h2 className="t-m">Para aprobar</h2>
      {!pendientes.length && <p className="pn-vacio">No hay fotos esperando.</p>}
      <ul className="pn-fotos">{pendientes.map((p) => (
        <li key={p.id} className="pn-caja"><Mini img={p.foto} /><strong>{p.nombre}</strong><div className="pn-si-no"><button type="button" onClick={() => resolver(p, true)}><Check size={18} aria-hidden />Colgar</button><button type="button" onClick={() => resolver(p, false)}><X size={18} aria-hidden />Rechazar</button></div></li>
      ))}</ul>
      <h2 className="t-m">En el mural</h2>
      <Soltar que="foto" varios className="grande" texto="Elegí fotos o arrastralas acá" listo={(n) => (n === 1 ? 'Foto colgada en el mural. Ponele el nombre.' : `${n} fotos colgadas en el mural. Poneles el nombre.`)} onFoto={(src) => set((a) => [a[0], { tipo: 'foto', foto: { src, alt: 'Mascota de La Cucha' }, nombre: 'Cuchista' }, ...a.slice(1)])} />
      <ul className="pn-fotos">{v.map((p, i) => p.tipo === 'foto' && (
        <li key={p.foto.src} className="pn-caja"><Mini img={p.foto} />
          <Campo label="Nombre" maxLength={18} value={p.nombre} onChange={(nombre) => set(v.map((x, j) => (j === i ? { ...p, nombre } : x)))} />
          <Acciones nombre={p.nombre} onBorrar={() => set(v.filter((_, j) => j !== i), `Quitaste a ${p.nombre || 'la mascota'} del mural.`)} /></li>
      ))}</ul>
    </>
  );
}

/* ───────── Usuarios ───────── */
export function Usuarios({ v, set }: { v: Usuario[]; set: (v: Usuario[]) => void }) {
  const [n, setN] = useState({ nombre: '', mail: '', rol: 'equipo' as Usuario['rol'] });
  const [error, setError] = useState<string>();
  const { avisar } = useAvisos();
  const guardar = (l: Usuario[], t: string) => { set(l); avisar({ t, volver: () => set(v) }); };
  const admins = v.filter((u) => u.rol === 'admin').length;
  const roles: (readonly [string, string])[] = [['equipo', 'Equipo'], ['admin', 'Admin']];
  const cuadro: [string, string, string][] = [['Fotos, reels, Cuchame, eventos, mural, profes y beneficios', 'Sí', 'Sí'], ['Tienda, precios, horarios y portada', 'No', 'Sí'], ['Volver a una versión anterior', 'No', 'Sí'], ['Usuarios', 'No', 'Sí']];
  return (
    <>
      {v.map((u) => {
        const unico = u.rol === 'admin' && admins === 1;
        return <div key={u.id} className="pn-caja pn-usuario"><div><strong>{u.nombre}</strong><small>{u.mail}</small></div>
          {unico ? <span className="pn-ayuda">Admin. Tiene que haber al menos uno.</span> : <><Elegir oculto label={`Rol de ${u.nombre}`} value={u.rol} onChange={(rol) => guardar(v.map((x) => (x.id === u.id ? { ...x, rol: rol as Usuario['rol'] } : x)), `${u.nombre} ahora tiene el rol ${rol === 'admin' ? 'Admin' : 'Equipo'}.`)} opciones={roles} /><Acciones nombre={u.nombre} onBorrar={() => guardar(v.filter((x) => x.id !== u.id), `${u.nombre} ya no puede entrar al panel.`)} /></>}</div>;
      })}
      <form className="pn-caja" onSubmit={(e) => { e.preventDefault(); if (v.some((u) => u.mail.toLowerCase() === n.mail.trim().toLowerCase())) return setError('Ya hay alguien con ese mail.'); setError(undefined); guardar([...v, { id: nuevoId(), ...n }], `Sumaste a ${n.nombre} con el rol ${n.rol === 'admin' ? 'Admin' : 'Equipo'}.`); setN({ nombre: '', mail: '', rol: 'equipo' }); }}>
        <strong>Sumar a alguien</strong>
        <div className="pn-dos"><Campo label="Nombre" required value={n.nombre} onChange={(nombre) => setN({ ...n, nombre })} /><Campo label="Mail" type="email" required value={n.mail} onChange={(mail) => { setN({ ...n, mail }); setError(undefined); }} placeholder="nombre@ejemplo.com" error={error} /></div>
        <Elegir label="Rol" value={n.rol} onChange={(rol) => setN({ ...n, rol: rol as Usuario['rol'] })} opciones={roles} />
        <button className="btn">Sumar</button>
        <p className="pn-ayuda">En la demo no se manda ningún mail. En la versión final, la persona recibe una invitación para crear su contraseña.</p>
      </form>
      <table className="pn-tabla"><caption>Qué puede hacer cada rol</caption><thead><tr><td /><th scope="col">Equipo</th><th scope="col">Admin</th></tr></thead><tbody>{cuadro.map(([q, a, b]) => <tr key={q}><th scope="row">{q}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
    </>
  );
}
