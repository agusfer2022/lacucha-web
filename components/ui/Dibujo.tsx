import type { ReactNode } from 'react';

/**
 * Cucho (orejas paradas) y Cucha (orejas caídas), en el lenguaje del isotipo.
 * Reglas: de frente, bloques facetados a 45°, mitad en luz y mitad en sombra, sólo colores de la marca.
 * Cada figura se dibuja de un lado y se espeja. Los colores salen de la sección (ver globals.css).
 * El logo no forma parte de los dibujos.
 */
type Quien = 'cucho' | 'cucha';
type Clase = 'pelo' | 'hocico' | 'ropa' | 'short' | 'eq' | 'acento' | 'tinta' | 'ojo' | 'pupila' | 'fondo' | 'oreja' | 'claro' | 'papel' | 'brillo' | 'solido';

/** Polígono: puntos "x,y x,y" y un color por nombre. */
const F = ({ p, c, borde }: { p: string; c: Clase; borde?: boolean }) => <polygon points={p} className={`f-${c}${borde ? ' f-borde' : ''}`} />;
/** Línea de corte del color del fondo o de la tinta. */
const L = ({ p, w = 6, c = 'fondo' }: { p: string; w?: number; c?: 'fondo' | 'tinta' }) => <polyline points={p} className={`l-${c}`} strokeWidth={w} />;
const Par = ({ children }: { children: ReactNode }) => <>
  <g>{children}</g><g className="d-sombra" transform="scale(-1 1)">{children}</g>
