import { fotos } from '@/data/images';
import { historia } from '@/data/historia';
import { Historia } from '@/components/sections/Historia';
import { avisos, site } from '@/data/site';
import type { Disciplina, Sede } from '@/data/types';
import { getBeneficios, getDisciplina, getDisciplinas, getEpisodios, getEventos, getProfes, getPrendas, getRemeras, getSede, getSedes, getVideosCortos } from '@/lib/content';
import { canal, mensajePrueba } from '@/lib/contacto';
import { sedeJsonLd } from '@/lib/seo';
import { ArmadorConjunto, CatalogoPrendas } from '@/components/sections/Tienda';
import { cuelga } from '@/data/merch';
import { Perchero } from '@/components/sections/Perchero';
import { Banda } from '@/components/ui/Banda';
import { Encendido } from '@/components/ui/Encendido';
import { Dibujo, dibujoDe } from '@/components/ui/Dibujo';
import { Boton, Cabecera, Corte, Enlace, Foto, JsonLd } from '@/components/ui';
import { CierreCta, Comunidad, CuchameIntro, DosSedes, Equipo, EventosIntro, FichaProfe, FichaRemera, FichaVideo, FilaEvento, Galeria, Horarios, PanelesDisciplinas, Preguntas, PrimeraVez, TiendaIntro, SinEventos } from '@/components/sections';
import { Portada } from '@/components/sections/Portada';
import { Reels } from '@/components/sections/Reels';
import { Valores } from '@/components/sections/Valores';
import { profes as equipo, profesEjemplo } from '@/data/coaches';
import { Planilla } from '@/components/sections/Planilla';
import { constancia, logros, planes, valores } from '@/data/planes';
import { Mural } from '@/components/sections/Mural';
import { Podcast } from '@/components/sections/Podcast';
import { DirectorioBeneficios } from '@/components/sections/DirectorioBeneficios';
import { FormularioContacto } from '@/components/forms/FormularioContacto';
import { Tira } from '@/components/media/Tira';
import { Headphones } from '@/components/ui/iconos';
import { Desliza } from '@/components/media/Desliza';
import { Mapa } from '@/components/media/Mapa';

const getRubros = () => [...new Set(getBeneficios().map((b) => b.categoria))];

/* ═════════ Inicio ═════════ */
export function Inicio() {
  return (
    <div className="home">
      <Portada />
      <Banda texto={site.lema} />

      <section className="sec papel">
        <div className="caja manifiesto">
          <h2 className="t-xl">No se trata <b><mark>solamente</mark></b> de entrenar.</h2>
          <Corte img={fotos.bandas} sizes="(min-width: 64rem) 40vw, 100vw" />
          <div className="texto">
            <p className="t-lead">Nacimos en el garage de una casa. Por eso sabemos lo que significa mejorar.</p>
            <p>Crecimos en Florida y después abrimos una segunda casa en Villa Urquiza. Lo que no cambió es el objetivo: que tengas ganas de entrenar, en un lugar cómodo y entre gente amiga.</p>
            <p><Enlace href="/nosotros">Leé nuestra historia</Enlace></p>
          </div>
        </div>
      </section>

      <section className="pared"><div className="caja excusa"><Encendido texto="Si ponías excusas para no entrenar, acá entrenar va a ser la excusa." /><Dibujo nombre="cucho-dedo" /></div></section>

      <section className="tinta pt-[var(--aire)]">
        <div className="caja titulo-fila">
          <div><h2 className="t-xl"><b>Cuatro formas</b> de entrenar.</h2><p className="t-lead mt-6 max-w-2xl">Cucho y Cucha te muestran cada una. Elegí la que va con vos.</p></div>
          <Enlace href="/entrenamiento">Compará las disciplinas</Enlace>
        </div>
        <PanelesDisciplinas />
      </section>

      <section aria-label="Sedes"><h2 className="sr-only">Nuestras dos sedes</h2><DosSedes /></section>
      <PrimeraVez />
      <Comunidad titulo={<>Entrenás acá, ya sos <b><mark>cuchista.</mark></b></>} bajada="Así nos llamamos entre nosotros. Cuchista es quien te pregunta cómo te fue, festeja tu primera dominada y te guarda un lugar en la ronda." />
      <section className="tinta sec"><Reels videos={[...getVideosCortos('instagram'), ...getVideosCortos('youtube')]} /></section>
      <section className="cemento sec"><div className="caja"><div className="titulo-fila"><h2 className="t-xl">Tu perro también es <b><mark>cuchista.</mark></b></h2><div className="grid gap-5 max-w-md"><p className="t-lead">La Cucha es pet friendly. Traelo y sumá su foto al mural.</p><div><Boton href="/mural">Colgá su foto</Boton></div></div></div><Mural /></div></section>
      <Equipo />
      <CuchameIntro />
      <EventosIntro />

      <section className="tinta sec"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl max-w-5xl">Ser parte de La Cucha tiene sus <b><mark className="en-cemento">beneficios.</mark></b></h2></div>
        <p className="t-lead mb-10 max-w-2xl">{getBeneficios().length} marcas y profesionales con descuentos para cuchistas.</p>
        <ul className="rubros t-poster" aria-label="Rubros">{getRubros().map((r, i, l) => <li key={r}>{r}{i < l.length - 1 && ','}</li>)}</ul>
        <div className="mt-10"><Boton href="/beneficios" tono="blanco">Descubrí todos los beneficios</Boton></div>
      </div></section>
      <TiendaIntro />
      <CierreCta />
    </div>
  );
}

