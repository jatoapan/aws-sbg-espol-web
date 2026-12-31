/**
 * Figuras de la marca AWS Builder (D-28), tomadas de la herramienta de diseño del programa:
 * - glifos: las 12 formas abstractas de las fichas, en cuatro familias.
 * - siluetas: dibujos reconocibles (nube, candado, micrófono) sobre un lienzo de 400 × 400.
 * Las del grupo (D-29) están aparte, en `propios.json`: galápago, caparazón, olas, bosque y cerro.
 * Siempre en negro sobre un color, nunca al revés ni deformadas.
 */
import glifos from './glyphs.json';
import propios from './custom-glyphs.json';
import siluetas from './silhouettes.json';
import type { Tono } from '../topics';

export type Propio = keyof typeof propios.glifos;
export type Glifo = keyof typeof glifos | Propio;
export type Silueta = keyof typeof siluetas | keyof typeof propios.siluetas;
/** `hueco` se dibuja encima, del color de la ficha. */
interface Forma { x: number; y: number; d: string; hueco?: string }
interface Trazo { d: string; tone?: string; stroke?: number; alpha?: number }

export const GLIFOS = [...Object.keys(glifos), ...Object.keys(propios.glifos)] as Glifo[];
export const SILUETAS = [...Object.keys(siluetas), ...Object.keys(propios.siluetas)] as Silueta[];
const TODOS: Record<string, Forma> = { ...glifos, ...Object.fromEntries(Object.entries(propios.glifos).map(([name, [d, hueco]]) => [name, { x: 0, y: 0, d: d!, ...(hueco && { hueco }) }])) };
export const glifo = (name: Glifo): Forma => TODOS[name]!;
export const silueta = (name: Silueta): Trazo[] => ({ ...siluetas, ...propios.siluetas })[name];

const TONOS: Tono[] = ['naranja', 'verde', 'azul', 'violeta', 'rosa'];

/** Serie de fichas que depende solo de `semilla`: el mismo evento o nombre da siempre las mismas. */
export function fichas(semilla: string, cuantas: number): { glifo: Glifo; tono: Tono }[] {
  let estado = [...semilla].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
  const azar = (n: number) => {
    estado = (Math.imul(estado ^ (estado >>> 15), 2246822519) + 0x9e3779b9) | 0;
    return ((estado ^ (estado >>> 13)) >>> 0) % n;
  };
  const serie: { glifo: Glifo; tono: Tono }[] = [];
  while (serie.length < cuantas) {
    const previa = serie.at(-1);
    const ficha = { glifo: GLIFOS[azar(GLIFOS.length)]!, tono: TONOS[azar(TONOS.length)]! };
    // Dos fichas seguidas nunca repiten color ni figura.
    if (ficha.tono !== previa?.tono && ficha.glifo !== previa?.glifo) serie.push(ficha);
  }
  return serie;
}
