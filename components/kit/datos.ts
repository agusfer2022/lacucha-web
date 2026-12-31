import type { NombreDibujo } from '@/components/ui/Dibujo';
import type anteriores from '@/data/ilustraciones-anteriores.json';

export const colores = [
  { nombre: 'Tinta', token: '--color-tinta', hex: '#0d0b0b', uso: 'Texto, menú, pie y fondos fuertes.' },
  { nombre: 'Pared', token: '--color-pared', hex: '#f0522b', uso: 'El naranja de la marca: botón principal sobre tinta, resaltador y secciones.' },
  { nombre: 'Papel', token: '--color-papel', hex: '#f6f1e6', uso: 'Fondo general y borde de los personajes.' },
  { nombre: 'Cemento', token: '--color-cemento', hex: '#dcd6ca', uso: 'Fondo secundario, fichas y opciones.' },
  { nombre: 'Rojo', token: '--color-rojo', hex: '#e5100a', uso: 'Sólo acentos: subrayados y errores. Nunca de fondo.' },
  { nombre: 'Carbón', token: '--color-carbon', hex: '#1b1716', uso: 'Detrás de las fotos mientras cargan.' },
  { nombre: 'Blanco', token: '--color-blanco', hex: '#ffffff', uso: 'Campos de formulario y texto sobre tinta.' },
];

/** Texto sobre fondo: las combinaciones que usa la web. */
export const pares: [string, string][] = [['Blanco', 'Tinta'], ['Papel', 'Tinta'], ['Tinta', 'Pared'], ['Tinta', 'Papel'], ['Tinta', 'Cemento'], ['Pared', 'Tinta']];

