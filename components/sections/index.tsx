import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Disciplina, DisciplinaId, Episodio, Evento, Imagen, Profe, Remera, Sede, VideoCorto } from '@/data/types';
import { fotos } from '@/data/images';
import { site } from '@/data/site';
import { getDisciplinas, getEpisodios, getEventos, getRemeras, getSede, getSedes } from '@/lib/content';
import { Dibujo } from '@/components/ui/Dibujo';
import { Boton, Enlace, Foto } from '@/components/ui';
import { Play, Plus } from '@/components/ui/iconos';
import { Tira } from '@/components/media/Tira';
import { VideoYouTube } from '@/components/media/VideoYouTube';

/* ───────── Disciplinas ───────── */
const fondoPanel: Record<DisciplinaId, string> = { acondicionamiento: 'tinta', calistenia: 'pared', 'bienestar-y-salud': 'rojo', 'preparacion-fisica': 'gris' };

export function PanelesDisciplinas({ lista = getDisciplinas() }: { lista?: Disciplina[] }) {
  return (
    <div className="paneles">
      {lista.map((d) => (
        <article className={`panel ${fondoPanel[d.id]}`} key={d.id}>
          <Dibujo nombre={d.id} />
          <div className="panel-txt">
            <h3 className="t-l"><Link href={`/entrenamiento/${d.id}`}>{d.nombre}</Link></h3>
            <div className="panel-mas">
              <p>{d.resumen}</p>
              <p className="t-chico font-semibold">{d.niveles}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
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
    <div className="sedes">
      {getSedes().map((s, i) => (
        <article className={`sede ${i % 2 ? 'tinta' : 'pared'}`} key={s.id}>
          <div>
            <h3 className="t-poster">{s.nombre}</h3>
            <p className="t-lead mt-5 max-w-md">{s.intro}</p>
          </div>
          <dl>
            <div><dt>Dónde</dt><dd>{s.direccion}<br />{s.localidad === s.nombre ? s.region : s.localidad}</dd></div>
            <div><dt>Cuándo</dt><dd><Horarios sede={s} /></dd></div>
          </dl>
          <div className="botones">
            <Boton href={`/contacto?sede=${s.id}`}>Entrená en {s.nombre}</Boton>
            <Boton href={`/sedes/${s.id}`} tono="linea">Conocé la sede</Boton>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ───────── Primera vez ───────── */
const pasos = [
  { dibujo: 'cucha', t: 'Elegí tu sede', d: 'Villa Urquiza o Florida, la que te quede más cerca.' },
  { dibujo: 'mensaje', t: 'Escribinos', d: 'Completás el formulario y se abre WhatsApp con el mensaje listo.' },
  { dibujo: 'pesa', t: 'Vení a probar', d: 'Coordinamos día y horario. No hace falta experiencia.' },
] as const;

export function PrimeraVez() {
  return (
    <section className="gris sec"><div className="caja">
      <div className="titulo-fila"><h2 className="t-xl">Tu <b>primera vez.</b></h2><Boton href="/contacto">Reservá tu clase de prueba</Boton></div>
      <ol className="pasos">{pasos.map((p) => <li key={p.t}><Dibujo nombre={p.dibujo} /><h3 className="t-m">{p.t}</h3><p>{p.d}</p></li>)}</ol>
    </div></section>
  );
}

/* ───────── Comunidad ───────── */
const piezas: { img: Imagen; ancho: string }[] = [
  { img: fotos.primeraDominada, ancho: '4/5' },
  { img: fotos.pelota, ancho: '4/5' },
  { img: fotos.colgada, ancho: '1/1' },
  { img: fotos.hollow, ancho: '4/5' },
  { img: fotos.oso, ancho: '1/1' },
  { img: fotos.detalle, ancho: '4/5' },
];

export function Comunidad({ titulo, bajada }: { titulo: ReactNode; bajada: ReactNode }) {
  return (
    <section className="sec blanco">
      <Tira etiqueta="Fotos de La Cucha" encabezado={<div><h2 className="t-xl">{titulo}</h2><p className="t-lead mt-6 max-w-2xl">{bajada}</p></div>}>
        {piezas.map((p) => (
          <li key={p.img.alt} style={{ aspectRatio: p.ancho }}><Foto img={p.img} sizes="(min-width: 64rem) 40vw, 85vw" /></li>
        ))}
      </Tira>
    </section>
  );
}

/* ───────── Reels y Shorts ───────── */
export const FichaVideo = ({ v }: { v: VideoCorto }) => (
  <a className="reel tinta" href={v.url} target="_blank" rel="noopener">
    {v.miniatura && <Foto img={v.miniatura} sizes="(min-width: 48rem) 20vw, 50vw" />}
    <span className="reel-play"><Play fill="currentColor" size={18} aria-hidden /></span>
    <strong>{v.titulo}</strong>
  </a>
);

/* ───────── Profes ───────── */
export function FichaProfe({ p }: { p: Profe }) {
  return (
    <article className="profe">
      {p.retrato && <Foto img={p.retrato} sizes="(min-width: 64rem) 30vw, 100vw">
        {p.apodo && <div className="etiqueta" style={{ left: 0, bottom: 0 }}><b style={{ fontSize: '1.125rem', padding: '.4rem .9rem' }}>{p.apodo}</b></div>}
      </Foto>}
      <h3 className="t-m mt-4">{p.nombre}</h3>
      {p.rol && <p>{p.rol}</p>}
      {p.especialidades.length > 0 && <p className="t-chico mt-1">{p.especialidades.join(', ')}</p>}
      {p.formacion.length > 0 && <ul className="t-chico mt-2">{p.formacion.map((f) => <li key={f}>{f}</li>)}</ul>}
      {p.filosofia && <p className="mt-3">{p.filosofia}</p>}
      {p.sedes.length > 0 && <p className="t-chico mt-2 font-semibold">{p.sedes.map((s) => getSede(s)?.nombre).join(' y ')}</p>}
      {p.instagram && <Enlace href={`https://www.instagram.com/${p.instagram}/`}>Instagram de {p.apodo ?? p.nombre}</Enlace>}
    </article>
  );
}

export function Equipo() {
  return (
    <section className="tinta equipo">
      <Foto img={fotos.equipo} />
      <div className="caja equipo-txt">
        <div>
          <h2 className="t-xl">Alguien <b>te mira</b> entrenar.</h2>
          <p className="t-lead mt-4 max-w-2xl">Entrenás con tu planificación, en grupos semipersonalizados y con seguimiento constante de un profe.</p>
        </div>
        <div className="mt-6 lg:mt-0"><Boton href="/profes" tono="blanco">Conocé al equipo</Boton></div>
      </div>
    </section>
  );
}

/* ───────── Cuchame ───────── */
export function Episodios({ lista = getEpisodios() }: { lista?: Episodio[] }) {
  return (
    <ul className="episodios">
      {lista.map((e, i) => (
        <li key={e.id} id={e.id} className="episodio">
          {e.youtubeId && <VideoYouTube id={e.youtubeId} titulo={`${e.titulo}, con ${e.invitado}`} portada={e.miniatura} />}
          <div className={i ? 'mt-4' : ''}>
            <h3 className={i ? 't-m' : 't-l'}>{e.invitado ?? e.titulo}</h3>
            {e.invitado && <p className={i ? '' : 't-lead mt-2'}>{e.titulo}</p>}
            {e.descripcion && <p className="mt-2">{e.descripcion}</p>}
            {e.duracion && <p className="t-chico mt-1">{[e.fecha && fechaLarga(e.fecha), duracion(e.duracion)].filter(Boolean).join(', ')}</p>}
            {e.youtubeId && <Enlace href={`https://www.youtube.com/watch?v=${e.youtubeId}`}>Ver en YouTube</Enlace>}
          </div>
        </li>
      ))}
    </ul>
  );
}

const duracion = (d: string) => { const p = d.split(':').map(Number); return p.length === 3 ? `${p[0]} h ${p[1]} min` : `${p[0]} min`; };

export function CuchameIntro() {
  return (
    <section className="rojo sec overflow-hidden">
      <p className="caja t-poster cuchame-titulo" aria-hidden>Cuchame</p>
      <div className="caja mt-10 lg:mt-16">
        <div className="titulo-fila">
          <h2 className="t-l max-w-4xl"><span className="sr-only">Cuchame. </span>Una comunidad que también se cuenta.</h2>
          <Boton href="/cuchame" tono="tinta">Explorá Cuchame</Boton>
        </div>
        <Episodios lista={getEpisodios().slice(0, 4)} />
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
    <section className="blanco sec"><div className="caja">
      {proximos.length === 0 ? <SinEventos conBoton /> : <>
        <div className="titulo-fila"><h2 className="t-xl">Lo que <b>se viene.</b></h2><Boton href="/eventos" tono="tinta">Ver actividades</Boton></div>
        {proximos.slice(0, 3).map((e) => <FilaEvento key={e.id} e={e} />)}
      </>}
    </div></section>
  );
}

/* ───────── Remeras ───────── */
export const FichaRemera = ({ r, grande = false }: { r: Remera; grande?: boolean }) => (
  <figure className="remera">
    <div className="remera-foto">
      {r.imagen.src ? <Foto img={r.imagen} className="h-full" sizes={grande ? '(min-width: 64rem) 55vw, 100vw' : '(min-width: 64rem) 25vw, 70vw'} />
        : <svg viewBox="0 0 200 200" aria-hidden><path d="M72 28 28 48 12 88l28 12 10-14v88h100V86l10 14 28-12-16-40-44-20c-4 12-14 18-28 18S76 40 72 28Z" /></svg>}
    </div>
    {(r.anio || r.nombre) && <figcaption>{r.anio && <strong className="t-m">{r.anio}</strong>}{r.nombre && <span>{r.nombre}</span>}</figcaption>}
  </figure>
);

export function RemerasIntro() {
  const { actual, anteriores } = getRemeras();
  return (
    <section className="blanco sec">
      <Tira etiqueta="Remeras de La Cucha" encabezado={<div><h2 className="t-xl">La Cucha se lleva <b>puesta.</b></h2><p className="t-lead mt-6 max-w-2xl">La remera de ahora y las de otros años.</p></div>}>
        {[...actual, ...anteriores].map((r) => <li className="tira-remera" key={r.id}><FichaRemera r={r} /></li>)}
      </Tira>
      <div className="caja mt-8"><Boton href="/remeras" tono="tinta">Ver las remeras</Boton></div>
    </section>
  );
}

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
