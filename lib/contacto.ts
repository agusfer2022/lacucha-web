import { site } from '@/data/site';
import type { Sede } from '@/data/types';

export const mensajePrueba = (sede?: Pick<Sede, 'nombre'>) =>
  `¡Hola! Quiero conocer La Cucha y coordinar una clase de prueba${sede ? ` en la sede de ${sede.nombre}` : ''}.`;

export const urlWhatsApp = (numero: string, mensaje: string) => `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

/** WhatsApp de la sede si está confirmado; si no, mensaje directo de Instagram. */
export const canal = (sede: Sede | undefined, mensaje: string) =>
  sede?.whatsapp
    ? { tipo: 'whatsapp' as const, url: urlWhatsApp(sede.whatsapp, mensaje) }
    : { tipo: 'instagram' as const, url: site.instagram.dm };

/** Abre Google Maps con el recorrido hasta la sede ya armado. */
export const urlLlegar = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
export const urlMapaEmbed = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed&hl=es`;
