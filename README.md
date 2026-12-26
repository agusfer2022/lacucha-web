# La Cucha Team, sitio web

```bash
npm install
npm run dev      # muestra lo pendiente con la marca "A confirmar"
npm run build && npm start
npm run qa       # con el sitio corriendo: rutas, links, overflow y errores en 6 anchos
```

- `data/` contenido, `lib/content.ts` acceso al contenido, `components/views` páginas.
- Variables en `.env.example`. Con `NEXT_PUBLIC_MOSTRAR_PENDIENTES=1` el sitio es una versión de revisión y no se indexa.
- `npm run qa` necesita Playwright instalado.

Ver `PROJECT_AUDIT.md`, `CONTENT_INVENTORY.md` y `DESIGN_DIRECTION.md`.

## Publicar

En Vercel: importar el proyecto (detecta Next.js solo). Para una versión de revisión, agregar `NEXT_PUBLIC_MOSTRAR_PENDIENTES=1`; sin esa variable se publica la versión final, sin marcas amarillas.

`node preview/build.mjs`, después de `npm run build`, arma una copia de revisión en un solo archivo HTML.
