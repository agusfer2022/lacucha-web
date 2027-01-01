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

## Manual de marca

`/marca` documenta el logo: versiones, construcción, área, usos y colores. Las medidas salen de los SVG oficiales. Lo que dice "Propuesta" o figura en "Falta confirmar" espera el manual original.

## UI kit

`/kit` documenta logo, color, tipografía, personajes, componentes y voz con las piezas reales del sitio. No tiene links desde la web ni se indexa. Los textos y usos están en `components/kit/datos.ts`.

- Los personajes en uso son `public/ilustraciones/<nombre>.webp`. Las ilustraciones anteriores (`<nombre>-1.webp` y `-2.webp`) quedan de respaldo y se ven en la sección "Antes y ahora".

## Panel de contenido (demo)

`/admin` es una demo del panel para que el equipo cambie fotos, reels, capítulos, eventos, mural, profes, beneficios, tienda, precios, horarios y frases. No tiene links desde la web ni se indexa.

- **No tiene seguridad real ni servidor.** Los roles son de muestra y todo se guarda en el navegador (IndexedDB). La web pública no cambia.
- `components/admin/datos.ts` junta el contenido de `/data`, lo guarda y lo aplica. Para conectarlo de verdad hay que reemplazar `leerEstado`, `guardarEstado` y `guardarArchivo` por llamadas al servidor, y validar los permisos allá.
- `/admin/vista` muestra las páginas reales con el borrador aplicado.

## Tela en 3D

`components/media/ClothImage.tsx` cuelga cualquier imagen con fondo transparente como una tela de algodón (WebGL2, sin dependencias). El uso y las props están al principio del archivo.
Los mockups salen de `node scripts/telas.mjs`. Para usar un diseño definitivo alcanza con reemplazar `public/tienda/tela-<prenda>-<color>.webp`.

## Prueba con base real

`/prueba` muestra los precios desde Supabase y `/prueba/panel` permite cambiarlos con mail y contraseña. No tienen links desde la web ni se indexan, y `/planes` no cambia.

- Las tablas y los permisos están en `supabase/migrations`. Sólo publica quien figura como `admin` en la tabla `equipo`; la base valida los datos y guarda el historial.
- La clave que está en el código es la pública. La clave secreta de Supabase no va nunca en este proyecto.
