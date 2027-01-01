import type { ReactNode } from 'react';
import '../kit/kit.css';
import './marca.css';
import { Copiar, Indice } from '@/components/kit/Partes';
import { Dibujo } from '@/components/ui/Dibujo';
import { Logo, type VarianteLogo } from '@/components/ui/Logo';
import { Enlace } from '@/components/ui';
import { archivo } from '@/lib/archivo';
import { Construccion } from './Construccion';
import { TRAZO, X, X0, Y0 } from './trazo';

const indice: [string, string][] = [['versiones', 'Versiones'], ['construccion', 'Construcción'], ['emblema', 'Emblema'], ['aire', 'Área y tamaño'], ['correcto', 'Uso correcto'], ['incorrecto', 'Uso incorrecto'], ['color', 'Colores'], ['sistema', 'Letra y personajes'], ['calle', 'Aplicaciones'], ['bajar', 'Descargas']];

const versiones: { v: VarianteLogo; fondo: string; nombre: string; uso: string }[] = [
  { v: 'isotipo-negro', fondo: 'pared', nombre: 'Isotipo', uso: 'La versión principal. Funciona en todos los tamaños: menú, foto de perfil, ropa y pared.' },
  { v: 'emblema-negro', fondo: 'cemento', nombre: 'Emblema', uso: 'Suma el nombre, los laureles, “Calistenia” y “Fuerza”. Para piezas grandes, donde se lea el texto.' },
  { v: 'emblema-circulo', fondo: 'papel', nombre: 'Emblema en círculo', uso: 'Trae su propio fondo. Para stickers, sellos y fotos donde el emblema suelto se perdería.' },
];

const colores = [
  { nombre: 'Tinta', clase: 'tinta', hex: '#0d0b0b', rgb: '13, 11, 11', cmyk: '25, 20, 20, 100', uso: 'Fondo fuerte y texto' },
  { nombre: 'Naranja', clase: 'pared', hex: '#f0522b', rgb: '240, 82, 43', cmyk: '0, 85, 95, 0', uso: 'El color que nos distingue' },
  { nombre: 'Papel', clase: 'papel', hex: '#f6f1e6', rgb: '246, 241, 230', cmyk: '0, 0, 5, 5', uso: 'Fondo general' },
  { nombre: 'Cemento', clase: 'cemento', hex: '#dcd6ca', rgb: '220, 214, 202', cmyk: '0, 5, 10, 15', uso: 'Fondo de apoyo' },
  { nombre: 'Rojo', clase: 'mm-rojo', hex: '#e5100a', rgb: '229, 16, 10', cmyk: '0, 100, 100, 0', uso: 'Sólo para subrayar' },
];

