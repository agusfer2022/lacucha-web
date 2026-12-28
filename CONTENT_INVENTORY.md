# Inventario de contenido

| Contenido | Origen | Estado |
|---|---|---|
| Lema y lema secundario | Brief, sitio anterior | Verificado |
| Sede Villa Urquiza, Av. Álvarez Thomas 2759 | Brief, sitio anterior, Wellhub | Verificado |
| Sede Florida, Aristóbulo del Valle 2572 | Brief, sitio anterior | Verificado |
| Horarios (feriados sólo en Villa Urquiza) | Sitio anterior | Verificado |
| WhatsApp y mail | Sitio anterior | Verificado. Un solo número para ambas sedes |
| Historia: garage, Florida, Villa Urquiza | Sitio anterior | Verificado. Faltan fechas |
| Cuatro disciplinas | Brief. Textos adaptados del sitio anterior | Verificado. Falta el detalle por sede |
| Cuchame, episodios 0 a 8 | YouTube | Verificado. Faltan fechas y descripciones |
| 31 beneficios | Sitio anterior, transcriptos de las imágenes | Condiciones textuales. Vigencia a confirmar |
| Martín Sampó, Ignacio Trupia, Francisco Lee | Pieza de Instagram de la marca, 2019 | Pendiente: ¿siguen en el equipo? |
| Tienda: tipos de prenda | Pedido del equipo | Diseños y colores de muestra (`scripts/prendas.mjs` y `scripts/telas.mjs`, con los logos oficiales). Faltan fotos reales, talles, precios y stock |
| Remeras de otros años | Pedido del equipo | Falta todo: fotos, años y nombres (`data/merch.ts`) |
| Línea de tiempo | Historia ya publicada | Faltan los años, si la foto de Florida es de Florida y cuándo empezó Cuchame (`data/historia.ts`) |
| Eventos | Sin datos | Falta |

## Logos (`public/logos`)

Exportados de `LaCucha_090919_Editable.ai` sin modificar los trazos: isotipo negro y blanco, emblema negro, blanco y en círculo.

## Fotos y videos

| Material | Fuente | Dónde se usa |
|---|---|---|
| 9 portadas de Cuchame | YouTube @lacuchateam | Inicio y Cuchame |
| 12 Shorts de ejercicios (el canal tiene 48) | YouTube @lacuchateam | Entrenamiento |
| 5 Reels, con video | Instagram @lacuchateam (uno en colaboración con @chinalocutora) | Portada y Cuchame |
| Cucho y Cucha | Personajes de lacuchateam.com, redibujados | Todo el sitio (`scripts/ilustraciones.mjs`) |
| Valores mensuales | Flyer oficial "Conocé nuestros planes de pago", vigente desde noviembre de 2026 | Planes |
| Foto de la sede Villa Urquiza | Reel de la marca, se ve el 2759 en el frente | Verificado |
| Foto de la sede Florida | Patio con el mural, de sus redes | A confirmar que sea Florida (`data/locations.ts`) |
| Mural de mascotas | Dibujos de Cucho y Cucha y 9 fotos de ejemplo de Pexels (más dos en el panel de demo) (uso libre, `mascota-*.webp`), hasta tener fotos reales. "Pet friendly": dato del cliente | Inicio y Mural |
| Fichas de profes | Tres nombres y apodos de una pieza de 2019, sin confirmar si siguen; el resto son fichas marcadas "Ejemplo" | Profes |
| Planilla de ejemplo y logros | Planilla real, sin datos personales ni cargas | Planes |

Los archivos están en `public/fotos` y se asignan en `data/images.ts` y `data/episodes.ts`.
