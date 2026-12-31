/**
 * Fichas del mosaico (D-26): cada evento es un cuadro. El color dice su tipo y la figura es
 * la suya: sale de la dirección web del evento, así que es la misma en toda la web.
 * Figuras dibujadas para este sitio en una cuadrícula de 24 × 24; no son íconos de AWS.
 */
import type { EventKind } from '@/lib/content';

export const COLOR_DE_TIPO: Record<EventKind, string> = {
  charla: 'azul',
  taller: 'verde',
  hackathon: 'naranja',
  meetup: 'violeta',
  externo: 'rosa',
  otro: 'blanco',
};

/** Trazados con relleno (`evenodd`). */
export const FIGURAS = {
  nube: 'M8 20a5 5 0 0 1-.9-9.9 6 6 0 0 1 11.4 1.1A4.5 4.5 0 0 1 17.500 20z',
  escalera: 'M4 20v-5.300h5.300V9.400h5.300V4H20v16z',
  terminal: 'M4 4.500h4.200L14 12l-5.800 7.500H4L9.800 12zM14 16.500h6v3h-6z',
  rayo: 'M14.500 3 5 13.500h5.500L9 21l10-11h-6z',
  corchetes: 'M4 4h6v3.600H7.600v8.800H10V20H4zM20 4h-6v3.600h2.400v8.800H14V20h6z',
  cubo: 'M12 3l7.300 4.100L12 11.200 4.700 7.100zM3.800 8.800l7.300 4.100v8.200l-7.300-4.200zM20.200 8.800l-7.300 4.100v8.200l7.300-4.200z',
  senal: 'M4 20v-4.500A4.500 4.500 0 0 1 8.500 20zM4 12.500V9.300A10.700 10.700 0 0 1 14.700 20h-3.200A7.500 7.500 0 0 0 4 12.500zM4 6.500V3.300A16.700 16.700 0 0 1 20.700 20h-3.200A13.500 13.500 0 0 0 4 6.500z',
  mensaje: 'M3.500 4.500h17v11.500H12L7 20.500V16H3.500z',
  suma: 'M9.300 4h5.400v5.300H20v5.400h-5.300V20H9.300v-5.300H4V9.300h5.300z',
  anillo: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM8.800 8.800h6.400v6.400H8.800z',
} as const;

export type Figura = keyof typeof FIGURAS;
const NOMBRES = Object.keys(FIGURAS) as Figura[];

/** Figura estable de un evento, a partir de su dirección web. */
export function figuraDe(slug: string): Figura {
  let h = 7;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return NOMBRES[h % NOMBRES.length];
}
