import { fotos } from '@/data/images';
import { historia } from '@/data/historia';
import { site } from '@/data/site';
import type { Disciplina, Sede } from '@/data/types';
import { getBeneficios, getDisciplina, getDisciplinas, getEpisodios, getEventos, getProfes, getPrendas, getRemeras, getSede, getSedes, getVideosCortos } from '@/lib/content';
import { canal, mensajePrueba } from '@/lib/contacto';
import { sedeJsonLd } from '@/lib/seo';
import { ArmadorConjunto, CatalogoPrendas } from '@/components/sections/Tienda';
import { Banda } from '@/components/ui/Banda';
import { Encendido } from '@/components/ui/Encendido';
import { Dibujo } from '@/components/ui/Dibujo';
import { Boton, Cabecera, Corte, Enlace, Foto, JsonLd } from '@/components/ui';
import { CierreCta, Episodios, Comunidad, CuchameIntro, DosSedes, Equipo, EventosIntro, FichaProfe, FichaRemera, FichaVideo, FilaEvento, Galeria, Horarios, PanelesDisciplinas, Preguntas, PrimeraVez, TiendaIntro, SinEventos } from '@/components/sections';
import { DirectorioBeneficios } from '@/components/sections/DirectorioBeneficios';
import { FormularioContacto } from '@/components/forms/FormularioContacto';
import { Tira } from '@/components/media/Tira';
import { Mapa } from '@/components/media/Mapa';

const getRubros = () => [...new Set(getBeneficios().map((b) => b.categoria))];

/* ═════════ Inicio ═════════ */
export function Inicio() {
  return (
    <div className="home">
      <section className="hero tinta">
        <div className="hero-foto"><Corte img={fotos.hero} sizes="(min-width: 48rem) 74vw, 100vw" prioridad abre={false} /></div>
        <div className="caja hero-pie">
          <h1 className="t-poster" aria-label={site.lema}>
            <span aria-hidden>Se&nbsp;</span><span aria-hidden>mejora</span><i aria-hidden /><span aria-hidden>o se&nbsp;</span><span aria-hidden>mejora</span>
          </h1>
          <div className="hero-fila">
            <p className="t-lead">Un espacio para entrenar, descubrir de qué sos capaz y formar parte de algo más grande.</p>
            <div className="botones"><Boton href="/contacto">Quiero entrenar</Boton><Boton href="/nosotros" tono="linea">Conocé La Cucha</Boton></div>
          </div>
        </div>
      </section>
      <Banda texto={site.lema} />

      <section className="sec blanco">
        <div className="caja manifiesto">
          <h2 className="t-xl">No se trata <b>solamente</b> de entrenar.</h2>
          <Corte img={fotos.comunidad} sizes="(min-width: 64rem) 40vw, 100vw" />
          <div className="texto">
            <p className="t-lead">Nacimos en el garage de una casa. Por eso sabemos lo que significa mejorar.</p>
            <p>Crecimos en Florida y después abrimos una segunda casa en Villa Urquiza. Lo que no cambió es el objetivo: que tengas ganas de entrenar, en un lugar cómodo y entre gente amiga.</p>
            <p><Enlace href="/nosotros">Leé nuestra historia</Enlace></p>
          </div>
        </div>
      </section>

      <section className="pared"><div className="caja excusa"><Encendido texto="Si ponías excusas para no entrenar, acá entrenar va a ser la excusa." /><Dibujo nombre="excusa" /></div></section>

      <section className="tinta pt-[var(--aire)]">
        <div className="caja titulo-fila">
          <div><h2 className="t-xl"><b>Cuatro formas</b> de entrenar.</h2><p className="t-lead mt-6 max-w-2xl">Cucho y Cucha te muestran cada una. Elegí la que va con vos.</p></div>
          <Enlace href="/entrenamiento">Compará las disciplinas</Enlace>
        </div>
        <PanelesDisciplinas />
      </section>

      <section aria-label="Sedes"><h2 className="sr-only">Nuestras dos sedes</h2><DosSedes /></section>
      <PrimeraVez />
      <Comunidad titulo={<>No venís solamente a <b>entrenar.</b></>} bajada="Venís a encontrarte con gente que te pregunta cómo te fue, que festeja tu primera dominada y que te guarda un lugar en la ronda." />
      <Equipo />
      <CuchameIntro />
      <EventosIntro />

      <section className="tinta sec"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl max-w-5xl">Ser parte de La Cucha tiene sus <b>beneficios.</b></h2></div>
        <p className="t-lead mb-10 max-w-2xl">{getBeneficios().length} marcas y profesionales con descuentos para quienes entrenan acá.</p>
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
      <Cabecera larga dibujo="cucha" titulo="Entrenar va a ser la excusa" bajada="Somos un espacio de calistenia y fuerza. Nuestro principal objetivo es que tengas ganas de entrenar." />
      <section className="tinta"><div className="tres">{[fotos.pelota, fotos.comunidad, fotos.hollow].map((f) => <Foto key={f.alt} img={f} sizes="34vw" />)}</div></section>
      <section className="sec blanco"><div className="caja">
        <div className="manifiesto">
          <h2 className="t-xl">Todo empezó en un <b>garage.</b></h2>
          <Corte img={fotos.origen} sizes="(min-width: 64rem) 40vw, 100vw" />
          <div className="texto">
            <p className="t-lead">Antes de tener dirección, La Cucha fue el garage de una casa.</p>
            <p>De ahí nos quedó una manera de entrenar: flexible, según las metas de cada uno, en un ambiente cómodo y amistoso.</p>
            <p>La comunidad creció primero en el barrio de Florida. Cuando quedó chico, llegó la sede de Villa Urquiza. Avisale a tu perro que hay lugar.</p>
          </div>
        </div>
      </div></section>
      <section className="papel sec"><div className="caja dos">
        <div className="historia-titulo"><h2 className="t-xl">Del garage <b>a dos sedes.</b></h2></div>
        <ol className="historia">
          {historia.map((h) => <li key={h.titulo}>{h.anio && <p className="anio">{h.anio}</p>}<h3>{h.titulo}</h3><p className="t-lead">{h.texto}</p></li>)}
        </ol>
      </div></section>
      <section className="pared sec"><div className="caja dos">
        <div className="con-dibujo"><h2 className="t-xl">En qué <b>creemos.</b></h2><Dibujo nombre="mate" /></div>
        <ul className="lista t-lead">
          <li><strong>La constancia le gana a la motivación.</strong> Venir un día sin ganas también cuenta.</li>
          <li><strong>Tu progreso se compara con vos.</strong> Con quien eras hace un mes, con nadie más.</li>
          <li><strong>Moverse se aprende.</strong> Preguntá, probá y equivocate tranquilo.</li>
          <li><strong>Disfrutarlo es parte del plan.</strong> Lo que te gusta, lo sostenés.</li>
        </ul>
      </div></section>
      <Banda texto={site.lemaSecundario} />
      <Comunidad titulo={<>Así se ve un <b>día cualquiera.</b></>} bajada="Fierros, anillas, charla entre series y alguien que siempre te pide una más." />
      <Equipo />
      <CierreCta />
    </>
  );
}

