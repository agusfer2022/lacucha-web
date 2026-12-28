'use client';
import { useState } from 'react';
import { MapPin } from '@/components/ui/iconos';
import { urlLlegar, urlMapaEmbed } from '@/lib/contacto';
import type { Sede } from '@/data/types';

/** El mapa de Google se carga recién cuando se lo piden. */
export function Mapa({ sede }: { sede: Sede }) {
  const [activo, setActivo] = useState(false);
  return (
    <div className="mapa">
      {activo ? <iframe src={urlMapaEmbed(sede.mapsQuery)} title={`Mapa de La Cucha ${sede.nombre}`} referrerPolicy="no-referrer-when-downgrade" /> : (
        <div className="grid content-between gap-10 p-6 lg:p-10">
          <MapPin size={56} strokeWidth={1.6} aria-hidden />
          <div>
            <p className="t-l">{sede.direccion}</p>
            <p className="t-lead mt-2">{sede.localidad}</p>
            <div className="botones mt-6">
              <button className="btn" onClick={() => setActivo(true)}>Ver el mapa</button>
              <a className="btn btn-linea" href={urlLlegar(sede.mapsQuery)} target="_blank" rel="noopener">Cómo llegar</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
