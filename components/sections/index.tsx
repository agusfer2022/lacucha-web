import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { Disciplina, Evento, Imagen, Profe, Remera, Sede, VideoCorto } from '@/data/types';
import { fotos } from '@/data/images';
import { site } from '@/data/site';
import { getDisciplinas, getEpisodios, getEventos, getSede, getSedes } from '@/lib/content';
import Image from 'next/image';
import { Podcast } from '@/components/sections/Podcast';
import { Dibujo, dibujoDe, type NombreDibujo } from '@/components/ui/Dibujo';
import { Boton, Enlace, Foto } from '@/components/ui';
import { Headphones, Play, Plus, Ubicacion } from '@/components/ui/iconos';
import { Tira } from '@/components/media/Tira';
import { Desliza } from '@/components/media/Desliza';
import { urlLlegar } from '@/lib/contacto';

/* ───────── Disciplinas ───────── */
export function PanelesDisciplinas({ lista = getDisciplinas() }: { lista?: Disciplina[] }) {
  return (
    <Desliza etiqueta="Disciplinas" ancho="82%"><div className="paneles">
      {lista.map((d) => (
        <article className="panel cemento" key={d.id}>
          <Dibujo nombre={dibujoDe[d.id]} />
          <div className="panel-txt">
            <h3 className="t-l"><Link href={`/entrenamiento/${d.id}`}>{d.nombre}</Link></h3>
            <div className="panel-mas">
              <p>{d.resumen}</p>
              <p className="t-chico font-semibold">{d.niveles}</p>
            </div>
          </div>
        </article>
      ))}
    </div></Desliza>
  );
}

/* ───────── Sedes ───────── */
export const Horarios = ({ sede }: { sede: Sede }) => (
  <>
    {sede.horarios.map((h) => <span className="block" key={h.dias}>{h.dias}, {h.abre} a {h.cierra}</span>)}
  </>
);

export function DosSedes() {
  return (
    <Desliza etiqueta="Elegí una sede" ancho="100%" pestanas={getSedes().map((s) => s.nombre)}><div className="sedes">
      {getSedes().map((s, i) => (
        <article className={`sede ${i % 2 ? 'tinta' : 'pared'}`} key={s.id}>
          <div className="sede-foto" aria-hidden><Foto img={{ ...s.fotos[0], alt: '' }} sizes="(min-width: 64rem) 50vw, 100vw" /></div>
          <div>
            <h3 className="t-poster">{s.nombre}</h3>
            <p className="t-lead mt-5 max-w-md">{s.intro}</p>
          </div>
          <dl>
            <div><dt>Dónde</dt><dd>{s.direccion}<br />{s.localidad === s.nombre ? s.region : s.localidad}<a className="llegar" href={urlLlegar(s.mapsQuery)} target="_blank" rel="noopener" aria-label={`Cómo llegar a ${s.nombre}, abre Google Maps`}><Ubicacion size={20} />Cómo llegar</a></dd></div>
            <div><dt>Cuándo</dt><dd><Horarios sede={s} /></dd></div>
          </dl>
          <div className="botones">
            <Boton href={`/contacto?sede=${s.id}`}>Entrená en {s.nombre}</Boton>
            <Boton href={`/sedes/${s.id}`} tono="linea">Conocé la sede</Boton>
          </div>
        </article>
      ))}
    </div></Desliza>
  );
}

/* ───────── Primera vez ───────── */
const pasos = [
  { dibujo: 'cucha-dedo', t: 'Elegí tu sede', d: 'Villa Urquiza o Florida, la que te quede más cerca.' },
  { dibujo: 'mensaje', t: 'Escribinos', d: 'Completás el formulario y se abre WhatsApp con el mensaje listo.' },
  { dibujo: 'pesa', t: 'Vení a probar', d: 'Coordinamos día y horario. No hace falta experiencia.' },
] as const;

export function PrimeraVez() {
  return (
    <section className="cemento sec"><div className="caja">
      <div className="titulo-fila"><h2 className="t-xl">Tu <b><mark className="en-tinta">primera vez.</mark></b></h2><Boton href="/contacto">Reservá tu clase de prueba</Boton></div>
      <ol className="pasos">{pasos.map((p) => <li key={p.t}><Dibujo nombre={p.dibujo} /><h3 className="t-m">{p.t}</h3><p>{p.d}</p></li>)}</ol>
      <p className="mt-10"><Enlace href="/planes">Mirá los planes y valores</Enlace></p>
    </div></section>
  );
}

/* ───────── Comunidad ───────── */
const formatos = ['4/5', '4/5', '1/1', '4/5', '1/1', '4/5'];
const deInicio = [fotos.pullover, fotos.fitball, fotos.bancoBrazo, fotos.giro, fotos.kettlebell, fotos.osoBrazo];