/* ═════════ Nosotros ═════════ */
export function Nosotros() {
  return (
    <>
      <Cabecera larga dibujo="pareja" titulo="Entrenar va a ser la excusa" bajada="Somos un espacio de calistenia y fuerza. Nuestro principal objetivo es que tengas ganas de entrenar." />
      <section className="tinta"><div className="tres">{[fotos.bulgaraKettlebell, fotos.lagartija, fotos.remo].map((f) => <Foto key={f.alt} img={f} sizes="34vw" />)}</div></section>
      <section className="sec papel"><div className="caja">
        <div className="manifiesto">
          <h2 className="t-xl">Todo empezó en un <b><mark className="en-tinta">garage.</mark></b></h2>
          <Corte img={fotos.origen} sizes="(min-width: 64rem) 40vw, 100vw" />
          <div className="texto">
            <p className="t-lead">Antes de tener dirección, La Cucha fue el garage de una casa.</p>
            <p>De ahí nos quedó una manera de entrenar: flexible, según las metas de cada uno, en un ambiente cómodo y amistoso.</p>
            <p>La comunidad creció primero en el barrio de Florida. Después llegó la sede de Villa Urquiza.</p>
          </div>
        </div>
      </div></section>
      <section className="cemento sec historia-sec"><div className="caja">
        <h2 className="t-xl">Del garage <b>a dos sedes.</b></h2>
        <Historia hitos={historia} />
      </div></section>
      <section className="pared sec"><div className="caja"><h2 className="t-xl">En qué <b>creemos.</b></h2><Valores /></div></section>
      <Banda texto={site.lemaSecundario} />
      <Comunidad fotos={[fotos.mancuernas, fotos.planchaMancuernas, fotos.fondos, fotos.press, fotos.superman, fotos.swing]} titulo={<>Un día cualquiera entre <b><mark className="raya">cuchistas.</mark></b></>} bajada="Fierros, anillas, charla entre series y alguien que siempre te pide una más." />
      <Equipo foto={fotos.seguimiento} />
      <CierreCta />
    </>
  );
}

