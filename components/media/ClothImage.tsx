'use client';
/**
 * ClothImage: muestra una imagen como si fuera una tela de algodón colgada. WebGL2 puro, sin dependencias.
 *
 * La imagen es la tela: los píxeles transparentes la recortan, así que un PNG o WebP de una remera cuelga con forma de remera.
 * Se puede agarrar con el mouse o con el dedo.
 *
 * Uso en Next.js, sólo en el navegador:
 *
 *   'use client';
 *   import dynamic from 'next/dynamic';
 *   const ClothImage = dynamic(() => import('@/components/media/ClothImage'), { ssr: false });
 *
 *   <ClothImage image="/remera.png" size={0.8} flutter={0.3} />
 *
 * Si la imagen está en otro dominio, ese dominio tiene que permitir CORS. Si no, se ve como imagen común.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface ClothImageProps {
  /** Dirección de la imagen, con fondo transparente. */
  image: string;
  /** Alto de la tela como fracción del alto del contenedor. */
  size?: number;
  /** Viento, de 0 a 1. Con 0 la tela se asienta y deja de dibujarse hasta que alguien la toca. */
  flutter?: number;
  /** De dónde cuelga: todo el borde de arriba o sólo las dos esquinas. */
  pins?: 'top-edge' | 'top-corners';
  /** Congela la simulación. */
  paused?: boolean;
  /** Sombra suave detrás de la tela. */
  shadow?: boolean;
  /** Descripción para lectores de pantalla. Vacía si el texto de al lado ya lo dice. */
  alt?: string;
  className?: string;
  style?: CSSProperties;
}

/* ───────────────────────── Simulación ─────────────────────────
 * Unidades: la tela mide 1 de alto y `aspecto` de ancho, centrada en el origen. Y crece hacia arriba y Z hacia quien mira.
 */
const PASO = 1 / 120;
const VUELTAS = 5; // iteraciones de las restricciones en cada paso
const GRAVEDAD = 7;
const ROCE = 0.988; // cuánta velocidad se conserva en cada paso
const HOLGURA = 0.022; // cuánto se frunce el borde de arriba: de ahí salen los pliegues que caen

class Tela {
  readonly n: number;
  readonly pos: Float32Array;
  private readonly antes: Float32Array;
  private readonly fija: Uint8Array;
  private readonly pares: Uint16Array; // i, j de cada resorte
  private readonly largos: Float32Array;
  private readonly fuerza: Float32Array;
  private readonly anclas: { a: number; largo: Float32Array }[] = [];
  private readonly porColumna: boolean;
  private tiempo = Math.random() * 100;
  /** Partículas agarradas, con cuánto sigue cada una a la mano. */
  private mano: { i: number; peso: number; dx: number; dy: number; dz: number }[] = [];
  private mx = 0; private my = 0; private mz = 0;

  constructor(readonly nx: number, readonly ny: number, readonly aspecto: number, pins: 'top-edge' | 'top-corners') {
    const n = (this.n = nx * ny);
    this.pos = new Float32Array(n * 3);
    this.antes = new Float32Array(n * 3);
    this.fija = new Uint8Array(n);
    this.porColumna = pins === 'top-edge';

    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const i = (y * nx + x) * 3, u = x / (nx - 1), v = y / (ny - 1);
      this.pos[i] = (u - 0.5) * aspecto * (1 - HOLGURA);
      this.pos[i + 1] = 0.5 - v;
      // Ondas de distinto largo, para que los pliegues no queden parejos.
      this.pos[i + 2] = aspecto * (0.011 * Math.sin(u * 19 + 0.6) + 0.008 * Math.sin(u * 31 + 2.1) + 0.012 * Math.sin(u * 8.5)) * (0.45 + 0.55 * Math.min(1, v * 3));
    }
    this.antes.set(this.pos);
    if (pins === 'top-edge') for (let x = 0; x < nx; x++) this.fija[x] = 1;
    else this.fija[0] = this.fija[nx - 1] = 1;

