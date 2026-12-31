/** Direcciones a partir de los títulos: nadie las escribe a mano en Sanity (D-34). */
export const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** En orden de creación. Si dos coinciden, la segunda termina en `-2`; así la primera conserva la suya. */
export function uniqueSlugs(titles: string[], reserved: string[] = []): string[] {
  const used = new Set(reserved);
  return titles.map((title) => {
    const base = slugify(title) || 'sin-titulo';
    let slug = base;
    for (let n = 2; used.has(slug); n++) slug = `${base}-${n}`;
    used.add(slug);
    return slug;
  });
}