/* ═════════ Entrenamiento ═════════ */
export function Entrenamiento() {
  return (
    <>
      <Cabecera larga dibujo="cucho-dedo" titulo="Empezá desde donde estás" bajada="Entrenamiento semipersonalizado, con seguimiento constante y un enfoque según tus gustos y objetivos. Si nunca entrenaste, este también es tu lugar." />
      <section className="tinta"><h2 className="sr-only">Disciplinas</h2><PanelesDisciplinas /></section>
      <section className="sec papel"><div className="caja dos">
        <h2 className="t-xl">¿Cuál va <b>con vos?</b></h2>
        <ul className="lista">
          {getDisciplinas().map((d) => (
            <li key={d.id} className="grid gap-1 lg:grid-cols-2 lg:gap-8 lg:items-center">
              <div><h3 className="t-m">{d.bajada}</h3><p>{d.niveles}</p></div>
              <div><Enlace href={`/entrenamiento/${d.id}`}>{d.nombre}</Enlace></div>
            </li>
          ))}
        </ul>
      </div></section>
      <section className="tinta sec">
        <Tira etiqueta="Videos de ejercicios" copia={getVideosCortos('youtube').map((v) => <li key={`${v.id}-copia`} className="tira-reel copia" aria-hidden><FichaVideo v={v} /></li>)} encabezado={<div><h2 className="t-xl">Mirá <b>cómo se hace.</b></h2><p className="t-lead mt-6 max-w-2xl">Ejercicios explicados en nuestro canal, grabados en La Cucha.</p></div>}>
          {getVideosCortos('youtube').map((v) => <li key={v.id} className="tira-reel"><FichaVideo v={v} /></li>)}
        </Tira>
        <div className="caja mt-8"><Boton href={`${site.youtube}/shorts`} tono="blanco">Ver todos en YouTube</Boton></div>
      </section>
      <CierreCta />
    </>
  );
}

