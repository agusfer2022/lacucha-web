/**
 * Datos del panel. En esta demo todo queda guardado en el navegador (IndexedDB) y la web pública no cambia.
 * Para conectarlo de verdad hay que reemplazar `leerEstado`, `guardarEstado` y `guardarArchivo` por llamadas al servidor.
 */
import { beneficios } from '@/data/benefits';
import { profes, profesEjemplo } from '@/data/coaches';
import { episodios, videosCortos } from '@/data/episodes';
import { eventos } from '@/data/events';
import { frasesPortada } from '@/data/frases';
import { fotos } from '@/data/images';
import { sedes } from '@/data/locations';
import { prendas, remeras } from '@/data/merch';
import { mural, type PiezaMural } from '@/data/mural';
import { planes, valores } from '@/data/planes';
import { paginaLinks } from '@/data/site';
import type { Beneficio, Episodio, Evento, Imagen, Prenda, Profe, Remera, SedeId, VideoCorto } from '@/data/types';
import { archivo } from '@/lib/archivo';

export type Rol = 'admin' | 'equipo';
export interface Usuario { id: string; nombre: string; mail: string; rol: Rol }
export interface Turno { dias: string; diasSchema: string[]; abierto: boolean; abre: string; cierra: string }

/** Se guarda en el panel pero no sale en la web. */
export type Ocultable<T> = T & { oculto?: boolean };

export interface Contenido {
  precios: { vigencia: string; filas: { dias: number; efectivo: number; lista: number }[] };
  sedes: Record<SedeId, { intro: string; turnos: Turno[] }>;
  eventos: { lista: Evento[] };
  links: typeof paginaLinks;
  portada: string[];
  fotos: Record<string, Imagen>;
  episodios: Episodio[];
  reels: VideoCorto[];
  mural: PiezaMural[];
  profes: Ocultable<Profe>[];
  beneficios: Ocultable<Beneficio>[];
  tienda: { prendas: Ocultable<Prenda>[]; remeras: Remera[] };
}
export type Clave = keyof Contenido;
export interface Version { id: string; fecha: string; quien: string; que: string[]; detalle?: string[]; contenido: Contenido }
export interface Pendiente { id: string; nombre: string; foto: Imagen }
export interface Estado { borrador: Contenido; publicado: Contenido; historial: Version[]; usuarios: Usuario[]; pendientes: Pendiente[] }

