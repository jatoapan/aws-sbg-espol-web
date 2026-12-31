import { getAlbums, getNews, getProjects } from './content';

export interface NavLink {
  label: string;
  href: string;
  /** Línea de ayuda en el desplegable. */
  hint?: string;
}
export interface NavGroup {
  label: string;
  links: NavLink[];
}
export type NavItem = NavLink | NavGroup;
export const isGroup = (item: NavItem): item is NavGroup => 'links' in item;

/** El menú solo enlaza secciones con contenido: Proyectos, Galería y Noticias aparecen al publicar lo primero. */
export async function getNav() {
  const [projects, albums, news] = await Promise.all([getProjects(), getAlbums(), getNews()]);
  const learn: NavLink[] = [
    { label: 'Empieza aquí', href: '/aprende/', hint: 'Seis pasos para tu primer semestre' },
    { label: 'Beneficios', href: '/aprende/beneficios/', hint: 'Lo que AWS te da por ser estudiante' },
    { label: 'Certificaciones', href: '/aprende/certificaciones/', hint: 'Cuál elegir y cómo prepararla' },
  ];
  const gallery: NavLink[] = albums.length ? [{ label: 'Galería', href: '/galeria/', hint: 'Fotos por evento' }] : [];
  const posts: NavLink[] = news.length ? [{ label: 'Noticias', href: '/noticias/', hint: 'Anuncios y encuentros' }] : [];
  const events: NavLink[] = [
    { label: 'Lo que viene', href: '/eventos/', hint: 'Charlas y talleres con fecha' },
    { label: 'Biblioteca', href: '/eventos/#biblioteca', hint: 'Lo que ya hicimos y su material' },
    ...gallery, ...posts,
  ];
  const work: NavLink[] = projects.length ? [{ label: 'Proyectos', href: '/proyectos/' }] : [];
  const about: NavLink[] = [
    { label: 'El grupo', href: '/nosotros/', hint: 'Qué hacemos y nuestra historia' },
    { label: 'Core Team', href: '/nosotros/#equipo', hint: 'Quiénes lo organizan' },
    { label: 'Contacto', href: '/contacto/', hint: 'Escríbenos o colabora con el grupo' },
  ];
  // Toda página publicada se alcanza desde el menú, no solo desde el pie.
  const main: NavItem[] = [{ label: 'Inicio', href: '/' }, { label: 'Aprende', links: learn }, { label: 'Eventos', links: events }, ...work, { label: 'Nosotros', links: about }];
  const footer: NavGroup[] = [
    { label: 'Aprende', links: [...learn, ...work] },
    { label: 'Eventos', links: events },
    { label: 'Nosotros', links: [...about, joinLink] },
  ];
  return { main, footer };
}

export const joinLink: NavLink = { label: 'Únete', href: '/unete/' };

/**
 * Valor de `aria-current`: "page" en la propia página y "true" en una interior, como
 * `/proyectos/x/` dentro de `/proyectos/`. Gana la ruta más específica.
 */
export function currentState(href: string, pathname: string, all: string[] = []): 'page' | 'true' | undefined {
  if (pathname === href) return 'page';
  if (href === '/' || !pathname.startsWith(href)) return undefined;
  return all.some((other) => other.length > href.length && pathname.startsWith(other)) ? undefined : 'true';
}
export const hrefsOf = (items: NavItem[]): string[] => items.flatMap((item) => (isGroup(item) ? item.links.map((link) => link.href) : [item.href]));
