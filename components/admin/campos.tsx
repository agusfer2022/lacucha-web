'use client';
import { createContext, useContext, useId, useRef, useState, type InputHTMLAttributes, type KeyboardEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Trash2, Upload } from 'lucide-react';
import type { Imagen } from '@/data/types';
import { prepararFoto, prepararVideo, ver } from './datos';

export interface Aviso { t: string; error?: boolean; volver?: () => void }
/** `avisar` muestra el cartel; `marcar` recuerda cómo está todo ahora, para poder deshacer. */
export const Avisos = createContext<{ avisar: (a: Aviso) => void; marcar: () => () => void }>({ avisar: () => {}, marcar: () => () => {} });
export const useAvisos = () => useContext(Avisos);

/** Cierra la ficha. Lo escrito ya está guardado: esto lo confirma y dice si falta algo. */
export function Listo({ falta }: { falta?: string }) {
  const { avisar } = useAvisos();
  const cerrar = (e: MouseEvent<HTMLButtonElement>) => {
    const d = e.currentTarget.closest('details')!;
    d.open = false;
    const s = d.querySelector('summary')!;
    s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' });
    avisar({ t: falta ? `Guardado, pero todavía no se ve en la web. ${falta}` : 'Guardado. Cuando termines, tocá Publicar.' });
  };
  return <button type="button" className="btn" onClick={cerrar}>Listo</button>;
}

/** Tarjeta con título. No usa fieldset: Safari dibuja el título montado sobre el borde. */
export function Caja({ titulo, children }: { titulo: string; children: ReactNode }) {
  const id = useId();
  return <div role="group" aria-labelledby={id} className="pn-caja"><h2 id={id} className="pn-subtitulo">{titulo}</h2>{children}</div>;
}

type Entrada = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & { label: string; value: string; onChange: (v: string) => void; ayuda?: ReactNode; error?: string; pesos?: boolean };
export function Campo({ label, value, onChange, ayuda, error, pesos, className = '', ...p }: Entrada) {
  const id = useId();
  const entrada = <input id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error || undefined} aria-describedby={ayuda || error ? `${id}-a` : undefined} {...p} />;
  return (
    <div className={`campo ${className}`}>
      <label htmlFor={id}>{label}</label>
      {pesos ? <div className="pn-plata"><span aria-hidden>$</span>{entrada}</div> : entrada}
      {(ayuda || error) && <p id={`${id}-a`} className={error ? 'pn-error' : 'pn-ayuda'}>{error || ayuda}</p>}
    </div>
  );
}
export function Texto({ label, value, onChange, filas = 3, ayuda }: { label: string; value: string; onChange: (v: string) => void; filas?: number; ayuda?: ReactNode }) {
  const id = useId();
  return <div className="campo"><label htmlFor={id}>{label}</label><textarea id={id} rows={filas} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={ayuda ? `${id}-a` : undefined} />{ayuda && <p id={`${id}-a`} className="pn-ayuda">{ayuda}</p>}</div>;
}
export function Elegir({ label, value, onChange, opciones, oculto }: { label: string; value: string; onChange: (v: string) => void; opciones: (readonly [string, string])[]; oculto?: boolean }) {
  const id = useId();
  return <div className="campo"><label htmlFor={id} className={oculto ? 'sr-only' : undefined}>{label}</label><select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{opciones.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></div>;
}
export const Tilde = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) =>
  <label className="pn-tilde"><input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} /><i aria-hidden /><span>{label}</span></label>;

