/**
 * Versión simplificada de Cucho (orejas paradas) y Cucha (orejas caídas), las mascotas de La Cucha.
 * Reglas: bloques llenos, puntas a 45°, un corte diagonal en el cuerpo, oreja de color y collar con medalla.
 * Los colores salen de la sección (ver `.dibujo` en globals.css). El logo no forma parte de los dibujos.
 */
type P = { x: number; y: number; r?: number; s?: number; espejo?: boolean; boca?: 'cerrada' | 'abierta'; ojo?: 'abierto' | 'cerrado'; oreja?: 'cucha' | 'cucho' | 'no'; children?: React.ReactNode };

const Pata = ({ d, w = 32 }: { d: string; w?: number }) => <polyline points={d} className="d-linea" strokeWidth={w} />;
const Cola = ({ d }: { d: string }) => { const [x, y] = d.split(' ')[0].split(','); return <g className="d-cola" style={{ transformOrigin: `${x}px ${y}px` }}><Pata d={d} w={20} /></g>; };
const Corte = ({ d }: { d: string }) => <polyline points={d} className="d-corte" />;

/** Cabeza de perfil, mirando a la derecha. El 0,0 es la base del cuello. */
function Cabeza({ x, y, r = 0, s = 1, espejo, boca = 'cerrada', ojo = 'abierto', oreja = 'cucha', children }: P) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${espejo ? -s : s} ${s})`}>
      {boca === 'cerrada'
        ? <><path className="d-pelo" d="M-34 12V-60L-18-76H36L58-54H102V-26L88-12H44L22 12Z" /><path className="d-corte" d="M102-29H66" strokeWidth="6" /></>
        : <><path className="d-pelo" d="M-34 12V-60L-18-76H36L58-54H102V-32H52L36-16 74 6 60 22 22 12Z" /></>}
      <path className="d-acento" d="M86-60H108V-42H96Z" />
      {ojo === 'abierto' ? <path className="d-ojo" d="M26-56H38V-40H26Z" /> : <path className="d-ojo" d="M22-48H42V-42H22Z" />}
      {oreja === 'cucho' && <path className="d-acento d-oreja" d="M-34-52V-112L10-76Z" />}
      {oreja === 'cucha' && <path className="d-acento d-oreja" d="M-40-68-24-84H4L-22-20H-58V-40Z" />}
      <path className="d-acento" d="M-36 8H26V24H-36Z" />
      <path className="d-acento d-borde" d="M4 24H22V36L13 45 4 36Z" />
      {children}
    </g>
  );
}

/** Perro sentado, base para varias escenas. */
const Sentado = ({ mano = true }: { mano?: boolean }) => (
  <>
    <Cola d="104,384 44,384 20,350" />
    <path className="d-pelo" d="M156 178H226V318L196 400H96L72 376V336L124 262Z" />
    <Corte d="60,300 152,392" />
    <Pata d="210,270 210,385 250,385" />
    {mano && <Pata d="176,290 176,385" />}
    <path className="d-pelo" d="M120 370H186V400H120Z" />
  </>
);

/** Perro en cuatro patas tirando hacia atrás. */
const Tirando = ({ oreja }: { oreja: P['oreja'] }) => (
  <>
    <Cola d="44,214 14,184 14,150" />
    <path className="d-pelo" d="M36 196 60 172H190L214 200V246H84L36 270Z" />
    <Corte d="84,160 184,260" />
    <Pata d="56,240 26,292 56,344 90,344" w={28} /><Pata d="104,236 92,344 124,344" w={28} />
    <Pata d="196,226 226,344 254,344" w={28} /><Pata d="172,226 190,344 208,344" w={28} />
    <Cabeza x={192} y={186} r={6} s={.86} ojo="cerrado" oreja={oreja} />
  </>
);

const Disco = ({ x }: { x: number }) => <path className="d-acento" d={`M${x} 10H${x + 24}V126H${x}Z`} />;

const escenas = {
  /* Disciplinas */
  calistenia: ['0 0 400 400', <>
    <Cola d="172,262 116,262 88,234" />
    <Pata d="184,256 184,346 128,346" /><Pata d="214,256 214,330 160,330" />
    <path className="d-pelo" d="M144 132H236L222 280H168Z" /><Corte d="130,170 240,280" />
    <Pata d="160,150 98,196 98,104" /><Pata d="222,150 288,196 288,104" />
    <path className="d-acento" d="M10 108H390V124H10Z" /><Pata d="98,138 98,96" /><Pata d="288,138 288,96" />
    <Cabeza x={194} y={100} /></>],
  acondicionamiento: ['0 0 400 400', <>
    <Cola d="172,282 116,262 116,222" />
    <Pata d="184,292 128,338 128,385 100,385" w={36} /><Pata d="216,292 272,338 272,385 304,385" w={36} />
    <path className="d-pelo" d="M154 188H246L232 316H168Z" /><Corte d="140,210 250,320" />
    <Pata d="168,204 100,164 100,54" /><Pata d="232,204 300,164 300,54" />
    <path className="d-acento" d="M4 60H396V76H4Z" /><Disco x={40} /><Disco x={336} /><path className="d-acento" d="M20 34H34V102H20ZM366 34H380V102H366Z" />
    <Pata d="100,88 100,48" /><Pata d="300,88 300,48" />
    <Cabeza x={196} y={170} s={.92} oreja="cucho" /></>],
  'bienestar-y-salud': ['0 0 400 330', <>
    <path className="d-acento" d="M0 312H400V330H0Z" />
    <Cola d="236,76 272,40 306,40" />
    <Pata d="238,92 316,190 302,290 340,290" w={40} />
    <polyline className="d-linea" strokeWidth={70} points="246,72 116,202" /><Corte d="150,80 236,166" />
    <Pata d="126,186 60,298 26,298" w={34} />
    <Cabeza x={132} y={204} r={100} s={.8} ojo="cerrado" /></>],
  'preparacion-fisica': ['0 0 400 400', <>
    <path className="d-acento" d="M130 300H270V400H130Z" /><Corte d="120,290 240,410" />
    <Cola d="104,206 60,180 50,140" />
    <Pata d="122,216 60,232 34,290 10,290" w={34} /><Pata d="144,216 98,262 62,300" w={34} />
    <polyline className="d-linea" strokeWidth={74} points="98,214 236,146" /><Corte d="120,140 220,240" />
    <Pata d="236,158 320,178 366,140" /><Pata d="222,170 296,216 348,196" />
    <Cabeza x={234} y={122} r={-8} oreja="cucho" /></>],
  /* Lugares y comunidad */
  cucha: ['0 0 400 400', <>
    <path className="d-pelo" d="M20 400V186L200 6 380 186V400Z" />
    <path className="d-fondo" d="M84 206H316V400H84Z" />
    <path className="d-acento" d="M84 206H316V226H84ZM84 234H316V254H84ZM84 262H316V282H84Z" />
    <Cabeza x={186} y={366} s={.98} /><Pata d="180,378 180,400" w={56} /></>],
  ronda: ['0 0 640 360', <>
    <Tirando oreja="cucha" /><g transform="translate(640 0) scale(-1 1)"><Tirando oreja="cucho" /></g>
    <path className="d-acento" d="M280 158H308L320 170 332 158H360V176H338L320 194 302 176H280Z" /></>],
  profe: ['0 0 400 400', <>
    <Cola d="150,292 96,292 70,262" />
    <Pata d="160,300 160,385 186,385" w={34} /><Pata d="220,300 220,385 252,385" w={34} />
    <path className="d-pelo" d="M136 176H234L230 326H146Z" /><Corte d="120,200 240,320" />
    <Pata d="152,196 94,242 130,290" /><Pata d="220,196 264,262 316,240" />
    <path className="d-acento d-borde" d="M286 172H354V262H286Z" /><path className="d-corte" d="M300 194H340M300 214H340M300 234H324" strokeWidth="6" />
    <Cabeza x={182} y={158} oreja="cucho"><path className="d-acento d-borde" d="M92-36H126V-10H110L92-26Z" /></Cabeza></>],
  cuchame: ['0 0 400 400', <>
    <path className="d-pelo" d="M40 400V330L84 286H190L216 330V400Z" /><Corte d="60,290 180,410" />
    <Cabeza x={128} y={286} r={-14} s={1.75} boca="abierta" oreja="no"><path className="d-aro" d="M-22-50V-78L-8-92H24L34-82" /><path className="d-acento d-borde" d="M-50-66H-2V-32L-14-20H-50Z" /><path className="d-corte" d="M-38-54V-32" strokeWidth="6" /></Cabeza>
    <path className="d-acento" d="M306 200H370V270L354 286H322L306 270Z" /><path className="d-corte" d="M306 226H338M306 248H338" strokeWidth="6" />
    <path className="d-pelo" d="M330 286H346V384H376V400H300V384H330Z" /></>],
  /* Momentos */
  excusa: ['0 0 400 400', <>
    <Sentado />
    <path className="d-acento" d="M266 122H384V262L370 248 356 262 342 248 328 262 314 248 300 262 286 248 266 262Z" /><path className="d-corte" d="M284 172H366M284 194H366M284 216H332" strokeWidth="7" />
    <Cabeza x={190} y={168} /></>],
  hueso: ['0 0 400 400', <>
    <Sentado />
    <path className="d-acento" transform="translate(6 6)" d="M252 114H280L290 128H330L340 114H372V136L362 146 372 156V178H340L330 164H290L280 178H252V156L262 146 252 136Z" />
    <Cabeza x={190} y={168} oreja="cucho" /></>],
  pata: ['0 0 400 400', <>
    <Sentado mano={false} /><Cabeza x={190} y={168} r={-6} />
    <g className="d-saludo"><Pata d="212,236 296,250 330,190" /><path className="d-acento" d="M318 168 350 186 362 164 330 146Z" /></g></>],
  remera: ['0 0 400 400', <>
    <Cola d="150,304 96,304 70,274" />
    <Pata d="166,310 166,385 192,385" w={34} /><Pata d="228,310 228,385 260,385" w={34} />
    <Pata d="150,204 82,250 148,298" /><Pata d="244,204 312,250 246,298" />
    <path className="d-acento" d="M146 176H248L304 214 280 250 250 232V326H144V232L114 250 90 214Z" /><Corte d="130,210 260,340" />
    <Cabeza x={194} y={160} oreja="cucho" /></>],
  plato: ['0 0 560 230', <>
    <Cola d="60,190 20,190 6,160" />
    <path className="d-pelo" d="M40 230V166L84 122H236L270 156V230Z" /><Corte d="90,110 202,222" />
    <Pata d="230,214 340,214" />
    <Cabeza x={276} y={196} s={.94} />
    <path className="d-acento" d="M424 170H540L556 230H408Z" /><path className="d-corte" d="M440 192H524" strokeWidth="8" /></>],
  /* Pasos */
  mensaje: ['0 0 200 200', <>
    <path className="d-pelo" d="M10 20H168L190 42V146H84L44 186V146H10Z" />
    <path className="d-acento" d="M74 84H126V104L112 122H88L74 104ZM56 62H76V80H56ZM82 44H98V68H82ZM104 44H120V68H104ZM126 62H146V80H126Z" /></>],
  pesa: ['0 0 200 200', <>
    <path className="d-acento" d="M34 84 52 24 68 10H132L148 24 166 84H138L126 38H74L62 84Z" />
    <path className="d-pelo" d="M62 72H138L182 116V152L146 190H54L18 152V116Z" /><Corte d="40,80 150,190" /></>],
} satisfies Record<string, [string, React.ReactNode]>;

export type NombreDibujo = keyof typeof escenas;

/** Los dibujos acompañan: el texto de al lado ya dice lo mismo, por eso no se anuncian. */
export function Dibujo({ nombre, className = '' }: { nombre: NombreDibujo; className?: string }) {
  const [viewBox, escena] = escenas[nombre];
  return <svg viewBox={viewBox} className={`dibujo ${className}`} data-dibujo={nombre} aria-hidden focusable="false">{escena}</svg>;
}