const Lamina = ({ id, fondo, titulo, bajada, children }: { id: string; fondo: string; titulo: string; bajada: string; children: ReactNode }) => (
  <section id={id} className={`mm-lamina ${fondo}`} tabIndex={-1} aria-labelledby={`${id}-t`}>
    <div className="caja"><header><h2 id={`${id}-t`} className="t-xl"><b>{titulo}</b></h2><p className="t-lead">{bajada}</p></header>{children}</div>
  </section>
);
/** Marca lo que todavía no salió de un documento oficial. */
const Propuesta = ({ children }: { children: ReactNode }) => <p className="mm-propuesta"><strong>Propuesta.</strong> {children}</p>;
const Iso = ({ children, caja = `${X0} ${Y0} ${3 * X} ${7 * X}` }: { children?: ReactNode; caja?: string }) => <svg viewBox={caja} aria-hidden>{children ?? <path d={TRAZO} />}</svg>;
const Foto = ({ n, alt }: { n: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={archivo(n)} alt={alt} loading="lazy" decoding="async" />
);

/** Manual de marca. El logo sale siempre de los archivos oficiales: acá se mide, no se rediseña. */
export function Marca() {
  return (
    <div className="mm papel">
      <header className="cab tinta mm-tapa"><div className="caja"><div><h1 className="t-poster">Manual de marca</h1><p className="cab-bajada t-lead">Cómo está hecho el logo de La Cucha y cómo usarlo para que siempre se vea igual de bien.</p></div><Logo variante="isotipo-blanco" alto={468} decorativo /></div></header>
      <Indice items={indice} className="mm-indice" />

      <Lamina id="versiones" fondo="papel" titulo="Versiones" bajada="Hay tres. El isotipo y el emblema van en negro o en blanco, sin otras combinaciones.">
        <ul className="mm-versiones">{versiones.map((x) => <li key={x.v}><div className={x.fondo}><Logo variante={x.v} alto={230} decorativo /></div><h3 className="t-m">{x.nombre}</h3><p>{x.uso}</p></li>)}</ul>
        <ul className="mm-par"><li className="blanco"><Logo variante="isotipo-negro" alto={110} decorativo /><Logo variante="emblema-negro" alto={130} decorativo /><span>En negro, sobre fondos claros y naranja</span></li><li className="tinta"><Logo variante="isotipo-blanco" alto={110} decorativo /><Logo variante="emblema-blanco" alto={130} decorativo /><span>En blanco, sobre fondos oscuros</span></li></ul>
      </Lamina>

      <Lamina id="construccion" fondo="tinta" titulo="Construcción" bajada="Un solo trazo arma todo el isotipo. Estas medidas salen del archivo original.">
        <Construccion />
      </Lamina>

      <Lamina id="emblema" fondo="papel" titulo="Emblema" bajada="Todo gira alrededor del mismo centro, en tres anillos.">
        <div className="mm-emblema">
          <svg viewBox="150 150 780 780" role="img" aria-label="Plano del emblema, con sus anillos y su centro">
            <image href={archivo('/logos/emblema-negro.svg')} x="170" y="160" width="740" height="760" />
            <g className="mm-guia">{[367, 329, 282, 201, 182].map((r) => <circle key={r} cx="540" cy="540" r={r} />)}<line x1="150" x2="930" y1="540" y2="540" /><line y1="150" y2="930" x1="540" x2="540" /></g>
          </svg>
          <ol><li><strong>El isotipo, en el centro</strong>Ocupa el 45% del alto total.</li><li><strong>Laureles y disciplinas</strong>“Calistenia” arriba, “Fuerza” abajo y una rama de cada lado.</li><li><strong>El nombre</strong>“Centro de entrenamiento” y “La Cucha” recorren el borde.</li></ol>
        </div>
        <p>Es una pieza cerrada: no se mueven los anillos, no se cambia el texto y no se usan partes sueltas.</p>
      </Lamina>

      <Lamina id="aire" fondo="cemento" titulo="Área y tamaño" bajada="El logo necesita aire alrededor y un tamaño que se lea.">
        <div className="mm-dos">
          <figure><div className="mm-aire"><svg viewBox={`${X0 - 1.5 * X} ${Y0 - 1.5 * X} ${6 * X} ${10 * X}`} role="img" aria-label="Isotipo con un módulo libre de cada lado"><rect x={X0 - X} y={Y0 - X} width={5 * X} height={9 * X} /><path d={TRAZO} /><g className="mm-guia">{[[-0.5, 3.5], [3.5, 3.5], [1.5, -0.5], [1.5, 7.5]].map(([a, b]) => <g key={`${a}${b}`}><rect x={X0 + (a - 0.5) * X} y={Y0 + (b - 0.5) * X} width={X} height={X} /><text x={X0 + a * X} y={Y0 + b * X + 8}>X</text></g>)}</g></svg></div><figcaption><strong>Isotipo</strong>Un módulo libre de cada lado: el mismo ancho que el trazo.</figcaption></figure>
          <figure><div className="mm-aire"><svg viewBox="40 40 1000 1000" role="img" aria-label="Emblema con un décimo de su ancho libre de cada lado"><rect x="100" y="100" width="880" height="880" /><image href={archivo('/logos/emblema-negro.svg')} x="170" y="160" width="740" height="760" /></svg></div><figcaption><strong>Emblema</strong>Un décimo de su ancho, de cada lado.</figcaption></figure>
        </div>
        <h3 className="t-l">Lo más chico que puede ir</h3>
        <ul className="mm-tamanos"><li><Logo variante="isotipo-negro" alto={20} decorativo /><p><strong>Isotipo</strong>20 px de alto en pantalla, 6 mm impreso.</p></li><li><Logo variante="emblema-negro" alto={120} decorativo /><p><strong>Emblema</strong>120 px de alto en pantalla, 30 mm impreso. Más chico, el texto no se lee: ahí va el isotipo.</p></li></ul>
        <Propuesta>Estas medidas son nuestras, hasta encontrar las del manual original.</Propuesta>
      </Lamina>

      <Lamina id="correcto" fondo="papel" titulo="Uso correcto" bajada="Negro sobre claro o naranja, blanco sobre oscuro. Y siempre en una zona limpia.">
        <ul className="mm-usos mm-bien">
          {([['blanco', 'negro', 'Sobre blanco'], ['cemento', 'negro', 'Sobre cemento'], ['pared', 'negro', 'Sobre naranja'], ['tinta', 'blanco', 'Sobre tinta']] as const).map(([f, c, t]) => <li key={f}><div className={f}><Logo variante={`isotipo-${c}`} alto={120} decorativo /></div><p>{t}</p></li>)}
          <li className="mm-ancha"><div className="mm-foto"><Foto n="/fotos/dominada-salon.webp" alt="Ejemplo de foto con el isotipo blanco apoyado en el techo, la zona oscura" /><span className="mm-enfoto"><Logo variante="isotipo-blanco" alto={88} decorativo /></span></div><p>Sobre una foto: en la zona más oscura y tranquila</p></li>
          <li className="mm-ancha"><div className="mm-foto"><Foto n="/tienda/tela-remera-negra.webp" alt="Remera negra con el emblema blanco" /></div><p>En la ropa: un solo color y en contraste con la tela</p></li>
        </ul>
      </Lamina>

      <Lamina id="incorrecto" fondo="cemento" titulo="Uso incorrecto" bajada="Si dudás, usá el archivo tal como viene. Estos son los errores más comunes.">
        <ul className="mm-usos mm-mal">
          <li><div><span style={{ transform: 'scaleX(1.9)' }}><Iso /></span></div><p>Estirarlo o aplastarlo</p></li>
          <li><div><span style={{ rotate: '24deg' }}><Iso /></span></div><p>Inclinarlo</p></li>
          <li><div><span style={{ color: '#2b6ff0' }}><Iso /></span></div><p>Pintarlo de otro color</p></li>
          <li><div><span style={{ filter: 'drop-shadow(9px 9px 5px rgb(0 0 0 / .55))' }}><Iso /></span></div><p>Ponerle sombras o efectos</p></li>
          <li><div><span><Iso caja={`${X0 - 6} ${Y0 - 6} ${3 * X + 12} ${7 * X + 12}`}><path d={TRAZO} fill="none" stroke="currentColor" strokeWidth="9" /></Iso></span></div><p>Dejar sólo el contorno</p></li>
          <li><div className="tinta"><span style={{ color: '#3a3533' }}><Iso /></span></div><p>Usarlo sin contraste</p></li>
          <li><div className="mm-foto"><Foto n="/fotos/kettlebell-mural.webp" alt="" /><span style={{ color: '#fff' }}><Iso /></span></div><p>Apoyarlo sobre una foto cargada</p></li>
          <li><div><span><Iso caja={`${X0 - 50} ${Y0} ${3 * X + 100} ${7 * X}`}>{TRAZO.split(' M ').map((d, i) => <path key={d} d={i ? `M ${d}` : d} transform={`translate(${i ? 44 : -44} 0)`} />)}</Iso></span></div><p>Separar o mover sus piezas</p></li>
          <li><div><span className="mm-texto"><Iso /><b>La Cucha</b></span></div><p>Sumarle texto al lado</p></li>
        </ul>
      </Lamina>

      <Lamina id="color" fondo="papel" titulo="Colores" bajada="Cuatro hacen casi todo. El rojo aparece sólo para subrayar. Tocá un código para copiarlo.">
        <ul className="mm-colores">{colores.map((c) => <li key={c.hex} className={c.clase}><div><h3 className="t-m">{c.nombre}</h3><p>{c.uso}</p></div><dl><div><dt>HEX</dt><dd><Copiar texto={c.hex} /></dd></div><div><dt>RGB</dt><dd><Copiar texto={c.rgb} /></dd></div><div><dt>CMYK</dt><dd><Copiar texto={c.cmyk} /></dd></div></dl></li>)}</ul>
        <h3 className="t-l">Cuánto de cada uno</h3>
        <div className="mm-proporcion" role="img" aria-label="Papel 40 por ciento, tinta 30, naranja 17, cemento 11 y rojo 2"><i className="papel" style={{ flexGrow: 40 }} /><i className="tinta" style={{ flexGrow: 30 }} /><i className="pared" style={{ flexGrow: 17 }} /><i className="cemento" style={{ flexGrow: 11 }} /><i className="mm-rojo" style={{ flexGrow: 2 }} /></div>
        <Propuesta>HEX y RGB son los de la web. CMYK es un cálculo de referencia: pedí una prueba a la imprenta antes de producir. Falta definir los Pantone.</Propuesta>
      </Lamina>

      <section id="sistema" className="mm-sistema" tabIndex={-1} aria-label="Letra y personajes">
        <div className="tinta"><h2 className="t-l">Archivo</h2><p className="t-poster">Se mejora o se mejora</p><p>Una sola familia. Ancha y negra para gritar, normal para explicar. Es la de la web: falta confirmar la del manual original.</p><Enlace href="/kit">Ver la tipografía en el UI kit</Enlace></div>
        <div className="pared"><div><h2 className="t-l">Cucho y Cucha</h2><p>Los anfitriones de la marca. Acompañan al logo, nunca lo reemplazan.</p><Enlace href="/kit">Ver todas las poses</Enlace></div><Dibujo nombre="pareja" /></div>
      </section>

      <Lamina id="calle" fondo="papel" titulo="En la vida real" bajada="Así vive la marca en las sedes. La ropa es una muestra digital.">
        <ul className="mm-calle">{([['/fotos/kettlebell-emblema.webp', 'El isotipo con laureles, iluminado en la pared de la sede', 'Cartel luminoso'], ['/fotos/disco.webp', 'Discos de peso con el isotipo blanco', 'Discos'], ['/fotos/giro-mural.webp', 'El mural con el isotipo entre las letras', 'Mural'], ['/tienda/tela-musculosa-blanca.webp', 'Musculosa blanca con el isotipo negro', 'Musculosa'], ['/tienda/tela-buzo-negra.webp', 'Buzo negro con el isotipo blanco', 'Buzo']] as const).map(([src, alt, t]) => <li key={src} className={src.startsWith('/tienda') ? 'mm-prenda' : undefined}><div><Foto n={src} alt={alt} /></div><p>{t}</p></li>)}</ul>
      </Lamina>

      <Lamina id="bajar" fondo="tinta" titulo="Descargas" bajada="SVG para imprenta y diseño. PNG, con fondo transparente, para redes y documentos.">
        <ul className="mm-bajar">{([['isotipo-negro', 'Isotipo negro'], ['isotipo-blanco', 'Isotipo blanco'], ['emblema-negro', 'Emblema negro'], ['emblema-blanco', 'Emblema blanco'], ['emblema-circulo', 'Emblema en círculo']] as [VarianteLogo, string][]).map(([v, t]) => <li key={v}><div className={v.endsWith('negro') ? 'papel' : 'mm-gris'}><Logo variante={v} alto={84} decorativo /></div><strong>{t}</strong><span><a href={archivo(`/logos/${v}.svg`)} download aria-label={`${t} en SVG`}>SVG</a><a href={archivo(`/logos/png/${v}.png`)} download aria-label={`${t} en PNG`}>PNG</a></span></li>)}</ul>
        <div className="mm-falta"><h3 className="t-l">Falta confirmar</h3><ul><li>Qué representa el isotipo, contado por quien lo diseñó.</li><li>Área libre y tamaños mínimos del manual original.</li><li>Tipografía original y colores Pantone.</li><li>El archivo del isotipo con laureles y sin texto, el del cartel luminoso.</li><li>Si el naranja del logo en la ropa de Cucho y Cucha queda como excepción.</li></ul></div>
      </Lamina>
    </div>
  );
}
