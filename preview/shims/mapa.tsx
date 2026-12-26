import type { Sede } from '@/data/types';
import { MapPin } from '@/components/ui/iconos';
import { urlMapa } from '@/lib/contacto';

/** La vista previa no permite iframes de otros sitios: el mapa abre aparte. */
export function Mapa({ sede }: { sede: Sede }) {
  return (
    <div className="mapa"><div className="grid content-between gap-10 p-6 lg:p-10">
      <MapPin size={56} strokeWidth={1.6} aria-hidden />
      <div><p className="t-l">{sede.direccion}</p><p className="t-lead mt-2">{sede.localidad}</p>
        <div className="botones mt-6"><a className="btn" href={urlMapa(sede.mapsQuery)} target="_blank" rel="noopener">Cómo llegar</a></div></div>
    </div></div>
  );
}
