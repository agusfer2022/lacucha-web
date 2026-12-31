import { plata } from './formato';
import { beneficioListo, eventoListo, linkWeb, numeroWhatsApp, prendaLista, profeListo, usuarioInstagram, type Clave, type Contenido } from './datos';

/** Qué cambió y qué falta, en palabras, para revisarlo antes de publicar. */
const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const nombres = (l: string[]) => (l.length > 3 ? `${l.slice(0, 3).join(', ')} y ${l.length - 3} más` : l.join(', ').replace(/, ([^,]*)$/, ' y $1'));
function listas<T>(antes: T[], ahora: T[], id: (x: T) => string, nombre: (x: T) => string) {
  const a = new Map(antes.map((x) => [id(x), x])), b = new Map(ahora.map((x) => [id(x), x]));
  const suma = ahora.filter((x) => !a.has(id(x))), saca = antes.filter((x) => !b.has(id(x)));
  const cambia = ahora.filter((x) => a.has(id(x)) && !igual(x, a.get(id(x))));
  const orden = (l: T[], en: Map<string, T>) => l.map(id).filter((x) => en.has(x));
  return [
    suma.length && `Se agrega: ${nombres(suma.map(nombre))}`,
    saca.length && `Se quita: ${nombres(saca.map(nombre))}`,
    cambia.length && `Cambia: ${nombres(cambia.map(nombre))}`,
    !igual(orden(antes, b), orden(ahora, a)) && 'Cambia el orden',
  ].filter((x): x is string => !!x);
}
const mascotas = (c: Contenido) => c.mural.flatMap((p) => (p.tipo === 'foto' ? [p] : []));
const sede = { 'villa-urquiza': 'Villa Urquiza', florida: 'Florida' };

export function resumen(k: Clave, antes: Contenido, ahora: Contenido): string[] {
  switch (k) {
    case 'precios': {
      const [a, b] = [antes.precios, ahora.precios];
      return [
        ...b.filas.flatMap((f, i) => ([['efectivo', 'en efectivo'], ['lista', 'de lista']] as const).filter(([c]) => f[c] !== a.filas[i][c]).map(([c, t]) => `${f.dias} veces por semana, ${t}: de $${plata(a.filas[i][c])} a ${f[c] ? `$${plata(f[c])}` : 'sin precio'}`)),
        ...(a.vigencia !== b.vigencia ? [`Vigentes desde: ${b.vigencia || 'sin fecha'}`] : []),
      ];
    }
    case 'sedes': return (['villa-urquiza', 'florida'] as const).flatMap((s) => [
      ...ahora.sedes[s].turnos.filter((t, i) => !igual(t, antes.sedes[s].turnos[i])).map((t) => `${sede[s]}, ${t.dias.toLowerCase()}: ${t.abierto ? `de ${t.abre} a ${t.cierra}` : 'cerrado'}`),
      ...(ahora.sedes[s].intro !== antes.sedes[s].intro ? [`${sede[s]}: nueva presentación`] : []),
    ]);
    case 'fotos': {
      const n = Object.keys(ahora.fotos).filter((f) => !igual(ahora.fotos[f], antes.fotos[f])).length;
      return [n === 1 ? 'Cambia 1 foto' : `Cambian ${n} fotos`];
    }
    case 'portada': return ahora.portada.flatMap((t, i) => (t !== antes.portada[i] ? [`Frase ${i + 1}: ${t.replace(/\s*\n\s*/g, ' ').trim() || 'vacía, queda la original'}`] : []));
    case 'eventos': return listas(antes.eventos.lista, ahora.eventos.lista, (e) => e.id, (e) => e.titulo || 'evento sin título');
    case 'links': return [
      ...(antes.links.intro !== ahora.links.intro ? ['Cambia la frase de arriba'] : []),
      ...ahora.links.botones.flatMap((b, i) => {
        const a = antes.links.botones[i], n = `Botón “${b.texto || a.texto}”`;
        return [
          (a.texto !== b.texto || a.nota !== b.nota) && `${n}: nuevo texto`,
          a.url !== b.url && `${n}: nuevo link`,
          a.nuevo !== b.nuevo && `${n}: ${b.nuevo ? 'con' : 'sin'} la etiqueta “Nuevo”`,
          a.oculto !== b.oculto && `${n}: ${b.oculto ? 'se oculta' : 'se muestra'}`,
        ].filter((x): x is string => !!x);
      }),
    ];
    case 'episodios': return listas(antes.episodios, ahora.episodios, (e) => e.id, (e) => e.invitado || `capítulo #${e.numero}`);
    case 'reels': return listas(antes.reels, ahora.reels, (r) => r.id, (r) => r.titulo || 'reel sin título');
    case 'mural': return listas(mascotas(antes), mascotas(ahora), (p) => p.foto.src!, (p) => p.nombre || 'mascota sin nombre');
    case 'profes': return listas(antes.profes, ahora.profes, (p) => p.id, (p) => p.apodo || p.nombre || 'profe sin nombre');
    case 'beneficios': return listas(antes.beneficios, ahora.beneficios, (b) => b.id, (b) => b.marca || 'marca sin nombre');
    case 'tienda': return [
      ...listas(antes.tienda.prendas, ahora.tienda.prendas, (p) => p.id, (p) => p.nombre || 'prenda sin nombre'),
      ...(igual(antes.tienda.remeras, ahora.tienda.remeras) ? [] : ['Remeras de otros años']),
    ];
  }
}