export function Comunidad({ titulo, bajada, fotos: lista = deInicio }: { titulo: ReactNode; bajada: ReactNode; fotos?: Imagen[] }) {
  return (
    <section className="sec papel">
      <Tira etiqueta="Fotos de La Cucha" encabezado={<div><h2 className="t-xl">{titulo}</h2><p className="t-lead mt-6 max-w-2xl">{bajada}</p></div>}>
        {lista.map((img, i) => (
          <li key={img.alt} style={{ aspectRatio: formatos[i % 6] }}><Foto img={img} sizes="(min-width: 64rem) 40vw, 85vw" /></li>
        ))}
      </Tira>
    </section>
  );
}

/* ───────── Reels y Shorts ───────── */
export const FichaVideo = ({ v }: { v: VideoCorto }) => (
  <a className="reel tinta" href={v.url} target="_blank" rel="noopener">
    {v.miniatura && <Foto img={v.miniatura} sizes="(min-width: 48rem) 20vw, 50vw" />}
    <span className="reel-play"><Play fill="currentColor" size={13} aria-hidden /></span>
    <strong>{v.titulo}</strong>
  </a>
);

/* ───────── Profes ───────── */
const dibujosProfe: NombreDibujo[] = ['cucho-dedo', 'cucha-dedo', 'barra', 'dominada', 'salto', 'bandas'];
/** Ficha tipo figurita. Sin foto, la reemplaza un dibujo; sin dato, dice "A confirmar". */
export function FichaProfe({ p, n = 0 }: { p: Profe; n?: number }) {
  const datos: [string, string | undefined][] = [
    ['Habilidad', p.habilidad],
    ['Sede', p.sedes.map((s) => getSede(s)?.nombre).join(' y ')],
    ['Horarios', p.horarios],
    ['Formación', p.formacion.join(', ')],
    ['Instagram', p.instagram && `@${p.instagram}`],
  ];
  const faltan = datos.filter(([, v]) => !v).map(([t]) => (t === 'Instagram' ? t : t.toLowerCase()));
  return (
    <article className="figu">
      <div className={`figu-cara ${['pared', 'cemento', 'tinta'][n % 3]}`}>
        {p.retrato?.src ? <Foto img={p.retrato} sizes="(min-width: 64rem) 30vw, 100vw" /> : <Dibujo nombre={dibujosProfe[n % dibujosProfe.length]} />}
        {p.ejemplo && <span className="figu-ejemplo">Ejemplo</span>}
        {p.apodo && <p className="t-poster" style={{ '--letras': Math.max(...p.apodo.split(/\s+/).map((x) => x.length)) } as CSSProperties}>{p.apodo}</p>}
      </div>
      <h3 className="t-m">{p.nombre}</h3>
      {p.filosofia && <p>{p.filosofia}</p>}
      <dl>{datos.filter(([, v]) => v).map(([t, v]) => <div key={t}><dt>{t}</dt><dd>{t === 'Instagram' && p.instagram && !p.ejemplo
        ? <a className="link" href={`https://www.instagram.com/${p.instagram}/`} target="_blank" rel="noopener">@{p.instagram}</a>
        : v}</dd></div>)}
        {faltan.length > 0 && <div className="figu-falta"><dt>A confirmar</dt><dd>{new Intl.ListFormat('es').format(faltan)}</dd></div>}</dl>
    </article>
  );
}

export function Equipo({ foto = fotos.equipo }: { foto?: Imagen }) {
  return (
    <section className="tinta equipo">
      <Foto img={foto} />
      <div className="caja equipo-txt">
        <div>
          <h2 className="t-xl">Alguien <b><mark>te mira</mark></b> entrenar.</h2>
          <p className="t-lead mt-4 max-w-2xl">Entrenás con tu planificación, en grupos semipersonalizados y con seguimiento constante de un profe.</p>
        </div>
        <div className="mt-6 lg:mt-0"><Boton href="/profes" tono="blanco">Conocé al equipo</Boton></div>
      </div>
    </section>
  );
}

/* ───────── Cuchame ───────── */
export function CuchameIntro() {
  return (
    <section className="pared sec cuchame-intro">
      <div className="caja"><p className="t-poster cuchame-titulo" aria-hidden>Cuchame</p>
        <div className="titulo-fila mt-8 lg:mt-12">
          <h2 className="t-l max-w-4xl"><span className="sr-only">Cuchame. </span>Una comunidad que también se cuenta.</h2>
          <Boton href="/cuchame" tono="tinta"><Headphones size={20} aria-hidden />Todos los capítulos</Boton>
        </div>
        <Podcast lista={getEpisodios().slice(0, 5)} titulo="Los últimos capítulos" />
      </div>
    </section>
  );
}

/* ───────── Eventos ───────── */
const TZ = 'America/Argentina/Buenos_Aires';
const fechaLarga = (iso: string) => new Date(iso.length === 10 ? `${iso}T12:00:00-03:00` : iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ });
const cupos = { disponibles: 'Hay lugar', ultimos: 'Últimos lugares', agotados: 'Completo' };

