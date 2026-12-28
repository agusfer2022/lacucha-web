/** Los archivos del sitio llevan la carpeta donde está publicado. Los que se suben desde el panel (blob:) y los externos van como están. */
export const archivo = (src: string) => (src.startsWith('/') ? `${process.env.NEXT_PUBLIC_BASE ?? ''}${src}` : src);
