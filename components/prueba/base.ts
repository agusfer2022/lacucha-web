import { createClient } from '@supabase/supabase-js';

/**
 * Prueba del panel conectado a una base real, sólo con precios.
 * La clave es la pública: puede estar en la web. Los permisos los controla la base (ver supabase/migrations).
 */
export const base = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://iogofhddkoqcqpubjtic.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_KEY || 'sb_publishable_iZzJ-z43HRVkXRiTkWoIkA_qvK_HoGt',
);

export interface Precios { vigencia: string; filas: { dias: number; efectivo: number; lista: number }[] }
export interface Publicado { valor: Precios; version: number; actualizado: string }
export interface Version { id: number; valor: Precios; fecha: string; quien: string }

export async function leerPrecios(): Promise<Publicado> {
  const { data, error } = await base.from('contenido').select('valor, version, actualizado').eq('clave', 'precios').single();
  if (error) throw error;
  return data as Publicado;
}
/** `undefined` si otra persona publicó mientras tanto: no se pisa su cambio. */
export async function publicarPrecios(valor: Precios, version: number): Promise<Publicado | undefined> {
  const { data, error } = await base.from('contenido').update({ valor }).eq('clave', 'precios').eq('version', version).select('valor, version, actualizado');
  if (error) throw error;
  return data[0] as Publicado | undefined;
}
export async function leerHistorial(): Promise<Version[]> {
  const { data, error } = await base.from('historial').select('id, valor, fecha, quien').eq('clave', 'precios').order('id', { ascending: false }).limit(10);
  if (error) throw error;
  return data as Version[];
}
