'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Enlace } from '@/components/ui';
import { Dibujo } from '@/components/ui/Dibujo';
import { ArrowRight, WhatsApp } from '@/components/ui/iconos';
import { motivos } from '@/data/consultas';
import { getDisciplinas, getSedes } from '@/lib/content';
import { canal } from '@/lib/contacto';
import { leerQuery } from '@/lib/query';

const vacio = { motivo: 'prueba', sede: '', disciplina: '', rapida: '', nombre: '', mensaje: '' };
type Datos = typeof vacio;
type Errores = Partial<Record<keyof Datos, string>>;

const validar = (d: Datos): Errores => {
  const e: Errores = {};
  if (d.motivo === 'prueba' && !d.sede) e.sede = 'Elegí una sede para coordinar tu clase.';
  if (d.motivo !== 'prueba' && !d.rapida && d.mensaje.trim().length < 5) e.rapida = 'Elegí una opción o escribinos tu mensaje.';
  if (d.nombre.trim().length < 2) e.nombre = 'Decinos tu nombre.';
  return e;
};

/** No hay backend: arma el mensaje y lo abre en WhatsApp. La persona lo revisa y lo envía, por eso no hace falta pedir teléfono. */
export function FormularioContacto() {
  const [d, setD] = useState<Datos>(vacio);
  const [errores, setErrores] = useState<Errores>({});
  const [paso, setPaso] = useState<'escribir' | 'enviar' | 'enviada'>('escribir');
  const form = useRef<HTMLFormElement>(null);
  const aviso = useRef<HTMLDivElement>(null);
  const sedes = getSedes();
  const disciplinas = getDisciplinas();

  useEffect(() => {
    const q = leerQuery();
    const m = q.get('motivo') === 'colaboracion' ? 'marca' : q.get('motivo');
    setD((x) => ({
      ...x,
      sede: sedes.find((s) => s.id === q.get('sede'))?.id ?? x.sede,
      disciplina: disciplinas.find((s) => s.id === q.get('disciplina'))?.id ?? x.disciplina,
      motivo: motivos.find((s) => s.id === m)?.id ?? x.motivo,
    }));
  }, [sedes, disciplinas]);
  useEffect(() => {
    if (paso === 'escribir') return;
    aviso.current?.focus({ preventScroll: true });
    aviso.current?.scrollIntoView({ block: 'start' });
  }, [paso]);

  const set = (k: keyof Datos, v: string) => {
    setD((x) => ({ ...x, [k]: v, ...(k === 'motivo' && { rapida: '' }) }));
    setErrores((x) => ({ ...x, [k]: undefined, ...((k === 'motivo' || k === 'mensaje') && { rapida: undefined, sede: undefined }) }));
  };

  const motivo = motivos.find((m) => m.id === d.motivo) ?? motivos[0];
  const rapida = motivo.rapidas.find((r) => r.label === d.rapida);
  const sede = sedes.find((s) => s.id === d.sede);
  const disc = d.motivo === 'prueba' ? disciplinas.find((x) => x.id === d.disciplina) : undefined;
  const nombre = d.nombre.trim();
  const texto = [
    `¡Hola!${nombre ? ` Soy ${nombre}.` : ''} ${motivo.inicio}${sede ? ` en ${sede.nombre}` : ''}.`,
    disc && `Me interesa ${disc.nombre}.`,
    rapida?.mensaje,
    d.mensaje.trim(),
  ].filter(Boolean).join('\n');
  const { url } = canal(sede ?? sedes.find((s) => s.whatsapp), texto);

  const enviar = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar(d);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) { form.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus(); return; }
    window.open(url, '_blank', 'noopener');
    setPaso('enviar');
  };

  const chat = (titulo: string) => <div className="chat cemento"><p>{titulo}</p><p className="globo">{texto}</p></div>;

  if (paso !== 'escribir') return (
    <div ref={aviso} key={paso} tabIndex={-1} role="status" className="enviada">
      {paso === 'enviar' ? <>
        <h2 className="t-l">Falta un toque: enviala en WhatsApp.</h2>
        <p className="t-lead">Te abrimos el chat con tu consulta escrita. Si no se abrió, usá el botón.</p>
        {chat('Tu consulta')}
        <div className="botones">
          <a className="btn" href={url} target="_blank" rel="noopener"><WhatsApp size={22} />Abrir WhatsApp</a>
          <button className="btn btn-linea" onClick={() => setPaso('enviada')}>Ya la envié</button>
          <button className="link" onClick={() => setPaso('escribir')}>Corregir</button>
        </div>
      </> : <>
        <div className="enviada-titulo"><h2 className="t-xl">Consulta <b><mark>enviada.</mark></b></h2><Dibujo nombre="cucho-dedo" /></div>
        <p className="t-lead">¡Gracias, {nombre}! Te respondemos por WhatsApp.</p>
        {chat('Lo que nos mandaste')}
        <h3 className="t-m">Mientras tanto</h3>
        <ul className="mientras">
          {sede && <li><Enlace href={`/sedes/${sede.id}`}>Cómo llegar a {sede.nombre}</Enlace></li>}
          <li><Enlace href="/planes">Mirá los planes y valores</Enlace></li>
          <li><Enlace href="/entrenamiento">Conocé las disciplinas</Enlace></li>
        </ul>
        <div><button className="link" onClick={() => { setD(vacio); setPaso('escribir'); }}>Hacer otra consulta</button></div>
      </>}
    </div>
  );

  const err = (k: keyof Datos) => errores[k] && <p className="error" id={`e-${k}`}>{errores[k]}</p>;
  const aria = (k: keyof Datos) => ({ 'aria-invalid': !!errores[k] || undefined, 'aria-describedby': errores[k] ? `e-${k}` : undefined });
  const chip = (k: 'rapida' | 'disciplina', valor: string, label: string) => (
    <label className="chip" key={label}><input type="radio" name={k} value={valor} checked={d[k] === valor} onChange={() => set(k, valor)} {...aria(k)} /><span>{label}</span></label>
  );
  const titulo = (n: number, t: string, opcional = false) => <legend><i aria-hidden>{n}</i><span>{t}{opcional && <small> Opcional</small>}</span></legend>;

  return (
    <form ref={form} onSubmit={enviar} noValidate className="consulta">
      <fieldset>
        {titulo(1, '¿Por qué nos escribís?')}
        <div className="opciones opciones-4">{motivos.map((m) => (
          <label className="opcion" key={m.id}><input type="radio" name="motivo" value={m.id} checked={d.motivo === m.id} onChange={() => set('motivo', m.id)} /><span>{m.label}<small>{m.nota}</small></span></label>
        ))}</div>
      </fieldset>

      <fieldset key={motivo.id}>
        {titulo(2, motivo.pregunta, d.motivo === 'prueba')}
        <div className="chips">{motivo.rapidas.map((r) => chip('rapida', r.label, r.label))}</div>
        {err('rapida')}
        <div aria-live="polite">{rapida?.info && (
          <p className="respuesta" key={rapida.label}><Dibujo nombre="cucha-dedo" /><span><strong>{rapida.info.texto}</strong>{rapida.info.link && (rapida.info.link.href.startsWith('/')
            ? <Enlace href={rapida.info.link.href}>{rapida.info.link.label}</Enlace>
            : <a className="link" href={rapida.info.link.href} target="_blank" rel="noopener">{rapida.info.link.label}<ArrowRight size={18} aria-hidden /></a>)}</span></p>
        )}</div>
      </fieldset>

      <fieldset>
        {titulo(3, '¿En qué sede?', d.motivo !== 'prueba')}
        <div className="opciones">{sedes.map((s) => (
          <label className="opcion" key={s.id}><input type="radio" name="sede" value={s.id} checked={d.sede === s.id} onChange={() => set('sede', s.id)} {...aria('sede')} /><span>{s.nombre}<small>{s.direccion}</small></span></label>
        ))}</div>
        {err('sede')}
        {d.motivo === 'prueba' && (
          <fieldset className="menor">
            <legend>¿Qué te interesa? <small>Opcional</small></legend>
            <div className="chips">{chip('disciplina', '', 'Todavía no sé')}{disciplinas.map((x) => chip('disciplina', x.id, x.nombre))}</div>
          </fieldset>
        )}
      </fieldset>

      <fieldset>
        {titulo(4, '¿Cómo te llamás?')}
        <div className="campo"><label className="sr-only" htmlFor="nombre">Tu nombre</label><input id="nombre" name="nombre" autoComplete="given-name" placeholder="Tu nombre" value={d.nombre} onChange={(e) => set('nombre', e.target.value)} {...aria('nombre')} />{err('nombre')}</div>
        <div className="campo menor"><label htmlFor="mensaje">¿Querés agregar algo? <small>Opcional</small></label><textarea id="mensaje" name="mensaje" rows={2} placeholder={motivo.ejemplo} value={d.mensaje} onChange={(e) => set('mensaje', e.target.value)} /></div>
      </fieldset>

      <div className="consulta-fin">
        {chat('Así nos llega')}
        <div><button className="btn" type="submit"><WhatsApp size={22} />Enviar por WhatsApp</button><p>Se abre el chat con el texto listo. No guardamos tus datos en esta web.</p></div>
      </div>
    </form>
  );
}
