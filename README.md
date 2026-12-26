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
