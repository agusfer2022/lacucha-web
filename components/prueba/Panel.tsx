'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { CircleCheck, ExternalLink, LogOut, TriangleAlert, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Avisos, Campo, type Aviso } from '@/components/admin/campos';
import { plata } from '@/components/admin/formato';
import { Precios as Editor } from '@/components/admin/Secciones';
import { base, leerHistorial, leerPrecios, publicarPrecios, type Precios, type Publicado, type Version } from './base';

interface Persona { id: string; nombre?: string; rol?: 'admin' | 'equipo' }
const iguales = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const nada = { avisar: () => {}, marcar: () => () => {} };

export function PanelPrueba() {
  const [persona, setPersona] = useState<Persona | null>();
  const [falla, setFalla] = useState(false);
  const [provisoria, setProvisoria] = useState(false);
  const usuario = useRef<string>(undefined);

  const buscarRol = useCallback(async (id: string) => {
    setFalla(false);
    const { data, error } = await base.from('equipo').select('nombre, rol').eq('usuario', id).maybeSingle();
    if (usuario.current !== id) return;
    if (error) setFalla(true); else setPersona({ id, ...data });
  }, []);
  useEffect(() => {
    const { data } = base.auth.onAuthStateChange((_, sesion) => {
      const id = sesion?.user.id;
      if (id && id === usuario.current) return;
      usuario.current = id;
      if (!id) return setPersona(null);
      setPersona(undefined);
      setProvisoria(!!sesion.user.user_metadata.clave_provisoria);
      // Afuera del aviso: adentro, la librería se queda esperando.
      setTimeout(() => buscarRol(id));
    });
    return () => data.subscription.unsubscribe();
  }, [buscarRol]);
  const salir = () => base.auth.signOut({ scope: 'local' });

  if (falla) return <Cartel titulo="No pudimos conectarnos" texto="Revisá tu conexión y probá de nuevo."><button className="btn" onClick={() => buscarRol(usuario.current!)}>Probar de nuevo</button></Cartel>;
  if (persona === undefined) return <div className="pn"><p className="vista-espera" role="status">Abriendo el panel…</p></div>;
  if (persona === null) return <Entrar />;
  if (provisoria) return <Clave listo={() => setProvisoria(false)} />;
  if (!persona.rol) return <Cartel titulo="Todavía no tenés permiso" texto="Tu cuenta existe, pero falta darle un rol. Pedíselo a quien administra el panel."><button className="btn" onClick={() => buscarRol(persona.id)}>Ya me lo dieron</button><button className="btn btn-linea" onClick={salir}>Salir</button></Cartel>;
  return <Edicion key={persona.id} persona={persona} salir={salir} />;
}

const Cartel = ({ titulo, texto, children }: { titulo: string; texto: string; children: React.ReactNode }) => (
  <div className="pn pn-entrada"><div><Logo variante="emblema-negro" alto={110} decorativo /><h1 className="t-l">{titulo}</h1><p className="t-lead">{texto}</p>{children}</div></div>
);

function Entrar() {
  const [mail, setMail] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState<string>();
  const [yendo, setYendo] = useState(false);
  const entrar = async (e: FormEvent) => {
    e.preventDefault();
    setYendo(true); setError(undefined);
    const { error: x } = await base.auth.signInWithPassword({ email: mail.trim(), password: clave });
    setYendo(false);
    if (x) setError(x.code === 'invalid_credentials' ? 'El mail o la contraseña no coinciden.' : x.code === 'email_not_confirmed' ? 'Falta confirmar ese mail.' : x.status === 429 ? 'Hiciste muchos intentos. Esperá unos minutos.' : 'No pudimos conectarnos. Probá de nuevo.');
  };
  return (
    <Cartel titulo="Panel de La Cucha" texto="Es la prueba con base de datos real, sólo con precios.">
      <form className="grid w-full gap-4 text-left" onSubmit={entrar}>
        <Campo label="Mail" type="email" autoComplete="username" required value={mail} onChange={setMail} />
        <Campo label="Contraseña" type="password" autoComplete="current-password" required value={clave} onChange={setClave} />
        {error && <p className="pn-error" role="alert">{error}</p>}
        <button className="btn" disabled={yendo}>{yendo ? 'Entrando…' : 'Entrar'}</button>
      </form>
    </Cartel>
  );
}

/** La primera vez se cambia la contraseña que pasó otra persona. */
function Clave({ listo }: { listo: () => void }) {
  const [clave, setClave] = useState('');
  const [otra, setOtra] = useState('');
  const [error, setError] = useState<string>();
  const [yendo, setYendo] = useState(false);
  const guardar = async (e: FormEvent) => {
    e.preventDefault();
    if (clave.length < 10) return setError('Usá al menos 10 caracteres.');
    if (clave !== otra) return setError('Las dos contraseñas no son iguales.');
    setYendo(true); setError(undefined);
    const { error: x } = await base.auth.updateUser({ password: clave, data: { clave_provisoria: false } });
    setYendo(false);
    if (x) setError(x.code === 'same_password' ? 'Esa es la provisoria. Elegí una distinta.' : x.code === 'weak_password' ? 'Es fácil de adivinar. Probá con una más larga.' : 'No pudimos guardarla. Probá de nuevo.'); else listo();
  };
  return (
    <Cartel titulo="Elegí tu contraseña" texto="La que usaste para entrar era provisoria. Poné una que sólo sepas vos.">
      <form className="grid w-full gap-4 text-left" noValidate onSubmit={guardar}>
        <Campo label="Contraseña nueva" type="password" autoComplete="new-password" value={clave} onChange={setClave} ayuda="Al menos 10 caracteres." />
        <Campo label="Repetila" type="password" autoComplete="new-password" value={otra} onChange={setOtra} />
        {error && <p className="pn-error" role="alert">{error}</p>}
        <button className="btn" disabled={yendo}>{yendo ? 'Guardando…' : 'Guardar y entrar'}</button>
      </form>
    </Cartel>
  );
}

