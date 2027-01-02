/** Cuántos elementos muestra cada lista antes de «Ver más». Llenan filas completas. */
export const POR_PARTE = { agenda: 6, biblioteca: 6, catalogo: 9, albumes: { first: 7, step: 6 } } as const;

/** Marca desde el servidor lo que queda detrás de «Ver más». */
export const sobra = (i: number, first: number) => (i >= first ? '' : undefined);