    // Estructura (vecinas), corte (diagonales) y flexión (una por medio).
    const pares: number[] = [], largos: number[] = [], fuerza: number[] = [];
    const ax = aspecto / (nx - 1), ay = 1 / (ny - 1);
    const unir = (x: number, y: number, dx: number, dy: number, f: number) => {
      const X = x + dx, Y = y + dy;
      if (X < 0 || X >= nx || Y >= ny) return;
      pares.push(y * nx + x, Y * nx + X); largos.push(Math.hypot(dx * ax, dy * ay)); fuerza.push(f);
    };
    // De arriba hacia abajo: así la tensión llega al ruedo en una sola pasada.
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      unir(x, y, 1, 0, 1); unir(x, y, 0, 1, 1);
      unir(x, y, 1, 1, 0.35); unir(x, y, -1, 1, 0.35);
      unir(x, y, 2, 0, 0.12); unir(x, y, 0, 2, 0.12);
    }
    this.pares = Uint16Array.from(pares);
    this.largos = Float32Array.from(largos);
    this.fuerza = Float32Array.from(fuerza);

    // Tope de estiramiento: ninguna partícula se aleja de donde cuelga más de lo que mide la tela.
    if (!this.porColumna) for (const a of [0, nx - 1]) {
      this.anclas.push({ a, largo: Float32Array.from({ length: n }, (_, i) => Math.hypot(((i % nx) - a) * ax, Math.floor(i / nx) * ay) * 1.03) });
    }
  }

  /** Avanza un paso fijo. Devuelve el mayor movimiento, para saber cuándo quedó quieta. */
  paso(viento: number, roce = ROCE): number {
    const { pos, antes, fija, nx, n } = this;
    const t = (this.tiempo += PASO);
    const g = GRAVEDAD * PASO * PASO, w = viento * 1.5 * PASO * PASO;
    let mayor = 0;
    for (let i = 0; i < n; i++) {
      if (fija[i]) continue;
      const k = i * 3, x = pos[k], y = pos[k + 1], z = pos[k + 2];
      const vx = (x - antes[k]) * roce, vy = (y - antes[k + 1]) * roce, vz = (z - antes[k + 2]) * roce;
      mayor = Math.max(mayor, Math.abs(vx) + Math.abs(vy) + Math.abs(vz));
      antes[k] = x; antes[k + 1] = y; antes[k + 2] = z;
      let fz = 0, fx = 0;
      if (w) {
        // Senos compuestos: una brisa que viaja en diagonal, más ráfagas lentas.
        const rafaga = 0.65 + 0.35 * Math.sin(t * 0.43) * Math.sin(t * 0.27 + 1.3);
        fz = rafaga * (Math.sin(x * 5.1 + y * 2.3 - t * 1.7) + 0.6 * Math.sin(x * -8.7 + y * 6.1 - t * 2.6 + 1.9) + 0.35 * Math.sin(x * 15.3 + y * 9.7 - t * 3.9 + 4.2));
        fx = rafaga * 0.4 * Math.sin(t * 0.9 + y * 2.2);
      }
      pos[k] = x + vx + fx * w; pos[k + 1] = y + vy - g; pos[k + 2] = z + vz + fz * w;
    }
    for (let v = 0; v < VUELTAS; v++) { this.sujetar(); this.resolver(); }
    this.topes(nx);
    return mayor;
  }

  private resolver() {
    const { pos, pares, largos, fuerza, fija } = this;
    for (let c = 0; c < largos.length; c++) {
      const i = pares[c * 2], j = pares[c * 2 + 1], a = i * 3, b = j * 3;
      const dx = pos[b] - pos[a], dy = pos[b + 1] - pos[a + 1], dz = pos[b + 2] - pos[a + 2];
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
      const s = ((d - largos[c]) / d) * fuerza[c];
      const pi = fija[i] ? 0 : fija[j] ? 1 : 0.5, pj = fija[j] ? 0 : 1 - pi;
      pos[a] += dx * s * pi; pos[a + 1] += dy * s * pi; pos[a + 2] += dz * s * pi;
      pos[b] -= dx * s * pj; pos[b + 1] -= dy * s * pj; pos[b + 2] -= dz * s * pj;
    }
  }

  private acercar(i: number, a: number, largo: number) {
    const p = this.pos, k = i * 3, o = a * 3;
    const dx = p[k] - p[o], dy = p[k + 1] - p[o + 1], dz = p[k + 2] - p[o + 2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d <= largo) return;
    const s = largo / d;
    p[k] = p[o] + dx * s; p[k + 1] = p[o + 1] + dy * s; p[k + 2] = p[o + 2] + dz * s;
  }

  private topes(nx: number) {
    for (let i = 0; i < this.n; i++) {
      if (this.fija[i]) continue;
      if (this.porColumna) this.acercar(i, i % nx, (Math.floor(i / nx) / (this.ny - 1)) * 1.03);
      else for (const { a, largo } of this.anclas) this.acercar(i, a, largo[i]);
    }
  }

  private sujetar() {
    const p = this.pos;
    for (const { i, peso, dx, dy, dz } of this.mano) {
      const k = i * 3;
      p[k] += (this.mx + dx - p[k]) * peso; p[k + 1] += (this.my + dy - p[k + 1]) * peso; p[k + 2] += (this.mz + dz - p[k + 2]) * peso;
    }
  }

  /** Agarra el punto más cercano y, con menos fuerza, lo que tiene alrededor. */
  agarrar(x: number, y: number, hay: (i: number) => boolean, radio = 0.075): boolean {
    const p = this.pos;
    let c = -1, mejor = 0.09 ** 2;
    for (let i = this.nx * 2; i < this.n; i++) {
      const d = (p[i * 3] - x) ** 2 + (p[i * 3 + 1] - y) ** 2;
      if (d < mejor && hay(i)) { mejor = d; c = i; }
    }
    if (c < 0) return false;
    const [cx, cy, cz] = [p[c * 3], p[c * 3 + 1], p[c * 3 + 2]];
    for (let i = this.nx; i < this.n; i++) {
      const dx = p[i * 3] - cx, dy = p[i * 3 + 1] - cy, dz = p[i * 3 + 2] - cz, d = Math.hypot(dx, dy, dz);
      if (d < radio) this.mano.push({ i, peso: 0.55 * (1 - d / radio) ** 1.5, dx, dy, dz });
    }
    this.mx = cx; this.my = cy; this.mz = cz;
    this.llevar(x, y);
    return true;
  }
  llevar(x: number, y: number) { this.mx = x; this.my = y; this.mz += (0.1 - this.mz) * 0.25; }
  soltar() { this.mano = []; }
  get agarrada() { return this.mano.length > 0; }
}

