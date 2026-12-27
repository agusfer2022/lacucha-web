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

**Cucho** (orejas paradas) y **Cucha** (orejas caídas) son las mascotas que La Cucha ya presentaba en lacuchateam.com. Acá están redibujadas en el lenguaje del isotipo. Todo está en `components/ui/Dibujo.tsx`.

1. **De frente y simétricos**, plantados como el emblema.
2. **Bloques facetados**, con puntas y cortes a 45°. Sin curvas ni degradés.
3. **Mitad en luz, mitad en sombra.** Cada color tiene su par oscuro, y con eso alcanza para el volumen.
4. **Sólo colores de la marca:** negro, blanco, naranja y sus sombras. Cambian según el fondo de la sección (variables en `globals.css`).
5. **Siempre** collar, medalla y ropa de entrenar. La cara es amable: confianza, no agresión.
6. **Apoyados en el borde** de la sección. Al aparecer mueven las orejas.
7. El logo no forma parte de los dibujos.

Las caricaturas anteriores no se usan junto a este sistema. Para una escena nueva se combinan `Cabeza`, `Tronco`, brazos y piernas.

## Espacio, grilla y movimiento

- Margen lateral de 18 a 64 px, aire entre secciones de 80 a 168 px, ancho máximo 1600 px.
- Fondos a sangre completa que alternan; sin tarjetas redondeadas ni sombras.
- Pocas animaciones, con una razón: apertura del inicio, fotos que se encastran, paneles de disciplinas y menú. Todo se apaga con `prefers-reduced-motion`.

## Mobile

Composición propia: titular en cuatro líneas, disciplinas apiladas con el texto a la vista, menú negro a pantalla completa, con una nota por sección, y CTA fijo.

## Fotografía

Fotos reales de los Shorts de YouTube, los Reels de Instagram y lacuchateam.com. Lista en `data/images.ts`. Las remeras siguen con siluetas grises.

Documental y con luz del lugar. Para la próxima producción: plano general de cada sede, manos y magnesio, un profe corrigiendo, el antes y el después de clase.