/** Se arrastra un archivo encima, o se toca para elegirlo. Sirve igual desde el celular. */
export function Soltar({ que, texto, listo, varios, onFoto, onVideo, children, className = '' }: {
  que: 'foto' | 'video' | 'ambos'; texto: string; listo?: (n: number) => string; varios?: boolean; children?: ReactNode; className?: string;
  onFoto?: (src: string) => void; onVideo?: (video: string, portada: string) => void;
}) {
  const [encima, setEncima] = useState(false);
  const [aviso, setAviso] = useState<{ t: string; error?: boolean }>();
  const [cargando, setCargando] = useState<string>();
  const input = useRef<HTMLInputElement>(null);
  const { avisar, marcar } = useAvisos();
  const recibir = async (lista: FileList | null) => {
    const fs = [...(lista ?? [])].slice(0, varios ? 12 : 1);
    if (!fs.length) return;
    const lugar = input.current;
    setAviso(undefined);
    let volver: (() => void) | undefined, bien = 0, consejo: string | undefined;
    const fallas: string[] = [];
    for (const [i, f] of fs.entries()) {
      setCargando(fs.length > 1 ? `Subiendo ${i + 1} de ${fs.length}…` : 'Subiendo…');
      try {
        const esVideo = f.type.startsWith('video/');
        if (esVideo ? !onVideo : !onFoto) throw new Error(esVideo ? 'Acá va una foto, no un video.' : 'Acá va un video.');
        if (esVideo) { const r = await prepararVideo(f); volver ??= marcar(); onVideo!(r.video, r.portada); consejo ??= r.aviso; }
        else { const r = await prepararFoto(f); volver ??= marcar(); onFoto!(r.src); consejo ??= r.aviso; }
        bien++;
      } catch (e) { const m = (e as Error).message || 'No pudimos cargar ese archivo.'; fallas.push(fs.length > 1 ? `${f.name}: ${m}` : m); }
    }
    setCargando(undefined);
    const t = bien ? listo?.(bien) ?? (bien === 1 ? 'Foto cambiada.' : `${bien} fotos agregadas.`) : '';
    // Dentro de una ventana, el cartel general quedaría tapado: se avisa ahí mismo.
    const enVentana = !!lugar?.closest('dialog');
    if (bien && !enVentana) avisar({ t, volver });
    if (fallas.length) setAviso({ t: fallas.join(' '), error: true });
    else if (consejo || (bien && enVentana)) setAviso({ t: [enVentana && t, consejo].filter(Boolean).join(' ') });
  };
  return (
    <div className={`pn-soltar ${className}`} data-encima={encima || undefined}
      onDragOver={(e) => { e.preventDefault(); setEncima(true); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setEncima(false); }}
      onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setEncima(false); recibir(e.dataTransfer.files); }}>
      {children}
      <button type="button" className="pn-subir" onClick={() => input.current?.click()} disabled={!!cargando}><Upload size={20} aria-hidden /><span>{cargando ? cargando : encima ? 'Soltalo acá' : texto}</span></button>
      <input ref={input} type="file" hidden multiple={varios} accept={que === 'foto' ? 'image/*' : que === 'video' ? 'video/*' : 'image/*,video/*'} onChange={(e) => { recibir(e.target.files); e.target.value = ''; }} />
      <p role="status" className={aviso?.error ? 'pn-error' : 'pn-ayuda'}>{aviso?.t}</p>
    </div>
  );
}

const leerFoco = (f?: string) => { const m = f?.match(/(\d+)% (\d+)%/); return m ? [Number(m[1]), Number(m[2])] : [50, 50]; };
/** Se toca la parte importante de la foto; ese punto queda siempre a la vista al recortarla. */
export function Foco({ img, onChange }: { img: Imagen; onChange: (foco: string) => void }) {
  const [x, y] = leerFoco(img.foco);
  const poner = (a: number, b: number) => onChange(`${Math.round(Math.max(0, Math.min(100, a)))}% ${Math.round(Math.max(0, Math.min(100, b)))}%`);
  const tocar = (e: PointerEvent) => {
    if (e.type === 'pointermove' && !e.buttons) return;
    const r = e.currentTarget.getBoundingClientRect();
    poner(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  };
  const tecla = (e: KeyboardEvent) => {
    const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key];
    if (d) { e.preventDefault(); poner(x + d[0], y + d[1]); }
  };
  return (
    <button type="button" className="pn-foco" onPointerDown={tocar} onPointerMove={tocar} onKeyDown={tecla} aria-label={`Parte importante de la foto: ${x}% de ancho, ${y}% de alto. Se mueve con las flechas.`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ver(img.src)} alt="" draggable={false} /><i style={{ left: `${x}%`, top: `${y}%` }} />
    </button>
  );
}

/* eslint-disable-next-line @next/next/no-img-element */
export const Mini = ({ img, className = '' }: { img?: Imagen; className?: string }) => <span className={`pn-mini ${className}`}>{img?.src ? <img src={ver(img.src)} alt="" loading="lazy" style={{ objectPosition: img.foco }} /> : <small>Sin foto</small>}</span>;

export const mover = <T,>(l: T[], i: number, d: number) => { const n = [...l]; const [x] = n.splice(i, 1); n.splice(i + d, 0, x); return n; };
export function Acciones({ nombre, i, total, onMover, onBorrar, texto }: { nombre: string; texto?: boolean; i?: number; total?: number; onMover?: (d: number) => void; onBorrar?: () => void }) {
  return (
    <div className="pn-acciones">
      {onMover && <button type="button" onClick={() => onMover(-1)} disabled={i === 0} aria-label={`Subir ${nombre}`}><ArrowUp size={19} aria-hidden /></button>}
      {onMover && <button type="button" onClick={() => onMover(1)} disabled={i === total! - 1} aria-label={`Bajar ${nombre}`}><ArrowDown size={19} aria-hidden /></button>}
      {onBorrar && <button type="button" onClick={onBorrar} aria-label={`Quitar ${nombre}`}><Trash2 size={19} aria-hidden />{texto && <span>Quitar</span>}</button>}
    </div>
  );
}