/* ═════════ Entrenamiento ═════════ */
export function Entrenamiento() {
  return (
    <>
      <Cabecera larga dibujo="soga" titulo="Empezá desde donde estás" bajada="Entrenamiento semipersonalizado, con seguimiento constante y un enfoque según tus gustos y objetivos. Si nunca entrenaste, este también es tu lugar." />
      <section className="tinta"><h2 className="sr-only">Disciplinas</h2><PanelesDisciplinas /></section>
      <section className="sec blanco"><div className="caja dos">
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
        <Tira etiqueta="Videos de ejercicios" encabezado={<div><h2 className="t-xl">Mirá <b>cómo se hace.</b></h2><p className="t-lead mt-6 max-w-2xl">Ejercicios explicados en nuestro canal, grabados en La Cucha.</p></div>}>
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
      <section className="sec blanco"><div className="caja dos">
        <div className="grid content-start gap-10"><h2 className="t-xl">{d.bajada}.</h2><Dibujo nombre={d.id} className="max-w-md" /></div>
        <div className="texto"><p className="t-lead">{d.queEs}</p><p><strong>Cómo se entrena. </strong>{d.enfoque}</p><p><strong>Para quién. </strong>{d.niveles}</p><p><Boton href={`/contacto?disciplina=${d.id}`}>Probá una clase</Boton></p></div>
      </div></section>
      <section className="pared sec"><div className="caja dos dos-par">
        <div><h2 className="t-l mb-6">Qué buscamos</h2><ul className="lista t-lead">{d.objetivos.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2 className="t-l mb-6">Qué te llevás</h2><ul className="lista t-lead">{d.beneficios.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>
      <section className="sec blanco"><div className="caja">
        <Galeria lista={d.galeria} />
        {profes.length > 0 && <div className="mt-16"><h2 className="t-l mb-8">Con quién entrenás</h2><div className="profes">{profes.map((p) => <FichaProfe key={p.id} p={p} />)}</div></div>}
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
      <Cabecera dibujo="correr" titulo="Dos sedes, una cucha" larga bajada="Elegí la que te queda más cerca. La forma de entrenar es la misma en las dos." />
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
  const equipamiento = [fotos.equipamiento, fotos.anillas, fotos.acondicionamiento];
  return (
    <>
      <JsonLd data={sedeJsonLd(s)} />
      <Cabecera fondo={s.id === 'florida' ? 'tinta' : 'pared'} titulo={s.nombre} bajada={s.intro} />
      {s.fotos[0] && <Foto img={s.fotos[0]} prioridad className="h-[48vw] max-h-[42rem]" />}
      <section className="sec blanco"><div className="caja dos">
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
        <Galeria lista={s.fotos.length > 3 ? s.fotos.slice(1) : equipamiento} />
        <p className="t-lead mt-8 max-w-3xl">Barras, mancuernas, kettlebells y todo lo necesario para entrenar con tu propio peso.</p>
      </div></section>
      <section className="blanco sec"><div className="caja dos">
        <div><h2 className="t-xl">Qué podés <b>entrenar.</b></h2></div>
        <ul className="lista">{s.disciplinas.map((id) => { const d = getDisciplina(id)!; return <li key={id} className="grid gap-1 lg:grid-cols-2 lg:gap-8"><Enlace href={`/entrenamiento/${id}`}>{d.nombre}</Enlace><p>{d.resumen}</p></li>; })}</ul>
      </div></section>
      {profes.length > 0 && <section className="blanco pb-[var(--aire)]"><div className="caja"><h2 className="t-xl mb-10">Los profes de {s.nombre}.</h2><div className="profes">{profes.map((p) => <FichaProfe key={p.id} p={p} />)}</div></div></section>}
      <section className="blanco pb-[var(--aire)]"><div className="caja dos">
        <div className="con-dibujo"><h2 className="t-xl">Antes de <b>venir.</b></h2><Dibujo nombre="duda" /></div>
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
  const lista = getProfes();
  return (
    <>
      <Cabecera larga dibujo="profe" titulo="Los que están todos los días" bajada="Saben cuándo pedirte una más y cuándo decirte que pares." />
      <section className="sec blanco"><div className="caja">
        {lista.length > 0 ? <div className="profes">{lista.map((p) => <FichaProfe key={p.id} p={p} />)}</div>
          : <div className="dos dos-par items-center"><Foto img={fotos.correccion} className="aspect-[4/3]" sizes="(min-width: 64rem) 50vw, 100vw" /><div className="texto"><h2 className="t-xl">Vení a <b>conocerlos.</b></h2><p className="t-lead">Estamos armando la presentación de cada profe. Mientras tanto, la mejor forma de conocerlos es en una clase.</p><Boton href="/contacto">Reservá tu clase de prueba</Boton></div></div>}
      </div></section>
      <CierreCta />
    </>
  );
}

/* ═════════ Cuchame ═════════ */
export function Cuchame() {
  const eps = getEpisodios();
  const videos = getVideosCortos('instagram');
  const invitados = eps.filter((e) => e.invitado);
  return (
    <>
      <header className="rojo cab cab-cuchame">
        <h1 className="caja"><span className="t-poster cuchame-titulo block">Cuchame</span></h1>
        <div className="caja mt-8 lg:mt-12 grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]"><p className="t-l max-w-3xl md:pb-16 bajada-cuchame">Escuchá, mirá y conocé otra parte de La Cucha.</p><Dibujo nombre="cuchame" /></div>
      </header>
      <section className="sec tinta" id="episodios"><div className="caja">
        <div className="titulo-fila"><h2 className="t-xl">El <b>podcast.</b></h2><Boton href={site.youtube} tono="blanco">Suscribite en YouTube</Boton></div>
        {eps.length > 0 ? <Episodios lista={eps} /> : <p className="t-lead max-w-2xl">Estamos subiendo los episodios a esta página. Mientras tanto, los encontrás en Instagram.</p>}
      </div></section>
      <section className="sec blanco" id="reels"><div className="caja">
        <h2 className="t-xl mb-10">Reels y <b>videos.</b></h2>
        <div className="reels">{videos.map((v) => <FichaVideo key={v.id} v={v} />)}</div>
        <div className="mt-8"><Boton href={`${site.instagram.url}reels/`} tono="tinta">Ver los Reels en Instagram</Boton></div>
      </div></section>
      {invitados.length > 0 && <section className="tinta sec" id="invitados"><div className="caja dos">
        <h2 className="t-xl">Pasaron <b>por acá.</b></h2>
        <ul className="lista">{invitados.map((e) => <li key={e.id}><h3 className="t-l"><a className="hover:underline" href={`#${e.id}`}>{e.invitado}</a></h3><p>{e.temas.join(', ')}</p></li>)}</ul>
      </div></section>}
      <CierreCta />
    </>
  );
}

/* ═════════ Eventos ═════════ */
export function Eventos() {
  const { proximos, pasados } = getEventos();
  return (
    <>
      <Cabecera titulo="Eventos y talleres" larga dibujo="ronda" bajada="Workshops, clínicas, clases especiales y encuentros para aprender algo nuevo o simplemente juntarse." />
      <section className="sec blanco"><div className="caja">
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
      <Cabecera dibujo="hueso" titulo="Beneficios" bajada={`${lista.length} marcas y profesionales con descuentos para quienes entrenan en La Cucha.`} />
      <section className="sec blanco"><div className="caja">
        {lista.length ? <DirectorioBeneficios lista={lista} /> : <div className="dos">
          <h2 className="t-xl">Estamos <b>actualizando</b> el listado.</h2>
          <div className="texto"><p className="t-lead">Preferimos mostrarte sólo beneficios vigentes. Si ya entrenás con nosotros, preguntá en tu sede cuáles están activos.</p>
            <Boton href="/contacto?motivo=consulta" tono="tinta">Consultanos</Boton></div>
        </div>}
      </div></section>
      <section className="pared sec"><div className="caja">
        <h2 className="t-xl max-w-6xl">¿Tenés una marca o servicio? <b>Sumate</b> a la comunidad.</h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,36rem)_auto] lg:justify-between lg:items-end"><p className="t-lead">Ofrecé un beneficio a la gente que entrena en nuestras dos sedes. Contanos qué hacés y lo vemos juntos.</p><div><Boton href="/contacto?motivo=marca" tono="tinta">Proponé un beneficio</Boton></div></div>
      </div></section>
    </>
  );
}

/* ═════════ Tienda ═════════ */
export function Tienda() {
  return (
    <>
      <Cabecera dibujo="remera" titulo="Tienda" bajada="La ropa de La Cucha, para entrenar y para todo lo demás. Armá tu conjunto y consultanos." />
      <section className="sec papel"><div className="caja"><ArmadorConjunto prendas={getPrendas()} /></div></section>
      <section className="sec blanco"><div className="caja">
        <h2 className="t-xl">Prenda <b>por prenda.</b></h2>
        <CatalogoPrendas prendas={getPrendas()} />
        <p className="mt-10 max-w-2xl">Los diseños y colores son ilustrativos. Consultanos por modelos, talles, precios y stock.</p>
      </div></section>
      <section className="sec tinta">
        <Tira etiqueta="Remeras de otros años" encabezado={<div><h2 className="t-xl">Las de <b>otros años.</b></h2><p className="t-lead mt-6 max-w-2xl">Un archivo de remeras transpiradas.</p></div>}>
          {getRemeras().map((r) => <li className="tira-remera" key={r.id}><FichaRemera r={r} /></li>)}
        </Tira>
      </section>
      <CierreCta />
    </>
  );
}

/* ═════════ Contacto ═════════ */
export function Contacto() {
  return (
    <>
      <Cabecera dibujo="pata" titulo="Vení a probar" bajada="Contanos quién sos y a qué sede querés venir. Coordinamos el resto por chat." />
      <section className="sec blanco"><div className="caja grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <FormularioContacto />
        <aside className="grid content-start gap-10">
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
  return <Cabecera larga dibujo="plato" titulo="Acá no hay nada para entrenar" bajada={<>La página que buscás no existe o cambió de lugar. <br /><br /><Boton href="/">Volver al inicio</Boton></>} />;
}

export { getDisciplina, getSede };
