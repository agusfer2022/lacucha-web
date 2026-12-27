# Investigación UX/UI

Diciembre de 2026. Comunidad, fitness y eventos.

## Qué se miró

| Referencia | Qué hace bien | Qué tomamos |
|---|---|---|
| [La Montgolfière](https://lamontgolfiereclub.com/), club social y deportivo, mención en Awwwards | Cinco secciones en el menú. La prueba se elige por sede | Menú corto. Clase de prueba por sede |
| [Le Borrel](https://www.leborrel.nl/), noche de música, mención en Awwwards | Tres secciones y un solo botón. Archivo de ediciones | Una acción principal. Archivo de remeras |
| [Chande Bootcamp](https://chandebootcamp.com/), comunidad de diseño, Site of the Day | Caras antes que texto. Franjas en movimiento | Franja con el lema, movida por el scroll |
| [Superlocal](https://www.superlocaldesign.com/), festival, Site of the Day 2025 | Textos que entran una vez. Pocas secciones | Títulos y fotos que aparecen una vez |
| [CCO Padel](https://ccopadel.com/), mención en Awwwards | Producto limpio sobre fondo neutro | Remeras sobre gris, sin adornos |
| [The Forge](https://www.framer.com/marketplace/templates/the-forge-mma/), Framer | Frase que se enciende palabra por palabra | "Acá entrenar va a ser la excusa" |
| [Thres](https://www.framer.com/marketplace/templates/thres/), Framer | Todo lleva a la primera clase. Paneles que se abren | "Tu primera vez". Paneles de disciplinas |
| [Kinhall](https://www.framer.com/marketplace/templates/kinhall/), Framer | Claro y calmo. Pasos de la primera visita | Secciones claras entre las oscuras |
| [Kryvex](https://www.framer.com/marketplace/templates/kryvex/), [Gymnexa](https://www.framer.com/marketplace/templates/gymnexa/) y [Underdog](https://www.framer.com/marketplace/templates/underdog/), Framer | Negro, un acento y tipografía enorme | Confirma la dirección. Evitamos sus números de socios sin respaldo |

De Awwwards se leyeron además la primera página de Deportes y la de Eventos. Phive Clubs, XNRGY Club, La Huella, Essor Fitness y FlowFest no se pudieron abrir.

## Qué evitamos

- El cartel de La Montgolfière que tapa la página al entrar.
- Pantallas de carga y scroll secuestrado.
- Texto que se demora en aparecer: [NN/g](https://www.nngroup.com/articles/scroll-animations/) encontró que frena a la gente, y recomienda animar una sola vez y dejar quieto el titular principal.

## Reglas de movimiento

1. Todo entra una sola vez, al llegar con el scroll, y los hermanos entran escalonados. Las recetas están en `components/ui/Animaciones.tsx`.
2. Las entradas duran entre medio segundo y un segundo. El titular de la portada se ve desde el primer momento.
3. La frase y el fondo de la portada siguen al scroll. Las franjas corren solas: frenan con el mouse encima y se pausan con un clic.
4. Al cambiar de página pasa una cortina diagonal que no bloquea los clics.
5. Con "reducir movimiento" activado no hay animaciones, y sin JavaScript todo se ve igual.
6. El menú dice qué hay en cada sección, porque nombres como Cuchame no se entienden solos.
