import { eventEnd, guayaquilWallClock } from './dates';
import type { EventKind, EventSummary } from './types';

/**
 * La bitácora del año: 52 semanas, una celda por semana.
 *
 * Una celda llena es un evento realizado; el color lo pone su tipo (D-26).
 * Un evento que todavía no termina se muestra solo con borde: aún no es un hecho.
 * Función pura, sin acceso a datos: `index.ts` le pasa los eventos y la fecha de hoy.
 */
export type SemanaEstado = 'vacia' | 'evento' | 'hito' | 'proximo';

export interface SemanaEvento {
  title: string;
  slug: string;
  kind: EventKind;
  startsAt: string;
  estado: Exclude<SemanaEstado, 'vacia'>;
}

export interface Semana {
  /** 1 a 52. */
  numero: number;
  estado: SemanaEstado;
  eventos: SemanaEvento[];
}

export interface Bitacora {
  year: number;
  semanas: Semana[];
  realizados: number;
  proximos: number;
  /** Semana en curso (1 a 52) en hora de Guayaquil; `undefined` si `year` no es el año de `now`. */
  semanaActual?: number;
}

/** Si una semana tiene varios eventos, gana el más "hecho": hito, luego evento, luego próximo. */
const PESO: Record<SemanaEstado, number> = { vacia: 0, proximo: 1, evento: 2, hito: 3 };

/** Semana del año (0 a 51) en hora de Guayaquil. Los días 365 y 366 caen en la semana 52. */
function semanaDe(iso: string): number {
  const local = guayaquilWallClock(iso);
  const inicio = Date.UTC(local.getUTCFullYear(), 0, 1);
  const dia = Math.floor((local.getTime() - inicio) / 86_400_000);
  return Math.min(51, Math.floor(dia / 7));
}

/** Devuelve `undefined` si el año no tiene eventos: la bitácora no se muestra (design-brief §2). */
export function buildBitacora(events: EventSummary[], year: number, now = new Date()): Bitacora | undefined {
  const delAnio = events.filter((e) => guayaquilWallClock(e.startsAt).getUTCFullYear() === year);
  if (delAnio.length === 0) return undefined;

  const semanas: Semana[] = Array.from({ length: 52 }, (_, i) => ({ numero: i + 1, estado: 'vacia', eventos: [] }));
  let realizados = 0;
  let proximos = 0;

  for (const e of [...delAnio].sort((a, b) => a.startsAt.localeCompare(b.startsAt))) {
    const terminado = eventEnd(e) <= now;
    const estado: SemanaEvento['estado'] = !terminado ? 'proximo' : e.isMilestone ? 'hito' : 'evento';
    if (terminado) realizados++;
    else proximos++;

    const semana = semanas[semanaDe(e.startsAt)];
    semana.eventos.push({ title: e.title, slug: e.slug, kind: e.kind, startsAt: e.startsAt, estado });
    if (PESO[estado] > PESO[semana.estado]) semana.estado = estado;
  }

  const hoy = now.toISOString();
  const semanaActual = guayaquilWallClock(hoy).getUTCFullYear() === year ? semanaDe(hoy) + 1 : undefined;

  return { year, semanas, realizados, proximos, semanaActual };
}
