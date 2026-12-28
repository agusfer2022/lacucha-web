'use client';
import { useId, useRef, useState, type InputHTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Trash2, Upload } from 'lucide-react';
import type { Imagen } from '@/data/types';
import { prepararFoto, prepararVideo, ver } from './datos';

type Entrada = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & { label: string; value: string; onChange: (v: string) => void; ayuda?: ReactNode; error?: string };
export function Campo({ label, value, onChange, ayuda, error, className = '', ...p }: Entrada) {
  const id = useId();
  return (
    <div className={`campo ${className}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error || undefined} aria-describedby={ayuda || error ? `${id}-a` : undefined} {...p} />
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
export function Soltar({ que, texto, varios, onFoto, onVideo, children, className = '' }: {
  que: 'foto' | 'video' | 'ambos'; texto: string; varios?: boolean; children?: ReactNode; className?: string;
  onFoto?: (src: string) => void; onVideo?: (video: string, portada: string) => void;
}) {
  const [encima, setEncima] = useState(false);
  const [aviso, setAviso] = useState<{ t: string; error?: boolean }>();
  const [cargando, setCargando] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const recibir = async (lista: FileList | null) => {
    const fs = [...(lista ?? [])].slice(0, varios ? 12 : 1);
    if (!fs.length) return;
    setCargando(true); setAviso(undefined);
    for (const f of fs) {
      try {
        const esVideo = f.type.startsWith('video/');
        if (esVideo ? !onVideo : !onFoto) throw new Error(esVideo ? 'Acá va una foto, no un video.' : 'Acá va un video.');
        if (esVideo) { const r = await prepararVideo(f); onVideo!(r.video, r.portada); if (r.aviso) setAviso({ t: r.aviso }); }
        else { const r = await prepararFoto(f); onFoto!(r.src); if (r.aviso) setAviso({ t: r.aviso }); }
      } catch (e) { setAviso({ t: (e as Error).message || 'No pudimos cargar ese archivo.', error: true }); }
    }
    setCargando(false);
  };
  return (
    <div className={`pn-soltar ${className}`} data-encima={encima || undefined}
      onDragOver={(e) => { e.preventDefault(); setEncima(true); }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setEncima(false); }}
      onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setEncima(false); recibir(e.dataTransfer.files); }}>
      {children}
      <button type="button" className="pn-subir" onClick={() => input.current?.click()} disabled={cargando}><Upload size={20} aria-hidden /><span>{cargando ? 'Cargando…' : encima ? 'Soltalo acá' : texto}</span></button>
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
export function Acciones({ nombre, i, total, onMover, onBorrar }: { nombre: string; i?: number; total?: number; onMover?: (d: number) => void; onBorrar?: () => void }) {
  return (
    <div className="pn-acciones">
      {onMover && <button type="button" onClick={() => onMover(-1)} disabled={i === 0} aria-label={`Subir ${nombre}`}><ArrowUp size={19} aria-hidden /></button>}
      {onMover && <button type="button" onClick={() => onMover(1)} disabled={i === total! - 1} aria-label={`Bajar ${nombre}`}><ArrowDown size={19} aria-hidden /></button>}
      {onBorrar && <button type="button" onClick={onBorrar} aria-label={`Quitar ${nombre}`}><Trash2 size={19} aria-hidden /></button>}
    </div>
  );
}
