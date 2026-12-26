'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { DisciplinaId, SedeId } from '@/data/types';
import { getDisciplinas, getSedes } from '@/lib/content';
import { canal } from '@/lib/contacto';
import { leerQuery } from '@/lib/query';

const motivos = [
  { id: 'prueba', label: 'Clase de prueba' },
  { id: 'consulta', label: 'Una consulta' },
  { id: 'eventos', label: 'Eventos y talleres' },
  { id: 'marca', label: 'Tengo una marca o servicio' },
  { id: 'colaboracion', label: 'Otra colaboración' },
] as const;
type Motivo = (typeof motivos)[number]['id'];

interface Datos { motivo: Motivo; sede: SedeId | ''; disciplina: DisciplinaId | ''; nombre: string; telefono: string; email: string; mensaje: string }
type Errores = Partial<Record<keyof Datos, string>>;
const vacio: Datos = { motivo: 'prueba', sede: '', disciplina: '', nombre: '', telefono: '', email: '', mensaje: '' };

const validar = (d: Datos): Errores => {
  const e: Errores = {};
  if (d.motivo === 'prueba' && !d.sede) e.sede = 'Elegí una sede para saber a dónde escribir.';
  if (d.nombre.trim().length < 2) e.nombre = 'Decinos tu nombre.';
  const n = d.telefono.replace(/\D/g, '').length;
  if (n < 8 || n > 15) e.telefono = 'Revisá el número: poné código de área y número, por ejemplo 11 2345 6789.';
  if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = 'Ese email no parece completo.';
  if (d.motivo !== 'prueba' && d.mensaje.trim().length < 5) e.mensaje = 'Contanos un poco más.';
  return e;
};

