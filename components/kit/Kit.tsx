import type { ReactNode } from 'react';
import './kit.css';
import { FichaProfe, Preguntas } from '@/components/sections';
import { Banda } from '@/components/ui/Banda';
import { Dibujo } from '@/components/ui/Dibujo';
import { Logo, type VarianteLogo } from '@/components/ui/Logo';
import * as I from '@/components/ui/iconos';
import { Boton, Corte, Enlace, Foto } from '@/components/ui';
import { profesEjemplo } from '@/data/coaches';
import { fotos } from '@/data/images';
import medidas from '@/data/ilustraciones.json';
import anteriores from '@/data/ilustraciones-anteriores.json';
import { archivo } from '@/lib/archivo';
import { colores, contraste, dibujos, niveles, pares, reemplazos } from './datos';
import { Copiar, Filtros, Indice } from './Partes';

const secciones: [string, string][] = [['logo', 'Logo'], ['color', 'Color'], ['letra', 'Tipografía'], ['personajes', 'Personajes'], ['backup', 'Antes y ahora'], ['botones', 'Botones'], ['formularios', 'Formularios'], ['componentes', 'Componentes'], ['iconos', 'Íconos'], ['espacios', 'Espacios'], ['movimiento', 'Movimiento'], ['voz', 'Voz']];
const hex = (n: string) => colores.find((c) => c.nombre === n)!.hex;
const fondos = [['papel', 'Papel'], ['cemento', 'Cemento'], ['pared', 'Naranja'], ['tinta', 'Tinta']] as const;
const logos: [VarianteLogo, string, string][] = [['isotipo-negro', 'papel', 'Isotipo negro'], ['isotipo-blanco', 'tinta', 'Isotipo blanco'], ['emblema-negro', 'cemento', 'Emblema negro'], ['emblema-blanco', 'tinta', 'Emblema blanco'], ['emblema-circulo', 'tinta', 'Emblema con texto']];
const iconos = { WhatsApp: I.WhatsApp, Instagram: I.Instagram, TikTok: I.TikTok, YouTube: I.YouTube, Mail: I.Mail, Ubicación: I.Ubicacion, Eventos: I.CalendarDays, Entrenar: I.Dumbbell, Escuchar: I.Headphones, Mascotas: I.Dog, Buscar: I.Search, Reproducir: I.Play, Pausar: I.Pause, Anterior: I.ArrowLeft, Siguiente: I.ArrowRight, Abrir: I.Plus, Desplegar: I.ChevronDown, Cerrar: I.X };

