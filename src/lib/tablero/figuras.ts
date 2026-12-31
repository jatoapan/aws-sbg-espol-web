/**
 * Dibujos del tablero, hechos de cuadros. Los datos los genera `scripts/figuras.mjs`.
 * El logo se dibuja aquí con sus colores exactos: 5 × 5 cuadros y la banda negra del nombre.
 */
import datos from './figuras.json';

export type Figura = keyof typeof datos.normal;
export type FiguraPortada = keyof typeof datos.portada;

export const LADO = 40;
export const LADO_PORTADA = 90;

export const figuraDatos = (nombre: Figura): string => datos.normal[nombre];
export const figuraPortada = (nombre: FiguraPortada): string => datos.portada[nombre];

/** `true` si el cuadro (x, y) de una figura está encendido. */
export function encendido(hex: string, lado: number, x: number, y: number): boolean {
  const ancho = Math.ceil(lado / 4);
  const digito = parseInt(hex[y * ancho + (x >> 2)] ?? '0', 16);
  return ((digito >> (3 - (x & 3))) & 1) === 1;
}

/** Colores del logo por columna: [vivo, hondo]. Los mismos valores que `tokens.css`. */
export const COLUMNAS = [
  ['#ff6200', '#a6360d'],
  ['#6ee750', '#3b4400'],
  ['#0578ff', '#013357'],
  ['#b052ff', '#580e98'],
  ['#ff4d8b', '#8f0a3e'],
] as const;

/** Color de cada cuadro del logo. La fila central deja sitio al nombre (`undefined`). */
export function colorLogo(columna: number, fila: number): string | undefined {
  if (fila === 2 && columna > 0 && columna < 4) return undefined;
  const [vivo, hondo] = COLUMNAS[columna]!;
  // Las columnas impares empiezan en vivo y las pares en hondo; la fila central repite el hondo.
  const alterna = fila % 2 === 0;
  return columna % 2 === 1 ? (alterna ? vivo : hondo) : alterna ? hondo : vivo;
}

/** Letras de 5 × 7 cuadros para el nombre del logo y las fechas. */
export const LETRAS: Record<string, string[]> = {
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  ' ': ['00', '00', '00', '00', '00', '00', '00'],
};

/** Cuadros encendidos de un texto, con un cuadro de separación entre letras. */
export function cuadrosDeTexto(texto: string): { cuadros: [number, number][]; ancho: number } {
  const cuadros: [number, number][] = [];
  let desde = 0;
  for (const letra of texto) {
    const filas = LETRAS[letra] ?? LETRAS[' ']!;
    filas.forEach((fila, y) => [...fila].forEach((bit, x) => bit === '1' && cuadros.push([desde + x, y])));
    desde += filas[0]!.length + 1;
  }
  return { cuadros, ancho: desde - 1 };
}

/** Trazado SVG de los cuadros encendidos de una figura, para dibujarla sin JavaScript. */
export function trazado(cuadros: Iterable<[number, number]>, lleno = 0.86): string {
  const margen = (1 - lleno) / 2;
  let d = '';
  for (const [x, y] of cuadros) d += `M${(x + margen).toFixed(2)} ${(y + margen).toFixed(2)}h${lleno}v${lleno}h-${lleno}z`;
  return d;
}

export function* cuadrosDe(nombre: Figura): Generator<[number, number]> {
  const hex = figuraDatos(nombre);
  for (let y = 0; y < LADO; y += 1) for (let x = 0; x < LADO; x += 1) if (encendido(hex, LADO, x, y)) yield [x, y];
}