</>;
const En = ({ x = 0, y = 0, s = 1, r = 0, children }: { x?: number; y?: number; s?: number; r?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>{children}</g>;

type PropsCabeza = { quien: Quien; ojos?: 'firmes' | 'cerrados' | 'culpa'; boca?: 'cerrada' | 'abierta' | 'ocupada'; children?: ReactNode };
function Cabeza({ quien, ojos = 'firmes', boca = 'cerrada', children }: PropsCabeza) {
  return (
    <g className={`d-${quien}`}>
      <Par>
        {quien === 'cucho' && <g className="d-orejas"><F c="pelo" p="-14,-66 -40,-84 -84,-152 -84,-30 -50,-20" /><F c="oreja" p="-46,-72 -72,-116 -72,-56" /></g>}
        <F c="pelo" p="0,-78 -40,-78 -68,-50 -68,-2 -40,32 0,44" />
        {quien === 'cucha' && <g className="d-orejas"><F c="oreja" borde p="-30,-84 -66,-84 -112,-38 -112,26 -88,50 -70,32 -70,-22 -30,-62" /></g>}
        {boca === 'abierta' && <><F c="tinta" p="0,44 -36,44 -30,88 -18,100 0,100" /><F c="acento" p="0,72 -16,72 -16,92 0,92" /></>}
        <F c="hocico" p="0,-30 -12,-30 -20,-4 -42,18 -42,48 -24,66 0,66" />
        <F c="tinta" p="0,4 -24,4 -24,18 -8,34 0,34" />
        {ojos === 'firmes' && <><F c="ojo" p="-20,-31 -30,-39 -48,-39 -58,-29 -58,-20 -48,-10 -20,-10" /><F c="pupila" p="-25,-34 -43,-34 -43,-12 -25,-12" /><F c="brillo" p="-36,-30 -43,-30 -43,-23 -36,-23" /></>}
        {ojos === 'cerrados' && <F c="ojo" p="-22,-26 -56,-26 -56,-17 -22,-17" />}
        {ojos === 'culpa' && <><F c="ojo" p="-22,-42 -56,-28 -56,-10 -22,-10" /><F c="pupila" p="-40,-34 -56,-28 -56,-14 -40,-14" /></>}
        <F c="acento" p="0,-78 -14,-78 0,-48" />
      </Par>
      {boca === 'cerrada' && <L c="tinta" w={5} p="-29,36 -15,50 15,50 33,32" />}
      {children}
    </g>
  );
}

const Collar = () => <><Par><F c="acento" p="0,-4 -38,-4 -42,16 0,22" /></Par><F c="papel" borde p="-11,18 11,18 11,32 0,43 -11,32" /></>;

/** Tronco con musculosa (Cucho) o top (Cucha). El 0,0 es la base del cuello. */
const Tronco = ({ quien, remera }: { quien: Quien; remera?: boolean }) => (
  <Par>
    <F c="pelo" p="0,-14 -34,-14 -40,8 -92,22 -100,62 -70,140 -62,196 0,196" />
    {remera ? <F c="ropa" p="0,26 -20,22 -34,6 -92,20 -128,66 -100,92 -84,78 -76,196 0,196" />
      : quien === 'cucho' ? <F c="ropa" p="0,56 -22,44 -28,12 -58,15 -62,52 -82,78 -70,140 -64,196 0,196" />
        : <><F c="ropa" p="0,56 -22,44 -28,12 -54,15 -60,52 -86,72 -76,112 0,112" /><L w={4} c="tinta" p="-26,134 -26,170" /></>}
    <F c="short" p="0,184 -64,184 -68,206 -56,232 0,232" />
  </Par>
);
const mano = (x: number, y: number) => <><F c="pelo" borde p={`${x - 24},${y - 18} ${x + 16},${y - 18} ${x + 24},${y - 10} ${x + 24},${y + 18} ${x - 16},${y + 18} ${x - 24},${y + 10}`} /><L c="tinta" w={3.5} p={`${x - 8},${y - 16} ${x - 8},${y + 4}`} /><L c="tinta" w={3.5} p={`${x + 8},${y - 16} ${x + 8},${y + 4}`} /></>;
const PiernasSentadilla = () => (
  <Par>
    <F c="pelo" p="-20,188 -66,182 -150,206 -166,240 -128,266 -20,244" />
    <F c="short" p="0,184 -64,180 -124,198 -112,258 -20,246 0,226" />
    <F c="pelo" p="-122,252 -164,238 -160,300 -148,346 -112,346 -108,300" />
    <F c="claro" p="-112,332 -150,332 -148,368 -112,368" /><L w={5} p="-108,346 -154,346" />
    <F c="claro" p="-104,364 -150,364 -186,384 -186,404 -100,404" />
  </Par>
);
const PiernasParado = () => (
  <Par>
    <F c="pelo" p="-8,226 -64,220 -76,290 -66,364 -30,364 -24,290" />
    <F c="short" p="0,184 -66,184 -76,262 -20,268 0,232" />
    <F c="claro" p="-28,342 -70,342 -68,376 -28,376" /><L w={5} p="-24,356 -74,356" />
    <F c="claro" p="-22,372 -68,372 -104,388 -104,404 -22,404" />
  </Par>
);
const BrazosArriba = () => <Par><F c="pelo" p="-60,14 -92,20 -106,52 -134,-50 -140,-176 -104,-176 -98,-60" /><L w={5} p="-94,-54 -138,-46" />{mano(-122, -188)}</Par>;
const BrazosCintura = () => <Par><F c="pelo" p="-78,18 -108,30 -170,104 -148,130 -90,72" /><F c="pelo" borde p="-172,100 -146,130 -84,184 -62,164" /></Par>;

const disco = <><F c="acento" p="-176,-92 -188,-104 -206,-104 -206,76 -188,76 -176,64" /><F c="eq" p="-212,-70 -230,-58 -230,30 -212,42" /></>;
const rayas = <Par><F c="acento" p="-196,120 -212,136 -212,250 -196,234" /><F c="acento" p="-222,170 -238,186 -238,290 -222,274" /></Par>;

const escenas = {
  acondicionamiento: ['-245 -235 490 640', <g className="d-cucho" key="a">
    <F c="eq" p="-244,-20 244,-20 244,-6 -244,-6" /><Par>{disco}</Par>
    <PiernasSentadilla /><Tronco quien="cucho" />
    <Par><F c="pelo" p="-76,18 -108,26 -164,90 -138,122 -90,70" /><F c="pelo" p="-136,122 -166,94 -152,-2 -114,-2 -120,70" /><L w={5} p="-172,84 -128,112" />{mano(-132, -14)}</Par>
    <Collar /><En y={-72}><Cabeza quien="cucho" /></En></g>],
  calistenia: ['-245 -235 490 640', <g className="d-cucha" key="a">
    <F c="eq" p="-244,-198 244,-198 244,-180 -244,-180" />
    <Par><F c="pelo" p="-6,226 -62,220 -62,300 -48,380 -18,380 -12,300" /><F c="short" p="0,184 -66,184 -68,262 -12,268 0,232" /><F c="claro" p="-14,352 -52,352 -46,404 -30,420 -18,404" /></Par>
    <Tronco quien="cucha" /><BrazosArriba /><Collar /><En y={-72}><Cabeza quien="cucha" /></En></g>],
  'bienestar-y-salud': ['-245 -235 490 560', <g className="d-cucha" key="a">
    <F c="eq" p="-240,306 240,306 240,325 -240,325" />
    <Par><F c="pelo" p="0,190 -64,184 -176,232 -196,264 -170,300 0,300" /><F c="short" p="0,184 -64,182 -140,214 -118,268 0,268" /></Par>
    <F c="claro" borde p="-176,262 -148,248 90,276 104,290 90,306 -160,306" /><F c="pelo" borde p="-176,262 -148,248 40,270 34,306 -160,306" />
    <Tronco quien="cucha" /><BrazosArriba /><F c="acento" p="-104,-198 104,-198 104,-184 -104,-184" />
    <Collar /><En y={-72}><Cabeza quien="cucha" ojos="cerrados" /></En></g>],
  'preparacion-fisica': ['-245 -235 490 720', <g className="d-cucho" key="a">
    {rayas}<F c="eq" p="-200,436 -180,416 200,416 200,490 -200,490" /><L w={12} p="-130,404 -40,494" />
    <PiernasSentadilla /><Tronco quien="cucho" />
    <Par><F c="pelo" p="-76,18 -110,28 -146,100 -112,126 -88,70" /><F c="pelo" borde p="-148,98 -116,130 -58,96 -84,62" />{mano(-62, 74)}</Par>
    <Collar /><En y={-72}><Cabeza quien="cucho" /></En></g>],
  cucha: ['0 -50 480 490', <g key="a">
    <F c="eq" p="20,440 20,214 0,194 240,-46 480,194 460,214 460,440" /><F c="tinta" p="78,190 402,190 402,440 78,440" />
    {[190, 222, 254].map((y) => <F key={y} c="acento" p={`78,${y} 402,${y} 402,${y + 22} 78,${y + 22}`} />)}
    <g className="d-cucha"><En x={240} y={372} s={1.06}><Cabeza quien="cucha" /><Par>{mano(-96, 58)}</Par></En></g></g>],
  ronda: ['0 0 640 420', <g key="a">
    <F c="acento" p="320,20 334,34 320,48 306,34" />
    <g className="d-cucha"><En x={180} y={226}><Tronco quien="cucha" /><g transform="scale(-1 1)" className="d-sombra"><F c="pelo" p="-66,14 -98,24 -150,-40 -128,-66" /><F c="pelo" p="-122,-64 -152,-36 -152,-112 -120,-112" />{mano(-136, -128)}</g><F c="pelo" p="-76,18 -108,28 -140,110 -128,196 -92,196 -100,112 -88,66" /><Collar /><En y={-72}><Cabeza quien="cucha" /></En></En></g>
    <g className="d-cucho"><En x={460} y={226}><Tronco quien="cucho" /><F c="pelo" p="-66,14 -98,24 -150,-40 -128,-66" /><F c="pelo" p="-122,-64 -152,-36 -152,-112 -120,-112" />{mano(-136, -128)}<g transform="scale(-1 1)" className="d-sombra"><F c="pelo" p="-76,18 -108,28 -140,110 -128,196 -92,196 -100,112 -88,66" /></g><Collar /><En y={-72}><Cabeza quien="cucho" /></En></En></g></g>],
  profe: ['-200 -235 400 440', <g className="d-cucho" key="a">
    <Tronco quien="cucho" remera />
    <Par><F c="pelo" p="-96,84 -128,68 -140,130 -110,160 -84,130" /></Par>
    <g className="d-sombra"><F c="pelo" borde p="140,112 122,158 -70,140 -84,126 -70,100" /></g><F c="pelo" borde p="-140,118 -122,162 60,186 84,172 72,146" />
    <Collar /><En y={-72}><Cabeza quien="cucho"><F c="acento" borde p="-14,50 40,50 40,62 28,82 4,82 -14,66" /></Cabeza></En></g>],
  cuchame: ['-230 -290 460 460', <g className="d-cucha" key="a">
    <En y={20}><Tronco quien="cucha" remera /><Collar /></En>
    <En y={-112} s={1.25}><Par><F c="eq" p="0,-116 -56,-116 -96,-76 -96,-30 -80,-30 -80,-68 -48,-100 0,-100" /></Par><Cabeza quien="cucha" ojos="cerrados" boca="abierta" /><Par><F c="acento" borde p="-66,-44 -88,-44 -104,-28 -104,14 -88,30 -66,30" /></Par></En>
    <F c="eq" borde p="96,60 112,44 156,44 172,60 172,112 156,128 112,128 96,112" /><L w={6} p="96,76 172,76" /><L w={6} p="96,96 172,96" /><F c="eq" p="126,128 142,128 142,170 126,170" /></g>],
  excusa: ['-200 -280 400 450', <g className="d-cucho" key="a">
    <En y={20}><Tronco quien="cucho" /><Par><F c="pelo" p="-76,18 -108,28 -140,110 -128,196 -92,196 -100,112 -88,66" /></Par><Collar /></En>
    <En y={-82} s={1.25}><Cabeza quien="cucho" ojos="culpa" boca="ocupada"><F c="papel" borde p="-58,46 58,46 58,120 44,108 30,122 14,108 0,122 -14,108 -30,122 -44,108 -58,120" /><L c="tinta" w={5} p="-38,64 38,64" /><L c="tinta" w={5} p="-38,80 38,80" /><L c="tinta" w={5} p="-38,96 4,96" /><Par><F c="hocico" p="0,34 -42,34 -42,46 -26,58 0,58" /></Par><F c="tinta" p="-24,4 24,4 24,18 8,34 -8,34 -24,18" /></Cabeza></En></g>],
  hueso: ['-200 -280 400 450', <g className="d-cucho" key="a">
    <En y={20}><Tronco quien="cucho" /><Par><F c="pelo" p="-76,18 -108,28 -140,110 -128,196 -92,196 -100,112 -88,66" /></Par><Collar /></En>
    <En y={-82} s={1.25}><Cabeza quien="cucho" boca="ocupada"><F c="acento" borde p="-70,44 -96,36 -108,48 -100,60 -108,72 -96,84 -70,76 70,76 96,84 108,72 100,60 108,48 96,36 70,44" /><Par><F c="hocico" p="0,30 -42,30 -42,44 -30,56 0,56" /></Par><F c="tinta" p="-24,4 24,4 24,18 8,34 -8,34 -24,18" /></Cabeza></En></g>],
  pata: ['-210 -250 420 420', <g className="d-cucha" key="a">
    <En y={20}><Tronco quien="cucha" /><F c="pelo" p="-76,18 -108,28 -140,110 -128,196 -92,196 -100,112 -88,66" />
      <g className="d-sombra d-saludo"><F c="pelo" p="72,18 104,28 176,-26 160,-60 92,-6" /><F c="pelo" p="152,-28 184,-28 192,-120 148,-120" /><F c="pelo" borde p="138,-176 154,-192 190,-192 206,-176 206,-128 190,-112 154,-112 138,-128" /><F c="acento" p="156,-144 188,-144 188,-130 180,-122 164,-122 156,-130" /><F c="acento" p="148,-172 160,-172 160,-154 148,-154" /><F c="acento" p="166,-180 178,-180 178,-160 166,-160" /><F c="acento" p="184,-172 196,-172 196,-154 184,-154" /></g><Collar /></En>
    <En y={-82} s={1.25}><Cabeza quien="cucha" /></En></g>],
  remera: ['-200 -235 400 640', <g className="d-cucho" key="a"><PiernasParado /><Tronco quien="cucho" remera /><BrazosCintura /><Par><F c="ropa" borde p="-60,8 -92,20 -128,66 -100,92 -76,66" /></Par><L w={11} p="-70,92 34,196" /><Collar /><En y={-72}><Cabeza quien="cucho" /></En></g>],
  plato: ['-290 -170 580 250', <g className="d-cucha" key="a">
    <En x={-90}><Par><F c="pelo" p="0,20 -120,20 -160,60 -160,80 0,80" /></Par><En y={8} s={1.1}><Cabeza quien="cucha" ojos="culpa" /></En><Par><F c="claro" borde p="-84,52 -140,52 -152,64 -152,80 -84,80" /></Par></En>
    <F c="eq" p="110,24 250,24 276,80 84,80" /><F c="acento" p="110,12 250,12 250,28 110,28" /></g>],
  mensaje: ['0 0 200 200', <g key="a"><F c="solido" p="10,20 166,20 190,44 190,146 84,146 44,186 44,146 10,146" /><F c="acento" p="72,84 128,84 128,106 114,122 86,122 72,106" /><F c="acento" p="50,62 70,62 70,82 50,82" /><F c="acento" p="78,42 96,42 96,68 78,68" /><F c="acento" p="104,42 122,42 122,68 104,68" /><F c="acento" p="130,62 150,62 150,82 130,82" /></g>],
  pesa: ['0 0 200 200', <g key="a"><polygon className="f-acento" points="34,84 52,24 68,10 132,10 148,24 166,84 138,84 126,38 74,38 62,84" /><F c="solido" p="62,72 138,72 182,116 182,152 146,190 54,190 18,152 18,116" /><L w={11} p="40,80 150,190" /></g>],
} satisfies Record<string, [string, ReactNode]>;

export type NombreDibujo = keyof typeof escenas;

/** Los dibujos acompañan: el texto de al lado ya dice lo mismo, por eso no se anuncian. */
export function Dibujo({ nombre, className = '' }: { nombre: NombreDibujo; className?: string }) {
  const [viewBox, escena] = escenas[nombre];
  return <svg viewBox={viewBox} preserveAspectRatio="xMidYMax meet" className={`dibujo ${className}`} data-dibujo={nombre} aria-hidden focusable="false">{escena}</svg>;
}