/* ───────────────────────── Dibujo ───────────────────────── */
const VERTICE = `#version 300 es
layout(location=0) in vec3 pos; layout(location=1) in vec3 nor; layout(location=2) in vec2 uv;
uniform vec2 escala;   // de unidades de tela a pantalla
uniform vec4 sombra;   // xy: corrimiento, z: cuánto se agranda, w: 1 si es la pasada de la sombra
out vec3 vN; out vec3 vP; out vec2 vUv;
void main() {
  vec3 p = pos; vUv = uv; vN = nor;
  if (sombra.w > .5) { p.xy = p.xy * sombra.z + sombra.xy; p.z = -.05; vUv = (uv - .5) * sombra.z + .5; }
  vP = p;
  float w = 1. - p.z / 3.;                        // perspectiva suave
  gl_Position = vec4(p.xy * escala, -p.z * .5 * w, w);
}`;

const FRAGMENTO = `#version 300 es
precision highp float;
in vec3 vN; in vec3 vP; in vec2 vUv;
uniform sampler2D tela; uniform vec4 sombra; uniform vec2 hilos; uniform float lodSombra;
out vec4 color;

float azar(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float alfa(vec2 q) { return any(lessThan(q, vec2(0.))) || any(greaterThan(q, vec2(1.))) ? 0. : textureLod(tela, q, lodSombra).a; }

void main() {
  if (sombra.w > .5) {                            // sombra de contacto: la silueta, desenfocada
    float s = 0.;
    for (int i = 0; i < 16; i++) { float r = sqrt((float(i) + .5) / 16.), a = float(i) * 2.39996; s += alfa(vUv + vec2(cos(a), sin(a)) * r * .038); }
    color = vec4(0., 0., 0., s / 16. * .26); return;
  }
  vec4 t = texture(tela, vUv);
  // El corte va en alfa .5, con un píxel de transición para que el borde no quede escalonado.
  float a = clamp((t.a - .5) / max(fwidth(t.a), 1e-4) + .5, 0., 1.);
  if (a <= .02) discard;
  vec3 base = pow(t.rgb / max(t.a, 1e-3), vec3(2.2));

  // Trama: hilos cruzados y grano. Se apaga cuando los hilos son más finos que un píxel, para que no haga moiré.
  vec2 h = vUv * hilos;
  float cerca = 1. - smoothstep(.35, .9, max(fwidth(h.x), fwidth(h.y)));
  vec2 o = sin(h * 6.28318);
  float trama = o.x * o.y * cerca, grano = azar(floor(vUv * hilos * 2.)) - .5;

  vec3 n = normalize(vN + vec3(o.y * .06, o.x * .06, 0.) * cerca);
  if (n.z < 0.) n = -n;                           // el dorso se ilumina igual que el frente
  vec3 v = normalize(vec3(0., 0., 3.) - vP);

  // Luz principal arriba a la izquierda, relleno a la derecha y ambiente. Una tela plana suma 1: conserva el color de la foto.
  const vec3 L1 = vec3(-.4915, .5406, .6881), L2 = vec3(.7682, .0960, .6330);
  float luz = .30 + .80 * max(dot(n, L1), 0.) + .24 * max(dot(n, L2), 0.);
  vec3 c = base * luz;
  // Algodón: nada de brillo especular, sólo la pelusa que aclara apenas los bordes.
  float pelusa = pow(1. - max(dot(n, v), 0.), 2.5) * .35;
  c += pelusa * (base * .6 + .05);
  c *= 1. + .1 * (trama * .6 + grano * .7);
  color = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)) * a, a);
}`;

