import type { Episodio, VideoCorto } from './types';

const base = { estado: 'verificado', fuente: 'Canal de YouTube de La Cucha Team, 26/12/2026.' } as const;

const portada = (n: number) => ({ src: `/fotos/cuchame-${n}.webp`, alt: '' });

/** Del más nuevo al más viejo. Falta la fecha de publicación de cada uno. */
export const episodios: Episodio[] = [
  { ...base, id: 'cuchame-8', numero: 8, miniatura: portada(8), frase: 'Cuando uno se pone muy obsesivo con algo pierde mucha perspectiva', titulo: 'Producción y cultura', invitado: 'Pablo Antonietti (Panto)', temas: ['Producción', 'Cultura'], youtubeId: '4hyU32kKweg', duracion: '1:14:20' },
  { ...base, id: 'cuchame-7', numero: 7, miniatura: portada(7), frase: 'La intuición se siente como cuando escuchás tu nombre y te das vuelta', titulo: 'Creatividad y expresión', invitado: 'Moro', temas: ['Creatividad', 'Expresión'], youtubeId: 'O9RDwSK6gP8', duracion: '1:01:22' },
  { ...base, id: 'cuchame-6', numero: 6, miniatura: portada(6), frase: 'Le enseñé a tocar canciones de Soda Stereo a acróbatas rusos', titulo: 'Música, edición nocturna', invitado: 'Paco Leiva', temas: ['Música'], youtubeId: 'KfXb0gPywio', duracion: '1:05:58' },
  { ...base, id: 'cuchame-5', numero: 5, miniatura: portada(5), frase: 'Antes las mujeres usaban seudónimos masculinos para poder publicar', titulo: 'Escritura y comunicación', invitado: 'Verónica Cassia', temas: ['Escritura', 'Comunicación'], youtubeId: '8yRHQDxNWz0', duracion: '57:19' },
  { ...base, id: 'cuchame-4', numero: 4, miniatura: portada(4), frase: 'Desde que pasó lo de mi mamá, la vida me obligó a pensar todo preguntándome: ¿para qué?', titulo: 'Danza y mentalidad', invitado: 'Sofya Gorsd', temas: ['Danza', 'Mentalidad'], youtubeId: 'bhPD35bU1Lo', duracion: '1:20:59' },
  { ...base, id: 'cuchame-3', numero: 3, miniatura: portada(3), frase: 'El veganismo no es un juego en el que si comés 🥩 perdés', titulo: 'Nutrición y sustentabilidad', invitado: 'Guido Danielli', temas: ['Nutrición', 'Sustentabilidad'], youtubeId: 'bUvdvcGk-ZA', duracion: '1:02:54' },
  { ...base, id: 'cuchame-2', numero: 2, miniatura: portada(2), frase: 'Creamos colorantes a partir de la 💩 de bacterias', titulo: 'Biotecnología y emprendimiento', invitado: 'Carola Campanelli', temas: ['Biotecnología', 'Emprendimiento'], youtubeId: 'GPkHX5HN1_w', duracion: '41:56' },
  { ...base, id: 'cuchame-1', numero: 1, miniatura: portada(1), frase: 'Pensamos que era el sendero, pero era el camino que usaban las cabras', titulo: 'Trekking y fotografía', invitado: 'Patricio Albamonte', temas: ['Trekking', 'Fotografía'], youtubeId: 'XvHSLcSiCHQ', duracion: '1:08:51' },
  { ...base, id: 'cuchame-0', numero: 0, miniatura: portada(0), frase: 'De amigos a socios, de socios a hermanos', titulo: 'Que lo perfecto no quite lo bueno', invitado: 'Chino y Nacho', temas: ['El comienzo'], youtubeId: 'H94L5Oaw6O0', duracion: '58:46' },
];

const ig = (codigo: string, titulo: string, categoria: string, autor?: string): VideoCorto => ({
  id: codigo, titulo, categoria, plataforma: 'instagram', url: `https://www.instagram.com/reel/${codigo}/`,
  miniatura: { src: `/fotos/ig-${codigo}.webp`, alt: '' }, video: `/videos/${codigo}.mp4`, autor, estado: 'verificado', fuente: 'Instagram @lacuchateam, 27/12/2026.',
});

const short = (codigo: string, titulo: string): VideoCorto => ({
  id: codigo, titulo, categoria: 'Tutoriales', plataforma: 'youtube', url: `https://www.youtube.com/shorts/${codigo}`,
  miniatura: { src: `/fotos/short-${codigo}.webp`, alt: '' }, estado: 'verificado', fuente: 'Shorts de YouTube @lacuchateam, 27/12/2026.',
});

/** Reels de Instagram y Shorts de YouTube, con sus portadas y títulos originales o resumidos. */
export const videosCortos: VideoCorto[] = [
  ig('Dg7u5Atx7Bb', 'Cinco ejercicios para sacar tu dominada', 'Tutoriales'),
  ig('DgXs31Ax4vf', 'Tu primera dominada', 'Tutoriales'),
  ig('Df7Wnaupr5t', 'Panto en Cuchame', 'Cuchame'),
  ig('DhDc1QIpyhQ', 'Una sesión de Recovery', 'Recovery'),
  ig('DfpUOKOzQAr', 'Qué es el Recovery', 'Recovery', '@chinalocutora'),
  short('2P-ujJLP4Yo', 'Chin ups excéntricas'),
  short('XgA1cB-gfOs', 'Medio TGU'),
  short('DNV7M6c3QTs', 'De L a vertical con fitball'),
  short('K3GbSgcAfWI', 'Estocada con press landmine'),
  short('ucAGCj7J1bs', 'Split colgado'),
  short('adYFxMdHV0E', 'Hollow agrupado con pasaje de disco'),
  short('QXVxQEkZQ70', 'Fondos en anillas asistidos con cajón'),
  short('gNu9Q-11efY', 'Plegado y escorpión en paralelas'),
  short('2cVDPPkkwow', 'Estocada con swing'),
  short('w0rP-fq-66g', 'Meat Hook'),
  short('QZfgfwRVFgc', 'Relojes en vertical'),
  short('dgJVq1fX7nQ', 'Side bend con carga'),
];