const diasSemana: [string, string[]][] = [
  ['Lunes a viernes', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']],
  ['Sábados', ['Saturday']],
  ['Domingos', ['Sunday']],
  ['Feriados', ['PublicHolidays']],
];
const renglones = (r: string[][]) => r.map((x) => x.join(' ')).join('\n');

/** Copia del contenido tal como está en el código, tomada antes de aplicar ningún cambio. */
const original: Contenido = structuredClone({
  precios: { vigencia: valores.vigencia, filas: planes },
  sedes: Object.fromEntries(sedes.map((s) => [s.id, {
    intro: s.intro,
    turnos: diasSemana.map(([dias, diasSchema]) => {
      const h = s.horarios.find((x) => x.dias === dias);
      return { dias, diasSchema, abierto: !!h, abre: h?.abre ?? '09:00', cierra: h?.cierra ?? '14:00' };
    }),
  }])) as Contenido['sedes'],
  eventos: { lista: eventos },
  links: paginaLinks,
  portada: frasesPortada.map((f) => renglones(f.renglones)),
  fotos: fotos as Record<string, Imagen>,
  episodios,
  reels: videosCortos.filter((v) => v.plataforma === 'instagram'),
  mural,
  profes: [...profes, ...profesEjemplo],
  beneficios,
  tienda: { prendas, remeras },
});
const otrosVideos = videosCortos.filter((v) => v.plataforma !== 'instagram');
const frasesOriginales = frasesPortada.map((f) => ({ ...f }));

export const nuevoEstado = (): Estado => ({
  borrador: structuredClone(original),
  publicado: structuredClone(original),
  historial: [{ id: 'inicial', fecha: new Date().toISOString(), quien: 'La web actual', que: ['Todo'], contenido: structuredClone(original) }],
  usuarios: [
    { id: 'u1', nombre: 'Dirección', mail: 'direccion@ejemplo.com', rol: 'admin' },
    { id: 'u2', nombre: 'Redes', mail: 'redes@ejemplo.com', rol: 'equipo' },
    { id: 'u3', nombre: 'Recepción', mail: 'recepcion@ejemplo.com', rol: 'equipo' },
  ],
  pendientes: [
    { id: 'p1', nombre: 'Corgi de ejemplo', foto: { src: '/fotos/mascota-corgi.webp', alt: 'Perro corgi paseando con un arnés rosa' } },
    { id: 'p2', nombre: 'Gato de ejemplo', foto: { src: '/fotos/mascota-panuelo.webp', alt: 'Gato naranja con un pañuelo rojo' } },
  ],
});
export const fotoOriginal = (k: string) => original.fotos[k];

/* ───────── Guardado ───────── */
const memoria = { datos: new Map<string, unknown>(), archivos: new Map<string, unknown>() };
type Almacen = keyof typeof memoria;
const abrir = () => new Promise<IDBDatabase>((ok, no) => {
  const r = indexedDB.open('lacucha-panel', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('datos'); r.result.createObjectStore('archivos'); };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
let base: Promise<IDBDatabase> | undefined;
async function pedir<T>(almacen: Almacen, modo: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await (base ??= abrir());
  return new Promise((ok, no) => {
    const t = db.transaction(almacen, modo);
    const r = f(t.objectStore(almacen));
    t.oncomplete = () => ok(r.result as T);
    t.onerror = t.onabort = () => no(t.error);
  });
}
/** Si el navegador no deja guardar, sigue en memoria hasta cerrar la página. */
const leer = async <T,>(a: Almacen, k: string) => {
  if (memoria[a].has(k)) return memoria[a].get(k) as T;
  try { return await pedir<T | undefined>(a, 'readonly', (s) => s.get(k)); } catch { return undefined; }
};
const guardar = async (a: Almacen, k: string, v: unknown) => {
  try { await pedir(a, 'readwrite', (s) => s.put(v, k)); memoria[a].delete(k); return true; } catch { memoria[a].set(k, v); return false; }
};

export const canalPanel = () => (typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('lacucha-panel'));
/** Lo guardado antes de sumar una sección no la tiene: se completa con lo que hay en la web. */
const completar = (c: Contenido): Contenido => ({ ...structuredClone(original), ...c });
export const leerEstado = async (): Promise<Estado> => {
  const e = await leer<Estado>('datos', 'estado');
  if (!e) return nuevoEstado();
  return { ...e, borrador: completar(e.borrador), publicado: completar(e.publicado), historial: e.historial.map((h) => ({ ...h, contenido: completar(h.contenido) })) };
};
export const guardarEstado = (e: Estado) => guardar('datos', 'estado', e);

/* ───────── Fotos y videos subidos ───────── */
const urls = new Map<string, string>();
export async function guardarArchivo(b: Blob) {
  const id = `media:${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  await guardar('archivos', id, b);
  urls.set(id, URL.createObjectURL(b));
  return id;
}
/** Prepara las direcciones de todo lo subido que aparece en `x`. */
export async function cargarArchivos(x: unknown) {
  const ids = new Set(JSON.stringify(x).match(/media:[a-z0-9]+/g) ?? []);
  await Promise.all([...ids].filter((id) => !urls.has(id)).map(async (id) => {
    const b = await leer<Blob>('archivos', id);
    if (b) urls.set(id, URL.createObjectURL(b));
  }));
}
const directa = (src?: string) => (src?.startsWith('media:') ? urls.get(src) : src);
/** Dirección para mostrar una foto o un video dentro del panel. */
export const ver = (src?: string) => { const d = directa(src); return d && archivo(d); };

/* ───────── Aplicar a la web ───────── */
const cambiar = <T,>(destino: T[], nuevo: T[]) => { destino.splice(0, destino.length, ...nuevo); };
const imagen = (i: Imagen): Imagen => ({ ...i, src: directa(i.src) });
export const eventoListo = (e: Evento) => !!e.titulo.trim() && !Number.isNaN(Date.parse(e.fecha));

export const profeListo = (p: Profe) => !!p.nombre.trim();
export const beneficioListo = (b: Beneficio) => !!b.marca.trim() && !!b.beneficio.trim();
export const prendaLista = (p: Prenda) => !!p.nombre.trim() && !!(p.zona || p.foto?.src);

/** Acepta "@usuario", "usuario" o el link del perfil. */
export const usuarioInstagram = (t = '') => t.trim().replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, '').replace(/^@/, '').match(/^([\w.]{1,30})\/?(\?.*)?$/)?.[1];
/** Lleva un celular argentino al formato de WhatsApp. Lo que ya empieza con 54 queda igual. */
export const numeroWhatsApp = (t = '') => {
  const d = t.replace(/\D/g, '').replace(/^0+/, '');
  if (/^54\d{10,11}$/.test(d)) return d;
  const local = d.length === 12 ? d.replace(/^(11|\d{3}|\d{4})15(?=\d{6,8}$)/, '$1') : d;
  return local.length === 10 ? `549${local}` : undefined;
};
export const linkWeb = (t = '') => {
  const s = t.trim();
  if (!s) return undefined;
  try { const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`); return u.hostname.includes('.') ? (/^https?:\/\//i.test(s) ? s : u.href) : undefined; } catch { return undefined; }
};
const visible = <T extends { oculto?: boolean }>({ oculto, ...x }: T) => (oculto ? [] : [x]);

/** Reemplaza el contenido de /data por el del panel, en los mismos objetos que usan las páginas. */
export function aplicar(c: Contenido) {
  valores.vigencia = c.precios.vigencia;
  cambiar(planes, c.precios.filas);
  for (const s of sedes) {
    const n = c.sedes[s.id];
    s.intro = n.intro;
    s.horarios = n.turnos.filter((t) => t.abierto).map(({ dias, diasSchema, abre, cierra }) => ({ dias, diasSchema, abre, cierra }));
  }
  Object.assign(paginaLinks, structuredClone(c.links));
  cambiar(eventos, c.eventos.lista.filter(eventoListo));
  for (const [k, f] of Object.entries(fotos)) Object.assign(f, { foco: undefined }, imagen(c.fotos[k] ?? original.fotos[k]));
  frasesPortada.forEach((f, i) => {
    const o = frasesOriginales[i];
    const texto = c.portada[i]?.trim();
    f.renglones = !texto || texto === renglones(o.renglones) ? o.renglones : texto.split('\n').filter((l) => l.trim()).map((l) => [l.trim()]);
    // Con una foto nueva, el video anterior la taparía.
    const k = Object.keys(fotos).find((x) => fotos[x as keyof typeof fotos] === f.foto)!;
    f.video = c.fotos[k]?.src === original.fotos[k].src ? o.video : undefined;
  });
  cambiar(episodios, c.episodios.map((e) => ({ ...e, miniatura: e.miniatura && imagen(e.miniatura) })));
  cambiar(videosCortos, [...c.reels.map((v) => ({ ...v, video: directa(v.video), miniatura: v.miniatura && imagen(v.miniatura) })), ...otrosVideos]);
  cambiar(mural, c.mural.map((p) => (p.tipo === 'foto' ? { ...p, foto: imagen(p.foto) } : p)));
  cambiar(profes, c.profes.filter(profeListo).flatMap(visible).map((p) => ({
    ...p, estado: p.ejemplo ? 'pendiente' : 'verificado', instagram: usuarioInstagram(p.instagram), retrato: { ...(p.retrato && imagen(p.retrato)), alt: `Retrato de ${p.nombre}` },
  })));
  cambiar(profesEjemplo, []);
  cambiar(beneficios, c.beneficios.filter(beneficioListo).flatMap(visible).map((b) => ({
    ...b, web: linkWeb(b.web), enlace: linkWeb(b.enlace), instagram: usuarioInstagram(b.instagram), whatsapp: numeroWhatsApp(b.whatsapp), cupon: b.cupon?.trim() || undefined,
  })));
  cambiar(prendas, c.tienda.prendas.filter(prendaLista).flatMap(visible).map((p) => ({ ...p, foto: p.foto && { ...imagen(p.foto), alt: `${p.nombre} de La Cucha` } })));
  cambiar(remeras, c.tienda.remeras.map((r) => ({ ...r, imagen: imagen(r.imagen) })));
}

/* ───────── Preparar lo que se sube ───────── */
const aBlob = (c: HTMLCanvasElement) => new Promise<Blob>((ok, no) => c.toBlob((b) => {
  if (b?.type === 'image/webp') ok(b);
  else c.toBlob((j) => (j ? ok(j) : no(new Error())), 'image/jpeg', 0.84); // Safari no genera webp
}, 'image/webp', 0.82));

function dibujar(origen: CanvasImageSource, ancho: number, alto: number) {
  const e = Math.min(1, 1600 / Math.max(ancho, alto));
  const c = document.createElement('canvas');
  c.width = Math.round(ancho * e); c.height = Math.round(alto * e);
  c.getContext('2d')!.drawImage(origen, 0, 0, c.width, c.height);
  return aBlob(c);
}

export async function prepararFoto(f: File) {
  let b: ImageBitmap;
  try { b = await createImageBitmap(f); } catch { throw new Error('No pudimos abrir esa foto. Probá con una JPG o PNG.'); }
  const src = await guardarArchivo(await dibujar(b, b.width, b.height));
  return { src, aviso: Math.max(b.width, b.height) < 800 ? 'La foto es chica y puede verse borrosa. Si tenés una más grande, mejor.' : undefined };
}

const TOPE_MB = 40;
export async function prepararVideo(f: File) {
  if (f.size > TOPE_MB * 1048576) throw new Error(`El video pesa ${Math.round(f.size / 1048576)} MB. El máximo es ${TOPE_MB} MB.`);
  const v = document.createElement('video');
  v.muted = true; v.playsInline = true; v.preload = 'auto';
  v.src = URL.createObjectURL(f);
  const espera = (q: string) => new Promise<void>((ok, no) => { v.addEventListener(q, () => ok(), { once: true }); v.addEventListener('error', () => no(new Error('No pudimos abrir ese video. Probá con un MP4.')), { once: true }); setTimeout(() => no(new Error('El video tarda demasiado en abrir. Probá con un MP4.')), 15000); });
  try {
    await espera('loadeddata');
    const listo = espera('seeked');
    v.currentTime = Math.min(1, v.duration / 2);
    await listo;
    const portada = await guardarArchivo(await dibujar(v, v.videoWidth, v.videoHeight));
    const video = await guardarArchivo(f);
    return { video, portada, aviso: v.duration > 30 ? 'Dura más de 30 segundos. Uno más corto carga más rápido.' : undefined };
  } finally { URL.revokeObjectURL(v.src); }
}

/* ───────── Links ───────── */
export const codigoInstagram = (l: string) => l.match(/instagram\.com\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)/)?.[1];
export const codigoYouTube = (l: string) => l.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|embed\/|shorts\/))([\w-]{11})/)?.[1];
export async function tituloYouTube(id: string): Promise<string | undefined> {
  try {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`, { signal: AbortSignal.timeout(6000) });
    return r.ok ? (await r.json()).title : undefined;
  } catch { return undefined; }
}