export function FilaEvento({ e, pasado = false }: { e: Evento; pasado?: boolean }) {
  const f = new Date(e.fecha);
  return (
    <article className="evento">
      <p><span className="t-poster evento-dia block">{f.toLocaleDateString('es-AR', { day: '2-digit', timeZone: TZ })}</span><time dateTime={e.fecha} className="font-semibold">{fechaLarga(e.fecha)}</time></p>
      <div>
        <h3 className="t-l">{e.titulo}</h3>
        <p className="mt-1 font-semibold">{[e.tipo, e.sede ? getSede(e.sede)?.nombre : e.lugar, e.aCargoDe && `con ${e.aCargoDe}`].filter(Boolean).join(', ')}</p>
        <p className="mt-3 max-w-2xl">{e.descripcion}</p>
      </div>
      {!pasado && (e.inscripcion && e.cupos !== 'agotados' ? <div><Boton href={e.inscripcion}>Anotate</Boton><p className="t-chico mt-2">{cupos[e.cupos]}</p></div> : <p className="font-semibold">{cupos[e.cupos]}</p>)}
    </article>
  );
}

export function SinEventos({ conBoton = false }: { conBoton?: boolean }) {
  return (
    <div className="agenda">
      <div>
        <h2 className="t-xl">La próxima se está <b>armando.</b></h2>
        <p className="t-lead mt-6 max-w-2xl">Ahora no hay fechas abiertas. Las nuevas se anuncian primero en Instagram.</p>
        <div className="botones mt-8">
          {conBoton && <Boton href="/eventos" tono="tinta">Ver actividades</Boton>}
          <Boton href={site.instagram.url} tono={conBoton ? 'linea' : 'tinta'}>Seguí a @{site.instagram.usuario}</Boton>
        </div>
      </div>
      <ul className="tipos t-l">{['Workshops', 'Clínicas', 'Clases especiales', 'Encuentros'].map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export function EventosIntro() {
  const { proximos } = getEventos();
  return (
    <section className="papel sec"><div className="caja">
      {proximos.length === 0 ? <SinEventos conBoton /> : <>
        <div className="titulo-fila"><h2 className="t-xl">Lo que <b>se viene.</b></h2><Boton href="/eventos" tono="tinta">Ver actividades</Boton></div>
        {proximos.slice(0, 3).map((e) => <FilaEvento key={e.id} e={e} />)}
      </>}
    </div></section>
  );
}

/* ───────── Remeras ───────── */
export const FichaRemera = ({ r }: { r: Remera }) => (
  <figure className="remera">
    <div className="remera-foto">
      {r.imagen.src ? <Foto img={r.imagen} className="h-full" sizes="(min-width: 64rem) 25vw, 70vw" />
        : <svg viewBox="0 0 200 200" aria-hidden><path d="M72 28 28 48 12 88l28 12 10-14v88h100V86l10 14 28-12-16-40-44-20c-4 12-14 18-28 18S76 40 72 28Z" /></svg>}
    </div>
    {(r.anio || r.nombre) && <figcaption>{r.anio && <strong className="t-m">{r.anio}</strong>}{r.nombre && <span>{r.nombre}</span>}</figcaption>}
  </figure>
);

export const TiendaIntro = () => (
  <section className="cemento sec tienda-intro">
    <div className="caja">
      <div><h2 className="t-xl">La Cucha se lleva <b><mark className="raya">puesta.</mark></b></h2><p className="t-lead">Remeras, buzos, shorts, medias. Elegí la tuya y consultanos.</p><Boton href="/tienda" tono="tinta">Entrá a la tienda</Boton></div>
      <div className="percha" aria-hidden>{(['musculosa', 'buzo', 'short'] as const).map((p, i) => <span key={p} className="prenda-img"><Image src={`${process.env.NEXT_PUBLIC_BASE ?? ''}/tienda/tela-${p}-${['blanca-lema', 'negra', 'blanca'][i]}.webp`} alt="" fill sizes="(min-width: 64rem) 24vw, 45vw" /></span>)}</div>
    </div>
  </section>
);

/* ───────── Cierre y preguntas ───────── */
export function CierreCta() {
  return (
    <section className="pared sec">
      <div className="caja">
        <h2 className="t-poster t-cierre">Tu próxima mejor versión empieza acá.</h2>
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,32rem)_auto] lg:items-end lg:justify-between">
          <p className="t-lead">Vení a probar una clase. Elegí la sede que te queda mejor y coordinamos día y horario.</p>
          <div className="botones">
            <Boton href="/contacto" tono="tinta">Reservá tu clase de prueba</Boton>
            {getSedes().map((s) => <Boton key={s.id} href={`/contacto?sede=${s.id}`} tono="linea">{s.nombre}</Boton>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export const Preguntas = ({ lista }: { lista: { p: string; r: ReactNode }[] }) => (
  <div>{lista.map((x) => <details key={x.p}><summary>{x.p}<Plus size={24} aria-hidden /></summary><p>{x.r}</p></details>)}</div>
);

export const Galeria = ({ lista }: { lista: Imagen[] }) => (
  <div className="galeria">{lista.slice(0, 3).map((g) => <Foto key={g.alt} img={g} sizes="(min-width: 64rem) 60vw, 100vw" />)}</div>
);
