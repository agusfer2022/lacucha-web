import type { NombreDibujo } from '@/components/ui/Dibujo';

/** Modelo de contenido. Cada interfaz equivale a un "tipo de documento" de un futuro CMS. */

/** Nada se publica como un hecho si no está verificado. Ver lib/content.ts */
export type Estado = 'verificado' | 'pendiente';

export interface Verificable {
  estado: Estado;
  /** De dónde salió el dato o qué falta confirmar. Uso interno, nunca se muestra en producción. */
  fuente?: string;
}

export type SedeId = 'villa-urquiza' | 'florida';
export type DisciplinaId = 'acondicionamiento' | 'calistenia' | 'bienestar-y-salud' | 'preparacion-fisica';

export interface Imagen {
  /** Sin src se muestra un placeholder gris */
  src?: string;
  alt: string;
  /** object-position para controlar el recorte */
  foco?: string;
}

export interface Horario {
  dias: string;
  /** Formato schema.org */
  diasSchema: string[];
  abre: string;
  cierra: string;
}

export interface Sede {
  id: SedeId;
  nombre: string;
  zona: string;
  direccion: string;
  localidad: string;
  region: string;
  intro: string;
  mapsQuery: string;
  horarios: Horario[];
  horariosEstado: Verificable;
  disciplinas: DisciplinaId[];
  disciplinasEstado: Verificable;
  /** Sólo dígitos con código de país (549...). null = todavía sin confirmar */
  whatsapp: string | null;
  /** Fotos propias de la sede. Vacío hasta confirmar a qué sede pertenece cada foto. */
  fotos: Imagen[];
}

export interface Hito {
  anio?: string;
  titulo: string;
  texto: string;
  /** Una foto, o un dibujo cuando no hay foto real de ese momento. */
  foto?: Imagen;
  dibujo?: { nombre: NombreDibujo; fondo: 'pared' | 'tinta' };
  /** Frase grande que aparece después del hito. Con `autor` se muestra entre comillas. */
  frase?: { texto: string; autor?: string };
}

export interface Disciplina {
  id: DisciplinaId;
  nombre: string;
  bajada: string;
  resumen: string;
  queEs: string;
  objetivos: string[];
  beneficios: string[];
  niveles: string;
  enfoque: string;
  imagen: Imagen;
  galeria: Imagen[];
}

export interface Profe extends Verificable {
  id: string;
  nombre: string;
  apodo?: string;
  rol?: string;
  especialidades: string[];
  formacion: string[];
  filosofia?: string;
  sedes: SedeId[];
  disciplinas: DisciplinaId[];
  instagram?: string;
  retrato?: Imagen;
  /** Lo que mejor le sale o lo que más enseña. */
  habilidad?: string;
  horarios?: string;
  /** Ficha de muestra: se ve en la página con la marca "Ejemplo". */
  ejemplo?: boolean;
}

export interface Episodio extends Verificable {
  id: string;
  numero?: number;
  titulo: string;
  invitado?: string;
  descripcion?: string;
  /** Frase del invitado, como figura en la portada del episodio. */
  frase?: string;
  temas: string[];
  /** ISO yyyy-mm-dd */
  fecha?: string;
  duracion?: string;
  youtubeId?: string;
  url?: string;
  miniatura?: Imagen;
}

export interface VideoCorto extends Verificable {
  id: string;
  titulo: string;
  categoria: string;
  plataforma: 'instagram' | 'youtube';
  url: string;
  miniatura?: Imagen;
  /** Archivo en /public/videos. Sin esto, la tarjeta abre el video en su red. */
  video?: string;
  /** Cuenta que lo grabó, si no es la de La Cucha. */
  autor?: string;
}

export type TipoEvento = 'Workshop' | 'Clínica' | 'Clase especial' | 'Encuentro' | 'Evento';

export interface Evento extends Verificable {
  id: string;
  titulo: string;
  tipo: TipoEvento;
  /** ISO con huso: 2027-03-14T10:00:00-03:00 */
  fecha: string;
  sede?: SedeId;
  lugar?: string;
  descripcion: string;
  imagen?: Imagen;
  aCargoDe?: string;
  inscripcion?: string;
  cupos: 'disponibles' | 'ultimos' | 'agotados';
}

export type CategoriaBeneficio =
  | 'Salud' | 'Nutrición' | 'Recuperación' | 'Bienestar' | 'Indumentaria'
  | 'Accesorios' | 'Belleza' | 'Mascotas' | 'Cursos' | 'Tatuajes' | 'Servicios' | 'Gastronomía' | 'Lifestyle';

export interface Beneficio extends Verificable {
  id: string;
  marca: string;
  categoria: CategoriaBeneficio;
  /** Texto textual del acuerdo. No parafrasear condiciones comerciales. */
  beneficio: string;
  descripcion?: string;
  comoUsarlo?: string;
  cupon?: string;
  logo?: Imagen;
  web?: string;
  instagram?: string;
  whatsapp?: string;
  /** Enlace de reserva o consulta publicado por la marca, si no es web, Instagram ni WhatsApp directo */
  enlace?: string;
  /** ISO yyyy-mm-dd. Pasada la fecha deja de mostrarse solo. */
  vence?: string;
}

export type PrendaId = 'remera' | 'musculosa' | 'buzo' | 'short' | 'pantalon' | 'medias';
export type ColorId = 'negro' | 'crudo' | 'naranja';

export interface Prenda {
  /** Las ilustradas usan un PrendaId. Las que se suman desde el panel llevan foto propia. */
  id: string;
  nombre: string;
  /** Para nombrarla en el mensaje de consulta: "buzo negro", "remera negra". */
  genero?: 'm' | 'f' | 'fp';
  /** Sólo las ilustradas: dónde va en el conjunto. */
  zona?: 'arriba' | 'abajo' | 'pies';
  bajada: string;
  /** Foto real: reemplaza a la ilustración en el catálogo. */
  foto?: Imagen;
  precio?: number;
}

export interface Remera {
  id: string;
  anio?: number;
  nombre?: string;
  imagen: Imagen;
}
