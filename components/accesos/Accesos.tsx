import './accesos.css';
import { Dibujo } from '@/components/ui/Dibujo';
import { CopiarLink } from './CopiarLink';

const WEB = 'https://agusfer2022.github.io/lacucha-web';
const grupos: { titulo: string; nota: string; links: [string, string, string][] }[] = [
  { titulo: 'Para mostrar', nota: 'Se pueden compartir. No piden contraseña.', links: [
    ['La web', 'El sitio completo', `${WEB}/`],
    ['Tienda', 'Las prendas que cuelgan', `${WEB}/tienda/`],
    ['Página de links', 'La que va en la bio de Instagram', `${WEB}/links/`],
    ['Mural', 'Las mascotas de los cuchistas', `${WEB}/mural/`],
    ['Panel de demo', 'Sitio web y página de links. Tocá “Entrar como admin”', `${WEB}/admin/`],
    ['Precios en vivo', 'Se actualiza con lo que publica el panel real', `${WEB}/prueba/`],
    ['Manual de marca', 'Construcción, usos y colores del logo', `${WEB}/marca/`],
    ['UI kit', 'Logo, colores, letra, personajes y piezas', `${WEB}/kit/`],
  ] },
  { titulo: 'Para administrar', nota: 'Piden tu usuario y contraseña.', links: [
    ['Panel con la base real', 'Por ahora, sólo precios', `${WEB}/prueba/panel/`],
    ['Copia de la web en Claude', 'Por si GitHub está bloqueado', 'https://claude.ai/artifact/Uqe64SRNTJJVfX8bTKB7YY'],
    ['Código en GitHub', 'El proyecto', 'https://github.com/agusfer2022/lacucha-web'],
    ['Encendido de la web', 'Tiene que decir gh-pages y / (root)', 'https://github.com/agusfer2022/lacucha-web/settings/pages'],
    ['Base de datos', 'Si se pausa por falta de uso, se reactiva acá', 'https://supabase.com/dashboard/project/iogofhddkoqcqpubjtic'],
  ] },
];

/** Todos los links del proyecto en un lugar. Es pública para quien tenga la dirección: acá no va ninguna contraseña. */
export function Accesos() {
  return (
    <div className="papel">
      <header className="cab tinta cab-con-dibujo"><div className="caja"><div><h1 className="t-poster">Accesos</h1><p className="cab-bajada t-lead">Todos los links de La Cucha en un solo lugar. Guardá esta página en favoritos.</p></div><Dibujo nombre="pareja" /></div></header>
      <div className="caja accesos">{grupos.map((g) => (
        <section key={g.titulo}><h2 className="t-l">{g.titulo}</h2><p>{g.nota}</p>
          <ul>{g.links.map(([nombre, nota, url]) => <li key={url}><a href={url} target="_blank" rel="noopener"><strong>{nombre}</strong><small>{nota}</small></a><CopiarLink url={url} nombre={nombre} /></li>)}</ul>
        </section>))}
      </div>
    </div>
  );
}
