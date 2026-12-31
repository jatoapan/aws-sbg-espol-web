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
  const team: NavLink = { label: 'Core Team', href: '/equipo/', hint: 'Quienes organizan el grupo' };
  const about: NavLink = { label: 'Quiénes somos', href: '/nosotros/', hint: 'Historia, misión y visión' };
  const next: NavLink = { label: 'Próximos eventos', href: '/eventos/', hint: 'Charlas y talleres con fecha' };
  const past: NavLink = { label: 'Eventos pasados', href: '/eventos/pasados/', hint: 'Lo que ya hicimos' };
  const gallery: NavLink[] = albums.length ? [{ label: 'Galería', href: '/galeria/', hint: 'Fotos por evento' }] : [];
  const posts: NavLink[] = news.length ? [{ label: 'Noticias', href: '/noticias/', hint: 'Anuncios y encuentros' }] : [];
  const work: NavLink[] = projects.length ? [{ label: 'Proyectos', href: '/proyectos/' }] : [];
  const contact: NavLink = { label: 'Contacto', href: '/contacto/' };
  const main: NavItem[] = [
    { label: 'Inicio', href: '/' },
    { label: 'Nosotros', links: [about, team] },
    ...work,
    { label: 'Eventos', links: [next, past, ...gallery, ...posts] },
    contact,
  ];
  const footer: NavGroup[] = [
    { label: 'El grupo', links: [about, team, joinLink, contact] },
    { label: 'Actividad', links: [next, past, ...work, ...gallery, ...posts] },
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
