'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Desliza } from '@/components/media/Desliza';
import { Foto } from '@/components/ui';
import { Dibujo } from '@/components/ui/Dibujo';
import { Dog, WhatsApp } from '@/components/ui/iconos';
import { mural } from '@/data/mural';
import { canal } from '@/lib/contacto';
import { getSedes } from '@/lib/content';

const CLAVE = 'lacucha-mural';
interface MiPerro { foto: string; nombre: string }

const leer = (): MiPerro | null => { try { return JSON.parse(localStorage.getItem(CLAVE) ?? 'null'); } catch { return null; } };
const guardar = (p: MiPerro | null) => { try { if (p) localStorage.setItem(CLAVE, JSON.stringify(p)); else localStorage.removeItem(CLAVE); } catch { /* sin espacio o bloqueado: vive hasta cerrar la página */ } };

/** Recorta la foto al cuadrado del centro y la achica. */
async function recortar(archivo: File) {
  const img = await createImageBitmap(archivo);
  const l = Math.min(img.width, img.height);
  const c = document.createElement('canvas');
  c.width = c.height = Math.min(l, 800);
  c.getContext('2d')!.drawImage(img, (img.width - l) / 2, (img.height - l) / 2, l, l, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.82);
}

/** La misma polaroid del mural, como imagen para mandar. */
async function polaroid({ foto, nombre }: MiPerro) {
  const img = new Image();
  img.src = foto;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = 900; c.height = 1080;
  const x = c.getContext('2d')!;
  x.fillStyle = '#f5f0e6'; x.fillRect(0, 0, 900, 1080);
  x.drawImage(img, 50, 50, 800, 800);
  x.fillStyle = '#0d0b0b'; x.textAlign = 'center';
  x.font = `800 76px ${getComputedStyle(document.body).fontFamily}`;
  x.fillText(nombre || 'Cuchista', 450, 975, 800);
  return new Promise<File | null>((ok) => c.toBlob((b) => ok(b && new File([b], 'mural-la-cucha.jpg', { type: 'image/jpeg' })), 'image/jpeg', 0.9));
}

function Pieza({ clase = '', children }: { clase?: string; children: ReactNode }) {
  return <li className="lugar"><div className={`pieza-mural ${clase}`}><i className="broche" aria-hidden />{children}</div></li>;
}

/** Mural de mascotas. Con `cargar`, los lugares libres dejan subir una foto: se ve sólo en ese dispositivo hasta que La Cucha la suma. */
export function Mural({ cargar = false }: { cargar?: boolean }) {
  const [perro, setPerro] = useState<MiPerro | null>(null);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');
  const archivo = useRef<HTMLInputElement>(null);
  const nombre = useRef<HTMLInputElement>(null);

  useEffect(() => { if (cargar) setPerro(leer()); }, [cargar]);
  const cambiar = (p: MiPerro | null) => { setPerro(p); guardar(p); setAviso(''); };

  const elegir = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      cambiar({ foto: await recortar(f), nombre: perro?.nombre ?? '' });
      setError('');
      setTimeout(() => nombre.current?.focus(), 50);
    } catch { setError('No pudimos abrir esa foto. Probá con una JPG o PNG.'); }
  };

  const mandar = async () => {
    if (!perro) return;
    const f = await polaroid(perro);
    if (!f) return;
    if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], text: `${perro.nombre || 'Mi mascota'} quiere estar en el mural de La Cucha.` }).catch(() => {}); return; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f); a.download = f.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    setAviso('Descargamos la foto. Adjuntala en el chat de WhatsApp.');
  };

  const piezas = cargar ? mural : mural.slice(0, 10);
  const primerLibre = mural.findIndex((p) => p.tipo === 'libre');
  const { url } = canal(getSedes()[0], `¡Hola! Les paso la foto de ${perro?.nombre || 'mi mascota'} para el mural.`);
  return (
    <>
      <Desliza etiqueta="Mural de mascotas de La Cucha" ancho="auto"><ul className="mural" aria-label="Mural de mascotas de La Cucha">
        {piezas.map((p, i) => {
          if (p.tipo === 'nota') return <Pieza key={i} clase="nota-mural"><p>{p.texto}</p></Pieza>;
          if (p.tipo === 'foto') return <Pieza key={i}><Foto img={p.foto} sizes="(min-width: 64rem) 20vw, 45vw" /><p>{p.nombre}</p></Pieza>;
          if (p.tipo === 'dibujo') return <Pieza key={i}><div className="marco"><Dibujo nombre={p.dibujo} /></div><p>{p.nombre}</p></Pieza>;
          if (perro && i === primerLibre) return (
            // eslint-disable-next-line @next/next/no-img-element
            <Pieza key="mio" clase="mia"><img src={perro.foto} alt={`Foto de ${perro.nombre || 'tu mascota'}`} /><p>{perro.nombre || 'Tu mascota'}</p></Pieza>
          );
          const dentro = <><span className="marco"><Dog size={44} strokeWidth={1.75} aria-hidden /></span><span>La tuya acá</span></>;
          return <Pieza key={i} clase="libre">{cargar ? <button onClick={() => archivo.current?.click()}>{dentro}</button> : <Link href="/mural">{dentro}</Link>}</Pieza>;
        })}
      </ul></Desliza>
      <p className="mural-ejemplo">Las fotos de animales son de ejemplo, hasta colgar las de ustedes.</p>

      {cargar && (
        <div className="mural-carga papel">
          <input ref={archivo} type="file" accept="image/*" hidden onChange={elegir} />
          {!perro ? (
            <>
              <div><h2 className="t-l">Colgá la foto de tu mascota.</h2><p>Elegila y mirá cómo queda. La foto no sale de tu dispositivo hasta que la mandes.</p></div>
              <button className="btn" onClick={() => archivo.current?.click()}><Dog size={22} aria-hidden />Elegir foto</button>
            </>
          ) : (
            <>
              <div>
                <h2 className="t-l">¡Qué facha{perro.nombre && `, ${perro.nombre}`}!</h2>
                <p>Por ahora la ves solamente vos. Mandala y la sumamos al mural de todos.</p>
                <div className="campo"><label htmlFor="perro">¿Cómo se llama?</label><input ref={nombre} id="perro" maxLength={16} placeholder="Ej.: Milanesa" value={perro.nombre} onChange={(e) => cambiar({ ...perro, nombre: e.target.value })} /></div>
              </div>
              <div className="botones">
                <button className="btn" onClick={mandar}>Mandar foto</button>
                <a className="btn btn-linea" href={url} target="_blank" rel="noopener"><WhatsApp size={22} />Abrir WhatsApp</a>
                <button className="link" onClick={() => archivo.current?.click()}>Cambiar foto</button>
                <button className="link" onClick={() => cambiar(null)}>Quitarla</button>
              </div>
            </>
          )}
          <p role="status" className={error ? 'error' : undefined}>{error || aviso}</p>
        </div>
      )}
    </>
  );
}