export function DisciplinaVista({ d }: { d: Disciplina }) {
  const profes = getProfes({ disciplina: d.id });
  return (
    <>
      <Cabecera larga titulo={d.nombre} bajada={d.resumen}><Foto img={d.imagen} prioridad className="aspect-[16/10]" sizes="(min-width: 64rem) 58vw, 100vw" /></Cabecera>
      <section className="sec papel"><div className="caja dos">
        <div className="grid content-start gap-10"><h2 className="t-xl">{d.bajada}.</h2><Dibujo nombre={dibujoDe[d.id]} className="max-w-md" /></div>
        <div className="texto"><p className="t-lead">{d.queEs}</p><p><strong>Cómo se entrena. </strong>{d.enfoque}</p><p><strong>Para quién. </strong>{d.niveles}</p><p><Boton href={`/contacto?disciplina=${d.id}`}>Probá una clase</Boton></p></div>
      </div></section>
      <section className="pared sec"><div className="caja dos dos-par">
        <div><h2 className="t-l mb-6">Qué buscamos</h2><ul className="lista t-lead">{d.objetivos.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2 className="t-l mb-6">Qué te llevás</h2><ul className="lista t-lead">{d.beneficios.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>
      <section className="sec papel"><div className="caja">
        <Galeria lista={d.galeria} />
        {profes.length > 0 && <div className="mt-16"><h2 className="t-l mb-8">Con quién entrenás</h2><div className="figus">{profes.map((p) => <FichaProfe key={p.id} p={p} />)}</div></div>}
        <div className="mt-16"><h2 className="t-l mb-5">También podés probar</h2><ul className="flex flex-wrap gap-x-8">{getDisciplinas().filter((x) => x.id !== d.id).map((x) => <li key={x.id}><Enlace href={`/entrenamiento/${x.id}`}>{x.nombre}</Enlace></li>)}</ul></div>
      </div></section>
      <CierreCta />
    </>
  );
}

/* ═════════ Sedes ═════════ */
export function Sedes() {
  return (
    <>
      <Cabecera dibujo="pareja" titulo="Dos sedes, una cucha" larga bajada="Elegí la que te queda más cerca. La forma de entrenar es la misma en las dos." />
      <h2 className="sr-only">Nuestras sedes</h2>
      <DosSedes />
      <CierreCta />
    </>
  );
}

export function SedeVista({ s }: { s: Sede }) {
  const c = canal(s, mensajePrueba(s));
  const profes = getProfes({ sede: s.id });
  const otra = getSedes().find((x) => x.id !== s.id)!;
  return (
    <>
      <JsonLd data={sedeJsonLd(s)} />
      <Cabecera fondo={s.id === 'florida' ? 'tinta' : 'pared'} titulo={s.nombre} bajada={s.intro} />
      {s.fotos[1] && <Foto img={s.fotos[1]} prioridad className="h-[48vw] max-h-[42rem]" />}
      <section className="sec papel"><div className="caja dos">
        <div className="grid content-start gap-8">
          <h2 className="t-l">Visitanos</h2>
          <dl className="grid gap-6 t-lead">
            <div><dt className="font-bold">Dirección</dt><dd>{s.direccion}, {s.localidad}{s.localidad === s.nombre && `, ${s.region}`}</dd></div>
            <div><dt className="font-bold">Horarios</dt><dd><Horarios sede={s} /></dd></div>
          </dl>
          <div className="botones">
            <Boton href={`/contacto?sede=${s.id}`}>Reservá tu clase de prueba</Boton>
            <Boton href={c.url} tono="linea">{c.tipo === 'whatsapp' ? 'WhatsApp' : 'Instagram'}</Boton>
          </div>
        </div>
        <Mapa sede={s} />
      </div></section>
      <section className="tinta sec"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl">Lo que vas a <b>usar.</b></h2></div>
        <Galeria lista={s.fotos.filter((_, i) => i !== 1)} />
        <p className="t-lead mt-8 max-w-3xl">Barras, mancuernas, kettlebells y todo lo necesario para entrenar con tu propio peso.</p>
      </div></section>
      <section className="papel sec"><div className="caja dos">
        <div><h2 className="t-xl">Qué podés <b>entrenar.</b></h2></div>
        <ul className="lista">{s.disciplinas.map((id) => { const d = getDisciplina(id)!; return <li key={id} className="grid gap-1 lg:grid-cols-2 lg:gap-8"><Enlace href={`/entrenamiento/${id}`}>{d.nombre}</Enlace><p>{d.resumen}</p></li>; })}</ul>
      </div></section>
      {profes.length > 0 && <section className="papel pb-[var(--aire)]"><div className="caja"><h2 className="t-xl mb-10">Los profes de {s.nombre}.</h2><div className="figus">{profes.map((p) => <FichaProfe key={p.id} p={p} />)}</div></div></section>}
      <section className="papel pb-[var(--aire)]"><div className="caja dos">
        <div className="con-dibujo"><h2 className="t-xl">Antes de <b>venir.</b></h2><Dibujo nombre="cucha-dedo" /></div>
        <Preguntas lista={[
          { p: '¿Tengo que tener experiencia?', r: 'No. Podés empezar desde cero: cada ejercicio tiene una versión para tu nivel.' },
          { p: '¿Cómo coordino la clase de prueba?', r: 'Completá el formulario o escribinos. Vemos juntos el día y el horario.' },
          { p: '¿Cómo se entrena?', r: 'En grupos semipersonalizados: tenés tu planificación y un profe que te sigue de cerca.' },
          { p: '¿Cómo llego?', r: `Estamos en ${s.direccion}, ${s.localidad}. Desde esta página podés abrir la ubicación en Google Maps.` },
          { p: '¿Qué pasa si tengo una lesión?', r: 'Contanos antes de empezar y consultá con tu médico. Con esa información el profe adapta el trabajo.' },
          { p: '¿Y si me queda mejor la otra sede?', r: <>También estamos en {otra.nombre}: {otra.direccion}.</> },
        ]} />
      </div></section>
      <CierreCta />
    </>
  );
}

/* ═════════ Profes ═════════ */
export function Profes() {
  const lista = [...equipo, ...profesEjemplo];
  return (
    <>
      <Cabecera larga dibujo="cucho-parado" titulo="Los que están todos los días" bajada="Saben cuándo pedirte una más y cuándo decirte que pares." />
      <section className="sec papel"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl">Conocelos por <b><mark>su apodo.</mark></b></h2><p className="t-lead max-w-md">Qué les sale mejor, dónde encontrarlos y a qué hora.</p></div>
        <div className="figus">{lista.map((p, n) => <FichaProfe key={p.id} p={p} n={n} />)}</div>
        {lista.some((p) => p.ejemplo) && <p className="mt-10 max-w-2xl">Estamos completando las fichas del equipo. Las que dicen “Ejemplo” muestran cómo van a quedar.</p>}
      </div></section>
      <section className="tinta sec"><div className="caja">
        <h2 className="t-xl">Divertirse también es <b><mark className="raya">en serio.</mark></b></h2>
        <dl className="logros">
          <div><dt>Con planificación</dt><dd>Cada plan se arma según tu objetivo y tu nivel.</dd></div>
          <div><dt>En grupos semipersonalizados</dt><dd>Entrenás con otros cuchistas, cada uno con su plan.</dd></div>
          <div><dt>Con seguimiento</dt><dd>Hay un profe mirando cómo te movés, de la entrada en calor a la última serie.</dd></div>
        </dl>
      </div></section>
      <CierreCta />
    </>
  );
}

/* ═════════ Cuchame ═════════ */
export function Cuchame() {
  const eps = getEpisodios();
  const videos = getVideosCortos('instagram');
  return (
    <>
      <header className="pared cab cab-cuchame">
        <h1 className="caja"><span className="t-poster cuchame-titulo block">Cuchame</span></h1>
        <div className="caja mt-8 lg:mt-12 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]"><div className="grid gap-6 justify-items-start md:pb-16"><p className="t-l max-w-3xl bajada-cuchame">Escuchá, mirá y conocé otra parte de La Cucha.</p><a className="btn btn-tinta" href="#episodios"><Headphones size={22} aria-hidden />Escuchá el último</a></div><Dibujo nombre="cucha-dedo" /></div>
      </header>
      <Banda texto="Escuchá, mirá, cuchá" tono="tinta" />
      <section className="sec pared" id="episodios"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl">El último <b>y los demás.</b></h2><Boton href={site.youtube} tono="tinta">Suscribite en YouTube</Boton></div>
        <Podcast lista={eps} />
      </div></section>
      <section className="sec tinta" id="reels"><div className="caja">
        <h2 className="t-xl mb-10">Reels y <b>videos.</b></h2>
        <Desliza etiqueta="Reels" ancho="56%"><div className="reels">{videos.map((v) => <FichaVideo key={v.id} v={v} />)}</div></Desliza>
        <div className="mt-8"><Boton href={`${site.instagram.url}reels/`} tono="blanco">Ver los Reels en Instagram</Boton></div>
      </div></section>
      <CierreCta />
    </>
  );
}

/* ═════════ Eventos ═════════ */
export function Eventos() {
  const { proximos, pasados } = getEventos();
  return (
    <>
      <Cabecera titulo="Eventos y talleres" larga dibujo="pareja" bajada="Workshops, clínicas, clases especiales y encuentros para aprender algo nuevo o simplemente juntarse." />
      <section className="sec papel"><div className="caja">
        {proximos.length ? <><h2 className="t-xl mb-10">Lo que <b>se viene.</b></h2>{proximos.map((e) => <FilaEvento key={e.id} e={e} />)}</> : <SinEventos />}
      </div></section>
      {pasados.length > 0 && <section className="tinta sec"><div className="caja"><h2 className="t-xl mb-10">Ya <b>pasó.</b></h2>{pasados.map((e) => <FilaEvento key={e.id} e={e} pasado />)}</div></section>}
      <section className="pared sec"><div className="caja dos">
        <h2 className="t-xl">¿Querés dar <b>un taller?</b></h2>
        <div className="texto"><p className="t-lead">Si tenés algo para enseñar y te gustaría hacerlo en La Cucha, contanos tu propuesta.</p><p><Boton href="/contacto?motivo=eventos" tono="tinta">Proponé una actividad</Boton></p></div>
      </div></section>
    </>
  );
}

/* ═════════ Beneficios ═════════ */
export function Beneficios() {
  const lista = getBeneficios();
  return (
    <>
      <Cabecera dibujo="cucho-dedo" titulo="Beneficios" bajada={`${lista.length} marcas y profesionales con descuentos para cuchistas, la gente que entrena en La Cucha.`} />
      <section className="sec papel"><div className="caja">
        {lista.length ? <DirectorioBeneficios lista={lista} /> : <div className="dos">
          <h2 className="t-xl">Estamos <b>actualizando</b> el listado.</h2>
          <div className="texto"><p className="t-lead">Preferimos mostrarte sólo beneficios vigentes. Si ya entrenás con nosotros, preguntá en tu sede cuáles están activos.</p>
            <Boton href="/contacto?motivo=consulta" tono="tinta">Consultanos</Boton></div>
        </div>}
      </div></section>
      <section className="pared sec"><div className="caja">
        <h2 className="t-xl max-w-6xl">¿Tenés una marca o servicio? <b>Sumate</b> a la comunidad.</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,36rem)_auto] lg:justify-between lg:items-end"><p className="t-lead">Ofrecé un beneficio a los cuchistas de nuestras dos sedes. Contanos qué hacés y lo vemos juntos.</p><div><Boton href="/contacto?motivo=marca" tono="tinta">Proponé un beneficio</Boton></div></div>
      </div></section>
    </>
  );
}

