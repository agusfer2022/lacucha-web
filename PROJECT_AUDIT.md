# Auditoría del proyecto

Fecha: 26 de diciembre de 2026

## Qué se pudo revisar

| Fuente | Estado |
|---|---|
| Repositorio existente | No hay. El sitio se construyó desde cero. |
| lacuchateam.com | Revisado página por página (hecho en SITE123). |
| YouTube | Revisado: 9 episodios de Cuchame. No se pudieron leer fechas ni descripciones. |
| Instagram | El perfil pide iniciar sesión. Se leyeron las seis publicaciones más recientes del módulo público para insertar (27/12/2026). |
| Drive de la marca | Logos y editable .ai. Las planillas de alumnos y pagos no se usaron. |
| Wellhub | Confirma las dos sedes, la dirección de Villa Urquiza y el lema. |

## El sitio anterior, página por página

| Página | Qué se conserva | Qué cambia |
|---|---|---|
| Inicio | Lema y tono | Una sola acción clara: la clase de prueba |
| Nosotros | El garage, Florida primero, Villa Urquiza después | Historia ordenada |
| Entrenamiento | La voz con humor ("saltar como un canguro") | Una página por disciplina |
| Entrená con nosotros | Horarios y direcciones | Pasa a una página por sede |
| Beneficios | Los 31 beneficios con sus condiciones | Eran imágenes: no se podían buscar ni leer con lector de pantalla. Ahora hay buscador y filtros |
| Formá parte del programa | Convocatoria a marcas | Entra en Beneficios y en el formulario |
| Cuchame | El nombre | La página promocionaba una apertura, no el podcast. Ahora tiene los episodios |
| Contacto | WhatsApp y mail | El formulario arma el mensaje por sede |

Las direcciones viejas que cambien necesitan redirección al pasar el dominio.

## Fortalezas

- Identidad con carácter: isotipo reconocible y vector original en cinco variantes.
- Una voz propia, con humor.
- Un lema que funciona solo: "Se mejora o se mejora".
- Cuchame y Beneficios son diferenciales que un gimnasio común no tiene.

## Debilidades

- No hay una versión horizontal oficial del logo.
- El sitio anterior no nombra a los profes.
- Los beneficios no publican fecha de vencimiento.
- Un solo WhatsApp para las dos sedes.

## Mejoras de UX aplicadas

- La elección de sede aparece en la home, en el menú, en el cierre y en el formulario.
- El formulario arma el mensaje y lo abre en el chat. No simula reservas online.
- CTA fijo en mobile.
- Los estados sin contenido dicen la verdad y ofrecen un paso siguiente.

## Decisiones técnicas

- Next.js 16, React 19, TypeScript, Tailwind 4 y Motion. Páginas estáticas que se regeneran cada hora.
- Todo el contenido pasa por `lib/content.ts`. Para sumar un CMS se reemplazan esas funciones.
- Cada dato lleva `estado: 'verificado' | 'pendiente'`. En producción lo pendiente no se publica.
- YouTube y Google Maps se cargan recién al tocarlos.

## Qué necesitamos de Martín y equipo

1. Fotos y videos por sede (mínimo 2400 px), con autorización de quienes aparecen. Hoy se usan portadas de Shorts y Reels ya publicados, que son verticales; no se sabe a qué sede corresponde cada una. Confirmar que quienes aparecen estén de acuerdo en estar en la web.
2. Lista de profes actuales: nombre, rol, formación, sede, Instagram y retrato. Los tres cargados salen de una pieza de 2019 y no se publican hasta confirmarlos.
3. Confirmar que los 31 beneficios siguen vigentes, y sus vencimientos.
4. Confirmar si el WhatsApp es el mismo para las dos sedes.
5. Disciplinas y equipamiento por sede. ¿Florida abre los feriados?
6. Reels a destacar.
7. Próximos eventos y los pasados que quieran archivar.
8. Fechas y anécdotas del garage.
9. Fotos, años y nombres de las remeras, y si hoy hay stock.