function programa(gl: WebGL2RenderingContext) {
  const p = gl.createProgram()!;
  for (const [tipo, codigo] of [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, FRAGMENTO]] as const) {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, codigo); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'shader');
  return p;
}

/** Todo lo que vive en el navegador: canvas, simulación, dibujo e interacción. */
class Escena {
  private readonly canvas = document.createElement('canvas');
  private readonly gl: WebGL2RenderingContext;
  private prog!: WebGLProgram;
  private vao!: WebGLVertexArrayObject;
  private buffers: WebGLBuffer[] = [];
  private textura: WebGLTexture | null = null;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private tela?: Tela;
  private img?: HTMLImageElement;
  private pidiendo?: HTMLImageElement;
  private forma?: Uint8ClampedArray; // transparencia de la imagen en cada partícula
  private datos = new Float32Array(0); // posición y normal, intercaladas
  private indices = 0;
  private pedido = 0; // requestAnimationFrame en curso
  private ultimo = 0;
  private resto = 0;
  private quietos = 0;
  private lentos = 0;
  private trabados = 0;
  private nitidez = 2; // tope de devicePixelRatio. Baja sola si el equipo no llega
  private visible = false;
  private alAparecer!: () => void;
  private readonly aparece = new Promise<void>((ok) => { this.alAparecer = ok; });
  private perdida = false;
  private dedo: number | null = null;
  private readonly fin = new AbortController();
  private readonly tamano: ResizeObserver;
  private readonly vista: IntersectionObserver;
  private readonly calma = matchMedia('(prefers-reduced-motion: reduce)');

