# Dirección de diseño

**Idea:** el sitio está pintado como el lugar. Pared naranja, negro y ladrillo.

## Logo

No se toca. El componente `Logo` sólo acepta las cinco variantes oficiales y sólo permite definir el alto, así que no se puede deformar ni recolorear. En la barra y en el pie va el isotipo.

## Recursos propios

1. **El corte.** Una diagonal de 45° divide fotos, botones, opciones y la apertura del menú.
2. **La palabra que se ensancha.** El titular del inicio entra angosto y termina ancho: mejora. Se hace con el eje de ancho de la tipografía.
3. **La etiqueta.** Recuadro blanco y apodo sobre naranja, tomados de los posteos que la marca ya usaba.

## Color

| Token | Valor | Uso |
|---|---|---|
| `tinta` | `#0D0B0B` | Fondo dominante y texto |
| `pared` | `#F0522B` | Campos completos, etiquetas y botón principal sobre tinta. Siempre con texto negro |
| `rojo` | `#E5100A` | Sólo acentos: subrayado de una palabra, ítem actual del menú, errores. Nunca fondos ni botones |
| `blanco` | `#FFFFFF` | Texto sobre tinta y campos de formulario |
| `papel` | `#F6F1E6` | Fondo claro principal |
| `cemento` | `#DCD6CA` | Segundo fondo claro y tarjetas |

## Tipografía y niveles de lectura

Archivo, de la fundición argentina Omnibus-Type, en un único archivo variable. **El ancho marca la importancia**: lo tranquilo va angosto y lo que importa se ensancha. Es el lema hecho letra.

| Nivel | Clase | Uso |
|---|---|---|
| Grito | `t-poster` | Mayúsculas, ancho máximo. Uno por página, más sedes, Cuchame y el cierre |
| Título | `t-xl` con `<b>` | Frase angosta y una palabra clave ancha. Leyendo sólo las anchas se entiende la página |
| Subtítulo | `t-l`, `t-m` | Nombres, disciplinas, pasos |
| Bajada | `t-lead` | Una o dos oraciones |
| Cuerpo | sin clase | 18 px. Nada baja de 15 px |

## Ilustraciones

**Cucho** (negro, orejas paradas) y **Cucha** (blanca con manchas, orejas caídas) son las mascotas que La Cucha ya presentaba en lacuchateam.com, redibujadas como estampas a mano. Las escenas están en `scripts/ilustraciones.mjs`; `components/ui/Dibujo.tsx` las muestra.

1. **Tinta gruesa y trazo desparejo**, con la falta de tinta de un sello. Nada perfecto ni simétrico del todo.
2. **Tres colores:** negro, papel y el naranja de la pared. Sin degradés ni sombras.
3. **Borde de papel**, como un sticker: se leen sobre cualquier fondo.
4. **Humor serio.** Se toman en serio cosas que no lo son: el mate, la excusa, el plato vacío.
5. **Siempre** collar y medalla. Entrenan de verdad: el ejercicio tiene que reconocerse.
6. Cada escena tiene **dos cuadros** que se alternan unos segundos al aparecer y al pasar el mouse. Quietos con movimiento reducido.
7. El logo no forma parte de los dibujos.

Para sumar una escena, agregarla en `escenas` y correr `node scripts/ilustraciones.mjs nombre`.

## Espacio, grilla y movimiento

- Margen lateral de 18 a 64 px, aire entre secciones de 80 a 168 px, ancho máximo 1600 px.
- Fondos a sangre completa que alternan; sin tarjetas redondeadas ni sombras.
- Pocas animaciones, con una razón: apertura del inicio, fotos que se encastran, paneles de disciplinas y menú. Todo se apaga con `prefers-reduced-motion`.

## Mobile

Composición propia: titular en cuatro líneas, disciplinas apiladas con el texto a la vista, menú negro a pantalla completa, con una nota por sección, y CTA fijo.

## Fotografía

Fotos reales de los Shorts de YouTube, los Reels de Instagram y lacuchateam.com. Lista en `data/images.ts`. Las remeras siguen con siluetas grises.

Documental y con luz del lugar. Para la próxima producción: plano general de cada sede, manos y magnesio, un profe corrigiendo, el antes y el después de clase.
