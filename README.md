# La Cucha Team, sitio web

```bash
npm install
npm run dev
npm run build && npm start
npm run qa       # con el sitio corriendo: rutas, links, overflow y errores en 6 anchos
```

- `data/` contenido, `lib/content.ts` acceso al contenido, `components/views` páginas.
- Variables en `.env.example`. Lo que tiene `estado: 'pendiente'` no se publica.
- `npm run qa` necesita Playwright instalado.

Ver `INVESTIGACION_UX.md`, `PROJECT_AUDIT.md`, `CONTENT_INVENTORY.md` y `DESIGN_DIRECTION.md`.

## Publicar

En Vercel: importar el proyecto (detecta Next.js solo). Para una versión de revisión, agregar `NOINDEX=1`.

En GitHub Pages: `scripts/publicar.sh`. Genera el sitio estático y lo sube a la rama `gh-pages`. Los eventos y vencimientos se actualizan recién al volver a publicar.

## Panel de contenido (demo)

`/admin` es una demo del panel para que el equipo cambie fotos, reels, capítulos, eventos, mural, profes, beneficios, tienda, precios, horarios y frases. No tiene links desde la web ni se indexa.

- **No tiene seguridad real ni servidor.** Los roles son de muestra y todo se guarda en el navegador (IndexedDB). La web pública no cambia.
- `components/admin/datos.ts` junta el contenido de `/data`, lo guarda y lo aplica. Para conectarlo de verdad hay que reemplazar `leerEstado`, `guardarEstado` y `guardarArchivo` por llamadas al servidor, y validar los permisos allá.
- `/admin/vista` muestra las páginas reales con el borrador aplicado.