/** No hay backend: arma el mensaje y lo abre en el chat de la sede. La persona lo revisa y lo envía. */
export function FormularioContacto() {
  const [d, setD] = useState<Datos>(vacio);
  const [errores, setErrores] = useState<Errores>({});
  const [listo, setListo] = useState<{ texto: string; url: string; tipo: 'whatsapp' | 'instagram'; copiado: boolean } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const aviso = useRef<HTMLDivElement>(null);
  const sedes = getSedes();
  const disciplinas = getDisciplinas();

  useEffect(() => {
    const q = leerQuery();
    setD((x) => ({
      ...x,
      sede: sedes.find((s) => s.id === q.get('sede'))?.id ?? x.sede,
      disciplina: disciplinas.find((s) => s.id === q.get('disciplina'))?.id ?? x.disciplina,
      motivo: motivos.find((s) => s.id === q.get('motivo'))?.id ?? x.motivo,
    }));
  }, [sedes, disciplinas]);
  useEffect(() => { if (listo) aviso.current?.focus(); }, [listo]);

  const set = <K extends keyof Datos>(k: K, v: Datos[K]) => { setD((x) => ({ ...x, [k]: v })); setErrores((x) => ({ ...x, [k]: undefined })); };

  const enviar = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validar(d);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) { form.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus(); return; }
    const sede = sedes.find((s) => s.id === d.sede);
    const disc = disciplinas.find((x) => x.id === d.disciplina);
    const texto = [
      d.motivo === 'prueba' ? `¡Hola! Quiero conocer La Cucha y coordinar una clase de prueba en la sede de ${sede?.nombre}.` : `¡Hola! Les escribo por: ${motivos.find((m) => m.id === d.motivo)?.label.toLowerCase()}.`,
      disc && `Me interesa ${disc.nombre}.`,
      d.motivo !== 'prueba' && sede && `Sede: ${sede.nombre}.`,
      d.mensaje.trim(),
      `Soy ${d.nombre.trim()}. Mi teléfono es ${d.telefono.trim()}${d.email ? ` y mi mail es ${d.email.trim()}` : ''}.`,
    ].filter(Boolean).join('\n');
    const c = canal(sede ?? sedes.find((s) => s.whatsapp), texto);
    // Instagram no acepta texto precargado: lo copiamos para pegar en el chat.
    const copia = c.tipo === 'instagram' ? navigator.clipboard?.writeText(texto).then(() => true, () => false) : undefined;
    window.open(c.url, '_blank', 'noopener');
    setListo({ texto, ...c, copiado: (await copia) ?? false });
  };

  if (listo) return (
    <div ref={aviso} tabIndex={-1} role="status" className="outline-none">
      <h2 className="t-l">Tu mensaje está listo. Falta que lo envíes.</h2>
      <p className="t-lead mt-4">
        {listo.tipo === 'whatsapp' ? 'Te abrimos WhatsApp con el texto cargado. Tocá enviar y la sede te responde por ahí.'
          : listo.copiado ? 'Lo copiamos y te abrimos el chat de Instagram. Pegalo y tocá enviar.'
          : 'Copiá este texto y mandalo por el chat de Instagram.'}
      </p>
      <p className="mt-6 whitespace-pre-line border-2 p-5 select-all">{listo.texto}</p>
      <div className="botones mt-6">
        <a className="btn" href={listo.url} target="_blank" rel="noopener">{listo.tipo === 'whatsapp' ? 'Abrir WhatsApp' : 'Abrir Instagram'}</a>
        <button className="btn btn-linea" onClick={() => setListo(null)}>Corregir datos</button>
      </div>
    </div>
  );

  const err = (k: keyof Datos) => errores[k] && <p className="error" id={`e-${k}`}>{errores[k]}</p>;
  const aria = (k: keyof Datos) => ({ 'aria-invalid': !!errores[k], 'aria-describedby': errores[k] ? `e-${k}` : undefined });

  return (
    <form ref={form} onSubmit={enviar} noValidate className="grid gap-9">
      <fieldset className="campo">
        <legend className="mb-2">¿Por qué nos escribís?</legend>
        <div className="opciones">{motivos.map((m) => (
          <label className="opcion" key={m.id}><input type="radio" name="motivo" checked={d.motivo === m.id} onChange={() => set('motivo', m.id)} /><span>{m.label}</span></label>
        ))}</div>
      </fieldset>
      <fieldset className="campo">
        <legend className="mb-2">¿En qué sede?{d.motivo !== 'prueba' && ' (opcional)'}</legend>
        <div className="opciones">{sedes.map((s) => (
          <label className="opcion" key={s.id}><input type="radio" name="sede" checked={d.sede === s.id} onChange={() => set('sede', s.id)} {...aria('sede')} /><span>{s.nombre}<small>{s.direccion}</small></span></label>
        ))}</div>
        {err('sede')}
      </fieldset>
      {d.motivo === 'prueba' && (
        <div className="campo">
          <label htmlFor="disciplina">¿Qué te interesa? (opcional)</label>
          <select id="disciplina" value={d.disciplina} onChange={(e) => set('disciplina', e.target.value as Datos['disciplina'])}>
            <option value="">Todavía no sé</option>
            {disciplinas.map((x) => <option key={x.id} value={x.id}>{x.nombre}</option>)}
          </select>
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="campo"><label htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" autoComplete="name" value={d.nombre} onChange={(e) => set('nombre', e.target.value)} {...aria('nombre')} />{err('nombre')}</div>
        <div className="campo"><label htmlFor="telefono">WhatsApp o teléfono</label><input id="telefono" name="telefono" type="tel" inputMode="tel" autoComplete="tel" value={d.telefono} onChange={(e) => set('telefono', e.target.value)} {...aria('telefono')} />{err('telefono')}</div>
      </div>
      <div className="campo"><label htmlFor="email">Email (opcional)</label><input id="email" name="email" type="email" autoComplete="email" value={d.email} onChange={(e) => set('email', e.target.value)} {...aria('email')} />{err('email')}</div>
      <div className="campo"><label htmlFor="mensaje">Mensaje{d.motivo === 'prueba' && ' (opcional)'}</label><textarea id="mensaje" name="mensaje" rows={4} value={d.mensaje} onChange={(e) => set('mensaje', e.target.value)} {...aria('mensaje')} />{err('mensaje')}</div>
      <div><button className="btn" type="submit">Preparar mensaje</button><p className="t-chico mt-3">Se abre el chat con el texto listo. No guardamos tus datos en esta web.</p></div>
    </form>
  );
}