/* ═════════ Tienda ═════════ */
export function Tienda() {
  const prendas = getPrendas(), remeras = getRemeras();
  const dibujadas = prendas.filter((p) => p.zona);
  // Las que cuelgan como tela no se repiten en el catálogo.
  const colgadas = prendas.filter(cuelga), resto = prendas.filter((p) => !cuelga(p));
  return (
    <>
      <Cabecera dibujo="cucho-parado" titulo="Tienda" bajada="La ropa de La Cucha, para entrenar y para todo lo demás. Tocá la tela, elegí la tuya y consultanos." />
      {colgadas.length > 0 && <section className="sec cemento"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl">Agarralas, <b>no muerden.</b></h2><p className="t-lead max-w-md">Tirá de la tela con el dedo o con el mouse.</p></div>
        <Perchero prendas={colgadas} />
        <p className="mt-10 max-w-2xl">Los diseños y colores son de muestra. Consultanos por modelos, talles, precios y stock.</p>
      </div></section>}
      {avisos.armarConjunto && dibujadas.length > 0 && <section className="sec pared"><div className="caja"><ArmadorConjunto prendas={dibujadas} /></div></section>}
      {resto.length > 0 && <section className="sec papel"><div className="caja">
        <h2 className="t-xl">Prenda <b>por prenda.</b></h2>
        <CatalogoPrendas prendas={resto} />
        <p className="mt-10 max-w-2xl">Consultanos por modelos, talles, precios y stock.</p>
      </div></section>}
      {remeras.length > 0 && <section className="sec tinta">
        <Tira etiqueta="Remeras de otros años" encabezado={<div><h2 className="t-xl">Las de <b>otros años.</b></h2><p className="t-lead mt-6 max-w-2xl">Un archivo de remeras transpiradas.</p></div>}>
          {remeras.map((r) => <li className="tira-remera" key={r.id}><FichaRemera r={r} /></li>)}
        </Tira>
      </section>}
      <CierreCta />
    </>
  );
}