const Seccion = ({ id, titulo, bajada, children }: { id: string; titulo: string; bajada: string; children: ReactNode }) => (
  <section id={id} className="kit-sec" tabIndex={-1} aria-labelledby={`${id}-t`}><header><h2 id={`${id}-t`} className="t-l">{titulo}</h2><p>{bajada}</p></header>{children}</section>
);
const Bajar = ({ src, children = 'Descargar' }: { src: string; children?: ReactNode }) => <a className="kit-bajar" href={archivo(src)} download>{children}</a>;
/** Ilustración suelta: acá no lleva la animación de entrada del sitio. */
const Lamina = ({ src, medida, alt }: { src: string; medida: number[]; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={archivo(src)} width={medida[0]} height={medida[1]} alt={alt} loading="lazy" decoding="async" />
);

/** UI kit: se arma con los componentes y colores reales, así que no puede quedar viejo respecto del sitio. */
export function Kit() {
  return (
    <div className="papel">
      <header className="cab tinta kit-cab"><div className="caja"><h1 className="t-poster">UI kit</h1><p className="cab-bajada t-lead">Cómo se ve, se mueve y habla la web de La Cucha. Todo lo que está acá son las piezas reales del sitio.</p></div></header>
      <div className="caja kit">
        <Indice items={secciones} />
        <div className="kit-cuerpo">
          <Seccion id="logo" titulo="Logo" bajada="Sólo existen estas cinco versiones. No se deforma, no se recolorea y no se le suman efectos ni textos.">
            <ul className="kit-grilla kit-logos">{logos.map(([v, fondo, t]) => <li key={v}><div className={`kit-muestra ${fondo}`}><Logo variante={v} alto={v.startsWith('iso') ? 110 : 140} decorativo /></div><h3>{t}</h3><Bajar src={`/logos/${v}.svg`}>Descargar SVG</Bajar></li>)}</ul>
          </Seccion>

          <Seccion id="color" titulo="Color" bajada="Cuatro colores hacen casi todo: tinta, naranja, papel y cemento. Tocá un código para copiarlo.">
            <ul className="kit-colores">{colores.map((c) => <li key={c.token}><i style={{ background: c.hex }} /><div><h3>{c.nombre}</h3><p>{c.uso}</p><Copiar texto={c.hex} /><code>{c.token}</code></div></li>)}</ul>
            <h3 className="kit-sub">Texto sobre fondo</h3>
            <ul className="kit-pares">{pares.map(([t, f]) => { const r = contraste(hex(t), hex(f)); return <li key={t + f} style={{ color: hex(t), background: hex(f) }}><strong>{t} sobre {f.toLowerCase()}</strong><span>{r.toLocaleString('es-AR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} a 1</span></li>; })}</ul>
            <p className="kit-nota">Para leer cómodo, el contraste tiene que ser de 4,5 a 1 o más.</p>
          </Seccion>

          <Seccion id="letra" titulo="Tipografía" bajada="Una sola familia, Archivo. La jerarquía sale del ancho y el peso de la letra.">
            <ul className="kit-letras">{niveles.map((n) => <li key={n.nombre}><div><h3>{n.nombre}</h3><p>{n.medida}</p><p>{n.uso}</p></div><p className={`${n.clase} kit-ej`}>{n.clase === 't-xl' ? <>Tu <b>primera vez.</b></> : n.ejemplo}</p></li>)}</ul>
            <h3 className="kit-sub">Resaltador</h3>
            <p className="kit-nota">Tapa la palabra entera. Va uno por sección, como mucho.</p>
            <ul className="kit-marcas">
              <li className="papel"><p className="t-xl"><b><mark>Naranja</mark></b></p></li><li className="cemento"><p className="t-xl"><b><mark className="en-tinta">Tinta</mark></b></p></li>
              <li className="tinta"><p className="t-xl"><b><mark className="en-papel">Papel</mark></b></p></li><li className="papel"><p className="t-xl"><b><mark className="raya">Raya</mark></b></p></li>
            </ul>
          </Seccion>

          <Seccion id="personajes" titulo="Personajes" bajada="Cucho y Cucha son los anfitriones de la web. Llevan un borde color papel, así funcionan sobre cualquier fondo.">
            <ul className="kit-grilla kit-dibujos">{dibujos.map((d, i) => <li key={d.nombre}><div className={`kit-muestra ${fondos[(i + (i >> 2)) % 4][0]}`}><Lamina src={`/ilustraciones/${d.nombre}.webp`} medida={medidas[d.nombre]} alt="" /></div><h3>{d.titulo}</h3><p>{d.donde}</p><Bajar src={`/ilustraciones/${d.nombre}.webp`} /></li>)}</ul>
            <ul className="kit-reglas">
              <li>No repitas la misma pose en grande dentro de una sección.</li><li>Acompañan al texto: el mensaje se tiene que entender sin el dibujo.</li>
              <li>Las figuras cortadas abajo se apoyan en un borde, nunca flotan.</li><li>En la ropa va sólo el isotipo oficial.</li>
            </ul>
            <p className="kit-nota">Están recortadas de piezas ya publicadas. Cuando aparezcan los originales, se reemplaza cada archivo y el sitio se actualiza solo.</p>
          </Seccion>

          <Seccion id="backup" titulo="Antes y ahora" bajada="Las ilustraciones anteriores quedan guardadas de respaldo. A la izquierda, la de antes. A la derecha, lo que ocupa hoy su lugar.">
            <ul className="kit-antes">{reemplazos.map((r) => (
              <li key={r.antes}>
                <div className="kit-par"><figure className="cemento"><Lamina src={`/ilustraciones/${r.antes}-1.webp`} medida={anteriores[r.antes]} alt="" /><figcaption>Antes</figcaption></figure>
                  <figure><div data-cuantas={r.ahora.length}>{r.ahora.map((a) => <Lamina key={a} src={`/ilustraciones/${a}.webp`} medida={medidas[a]} alt="" />)}</div><figcaption>{r.ahora[0] === r.antes ? 'Sigue igual' : 'Ahora'}</figcaption></figure></div>
                <h3>{r.titulo}</h3><p>{r.donde}</p><Bajar src={`/ilustraciones/${r.antes}-1.webp`}>Descargar la anterior</Bajar>
              </li>))}</ul>
          </Seccion>

          <Seccion id="botones" titulo="Botones y links" bajada="El botón principal cambia solo según el fondo: naranja sobre tinta, tinta sobre todo lo demás.">
            <ul className="kit-fondos">{fondos.map(([f, t]) => <li key={f} className={f}><h3>Sobre {t.toLowerCase()}</h3><div className="botones"><Boton href="/contacto">Principal</Boton><Boton href="/contacto" tono="linea">Secundario</Boton></div><Enlace href="/contacto">Link con flecha</Enlace></li>)}</ul>
            <ul className="kit-reglas"><li>Un solo botón principal por bloque.</li><li>Alto mínimo de 44 px para tocar cómodo con el dedo.</li><li>El texto dice qué pasa al tocar: "Reservá tu clase de prueba".</li><li>La esquina cortada a 45° es la firma de la marca. Al pasar el mouse, cambia de lado.</li></ul>
          </Seccion>

          <Seccion id="formularios" titulo="Formularios" bajada="Tres niveles: la pregunta grande, la respuesta en bloque y la ayuda chica.">
            <div className="kit-form">
              <div className="campo"><label htmlFor="k-nombre">Tu nombre</label><input id="k-nombre" placeholder="Tu nombre" /></div>
              <div className="campo"><label htmlFor="k-mail">Con error</label><input id="k-mail" aria-invalid="true" aria-describedby="k-error" /><p id="k-error" className="error">Contanos tu nombre para poder responderte.</p></div>
              <fieldset><legend>Opciones grandes</legend><div className="opciones">{[['Villa Urquiza', 'Av. Álvarez Thomas 2759'], ['Florida', 'Aristóbulo del Valle 2572']].map(([a, b], n) => <label className="opcion" key={a}><input type="radio" name="k-sede" defaultChecked={!n} /><span>{a}<small>{b}</small></span></label>)}</div></fieldset>
              <fieldset><legend>Opciones cortas</legend><div className="chips">{['Todavía no sé', 'Calistenia', 'Acondicionamiento'].map((a, n) => <label className="chip" key={a}><input type="radio" name="k-disc" defaultChecked={!n} /><span>{a}</span></label>)}</div></fieldset>
              <div><h3>Filtros</h3><Filtros /></div>
            </div>
          </Seccion>

          <Seccion id="componentes" titulo="Componentes" bajada="Las piezas que se repiten en el sitio.">
            <div className="kit-comp"><h3>Cinta</h3><Banda texto="Se mejora o se mejora" /></div>
            <div className="kit-dos">
              <div className="kit-comp"><h3>Foto partida</h3><p>La diagonal de 45° del isotipo, llevada a las fotos.</p><div className="kit-corte"><Corte img={fotos.kettlebell} sizes="(min-width: 64rem) 36vw, 100vw" /></div></div>
              <div className="kit-comp"><h3>Foto sin cargar</h3><p>Gris y sin texto, hasta que llega la foto real.</p><Foto className="aspect-[4/3]" img={{ src: undefined, alt: '' }} /></div>
              <div className="kit-comp"><h3>Ficha de profe</h3><p>Sin foto, aparece un personaje. Sin dato, dice "A confirmar".</p><div className="kit-ficha"><FichaProfe p={profesEjemplo[0]} n={1} /></div></div>
              <div className="kit-comp"><h3>Preguntas</h3><p>Se abren de a una, al tocar.</p><Preguntas lista={[{ p: '¿Tengo que tener experiencia?', r: 'No. Podés empezar desde cero.' }, { p: '¿Cómo se entrena?', r: 'En grupos semipersonalizados, con tu planificación.' }]} /></div>
            </div>
          </Seccion>

          <Seccion id="iconos" titulo="Íconos" bajada="De línea, salvo las redes y la ubicación, que van rellenos para reconocerse en chico.">
            <ul className="kit-iconos">{Object.entries(iconos).map(([n, Icono]) => <li key={n}><Icono size={28} /><span>{n}</span></li>)}</ul>
          </Seccion>

          <Seccion id="espacios" titulo="Espacios y formas" bajada="Márgenes que crecen con la pantalla y esquinas rectas.">
            <dl className="kit-datos">
              <div><dt>Margen lateral</dt><dd>De 18 a 64 px, según el ancho.</dd></div><div><dt>Aire entre secciones</dt><dd>52 px en celular y hasta 168 px en compu.</dd></div>
              <div><dt>Ancho máximo</dt><dd>1600 px. Los textos largos, 608 px.</dd></div><div><dt>Esquinas</dt><dd>Rectas. Las piezas importantes llevan un corte a 45°.</dd></div>
              <div><dt>Cambios de pantalla</dt><dd>768 px (tablet) y 1024 px (compu).</dd></div><div><dt>Menú</dt><dd>56 px de alto, siempre visible.</dd></div>
            </dl>
          </Seccion>

          <Seccion id="movimiento" titulo="Movimiento" bajada="Corto, con envión y una sola vez.">
            <dl className="kit-datos">
              <div><dt>Entradas</dt><dd>De 500 a 1000 ms. Cada pieza entra una vez, al aparecer.</dd></div><div><dt>Al pasar el mouse</dt><dd>De 200 a 500 ms. Cambia el color o la forma, nunca la letra.</dd></div>
              <div><dt>Curva general</dt><dd><code>cubic-bezier(.2, .8, .2, 1)</code></dd></div><div><dt>Con rebote</dt><dd><code>cubic-bezier(.3, 1.6, .5, 1)</code>, para personajes y fichas.</dd></div>
              <div><dt>Menos movimiento</dt><dd>Si la persona lo pide en su dispositivo, las animaciones se apagan.</dd></div>
            </dl>
          </Seccion>

          <Seccion id="voz" titulo="Voz" bajada="Cercana, directa y con voseo. Como habla un profe con vos.">
            <div className="kit-voz"><p className="pared t-poster">Se mejora o se mejora</p><p className="tinta t-poster">Entrenar va a ser la excusa</p></div>
            <div className="kit-dos"><div><h3>Así sí</h3><ul className="lista"><li>Vení a probar una clase.</li><li>Elegí la sede que te quede más cerca.</li><li>Los que entrenan acá son cuchistas.</li></ul></div><div><h3>Así no</h3><ul className="lista"><li>Solicite su turno de evaluación.</li><li>¡Transformá tu cuerpo en 30 días!</li><li>Datos, precios o testimonios sin confirmar.</li></ul></div></div>
          </Seccion>
        </div>
      </div>
    </div>
  );
}