const luz = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contraste = (a: string, b: string) => { const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

export const niveles = [
  { clase: 't-poster', nombre: 'Grito', ejemplo: 'Se mejora', medida: 'Peso 900, ancho 125%, mayúsculas', uso: 'Encabezados de página y la portada.' },
  { clase: 't-xl', nombre: 'Título', ejemplo: 'Tu primera vez.', medida: '37 a 112 px, peso 560 y 900', uso: 'Título de sección: frase angosta y palabra ancha.' },
  { clase: 't-l', nombre: 'Subtítulo', ejemplo: 'Antes de venir', medida: '27 a 48 px, peso 780', uso: 'Bloques dentro de una sección.' },
  { clase: 't-m', nombre: 'Subtítulo chico', ejemplo: 'Elegí tu sede', medida: '20 a 26 px, peso 760', uso: 'Títulos de fichas y pasos.' },
  { clase: 't-lead', nombre: 'Bajada', ejemplo: 'Somos un espacio de calistenia y fuerza.', medida: '18 a 22 px, peso 500', uso: 'La frase que acompaña a un título.' },
  { clase: '', nombre: 'Cuerpo', ejemplo: 'Completás el formulario y se abre WhatsApp con el mensaje listo.', medida: '18 px, peso 400', uso: 'Textos largos.' },
  { clase: 't-chico', nombre: 'Ayuda', ejemplo: 'Coordinamos día y horario.', medida: '16 px', uso: 'Datos y aclaraciones.' },
];

export const dibujos: { nombre: NombreDibujo; titulo: string; donde: string; objeto?: boolean }[] = [
  { nombre: 'pareja', titulo: 'Cucho y Cucha', donde: 'Encabezados de Nosotros, Sedes, Eventos y Mural.' },
  { nombre: 'cucho-dedo', titulo: 'Cucho señala', donde: 'Inicio, Entrenamiento, Beneficios, consulta enviada y fichas de profes.' },
  { nombre: 'cucha-dedo', titulo: 'Cucha señala', donde: 'Contacto, Cuchame, preguntas de cada sede, historia y página de links.' },
  { nombre: 'cucho-parado', titulo: 'Cucho parado', donde: 'Encabezados de Profes y Tienda, y mural.' },
  { nombre: 'cucha-parada', titulo: 'Cucha parada', donde: 'Mural y Beneficios.' },
  { nombre: 'barra', titulo: 'Cucho con barra', donde: 'Acondicionamiento, Planes y Constancia.' },
  { nombre: 'dominada', titulo: 'Cucha en la dominada', donde: 'Calistenia y Progreso.' },
  { nombre: 'bandas', titulo: 'Cucha con bandas', donde: 'Bienestar y Salud, y Movimiento.' },
  { nombre: 'salto', titulo: 'Cucho en el cajón', donde: 'Preparación Física, Disfrute y página no encontrada.' },
  { nombre: 'aire', titulo: 'Cucho en el aire', donde: 'Avanza por la línea de tiempo y los carruseles.' },
  { nombre: 'mensaje', titulo: 'Mensaje', donde: 'Paso "Escribinos" y Beneficios.', objeto: true },
  { nombre: 'pesa', titulo: 'Pesa', donde: 'Paso "Vení a probar" y Beneficios.', objeto: true },
];

/** Cada ilustración de la versión anterior y la que ocupa hoy su lugar. */
export const reemplazos: { antes: keyof typeof anteriores; titulo: string; donde: string; ahora: NombreDibujo[] }[] = [
  { antes: 'acondicionamiento', titulo: 'Sentadilla con barra', donde: 'Acondicionamiento', ahora: ['barra'] },
  { antes: 'calistenia', titulo: 'Dominada', donde: 'Calistenia', ahora: ['dominada'] },
  { antes: 'bienestar-y-salud', titulo: 'Meditación', donde: 'Bienestar y Salud', ahora: ['bandas'] },
  { antes: 'preparacion-fisica', titulo: 'Salto al cajón', donde: 'Preparación Física', ahora: ['salto'] },
  { antes: 'ronda', titulo: 'Choque de manos', donde: 'Eventos, historia y Disfrute', ahora: ['pareja', 'salto'] },
  { antes: 'cucha', titulo: 'La cucha', donde: 'Nosotros, historia y primer paso', ahora: ['pareja', 'cucha-dedo'] },
  { antes: 'profe', titulo: 'Profe con cronómetro', donde: 'Profes', ahora: ['cucho-parado', 'cucho-dedo'] },
  { antes: 'remera', titulo: 'Estrenando remera', donde: 'Tienda', ahora: ['cucho-parado'] },
  { antes: 'cuchame', titulo: 'Escuchando el podcast', donde: 'Cuchame', ahora: ['cucha-dedo'] },
  { antes: 'duda', titulo: 'Con una duda', donde: 'Preguntas de cada sede', ahora: ['cucha-dedo'] },
  { antes: 'pata', titulo: 'Saludo', donde: 'Contacto, página de links y mural', ahora: ['cucha-dedo', 'cucha-parada'] },
  { antes: 'excusa', titulo: 'Comiéndose la excusa', donde: 'Inicio', ahora: ['cucho-dedo'] },
  { antes: 'hueso', titulo: 'Con el hueso', donde: 'Beneficios y Mural', ahora: ['cucho-dedo', 'pareja'] },
  { antes: 'soga', titulo: 'Saltando la soga', donde: 'Entrenamiento y Movimiento', ahora: ['cucho-dedo', 'bandas'] },
  { antes: 'correr', titulo: 'Corriendo', donde: 'Sedes, línea de tiempo y mural', ahora: ['pareja', 'aire'] },
  { antes: 'mate', titulo: 'Tomando mate', donde: 'Constancia', ahora: ['barra'] },
  { antes: 'plato', titulo: 'Plato vacío', donde: 'Página no encontrada', ahora: ['salto'] },
  { antes: 'mensaje', titulo: 'Mensaje', donde: 'Pasos y Beneficios', ahora: ['mensaje'] },
  { antes: 'pesa', titulo: 'Pesa', donde: 'Pasos y Beneficios', ahora: ['pesa'] },
];