/* ═════════ Contacto ═════════ */
export function Contacto() {
  return (
    <>
      <Cabecera dibujo="cucha-dedo" titulo="Vení a probar" bajada="Respondé cuatro preguntas y seguimos por WhatsApp." />
      <section className="sec papel"><div className="caja grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <FormularioContacto />
        <aside className="directo">
          <h2 className="t-l">O escribinos directo</h2>
          {getSedes().map((s) => { const c = canal(s, mensajePrueba(s)); return (
            <div key={s.id}>
              <h3 className="t-m">{s.nombre}</h3><p>{s.direccion}<br />{s.localidad === s.nombre ? s.region : s.localidad}</p>
              <div className="flex flex-wrap items-center gap-x-6">
                {c.tipo === 'whatsapp' && <Enlace href={c.url}>WhatsApp</Enlace>}
                <Enlace href={`/sedes/${s.id}`}>Horarios y mapa</Enlace>
                              </div>
            </div>); })}
          <div><h3 className="t-m">Instagram</h3><Enlace href={site.instagram.url}>@{site.instagram.usuario}</Enlace></div>
          <div><h3 className="t-m">Mail</h3><a className="link" href={`mailto:${site.email}`}>{site.email}</a></div>
        </aside>
      </div></section>
    </>
  );
}

