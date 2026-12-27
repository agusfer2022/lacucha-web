/**
 * Única puerta de entrada al contenido. Las vistas nunca importan de /data directamente:
 * para conectar un CMS alcanza con reemplazar estas funciones.
 */
import { beneficios } from '@/data/benefits';
import { profes } from '@/data/coaches';
import { episodios, videosCortos } from '@/data/episodes';
import { eventos } from '@/data/events';
import { remeras } from '@/data/merch';
import { sedes } from '@/data/locations';
import { disciplinas } from '@/data/training';
import type { DisciplinaId, SedeId, Verificable } from '@/data/types';

/** Lo que no está verificado no se publica. */
const publicable = <T extends Verificable>(x: T) => x.estado === 'verificado';
const hoy = () => new Date().toISOString().slice(0, 10);

export const getSedes = () => sedes;
export const getSede = (id: string) => sedes.find((s) => s.id === id);
export const getDisciplinas = () => disciplinas;
export const getDisciplina = (id: string) => disciplinas.find((d) => d.id === id);

export const getProfes = (f: { sede?: SedeId; disciplina?: DisciplinaId } = {}) =>
  profes
    .filter(publicable)
    .filter((p) => (!f.sede || p.sedes.includes(f.sede)) && (!f.disciplina || p.disciplinas.includes(f.disciplina)));

export const getEpisodios = () => episodios.filter(publicable).sort((a, b) => (b.numero ?? 0) - (a.numero ?? 0));
export const getVideosCortos = (plataforma: 'instagram' | 'youtube') => videosCortos.filter((v) => publicable(v) && v.plataforma === plataforma);

export const getEventos = () => {
  const lista = eventos.filter(publicable);
  const ahora = Date.now();
  return {
    proximos: lista.filter((e) => Date.parse(e.fecha) >= ahora).sort((a, b) => a.fecha.localeCompare(b.fecha)),
    pasados: lista.filter((e) => Date.parse(e.fecha) < ahora).sort((a, b) => b.fecha.localeCompare(a.fecha)),
  };
};

/** Un beneficio vencido nunca se muestra como activo. */
export const getBeneficios = () => beneficios.filter(publicable).filter((b) => !b.vence || b.vence >= hoy());

export const getRemeras = () => ({
  actual: remeras.filter((r) => r.actual),
  anteriores: remeras.filter((r) => !r.actual).sort((a, b) => (b.anio ?? 0) - (a.anio ?? 0)),
});
