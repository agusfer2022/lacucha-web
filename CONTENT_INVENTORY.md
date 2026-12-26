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
| Remeras | Pedido del equipo | Falta todo: fotos, años y nombres (`data/merch.ts`) |
| Eventos y Reels | Sin datos | Falta |

## Logos (`public/logos`)

Exportados de `LaCucha_090919_Editable.ai` sin modificar los trazos: isotipo negro y blanco, emblema negro, blanco y en círculo.

## Fotos

No hay ninguna. Todos los espacios son placeholders grises definidos en `data/images.ts`, con el texto de la foto que corresponde.

Para poner una foto: guardarla en `public/images` y agregar `src: '/images/archivo.jpg'` a su entrada. El placeholder desaparece solo.

## Cómo cargar contenido

Todo está en `/data`. Se agrega el objeto, se completa y se pasa `estado` a `'verificado'`. TypeScript avisa si falta un campo. Un beneficio con `vence` pasado deja de mostrarse solo, y un evento pasado va solo al archivo.