export function NoEncontrada() {
  return <Cabecera larga dibujo="salto" titulo="Acá no hay nada para entrenar" bajada={<>La página que buscás no existe o cambió de lugar. <br /><br /><Boton href="/">Volver al inicio</Boton></>} />;
}

export { getDisciplina, getSede };

/* ═════════ Planes y valores ═════════ */
const pesos = (n: number) => `$${n.toLocaleString('es-AR')}`;
export function Planes() {
  return (
    <>
      <Cabecera dibujo="barra" titulo="Elegí cuántos días venís" bajada="El plan es mensual. Pagando en efectivo tenés descuento." />
      <section className="papel sec"><div className="caja">
        <table className="valores-plan">
          <caption className="sr-only">Valores mensuales según las veces por semana</caption>
          <thead><tr><th scope="col">Por semana</th><th scope="col">En efectivo</th><th scope="col">Precio de lista</th></tr></thead>
          <tbody>{planes.map((p) => <tr key={p.dias}><th scope="row"><b>{p.dias}</b> veces</th><td>{pesos(p.efectivo)}</td><td>{pesos(p.lista)}</td></tr>)}</tbody>
        </table>
        <div className="valores-pie"><p>Valores vigentes desde {valores.vigencia}.</p><Boton href="/contacto">Reservá tu clase de prueba</Boton></div>
      </div></section>
      <section className="cemento sec"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl">Venís y ya sabés <b><mark>qué hacer.</mark></b></h2><p className="t-lead max-w-md">Tu plan llega en una planilla. Está dividido por días, y cada ejercicio tiene su video.</p></div>
        <Planilla />
        <dl className="planilla-guia">
          <div><dt>Letra</dt><dd>Agrupa los ejercicios que van juntos.</dd></div>
          <div><dt>Series y reps</dt><dd>Cuántas vueltas y cuántas repeticiones.</dd></div>
          <div><dt>Carga</dt><dd>El peso va en tu planilla, según tu nivel.</dd></div>
          <div><dt>Cómo te fue</dt><dd>Anotás si te costó o si podés ir por más.</dd></div>
        </dl>
        <p className="mt-8">Es un ejemplo de tres días. El tuyo se arma según tu objetivo.</p>
      </div></section>
      <section className="tinta sec"><div className="caja">
        <h2 className="t-xl">Venir también <b><mark className="raya">suma.</mark></b></h2>
        <p className="t-lead mt-6 max-w-2xl">Cada cuchista junta logros en su planilla. Estos son por días de entrenamiento.</p>
        <ol className="constancia">{constancia.map(([n, dias]) => <li key={n}><b>{dias}</b><span>días, {n}</span></li>)}</ol>
        <dl className="logros">{logros.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div></section>
      <CierreCta />
    </>
  );
}

/* ═════════ Mural de perros ═════════ */
export function MuralPerros() {
  return (
    <>
      <Cabecera fondo="pared" dibujo="pareja" titulo="Traé a tu perro" bajada="La Cucha es pet friendly. Mirá el mural y colgá la foto del tuyo." />
      <section className="tinta sec"><div className="caja"><Mural cargar /></div></section>
      <CierreCta />
    </>
  );
}
