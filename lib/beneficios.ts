import type { Beneficio, CategoriaBeneficio } from '@/data/types';

export type Via = 'cupon' | 'planificacion' | 'contacto';
export type Grupo = 'cuerpo' | 'comida' | 'estilo' | 'mas';

export const grupos: Record<Grupo, { nombre: string; rubros: CategoriaBeneficio[] }> = {
  cuerpo: { nombre: 'Cuidar el cuerpo', rubros: ['Recuperación', 'Bienestar', 'Salud'] },
  comida: { nombre: 'Comer mejor', rubros: ['Nutrición', 'Gastronomía'] },
  estilo: { nombre: 'Verte bien', rubros: ['Belleza', 'Tatuajes', 'Indumentaria', 'Lifestyle'] },
  mas: { nombre: 'Equiparte y aprender', rubros: ['Accesorios', 'Cursos', 'Mascotas', 'Servicios'] },
};
export const grupoDe = (b: Beneficio) => (Object.keys(grupos) as Grupo[]).find((g) => grupos[g].rubros.includes(b.categoria)) ?? 'mas';

/** La ñ se conserva: "uñas" no es "unas". */
const plano = (s: string) => s.replace(/ñ/gi, 'ny').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Cómo se usa, según lo que publica cada marca. */
export const viaDe = (b: Beneficio): Via =>
  b.cupon || b.web?.includes('/coupon/') ? 'cupon' : /planificacion/.test(plano(b.comoUsarlo ?? '')) ? 'planificacion' : 'contacto';

/** El número grande de la tarjeta. El texto completo del beneficio siempre va al lado. */
export function valorDe(b: Beneficio): { texto: string; hasta: boolean; orden: number } {
  const p = [...b.beneficio.matchAll(/(\d+)%/g)].map((x) => +x[1]);
  if (p.length) { const max = Math.max(...p); return { texto: `${max}%`, hasta: new Set(p).size > 1, orden: max }; }
  const x = b.beneficio.match(/(\d) ?x ?(\d)/);
  if (x) return { texto: `${x[1]}x${x[2]}`, hasta: false, orden: 100 * (1 - +x[2] / +x[1]) };
  if (/gratis|gratuit|sin cargo|sin costo|bonificad/i.test(b.beneficio)) return { texto: 'Gratis', hasta: false, orden: 100 };
  return { texto: b.beneficio.match(/\$ ?\d[\d.]*/)?.[0] ?? 'Promo', hasta: false, orden: 0 };
}

/** Cómo lo pide la gente. Cada palabra apunta a los rubros que la resuelven. */
const pistas: [CategoriaBeneficio[], string][] = [
  [['Recuperación'], 'dolor duele lesion lesionado espalda rodilla hombro cuello contractura kine kinesiologo postura osteopata rehabilitacion pisada plantillas'],
  [['Nutrición'], 'nutricionista dieta peso adelgazar proteina suplemento barrita'],
  [['Nutrición', 'Gastronomía'], 'comer comida cena almuerzo hambre vianda'],
  [['Belleza'], 'pelo peluqueria peluquero barba barberia unyas maquillaje belleza'],
  [['Bienestar'], 'relajar relajarme estres descansar yoga'],
  [['Tatuajes'], 'tatuaje tatuarme tatuador tinta'],
  [['Mascotas'], 'perrito mascota cachorro perra'],
  [['Cursos'], 'aprender hobby'],
  [['Indumentaria'], 'zapatillas calzado ropa barefoot'],
  [['Accesorios'], 'lentes gafas vendas respirar dormir equipamiento'],
  [['Salud'], 'piel dermatologo medico doctor'],
];
const vacias = new Set('a al algo algun alguna con cual de del descuento descuentos beneficio beneficios el en es para mi mis me por que quiero necesito busco un una unos unas uno la las lo los hay tienen y o mejor hacer hacerme ir dia mi'.split(' '));

/** Tolera un error de tipeo en palabras de cinco letras o más. */
function cerca(a: string, b: string) {
  if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
const raiz = (p: string) => (p.length > 4 ? p.replace(/(es|s)$/, '') : p);
/** 3: igual o empieza igual. 1: parecida. */
const puntos = (palabra: string, texto: string[]) => {
  const r = raiz(palabra);
  if (texto.some((t) => t === palabra || (t.startsWith(r) && t.length <= Math.max(r.length * 2, 8)))) return 3;
  return texto.some((t) => cerca(palabra, t)) ? 1 : 0;
};
const palabras = (s: string) => plano(s).split(/[^a-z0-9%&]+/).filter(Boolean);

/** Busca por marca, texto, rubro, necesidad ("me duele la espalda"), porcentaje ("20%") o forma de uso ("cupón"). */
export function buscarBeneficios(lista: Beneficio[], consulta: string): Beneficio[] {
  const todas = palabras(consulta);
  const utiles = todas.filter((p) => !vacias.has(p));
  if (!utiles.length) return lista;
  const res = lista.map((b) => {
    const marca = palabras(b.marca), texto = palabras(`${b.categoria} ${b.beneficio} ${b.descripcion ?? ''} ${b.comoUsarlo ?? ''} ${b.cupon ?? ''}`);
    let total = 0, aciertos = 0;
    for (const p of utiles) {
      const pct = p.match(/^(\d+)%$/);
      const pista = Math.max(0, ...pistas.filter(([c]) => c.includes(b.categoria)).map(([, s]) => puntos(p, s.split(' '))));
      const v = pct ? (b.beneficio.includes(p) ? 6 : 0)
        : /^(cupon|cupones|codigo|online|web)$/.test(p) ? (viaDe(b) === 'cupon' ? 6 : 0)
        : /^(gratis|gratuit[oa]|2x1|3x2)$/.test(p) ? (/gratis|gratuit|sin cargo|sin costo/.test(plano(b.beneficio)) && p.startsWith('gra') || b.beneficio.replace(/(\d) x (\d)/, '$1x$2').includes(p) ? 6 : 0)
        : Math.max(puntos(p, marca) * 2, puntos(p, texto) * 1.6, pista);
      total += v; if (v) aciertos++;
    }
    return { b, total, aciertos };
  }).filter((x) => x.aciertos);
  const mejor = Math.max(0, ...res.map((x) => x.aciertos));
  const tope = Math.max(0, ...res.map((x) => x.total));
  return res.filter((x) => x.aciertos === mejor && x.total >= tope / 2).sort((a, b) => b.total - a.total).map((x) => x.b);
}