export const linkMal = (l?: string) => !!l && !/^https?:\/\/\S+\.\S+/.test(l);
export interface Problema { t: string; frena?: boolean }
/** `frena`: así no se puede publicar. El resto se publica, pero conviene saberlo. */
export function problemas(k: Clave, c: Contenido): Problema[] {
  const cuenta = (n: number, uno: string, varios: string): Problema[] => (n ? [{ t: n === 1 ? uno : `${n} ${varios}` }] : []);
  switch (k) {
    case 'precios': return c.precios.filas.flatMap((f): Problema[] => (!f.efectivo || !f.lista ? [{ t: `Falta un precio en ${f.dias} veces por semana.`, frena: true }] : f.lista < f.efectivo ? [{ t: `En ${f.dias} veces por semana, el precio de lista es más bajo que en efectivo.` }] : []));
    case 'sedes': return (['villa-urquiza', 'florida'] as const).flatMap((s) => c.sedes[s].turnos.filter((t) => t.abierto && !(t.cierra > t.abre && t.abre)).map((t) => ({ t: `${sede[s]}, ${t.dias.toLowerCase()}: el cierre tiene que ser después de la apertura.`, frena: true })));
    case 'eventos': return [
      ...c.eventos.lista.filter((e) => linkMal(e.inscripcion)).map((e) => ({ t: `El link para anotarse de “${e.titulo || 'evento sin título'}” no está completo.`, frena: true })),
      ...cuenta(c.eventos.lista.filter((e) => !eventoListo(e)).length, 'Hay un evento sin título o sin fecha: no se va a ver.', 'eventos no se van a ver: les falta el título o la fecha.'),
    ];
    case 'links': return c.links.botones.filter((b) => !b.oculto).flatMap((b): Problema[] => [
      ...(b.texto.trim() ? [] : [{ t: 'Hay un botón sin texto.', frena: true }]),
      ...(!b.url || linkMal(b.url) ? [{ t: `El link de “${b.texto || 'el botón sin texto'}” no está completo.`, frena: true }] : []),
    ]);
    case 'reels': return [
      ...c.reels.filter((r) => linkMal(r.url) || (!r.url && !r.video)).map((r) => ({ t: `El link de “${r.titulo || 'reel sin título'}” no está completo.`, frena: true })),
      ...cuenta(c.reels.filter((r) => !r.titulo.trim()).length, 'Hay un reel sin título.', 'reels no tienen título.'),
      ...cuenta(c.reels.filter((r) => !r.miniatura?.src).length, 'Hay un reel sin portada.', 'reels no tienen portada.'),
    ];
    case 'episodios': return cuenta(c.episodios.filter((e) => !e.invitado?.trim() || !e.titulo.trim()).length, 'A un capítulo le falta quién vino o el tema.', 'capítulos no tienen quién vino o el tema.');
    case 'profes': return [
      ...cuenta(c.profes.filter((p) => !profeListo(p)).length, 'Hay un profe sin nombre: no se va a ver.', 'profes sin nombre no se van a ver.'),
      ...cuenta(c.profes.filter((p) => p.instagram && !usuarioInstagram(p.instagram)).length, 'Hay un Instagram mal escrito: no se va a ver.', 'Instagram mal escritos no se van a ver.'),
    ];
    case 'beneficios': return [
      ...cuenta(c.beneficios.filter((b) => !beneficioListo(b)).length, 'A un beneficio le falta la marca o el descuento: no se va a ver.', 'beneficios no se van a ver: les falta la marca o el descuento.'),
      ...cuenta(c.beneficios.filter((b) => (b.web && !linkWeb(b.web)) || (b.instagram && !usuarioInstagram(b.instagram)) || (b.whatsapp && !numeroWhatsApp(b.whatsapp))).length, 'Una marca tiene un contacto mal escrito: ese dato no se va a ver.', 'marcas tienen un contacto mal escrito: esos datos no se van a ver.'),
    ];
    case 'tienda': return cuenta(c.tienda.prendas.filter((p) => !prendaLista(p)).length, 'A una prenda le falta el nombre o la foto: no se va a ver.', 'prendas no se van a ver: les falta el nombre o la foto.');
    default: return [];
  }
}
