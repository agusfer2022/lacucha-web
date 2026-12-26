import { Play } from '@/components/ui/iconos';

/** La vista previa no permite iframes de otros sitios: la portada abre YouTube. */
export function VideoYouTube({ id, titulo, numero, tono = 'pared' }: { id: string; titulo: string; numero?: number; tono?: string }) {
  return (
    <a className="portada" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener" aria-label={`Ver ${titulo} en YouTube`}>
      <span className={`ph ph-${tono}`} aria-hidden />
      {numero !== undefined && <span className="num t-poster" aria-hidden>{numero}</span>}
      <span className="play"><Play fill="currentColor" aria-hidden /></span>
    </a>
  );
}
