'use client';
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { ArrowLeft, Check, CircleCheck, TriangleAlert, X, CalendarDays, Clapperboard, Clock, Dog, Eye, Headphones, IdCard, Images, Link2, LogOut, Monitor, Megaphone, Shirt, Tag, TicketPercent, Users } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { problemas, resumen } from './cambios';
import { Avisos, type Aviso } from './campos';
import { hora } from './formato';
import { LinkVista, Marco } from './Marco';
import { Beneficios, Profes, Tienda } from './Fichas';
import { BotonesLinks, Cuchame, Eventos, Fotos, Frases, Horarios, MuralMascotas, Precios, Reels, Usuarios } from './Secciones';
import { canalPanel, cargarArchivos, guardarEstado, leerEstado, nuevoEstado, type Clave, type Contenido, type Estado, type Pendiente, type Rol } from './datos';

interface Seccion { id: string; clave?: Clave; nombre: string; completo?: string; nota: string; titulo: string; explica: string; icono: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>; pagina: string; soloAdmin?: boolean }
interface Grupo { nombre: string; secciones: Seccion[] }
const delSitio: Grupo[] = [
  { nombre: 'Novedades', secciones: [
    { id: 'eventos', clave: 'eventos', nombre: 'Eventos', nota: 'Talleres, clínicas y encuentros', titulo: 'Eventos y talleres', explica: 'Salen en la página Eventos. Cuando pasa el día, van solos al archivo.', icono: CalendarDays, pagina: '/eventos' },
    { id: 'reels', clave: 'reels', nombre: 'Reels', nota: 'Subí videos o pegá links', titulo: 'Reels', explica: 'Salen en el carrusel de reels, en este mismo orden.', icono: Clapperboard, pagina: '/cuchame#reels' },
    { id: 'cuchame', clave: 'episodios', nombre: 'Cuchame', nota: 'Capítulos del podcast', titulo: 'Capítulos de Cuchame', explica: 'Pegá el link de YouTube y se carga la portada. El capítulo más nuevo va primero.', icono: Headphones, pagina: '/cuchame#episodios' },
    { id: 'mural', clave: 'mural', nombre: 'Mural', nota: 'Aprobá las fotos de mascotas', titulo: 'Mural de mascotas', explica: 'Elegí cuáles de las fotos que llegan se cuelgan, o subí otras.', icono: Dog, pagina: '/mural' },
  ] },
  { nombre: 'Información', secciones: [
    { id: 'precios', clave: 'precios', nombre: 'Precios', nota: 'Planes de 2 a 5 veces por semana', titulo: 'Precios de los planes', explica: 'Son los valores que se ven en la página Planes.', icono: Tag, pagina: '/planes', soloAdmin: true },
    { id: 'horarios', clave: 'sedes', nombre: 'Horarios', nota: 'Días y horas de cada sede', titulo: 'Horarios de cada sede', explica: 'Prendé los días que abre y poné desde y hasta qué hora.', icono: Clock, pagina: '/sedes', soloAdmin: true },
    { id: 'profes', clave: 'profes', nombre: 'Profes', nota: 'Fichas del equipo', titulo: 'Equipo de profes', explica: 'Lo que dejes vacío sale como “A confirmar”. Sin foto, va un dibujo.', icono: IdCard, pagina: '/profes' },
    { id: 'beneficios', clave: 'beneficios', nombre: 'Beneficios', nota: 'Marcas, descuentos y cupones', titulo: 'Beneficios para cuchistas', explica: 'Si les ponés vencimiento, se ocultan solos después de ese día.', icono: TicketPercent, pagina: '/beneficios' },
    { id: 'tienda', clave: 'tienda', nombre: 'Tienda', nota: 'Prendas, fotos y precios', titulo: 'Prendas de la tienda', explica: 'Salen en este mismo orden. Las que no tienen precio se consultan.', icono: Shirt, pagina: '/tienda', soloAdmin: true },
  ] },
  { nombre: 'Aspecto', secciones: [
    { id: 'fotos', clave: 'fotos', nombre: 'Fotos', nota: 'Cambiá cualquier foto de la web', titulo: 'Fotos de la web', explica: 'Tocá una foto para editarla. En la compu, también podés arrastrar la nueva encima.', icono: Images, pagina: '/' },
    { id: 'portada', clave: 'portada', nombre: 'Portada', nota: 'Las frases que rotan al entrar', titulo: 'Frases de la portada', explica: 'Rotan al abrir la web. Cada línea que escribas es un renglón.', icono: Megaphone, pagina: '/', soloAdmin: true },
  ] },
];
/** Un solo panel para dos lugares: el sitio web y la página de links. Cada uno va con su nombre, para no confundirlos. */
const bloques: { nombre: string; que: string; icono: Seccion['icono']; ver?: string; grupos: Grupo[] }[] = [
  { nombre: 'Sitio web', que: 'La web completa, con todas sus páginas.', icono: Monitor, ver: '/', grupos: delSitio },
  { nombre: 'Página de links', que: 'La lista de botones que se abre desde la bio de Instagram.', icono: Link2, ver: '/links', grupos: [{ nombre: '', secciones: [
    { id: 'links', clave: 'links', nombre: 'Botones', completo: 'Página de links', nota: 'Textos, links y etiqueta “Nuevo”', titulo: 'Página de links', explica: 'Es la que se abre desde la bio de Instagram. Acá cambiás sus botones: el sitio web no se toca.', icono: Link2, pagina: '/links' },
  ] }] },
  { nombre: 'Panel', que: 'Las personas que pueden entrar acá.', icono: Users, grupos: [{ nombre: '', secciones: [
    { id: 'usuarios', nombre: 'Usuarios', nota: 'Quién entra y qué puede hacer', titulo: 'Usuarios del panel', explica: 'Estos cambios se aplican en el momento: no hace falta publicarlos.', icono: Users, pagina: '/', soloAdmin: true },
  ] }] },
];
const secciones = bloques.flatMap((b) => b.grupos.flatMap((g) => g.secciones));
/** El nombre fuera de su bloque, donde "Botones" solo no alcanza. */
const rotulo = (s: Seccion) => s.completo ?? s.nombre;
const distinto = (a: unknown, b: unknown) => JSON.stringify(a) !== JSON.stringify(b);
const nombreRol: Record<Rol, string> = { admin: 'Admin', equipo: 'Equipo' };
/** Lo que se recuerda al ir y volver de la vista previa. */
const sesion = {
  leer: (k: string) => { try { return sessionStorage.getItem(`panel-${k}`) ?? undefined; } catch { return undefined; } },
  poner: (k: string, v?: string) => { try { if (v) sessionStorage.setItem(`panel-${k}`, v); else sessionStorage.removeItem(`panel-${k}`); } catch { /* bloqueado */ } },
};

