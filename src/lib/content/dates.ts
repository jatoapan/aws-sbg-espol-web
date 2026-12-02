import type { EventSummary } from './types';

/**
 * Ecuador continental está en UTC−5 todo el año (no hay horario de verano).
 * Sumar este desfase y leer con los getters UTC da la hora de pared de Guayaquil.
 */
const GUAYAQUIL_OFFSET_MS = -5 * 60 * 60 * 1000;

/** La fecha/hora de pared de Guayaquil: léela siempre con los métodos `getUTC…`. */
export function guayaquilWallClock(iso: string): Date {
  return new Date(Date.parse(iso) + GUAYAQUIL_OFFSET_MS);
}

/** Momento en que termina un evento: su fin, o su inicio si no tiene fin. */
export function eventEnd(event: Pick<EventSummary, 'startsAt' | 'endsAt'>): Date {
  return new Date(event.endsAt ?? event.startsAt);
}
