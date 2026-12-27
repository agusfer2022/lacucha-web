# Dirección de diseño

**Idea:** el sitio está pintado como el lugar. Pared naranja, negro y ladrillo.

## Logo

No se toca. El componente `Logo` sólo acepta las cinco variantes oficiales y sólo permite definir el alto, así que no se puede deformar ni recolorear. En la barra y en el pie va el isotipo.

## Recursos propios

1. **El corte.** Una diagonal de 45° divide fotos, botones, opciones y la apertura del menú.
2. **La palabra que se ensancha.** El titular del inicio entra angosto y termina ancho: mejora. Se hace con el eje de ancho de la tipografía.
3. **La etiqueta.** Recuadro blanco y apodo sobre rojo, tomados de los posteos que la marca ya usaba.

## Color

| Token | Valor | Uso |
|---|---|---|
| `tinta` | `#0D0B0B` | Fondo dominante y texto |
| `pared` | `#F0522B` | Campos completos, siempre con texto negro |
| `rojo` | `#E5100A` | Acción principal y Cuchame. Ajustado para texto blanco AA |
| `blanco` | `#FFFFFF` | Lectura |
| `cemento` | `#DCDAD8` | Líneas |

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

La Cucha ya tenía dos mascotas: **Cucho** (orejas paradas) y **Cucha** (orejas caídas), presentadas en lacuchateam.com.

- **Mascotas originales** (`public/fotos/mascota-*.webp`): sólo sobre negro, una por disciplina. No se redibujan.
- **Versión simplificada** (`components/ui/Dibujo.tsx`): para portadas, pasos y páginas sin foto. Bloques llenos, puntas a 45° y un corte diagonal, como el isotipo. Orejas, collar con medalla y objetos llevan el color de acento; el resto, un solo color.
- Los colores salen de la sección. Van apoyadas en el borde de la sección, nunca flotando. La cola se mueve al aparecer.
- El logo no forma parte de los dibujos.

## Espacio, grilla y movimiento

- Margen lateral de 18 a 64 px, aire entre secciones de 80 a 168 px, ancho máximo 1600 px.
- Fondos a sangre completa que alternan; sin tarjetas redondeadas ni sombras.
- Pocas animaciones, con una razón: apertura del inicio, fotos que se encastran, paneles de disciplinas y menú. Todo se apaga con `prefers-reduced-motion`.

## Mobile

Composición propia: titular en cuatro líneas, disciplinas apiladas con el texto a la vista, menú negro a pantalla completa, con una nota por sección, y CTA fijo.

## Fotografía

Fotos reales de los Shorts de YouTube, los Reels de Instagram y lacuchateam.com. Lista en `data/images.ts`. Las remeras siguen con siluetas grises.

Documental y con luz del lugar. Para la próxima producción: plano general de cada sede, manos y magnesio, un profe corrigiendo, el antes y el después de clase.