export function Panel() {
  const [estado, setEstado] = useState<Estado>();
  const [rol, setRol] = useState<Rol>();
  const [id, setId] = useState<string>();
  const [pagina, setPagina] = useState('/');
  const [aviso, setAviso] = useState<Aviso>();
  const [quieto, setQuieto] = useState(false);
  const [guardado, setGuardado] = useState<Date | 'guardando' | 'error'>();
  const [salio, setSalio] = useState<{ que: string[]; pagina: string; hora: string }>();
  const ultimo = useRef<Contenido>(undefined);
  const [ancho, setAncho] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const cargado = useRef(false);

  useEffect(() => {
    leerEstado().then(async (e) => {
      await cargarArchivos(e);
      setEstado(e);
      const r = sesion.leer('rol') as Rol | undefined;
      const s = secciones.find((x) => x.id === sesion.leer('seccion'));
      setRol(r);
      if (s && r && (r === 'admin' || !s.soloAdmin)) { setId(s.id); setPagina(s.pagina); }
    });
    const mq = matchMedia('(min-width: 70rem)');
    const f = () => setAncho(mq.matches);
    f(); mq.addEventListener('change', f);
    // Un archivo soltado afuera de su lugar no tiene que abrirse en el navegador.
    const no = (e: DragEvent) => e.preventDefault();
    addEventListener('dragover', no); addEventListener('drop', no);
    return () => { mq.removeEventListener('change', f); removeEventListener('dragover', no); removeEventListener('drop', no); };
  }, []);

  useEffect(() => {
    if (!estado) return;
    ultimo.current = estado.borrador;
    if (!cargado.current) { cargado.current = true; return; }
    setGuardado('guardando');
    let t = 0, vigente = true;
    guardarEstado(estado).then((bien) => {
      const c = canalPanel(); c?.postMessage({}); c?.close();
      // Se muestra un ratito "Guardando": si no, el cambio ni se nota.
      if (vigente) t = window.setTimeout(() => {
        setGuardado(bien ? new Date() : 'error');
        if (!bien) setAviso({ t: 'Este navegador no deja guardar. Si cerrás la página, se pierden los cambios.', error: true });
      }, 450);
    });
    return () => { vigente = false; clearTimeout(t); };
  }, [estado]);

  useEffect(() => { if (!aviso || aviso.error || quieto) return; const t = setTimeout(() => setAviso(undefined), 7000); return () => clearTimeout(t); }, [aviso, quieto]);

  const avisos = useMemo(() => ({
    avisar: (a: Aviso) => { setQuieto(false); setAviso(a); },
    marcar: () => { const antes = ultimo.current!; return () => setEstado((x) => x && { ...x, borrador: antes }); },
  }), []);

  const abrir = (s?: Seccion) => {
    setId(s?.id); setPagina(s?.pagina ?? '/'); setAviso(undefined); sesion.poner('seccion', s?.id);
    scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => titulo.current?.focus({ preventScroll: true }));
  };
  const entrar = (r?: Rol) => { setRol(r); sesion.poner('rol', r); abrir(); };

  // Al seguir editando se va el "Deshacer", para que no se lleve también lo nuevo.
  const poner = useCallback(<K extends Clave>(k: K, v: Contenido[K] | ((a: Contenido[K]) => Contenido[K]), deshacer?: string) => {
    if (!deshacer) setAviso((a) => (a?.volver ? { t: a.t } : a));
    setEstado((e) => {
      if (!e) return e;
      const antes = e.borrador[k];
      const nuevo = typeof v === 'function' ? v(antes) : v;
      if (deshacer) queueMicrotask(() => setAviso({ t: deshacer, volver: () => setEstado((x) => x && { ...x, borrador: { ...x.borrador, [k]: antes } }) }));
      return { ...e, borrador: { ...e.borrador, [k]: nuevo } };
    });
  }, []);

  if (!estado) return <div className="pn"><p className="vista-espera" role="status">Abriendo el panel…</p></div>;

  if (!rol) return (
    <div className="pn pn-entrada">
      <div>
        <Logo variante="emblema-negro" alto={110} decorativo />
        <h1 className="t-l">Panel de La Cucha</h1>
        <p className="t-lead">Es una demo. Elegí cómo querés entrar para ver qué puede hacer cada uno.</p>
        <button className="btn" onClick={() => entrar('admin')}>Entrar como admin</button>
        <button className="btn btn-linea" onClick={() => entrar('equipo')}>Entrar como equipo</button>
        <p className="pn-ayuda">En la versión final, cada persona entra con su mail y su contraseña.</p>
      </div>
    </div>
  );

  const mias = secciones.filter((s) => rol === 'admin' || !s.soloAdmin);
  const cambiadas = mias.filter((s) => s.clave && distinto(estado.borrador[s.clave], estado.publicado[s.clave]));
  const actual = mias.find((s) => s.id === id);
  const visibles = bloques.map((b) => ({ ...b, grupos: b.grupos.map((g) => ({ ...g, secciones: g.secciones.filter((s) => mias.includes(s)) })).filter((g) => g.secciones.length) })).filter((b) => b.grupos.length);
  const { borrador } = estado;
  const de = <K extends Clave>(k: K) => ({ v: borrador[k], set: (v: Contenido[K] | ((a: Contenido[K]) => Contenido[K]), d?: string) => poner(k, v, d) });

  // Cada rol publica sólo sus secciones: lo que otra persona dejó a medias queda en borrador.
  const publicar = () => {
    const publicado = { ...estado.publicado, ...Object.fromEntries(cambiadas.map((s) => [s.clave!, borrador[s.clave!]])) } as Contenido;
    const version = { id: Date.now().toString(36), fecha: new Date().toISOString(), quien: nombreRol[rol], que: cambiadas.map(rotulo), detalle: cambiadas.flatMap((s) => resumen(s.clave!, estado.publicado, borrador).map((l) => `${rotulo(s)}: ${l.replace(/^(Se|Cambian?|Vigentes) /, (x) => x.toLowerCase())}`)), contenido: publicado };
    setEstado({ ...estado, publicado, historial: [version, ...estado.historial].slice(0, 15) });
    setSalio({ que: cambiadas.map(rotulo), pagina: cambiadas.length === 1 ? cambiadas[0].pagina : '/', hora: hora(version.fecha) });
  };
  const descartar = () => {
    const antes = borrador;
    setEstado({ ...estado, borrador: { ...borrador, ...Object.fromEntries(cambiadas.map((s) => [s.clave!, estado.publicado[s.clave!]])) } });
    setAviso({ t: 'Descartaste los cambios. Quedó igual que en la web.', volver: () => setEstado((x) => x && { ...x, borrador: antes }) });
  };
  const resolver = (p: Pendiente, si: boolean) => {
    const antes = { m: borrador.mural, p: estado.pendientes };
    setEstado({ ...estado, pendientes: estado.pendientes.filter((x) => x.id !== p.id), borrador: si ? { ...borrador, mural: [borrador.mural[0], { tipo: 'foto', foto: p.foto, nombre: p.nombre }, ...borrador.mural.slice(1)] } : borrador });
    setAviso({ t: si ? `${p.nombre} ya está en el mural. Falta publicar.` : `Rechazaste la foto de ${p.nombre}.`, volver: () => setEstado((x) => x && { ...x, pendientes: antes.p, borrador: { ...x.borrador, mural: antes.m } }) });
  };

  const revision = cambiadas.map((s) => ({ s, lineas: resumen(s.clave!, estado.publicado, borrador), fallas: problemas(s.clave!, borrador) }));
  const frena = revision.some((r) => r.fallas.some((f) => f.frena));
  const cerrar = () => dialogo.current?.close();
  const saltar = (bloque: string) => { const h = document.getElementById(`pn-${bloque}`); h?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); h?.focus({ preventScroll: true }); };

  return (
    <Avisos.Provider value={avisos}>
    <div className="pn" data-con-vista={(ancho && actual && actual.id !== 'usuarios') || undefined}>
      <header className="pn-arriba tinta">
        <button onClick={() => abrir()} aria-label="Ir al inicio del panel"><Logo variante="isotipo-blanco" alto={32} decorativo /><strong>Panel</strong></button>
        <span className="pn-demo">Demo: la web pública no cambia</span>
        <span className="pn-rol">{nombreRol[rol]}</span>
        <button onClick={() => entrar()} aria-label="Salir"><LogOut size={20} aria-hidden /><span>Salir</span></button>
      </header>

      <nav className="pn-lado" aria-label="Secciones del panel">
        {visibles.map((b) => <section key={b.nombre} aria-label={b.nombre}><h2><b.icono size={18} aria-hidden />{b.nombre}</h2>{b.grupos.map((g) => <div key={g.nombre}>{g.nombre && <p>{g.nombre}</p>}<ul>{g.secciones.map((s) => <li key={s.id}><button aria-current={s.id === id ? 'page' : undefined} onClick={() => abrir(s)}><s.icono size={20} aria-hidden /><span>{s.nombre}</span>{s.id === 'mural' && estado.pendientes.length > 0 && <b aria-label={`${estado.pendientes.length} para aprobar`}>{estado.pendientes.length}</b>}{cambiadas.includes(s) && <i title="Con cambios sin publicar"><span className="sr-only">Con cambios sin publicar</span></i>}</button></li>)}</ul></div>)}</section>)}
      </nav>

      <div className="pn-centro">
        {!actual ? (
          <>
            <h1 ref={titulo} tabIndex={-1} className="t-l">¿Qué querés cambiar?</h1>
            <p>Desde acá manejás el <button className="pn-salto" onClick={() => saltar('Sitio web')}>sitio web</button> y la <button className="pn-salto" onClick={() => saltar('Página de links')}>página de links</button>, la de la bio de Instagram. Hacé los cambios y tocá Publicar: hasta entonces quedan como borrador y nadie más los ve.</p>
            {visibles.map((b) => <section key={b.nombre} className="pn-bloque"><header><b.icono size={26} aria-hidden /><div><h2 id={`pn-${b.nombre}`} tabIndex={-1}>{b.nombre}</h2><p>{b.que}</p></div>{b.ver && <LinkVista pagina={b.ver}>Ver<span className="sr-only"> {b.nombre.toLowerCase()}</span></LinkVista>}</header>{b.grupos.map((g) => <div key={g.nombre} className="pn-grupo">{g.nombre && <h3>{g.nombre}</h3>}<ul className="pn-inicio">{g.secciones.map((s) => (
              <li key={s.id}><button onClick={() => abrir(s)}><s.icono size={26} aria-hidden /><strong>{s.nombre}</strong><small>{s.id === 'mural' && estado.pendientes.length ? `${estado.pendientes.length} ${estado.pendientes.length === 1 ? 'foto' : 'fotos'} para aprobar` : s.nota}</small>{cambiadas.includes(s) && <em>Sin publicar</em>}</button></li>
            ))}</ul></div>)}</section>)}
            <h2 className="t-m">Últimas publicaciones</h2>
            <ul className="pn-historial">{estado.historial.map((h, n) => (
              <li key={h.id}><div><strong>{h.que.join(', ')}</strong><small>{h.quien}, {new Date(h.fecha).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })}</small>{!!h.detalle?.length && <small>{h.detalle.slice(0, 3).join('. ')}{h.detalle.length > 3 && ` y ${h.detalle.length - 3} cambios más`}</small>}</div>
                {n === 0 ? <span className="pn-ayuda">Es la actual</span> : rol === 'admin' && <button className="link" onClick={() => { const antes = borrador; setEstado({ ...estado, borrador: h.contenido }); setAviso({ t: 'Recuperaste esa versión. Mirala y, si está bien, publicala.', volver: () => setEstado((x) => x && { ...x, borrador: antes }) }); }}>Volver a esta</button>}</li>
            ))}</ul>
            <button className="link" onClick={() => { const antes = estado; setEstado(nuevoEstado()); setAviso({ t: 'La demo volvió a empezar.', volver: () => setEstado(antes) }); }}>Reiniciar la demo</button>
          </>
        ) : (
          <>
            <button className="pn-volver" onClick={() => abrir()}><ArrowLeft size={20} aria-hidden />Secciones</button>
            <h1 ref={titulo} tabIndex={-1} className="t-l">{actual.titulo}</h1>
            <p className="pn-explica">{actual.explica}</p>
            {id === 'fotos' && <Fotos {...de('fotos')} irA={setPagina} />}
            {id === 'reels' && <Reels {...de('reels')} />}
            {id === 'cuchame' && <Cuchame {...de('episodios')} />}
            {id === 'eventos' && <Eventos {...de('eventos')} />}
            {id === 'links' && <BotonesLinks {...de('links')} />}
            {id === 'mural' && <MuralMascotas {...de('mural')} pendientes={estado.pendientes} resolver={resolver} />}
            {id === 'profes' && <Profes {...de('profes')} />}
            {id === 'beneficios' && <Beneficios {...de('beneficios')} />}
            {id === 'tienda' && <Tienda {...de('tienda')} />}
            {id === 'precios' && <Precios {...de('precios')} />}
            {id === 'horarios' && <Horarios {...de('sedes')} />}
            {id === 'portada' && <Frases {...de('portada')} fotos={borrador.fotos} irAFotos={() => abrir(secciones.find((s) => s.id === 'fotos'))} />}
            {id === 'usuarios' && <Usuarios v={estado.usuarios} set={(usuarios) => setEstado((e) => e && { ...e, usuarios })} />}
          </>
        )}
      </div>

      {ancho && actual && actual.id !== 'usuarios' && <Marco pagina={pagina} />}

      <div className="pn-barra tinta">
        <p><strong role="status">{cambiadas.length ? 'Tenés cambios sin publicar' : <><CircleCheck size={18} aria-hidden />Todo publicado</>}</strong>
          {cambiadas.length > 0 && <span>{guardado === 'guardando' ? 'Guardando el borrador…' : guardado === 'error' ? 'No se pudo guardar el borrador' : <><Check size={16} aria-hidden />{guardado ? `Borrador guardado a las ${hora(guardado)}` : 'Borrador guardado'}</>}</span>}</p>
        {cambiadas.length > 0 && <button className="pn-descartar" onClick={descartar}>Descartar</button>}
        <LinkVista className="btn btn-linea" pagina={pagina}><Eye size={20} aria-hidden /><span>Ver<span className="pn-largo"> cómo queda</span></span></LinkVista>
        <button className="btn" disabled={!cambiadas.length} onClick={() => { setSalio(undefined); setAviso(undefined); dialogo.current?.showModal(); }}>Publicar</button>
      </div>

      <dialog ref={dialogo} className="pn-dialogo" aria-labelledby="pn-publicar">
        {salio ? (
          <div className="pn-exito"><CircleCheck size={56} aria-hidden /><h2 id="pn-publicar" className="t-m" role="status">¡Listo, está publicado!</h2>
            <p>{salio.que.join(', ')}, a las {salio.hora}.</p>
            <p className="pn-ayuda">Como es una demo, la web pública no cambió. Si algo no te convence, desde el inicio podés volver a una versión anterior{rol === 'admin' ? '' : ' con ayuda de un admin'}.</p>
            <div className="botones"><LinkVista className="btn" pagina={salio.pagina}>Ver cómo quedó</LinkVista><button className="btn btn-linea" onClick={cerrar}>Seguir editando</button></div></div>
        ) : (
          <div><h2 id="pn-publicar" className="t-m">{frena ? 'Falta corregir algo' : '¿Publicamos estos cambios?'}</h2>
            <ul className="pn-revision">{revision.map(({ s, lineas, fallas }) => (
              <li key={s.id}><strong>{rotulo(s)}</strong>
                <ul>{lineas.slice(0, 6).map((l) => <li key={l}>{l}</li>)}{lineas.length > 6 && <li>Y {lineas.length - 6} cambios más</li>}</ul>
                {fallas.map((f) => <p key={f.t} className={f.frena ? 'pn-error' : 'pn-ayuda'}><TriangleAlert size={17} aria-hidden /> {f.t}</p>)}
                {fallas.length > 0 && <button className="link" onClick={() => { cerrar(); abrir(s); }}>{fallas.some((f) => f.frena) ? 'Corregir' : 'Revisar'} {rotulo(s).toLowerCase()}</button>}</li>
            ))}</ul>
            <div className="botones"><button className="btn" disabled={frena} onClick={publicar}>Sí, publicar</button><button className="btn btn-linea" onClick={cerrar}>Todavía no</button></div></div>
        )}
      </dialog>
      <div className="pn-aviso" role={aviso?.error ? 'alert' : 'status'} onMouseEnter={() => setQuieto(true)} onMouseLeave={() => setQuieto(false)} onFocus={() => setQuieto(true)} onBlur={() => setQuieto(false)}>
        {aviso && <div data-error={aviso.error || undefined}>{aviso.error ? <TriangleAlert size={22} aria-hidden /> : <CircleCheck size={22} aria-hidden />}<p>{aviso.t}</p>
          {aviso.volver && <button onClick={() => { aviso.volver!(); setQuieto(false); setAviso({ t: 'Listo, quedó como estaba.' }); }}>Deshacer</button>}
          <button className="pn-x" onClick={() => { setQuieto(false); setAviso(undefined); }} aria-label="Cerrar aviso"><X size={20} aria-hidden /></button></div>}
      </div>
    </div>
    </Avisos.Provider>
  );
}
