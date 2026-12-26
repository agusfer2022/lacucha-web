# Dirección de diseño

**Idea:** el sitio está pintado como el lugar. Pared naranja, negro y ladrillo.

## Logo

No se toca. El componente `Logo` sólo acepta las cinco variantes oficiales y sólo permite definir el alto, así que no se puede deformar ni recolorear. En la barra va el isotipo y en el pie el emblema completo.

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

El amarillo `#FFE14D` existe sólo para la marca interna "A confirmar".

## Tipografía

Archivo, de la fundición argentina Omnibus-Type, en un único archivo variable. Los titulares usan ancho 110 a 125 y peso 840 a 900; el texto, ancho y peso normales.

## Espacio, grilla y movimiento

- Margen lateral de 18 a 64 px, aire entre secciones de 80 a 168 px, ancho máximo 1600 px.
- Fondos a sangre completa que alternan; sin tarjetas redondeadas ni sombras.
- Pocas animaciones, con una razón: apertura del inicio, fotos que se encastran, paneles de disciplinas y menú. Todo se apaga con `prefers-reduced-motion`.

## Mobile

Composición propia: titular en cuatro líneas, disciplinas apiladas con el texto a la vista, menú rojo a pantalla completa con las dos sedes abajo y CTA fijo.

## Fotografía

Hoy no hay fotos: cada espacio usa un placeholder con la diagonal y los colores de la marca.

Documental y con luz del lugar. Para la próxima producción: plano general de cada sede, manos y magnesio, un profe corrigiendo, el antes y el después de clase.
