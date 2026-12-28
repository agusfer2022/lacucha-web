'use client';
import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { ArrowLeft, CalendarDays, Clapperboard, Clock, Dog, Eye, Headphones, IdCard, Images, LogOut, Megaphone, Shirt, Tag, TicketPercent, Users } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { LinkVista, Marco } from './Marco';
import { Beneficios, Profes, Tienda } from './Fichas';
import { Cuchame, Eventos, Fotos, Frases, Horarios, MuralMascotas, Precios, Reels, Usuarios } from './Secciones';
import { canalPanel, cargarArchivos, guardarEstado, leerEstado, nuevoEstado, type Clave, type Contenido, type Estado, type Pendiente, type Rol } from './datos';

interface Seccion { id: string; clave?: Clave; nombre: string; nota: string; icono: ComponentType<{ size?: number; 'aria-hidden'?: boolean }>; pagina: string; soloAdmin?: boolean }
const secciones: Seccion[] = [
  { id: 'fotos', clave: 'fotos', nombre: 'Fotos', nota: 'Cambiá cualquier foto de la web', icono: Images, pagina: '/' },
  { id: 'reels', clave: 'reels', nombre: 'Reels', nota: 'Subí videos o pegá links', icono: Clapperboard, pagina: '/cuchame#reels' },
  { id: 'cuchame', clave: 'episodios', nombre: 'Cuchame', nota: 'Capítulos del podcast', icono: Headphones, pagina: '/cuchame#episodios' },
  { id: 'eventos', clave: 'eventos', nombre: 'Eventos', nota: 'Talleres, clínicas y encuentros', icono: CalendarDays, pagina: '/eventos' },
  { id: 'mural', clave: 'mural', nombre: 'Mural', nota: 'Aprobá las fotos de mascotas', icono: Dog, pagina: '/mural' },
  { id: 'profes', clave: 'profes', nombre: 'Profes', nota: 'Fichas del equipo', icono: IdCard, pagina: '/profes' },
  { id: 'beneficios', clave: 'beneficios', nombre: 'Beneficios', nota: 'Marcas, descuentos y cupones', icono: TicketPercent, pagina: '/beneficios' },
  { id: 'tienda', clave: 'tienda', nombre: 'Tienda', nota: 'Prendas, fotos y precios', icono: Shirt, pagina: '/tienda', soloAdmin: true },
  { id: 'precios', clave: 'precios', nombre: 'Precios', nota: 'Planes de 2 a 5 veces por semana', icono: Tag, pagina: '/planes', soloAdmin: true },
  { id: 'horarios', clave: 'sedes', nombre: 'Horarios', nota: 'Días y horas de cada sede', icono: Clock, pagina: '/sedes', soloAdmin: true },
  { id: 'portada', clave: 'portada', nombre: 'Portada', nota: 'Las frases que rotan al entrar', icono: Megaphone, pagina: '/', soloAdmin: true },
  { id: 'usuarios', nombre: 'Usuarios', nota: 'Quién entra y qué puede hacer', icono: Users, pagina: '/', soloAdmin: true },
];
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
  const [aviso, setAviso] = useState<{ t: string; volver?: () => void }>();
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
    if (!cargado.current) { cargado.current = true; return; }
    guardarEstado(estado).then(() => { const c = canalPanel(); c?.postMessage({}); c?.close(); });
  }, [estado]);

  useEffect(() => { if (!aviso) return; const t = setTimeout(() => setAviso(undefined), 7000); return () => clearTimeout(t); }, [aviso]);

  const abrir = (s?: Seccion) => {
    setId(s?.id); setPagina(s?.pagina ?? '/'); setAviso(undefined); sesion.poner('seccion', s?.id);
    scrollTo({ top: 0, behavior: 'instant' });
    requestAnimationFrame(() => titulo.current?.focus({ preventScroll: true }));
  };
  const entrar = (r?: Rol) => { setRol(r); sesion.poner('rol', r); abrir(); };

  const poner = useCallback(<K extends Clave>(k: K, v: Contenido[K] | ((a: Contenido[K]) => Contenido[K]), deshacer?: string) => {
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
  const { borrador } = estado;
  const de = <K extends Clave>(k: K) => ({ v: borrador[k], set: (v: Contenido[K] | ((a: Contenido[K]) => Contenido[K]), d?: string) => poner(k, v, d) });

  // Cada rol publica sólo sus secciones: lo que otra persona dejó a medias queda en borrador.
  const publicar = () => {
    const publicado = { ...estado.publicado, ...Object.fromEntries(cambiadas.map((s) => [s.clave!, borrador[s.clave!]])) } as Contenido;
    const version = { id: Date.now().toString(36), fecha: new Date().toISOString(), quien: nombreRol[rol], que: cambiadas.map((s) => s.nombre), contenido: publicado };
    setEstado({ ...estado, publicado, historial: [version, ...estado.historial].slice(0, 15) });
    dialogo.current?.close();
    setAviso({ t: 'Listo, publicado. Como es una demo, la web pública no cambió.' });
  };
  const descartar = () => {
    const antes = borrador;
    setEstado({ ...estado, borrador: { ...borrador, ...Object.fromEntries(cambiadas.map((s) => [s.clave!, estado.publicado[s.clave!]])) } });
    setAviso({ t: 'Cambios descartados', volver: () => setEstado((x) => x && { ...x, borrador: antes }) });
  };
  const resolver = (p: Pendiente, si: boolean) => {
    const antes = { m: borrador.mural, p: estado.pendientes };
    setEstado({ ...estado, pendientes: estado.pendientes.filter((x) => x.id !== p.id), borrador: si ? { ...borrador, mural: [borrador.mural[0], { tipo: 'foto', foto: p.foto, nombre: p.nombre }, ...borrador.mural.slice(1)] } : borrador });
    setAviso({ t: si ? 'Colgada. Falta publicar.' : 'Foto rechazada', volver: () => setEstado((x) => x && { ...x, pendientes: antes.p, borrador: { ...x.borrador, mural: antes.m } }) });
  };

  return (
    <div className="pn" data-con-vista={(ancho && actual && actual.id !== 'usuarios') || undefined}>
      <header className="pn-arriba tinta">
        <button onClick={() => abrir()} aria-label="Ir al inicio del panel"><Logo variante="isotipo-blanco" alto={32} decorativo /><strong>Panel</strong></button>
        <span className="pn-demo">Demo: la web pública no cambia</span>
        <span className="pn-rol">{nombreRol[rol]}</span>
        <button onClick={() => entrar()} aria-label="Salir"><LogOut size={20} aria-hidden /><span>Salir</span></button>
      </header>

      <nav className="pn-lado" aria-label="Secciones del panel">
        <ul>{mias.map((s) => <li key={s.id}><button aria-current={s.id === id ? 'page' : undefined} onClick={() => abrir(s)}><s.icono size={20} aria-hidden /><span>{s.nombre}</span>{s.id === 'mural' && estado.pendientes.length > 0 && <b aria-label={`${estado.pendientes.length} para aprobar`}>{estado.pendientes.length}</b>}{cambiadas.includes(s) && <i title="Con cambios sin publicar"><span className="sr-only">Con cambios sin publicar</span></i>}</button></li>)}</ul>
      </nav>

      <div className="pn-centro">
        {!actual ? (
          <>
            <h1 ref={titulo} tabIndex={-1} className="t-l">¿Qué querés cambiar?</h1>
            <ul className="pn-inicio">{mias.map((s) => (
              <li key={s.id}><button onClick={() => abrir(s)}><s.icono size={26} aria-hidden /><strong>{s.nombre}</strong><small>{s.id === 'mural' && estado.pendientes.length ? `${estado.pendientes.length} ${estado.pendientes.length === 1 ? 'foto' : 'fotos'} para aprobar` : s.nota}</small>{cambiadas.includes(s) && <em>Sin publicar</em>}</button></li>
            ))}</ul>
            <h2 className="t-m">Últimas publicaciones</h2>
            <ul className="pn-historial">{estado.historial.map((h, n) => (
              <li key={h.id}><div><strong>{h.que.join(', ')}</strong><small>{h.quien}, {new Date(h.fecha).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</small></div>
                {n === 0 ? <span className="pn-ayuda">Es la actual</span> : rol === 'admin' && <button className="link" onClick={() => { const antes = borrador; setEstado({ ...estado, borrador: h.contenido }); setAviso({ t: 'Versión recuperada. Revisala y publicá.', volver: () => setEstado((x) => x && { ...x, borrador: antes }) }); }}>Volver a esta</button>}</li>
            ))}</ul>
            <button className="link" onClick={() => { const antes = estado; setEstado(nuevoEstado()); setAviso({ t: 'La demo volvió a empezar', volver: () => setEstado(antes) }); }}>Reiniciar la demo</button>
          </>
        ) : (
          <>
            <button className="pn-volver" onClick={() => abrir()}><ArrowLeft size={20} aria-hidden />Secciones</button>
            <h1 ref={titulo} tabIndex={-1} className="t-l">{actual.nombre}</h1>
            {id === 'fotos' && <Fotos {...de('fotos')} irA={setPagina} />}
            {id === 'reels' && <Reels {...de('reels')} />}
            {id === 'cuchame' && <Cuchame {...de('episodios')} />}
            {id === 'eventos' && <Eventos {...de('eventos')} />}
            {id === 'mural' && <MuralMascotas {...de('mural')} pendientes={estado.pendientes} resolver={resolver} />}
            {id === 'profes' && <Profes {...de('profes')} />}
            {id === 'beneficios' && <Beneficios {...de('beneficios')} />}
            {id === 'tienda' && <Tienda {...de('tienda')} />}
            {id === 'precios' && <Precios {...de('precios')} />}
            {id === 'horarios' && <Horarios {...de('sedes')} />}
            {id === 'portada' && <Frases {...de('portada')} fotos={borrador.fotos} irAFotos={() => abrir(secciones[0])} />}
            {id === 'usuarios' && <Usuarios v={estado.usuarios} set={(usuarios) => setEstado((e) => e && { ...e, usuarios })} />}
          </>
        )}
      </div>

      {ancho && actual && actual.id !== 'usuarios' && <Marco pagina={pagina} />}

      <div className="pn-barra tinta">
        <p role="status">{cambiadas.length ? <><strong>{cambiadas.length === 1 ? '1 sección' : `${cambiadas.length} secciones`} sin publicar</strong><span>{cambiadas.map((s) => s.nombre).join(', ')}</span></> : <span>Todo publicado</span>}</p>
        {cambiadas.length > 0 && <button className="pn-descartar" onClick={descartar}>Descartar</button>}
        <LinkVista className="btn btn-linea" pagina={pagina}><Eye size={20} aria-hidden />Ver</LinkVista>
        <button className="btn" disabled={!cambiadas.length} onClick={() => dialogo.current?.showModal()}>Publicar</button>
      </div>

      <dialog ref={dialogo} className="pn-dialogo" aria-labelledby="pn-publicar">
        <div><h2 id="pn-publicar" className="t-m">¿Publicamos los cambios?</h2><ul className="pn-lista">{cambiadas.map((s) => <li key={s.id}>{s.nombre}</li>)}</ul>
          <div className="botones"><button className="btn" onClick={publicar}>Sí, publicar</button><button className="btn btn-linea" onClick={() => dialogo.current?.close()}>Todavía no</button></div></div>
      </dialog>
      <div className="pn-aviso" role="status">{aviso && <p>{aviso.t}{aviso.volver && <button onClick={() => { aviso.volver!(); setAviso(undefined); }}>Deshacer</button>}</p>}</div>
    </div>
  );
}
