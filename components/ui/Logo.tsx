/* Logo oficial, exportado sin cambios de LaCucha_090919_Editable.ai.
   Sólo existen estas variantes. No agregar colores, efectos ni composiciones nuevas. */
const variantes = {
  'isotipo-blanco': [201, 468], 'isotipo-negro': [201, 468],
  'emblema-blanco': [740, 760], 'emblema-negro': [740, 760],
  'emblema-circulo': [864, 864],
} as const;

export type VarianteLogo = keyof typeof variantes;

/** Se define sólo el alto: el ancho sale de la proporción original y no se puede deformar. */
export function Logo({ variante, alto, decorativo = false, className }: { variante: VarianteLogo; alto: number; decorativo?: boolean; className?: string }) {
  const [w, h] = variantes[variante];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${process.env.NEXT_PUBLIC_BASE ?? ''}/logos/${variante}.svg`} alt={decorativo ? '' : 'La Cucha'} width={Math.round((alto * w) / h)} height={alto} className={className} style={{ height: alto, width: 'auto' }} />
  );
}
