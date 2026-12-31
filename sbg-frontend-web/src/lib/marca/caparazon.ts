/** Lado de una placa en el dibujo del galápago. */
export const LADO = 100;

/** Caparazón escalonado de `filas` filas: 2 placas arriba, 4 en la siguiente, 6… Los sitios van de abajo hacia arriba. */
export function caparazon(filas: number) {
  const ancho = filas * 2 * LADO;
  const alto = filas * LADO;
  const sitios = Array.from({ length: filas }, (_, f) => Array.from({ length: (filas - f) * 2 }, (_, c) => ({ x: (f + c) * LADO, y: alto - (f + 1) * LADO }))).flat();
  return { ancho, alto, sitios };
}
