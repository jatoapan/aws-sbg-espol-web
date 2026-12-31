/** El logo del grupo: 5 × 5 cuadros con la banda negra del nombre. Se dibuja en `Logo.astro`. */

/** Colores por columna: [vivo, hondo]. Los mismos valores que `tokens.css`. */
export const COLUMNAS = [
  ['#ff6200', '#a6360d'],
  ['#6ee750', '#3b4400'],
  ['#0578ff', '#013357'],
  ['#b052ff', '#580e98'],
  ['#ff4d8b', '#8f0a3e'],
] as const;

/** Color de cada cuadro. La fila central deja sitio al nombre (`undefined`). */
export function colorLogo(columna: number, fila: number): string | undefined {
  if (fila === 2 && columna > 0 && columna < 4) return undefined;
  const [vivo, hondo] = COLUMNAS[columna]!;
  // Las columnas impares empiezan en vivo y las pares en hondo; la fila central repite el hondo.
  const alterna = fila % 2 === 0;
  return columna % 2 === 1 ? (alterna ? vivo : hondo) : alterna ? hondo : vivo;
}