  constructor(private readonly caja: HTMLElement, private op: { size: number; flutter: number; pins: 'top-edge' | 'top-corners'; paused: boolean; shadow: boolean }, private readonly listo: (ok: boolean) => void) {
    const gl = this.canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, failIfMajorPerformanceCaveat: true });
    // Tampoco sirve si el navegador lo emula sin placa de video: trabaría la página.
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    if (!gl || /swiftshader|llvmpipe|software|basic render/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '')) throw new Error('Sin WebGL2');
    this.gl = gl;
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;opacity:0';
    this.preparar();
    caja.append(this.canvas);

    const signal = this.fin.signal, c = this.canvas;
    c.addEventListener('pointerdown', this.bajar, { signal });
    c.addEventListener('pointermove', this.mover, { signal });
    for (const e of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) c.addEventListener(e, this.subir, { signal });
    c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.perdida = true; this.frenar(); }, { signal });
    c.addEventListener('webglcontextrestored', () => { this.perdida = false; this.preparar(); if (this.img) { this.malla(); this.subirTextura(); } this.despertar(); }, { signal });
    document.addEventListener('visibilitychange', this.despertar, { signal });
    this.calma.addEventListener('change', this.despertar, { signal });
    this.tamano = new ResizeObserver(() => this.medir()); this.tamano.observe(caja);
    this.vista = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this.alAparecer(); this.despertar(); }, { rootMargin: '80px' }); this.vista.observe(caja);
  }

  private preparar() {
    const gl = this.gl;
    this.prog = programa(gl); gl.useProgram(this.prog);
    for (const n of ['escala', 'sombra', 'hilos', 'lodSombra']) this.u[n] = gl.getUniformLocation(this.prog, n);
    gl.clearColor(0, 0, 0, 0);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  cambiar(op: Partial<Escena['op']>) {
    const pins = op.pins !== undefined && op.pins !== this.op.pins;
    this.op = { ...this.op, ...op };
    if (pins && this.img) this.armar();
    this.medir(); this.despertar();
  }

  /** Carga la imagen. Si tiene la misma proporción que la anterior, la tela sigue moviéndose y sólo cambia la estampa. */
  async cargar(src: string) {
    const img = new Image();
    if (/^https?:/.test(src) && new URL(src).origin !== location.origin) img.crossOrigin = 'anonymous';
    this.pidiendo = img; img.src = src;
    await img.decode();
    await this.aparece; // lo que está lejos de la pantalla no gasta nada
    // Si mientras tanto se pidió otra, vale la última.
    if (this.fin.signal.aborted || this.pidiendo !== img) return;
    const aspecto = img.naturalWidth / img.naturalHeight, igual = this.tela && Math.abs(this.tela.aspecto - aspecto) < 0.01;
    this.img = img;
    if (!igual) this.armar();
    this.leerForma(); this.subirTextura(); this.medir();
    this.dibujar();
    this.canvas.style.opacity = '1';
    this.listo(true);
    this.despertar();
  }

  private armar() {
    const chica = this.caja.clientWidth < 480 || matchMedia('(pointer: coarse)').matches;
    this.soltar();
    this.tela = new Tela(chica ? 28 : 40, chica ? 38 : 56, this.img!.naturalWidth / this.img!.naturalHeight, this.op.pins);
    // Arranca ya asentada, sin el sacudón del primer instante.
    for (let i = 0; i < 100; i++) this.tela.paso(0, 0.9);
    this.malla(); this.leerForma();
  }

  /** Guarda qué partículas caen sobre la prenda, para no agarrar el aire. */
  private leerForma() {
    const { nx, ny } = this.tela!, c = document.createElement('canvas');
    c.width = nx; c.height = ny;
    const x = c.getContext('2d', { willReadFrequently: true })!;
    x.drawImage(this.img!, 0, 0, nx, ny);
    this.forma = x.getImageData(0, 0, nx, ny).data;
  }

  private malla() {
    const gl = this.gl, { nx, ny, n } = this.tela!;
    this.liberarMalla();
    this.datos = new Float32Array(n * 6);
    const uv = new Float32Array(n * 2), idx: number[] = [];
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const i = y * nx + x; uv[i * 2] = x / (nx - 1); uv[i * 2 + 1] = y / (ny - 1);
      if (x < nx - 1 && y < ny - 1) idx.push(i, i + nx, i + 1, i + 1, i + nx, i + nx + 1);
    }
    this.indices = idx.length;
    this.vao = gl.createVertexArray()!; gl.bindVertexArray(this.vao);
    const [din, fijo, ind] = (this.buffers = [gl.createBuffer()!, gl.createBuffer()!, gl.createBuffer()!]);
    gl.bindBuffer(gl.ARRAY_BUFFER, fijo); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ind); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, din); gl.bufferData(gl.ARRAY_BUFFER, this.datos.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  }

  private subirTextura() {
    const gl = this.gl, img = this.img!;
    if (this.textura) gl.deleteTexture(this.textura);
    this.textura = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.textura);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); // evita el halo en el contorno al achicar
    const tope = Math.min(2048, gl.getParameter(gl.MAX_TEXTURE_SIZE)), e = Math.min(1, tope / Math.max(img.naturalWidth, img.naturalHeight));
    let fuente: TexImageSource = img;
    if (e < 1) {
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * e); c.height = Math.round(img.naturalHeight * e);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height); fuente = c;
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fuente);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    for (const eje of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, eje, gl.CLAMP_TO_EDGE);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    gl.uniform1f(this.u.lodSombra, Math.max(0, Math.log2(Math.max(img.naturalWidth, img.naturalHeight) * e) - 6));
    gl.uniform2f(this.u.hilos, 210 * (img.naturalWidth / img.naturalHeight), 210);
  }

  /** Píxeles de pantalla que ocupa una unidad de tela. Si no entra a lo ancho, manda el ancho. */
  private get unidad() {
    const { clientWidth: w, clientHeight: h } = this.caja;
    return Math.min(this.op.size * h, (0.96 * w) / (this.tela?.aspecto ?? 1));
  }

  private medir() {
    const { clientWidth: w, clientHeight: h } = this.caja;
    if (!w || !h || !this.tela) return;
    const dpr = Math.min(devicePixelRatio || 1, this.nitidez), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; this.gl.viewport(0, 0, W, H); }
    this.gl.uniform2f(this.u.escala, (2 * this.unidad) / w, (2 * this.unidad) / h);
    if (!this.pedido) this.dibujar();
  }

  private dibujar() {
    const { gl, tela, datos } = this;
    if (!tela || this.perdida || !this.textura) return;
    // Normales a partir de las vecinas: cambian en cada cuadro junto con los pliegues.
    const { pos, nx, ny } = tela;
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const i = y * nx + x, k = i * 6, p = i * 3;
      const l = (x ? i - 1 : i) * 3, r = (x < nx - 1 ? i + 1 : i) * 3, a = (y ? i - nx : i) * 3, b = (y < ny - 1 ? i + nx : i) * 3;
      const ux = pos[r] - pos[l], uy = pos[r + 1] - pos[l + 1], uz = pos[r + 2] - pos[l + 2];
      const vx = pos[a] - pos[b], vy = pos[a + 1] - pos[b + 1], vz = pos[a + 2] - pos[b + 2];
      const X = uy * vz - uz * vy, Y = uz * vx - ux * vz, Z = ux * vy - uy * vx, m = Math.hypot(X, Y, Z) || 1;
      datos[k] = pos[p]; datos[k + 1] = pos[p + 1]; datos[k + 2] = pos[p + 2];
      datos[k + 3] = X / m; datos[k + 4] = Y / m; datos[k + 5] = Z / m;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers[0]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, datos);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (this.op.shadow) {
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
      gl.uniform4f(this.u.sombra, 0.012, -0.022, 1.08, 1);
      gl.blendEquation(gl.MAX); // donde la tela se dobla, la sombra no se oscurece dos veces
      gl.drawElements(gl.TRIANGLES, this.indices, gl.UNSIGNED_SHORT, 0);
    }
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD);
    gl.uniform4f(this.u.sombra, 0, 0, 1, 0);
    gl.drawElements(gl.TRIANGLES, this.indices, gl.UNSIGNED_SHORT, 0);
  }

  /* ───────── Ciclo ───────── */
  private get puede() { return !!this.tela && this.visible && !document.hidden && !this.op.paused && !this.perdida; }
  private frenar() { cancelAnimationFrame(this.pedido); this.pedido = 0; }
  private despertar = () => {
    this.quietos = 0;
    if (!this.puede) return this.frenar();
    if (!this.pedido) { this.ultimo = performance.now(); this.resto = 0; this.pedido = requestAnimationFrame(this.cuadro); }
  };
  private cuadro = (ahora: number) => {
    if (!this.puede) { this.pedido = 0; return; }
    const viento = this.calma.matches ? 0 : Math.max(0, Math.min(1, this.op.flutter));
    // Paso fijo: a 30, 60 o 120 cuadros por segundo la tela se mueve igual. Si el equipo no llega, se atrasa en lugar de trabarse.
    const demora = ahora - this.ultimo;
    this.lentos = demora > 26 && demora < 250 ? this.lentos + 1 : Math.max(0, this.lentos - 1);
    if (this.lentos > 40 && this.nitidez > 1) { this.nitidez = Math.max(1, Math.min(this.nitidez, devicePixelRatio) - 0.5); this.lentos = 0; this.medir(); }
    this.trabados = demora > 140 ? this.trabados + 1 : 0;
    if (this.trabados > 25) { this.op.paused = true; this.canvas.style.display = 'none'; this.pedido = 0; return this.listo(false); } // no da: queda la imagen
    this.resto = Math.min(this.resto + Math.max(0, demora) / 1000, 5 * PASO);
    this.ultimo = ahora;
    while (this.resto >= PASO) {
      this.resto -= PASO;
      const mov = this.tela!.paso(viento);
      this.quietos = !viento && !this.tela!.agarrada && mov < 0.00004 ? this.quietos + 1 : 0;
    }
    this.dibujar();
    // Medio segundo sin moverse: se deja de dibujar hasta que alguien la toque.
    this.pedido = this.quietos > 60 ? 0 : requestAnimationFrame(this.cuadro);
  };

  /* ───────── Mouse y dedo ───────── */
  private punto(e: PointerEvent): [number, number] {
    const r = this.canvas.getBoundingClientRect(), k = this.unidad;
    return [(e.clientX - r.left - r.width / 2) / k, (r.height / 2 - (e.clientY - r.top)) / k];
  }
  private bajar = (e: PointerEvent) => {
    if (e.button || this.dedo !== null || !this.tela || this.op.paused) return;
    const f = this.forma;
    if (!this.tela.agarrar(...this.punto(e), (i) => !f || f[i * 4 + 3] > 127)) return;
    this.dedo = e.pointerId; this.canvas.setPointerCapture(e.pointerId); this.canvas.style.cursor = 'grabbing';
    this.despertar();
  };
  private mover = (e: PointerEvent) => { if (e.pointerId === this.dedo) this.tela!.llevar(...this.punto(e)); };
  private subir = (e: PointerEvent) => { if (e.pointerId === this.dedo) this.soltar(); };
  private soltar() { this.dedo = null; this.tela?.soltar(); this.canvas.style.cursor = 'grab'; }

  private liberarMalla() {
    this.buffers.forEach((b) => this.gl.deleteBuffer(b)); this.buffers = [];
    if (this.vao) this.gl.deleteVertexArray(this.vao);
  }
  destruir() {
    this.fin.abort(); this.frenar(); this.tamano.disconnect(); this.vista.disconnect();
    this.liberarMalla(); this.gl.deleteTexture(this.textura); this.gl.deleteProgram(this.prog);
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
    this.canvas.remove();
  }
}