function Edicion({ persona, salir }: { persona: Persona; salir: () => void }) {
  const [publicado, setPublicado] = useState<Publicado>();
  const [v, setV] = useState<Precios>();
  const [historial, setHistorial] = useState<Version[]>([]);
  const [aviso, setAviso] = useState<Aviso>();
  const [yendo, setYendo] = useState(false);
  const admin = persona.rol === 'admin';

  const traer = useCallback(async () => {
    try {
      const [p, h] = await Promise.all([leerPrecios(), leerHistorial()]);
      setPublicado(p); setHistorial(h); setV(p.valor); setAviso(undefined);
    } catch { setAviso({ t: 'No pudimos traer los precios. Revisá tu conexión.', error: true }); }
  }, []);
  useEffect(() => { traer(); }, [traer]);
  useEffect(() => { if (!aviso || aviso.error) return; const t = setTimeout(() => setAviso(undefined), 7000); return () => clearTimeout(t); }, [aviso]);

  const cambio = !!v && !!publicado && !iguales(v, publicado.valor);
  useEffect(() => {
    if (!cambio) return;
    const f = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener('beforeunload', f);
    return () => removeEventListener('beforeunload', f);
  }, [cambio]);
  const falta = !!v && (!v.vigencia.trim() || v.filas.some((f) => !f.efectivo || !f.lista));

  const publicar = async () => {
    if (!v || !publicado) return;
    setYendo(true); setAviso(undefined);
    try {
      const nuevo = await publicarPrecios(v, publicado.version);
      if (nuevo) {
        setPublicado(nuevo); setV(nuevo.valor);
        setAviso({ t: 'Listo, los precios nuevos ya se ven en la web de prueba.' });
        leerHistorial().then(setHistorial, () => {});
      } else setAviso({ t: 'No se publicó: alguien cambió los precios antes o ya no tenés permiso. Anotá lo tuyo y volvé a cargar la página.', error: true });
    } catch { setAviso({ t: 'No se pudo publicar. Lo que escribiste sigue acá: revisá tu conexión y probá de nuevo.', error: true }); }
    setYendo(false);
  };

  return (
    <Avisos.Provider value={nada}>
      <div className="pn">
        <header className="pn-arriba tinta">
          <Logo variante="isotipo-blanco" alto={32} decorativo /><strong className="mr-auto">Panel de prueba</strong>
          <span className="pn-rol">{persona.nombre}</span>
          <button onClick={salir} aria-label="Salir"><LogOut size={20} aria-hidden /><span>Salir</span></button>
        </header>
        <div className="pn-centro col-span-full">
          <h1 className="t-l">Precios de los planes</h1>
          <p className="pn-explica">{admin ? 'Cambiá un precio y tocá Publicar. Se ve enseguida en la web de prueba.' : 'Con el rol Equipo podés ver los precios, pero no cambiarlos.'}</p>
          {v ? <fieldset disabled={!admin || yendo} className="pn-campos"><div><Editor v={v} set={(n) => setV((a) => (typeof n === 'function' ? n(a!) : n))} /></div></fieldset> : <p role="status">{aviso ? '' : 'Buscando los precios…'}</p>}
          {!v && aviso?.error && <button className="btn" onClick={traer}>Probar de nuevo</button>}
          <h2 className="t-m">Últimas publicaciones</h2>
          <ul className="pn-historial">{historial.map((h, n) => (
            <li key={h.id}><div><strong>{h.quien}</strong><small>{new Date(h.fecha).toLocaleString('es-AR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })}</small><small>{h.valor.filas.map((f) => `$${plata(f.efectivo)}`).join(', ')} en efectivo</small></div>
              {n === 0 ? <span className="pn-ayuda">Es la actual</span> : admin && <button className="link" disabled={yendo} onClick={() => { setV(h.valor); setAviso({ t: 'Recuperaste esos precios. Para usarlos, tocá Publicar.' }); }}>Volver a esta</button>}</li>
          ))}</ul>
        </div>
        <div className="pn-barra tinta">
          <p><strong role="status">{yendo ? 'Publicando…' : !v ? 'Conectando…' : falta ? 'Falta completar un dato' : cambio ? 'Tenés cambios sin publicar' : <><CircleCheck size={18} aria-hidden />Todo publicado</>}</strong></p>
          {cambio && !yendo && <button className="pn-descartar" onClick={() => setV(publicado!.valor)}>Descartar</button>}
          <Link className="btn btn-linea" href="/prueba" target="_blank" prefetch={false}><ExternalLink size={20} aria-hidden /><span>Ver<span className="pn-largo"> la web de prueba</span></span></Link>
          {admin && <button className="btn" disabled={!cambio || falta || yendo} onClick={publicar}>Publicar</button>}
        </div>
        <div className="pn-aviso" role={aviso?.error ? 'alert' : 'status'}>
          {aviso && <div data-error={aviso.error || undefined}>{aviso.error ? <TriangleAlert size={22} aria-hidden /> : <CircleCheck size={22} aria-hidden />}<p>{aviso.t}</p><button className="pn-x" onClick={() => setAviso(undefined)} aria-label="Cerrar aviso"><X size={20} aria-hidden /></button></div>}
        </div>
      </div>
    </Avisos.Provider>
  );
}
