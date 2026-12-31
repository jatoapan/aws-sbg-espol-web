/**
 * Figuras de la marca AWS Builder (D-28), tomadas de la herramienta de diseño del programa:
 * - glifos: las 12 formas abstractas de las fichas, en cuatro familias.
 * - siluetas: dibujos reconocibles (nube, candado, micrófono) sobre un lienzo de 400 × 400.
 * Siempre en negro sobre un color, nunca al revés ni deformadas.
 */
import glifos from './glifos.json';
import siluetas from './siluetas.json';
import type { Tono } from '../temas';

export type Glifo = keyof typeof glifos;
export type Silueta = keyof typeof siluetas;
interface Trazo { d: string; tone?: string; stroke?: number; alpha?: number }

export const GLIFOS = Object.keys(glifos) as Glifo[];
export const SILUETAS = Object.keys(siluetas) as Silueta[];
export const glifo = (name: Glifo) => glifos[name];
export const silueta = (name: Silueta): Trazo[] => siluetas[name];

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