/* ───────────────────────── Componente ───────────────────────── */
export default function ClothImage({ image, size = 0.8, flutter = 0.3, pins = 'top-edge', paused = false, shadow = true, alt = '', className, style }: ClothImageProps) {
  const caja = useRef<HTMLDivElement>(null);
  const escena = useRef<Escena | null>(null);
  const [lista, setLista] = useState(false);
  const op = { size, flutter, pins, paused, shadow };

  useEffect(() => {
    try { escena.current = new Escena(caja.current!, op, setLista); } catch { /* sin WebGL2 queda la imagen */ }
    return () => { escena.current?.destruir(); escena.current = null; setLista(false); };
    // Se crea una sola vez. Los cambios de props entran por los efectos de abajo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { escena.current?.cambiar({ size, flutter, pins, paused, shadow }); }, [size, flutter, pins, paused, shadow]);
  useEffect(() => { escena.current?.cargar(image).catch(() => setLista(false)); }, [image]);

  return (
    <div ref={caja} className={className} style={{ position: 'relative', width: '100%', aspectRatio: style?.height ? undefined : '4 / 3', ...style }}>
      {/* Se ve mientras carga, y queda fija si no hay WebGL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt} draggable={false} style={{ position: 'absolute', inset: 0, margin: 'auto', height: `${size * 100}%`, maxWidth: '96%', objectFit: 'contain', opacity: lista ? 0 : 1, pointerEvents: 'none' }} />
    </div>
  );
}
