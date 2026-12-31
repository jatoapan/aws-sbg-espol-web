import type { EventSummary } from './types';

/** Lo que se supone que dura un evento sin hora de fin, para no darlo por terminado al empezar. */
const DEFAULT_DURATION_MS = 2 * 60 * 60 * 1000;

/** Momento en que termina un evento. Sin fin, o con un fin que no es posterior al inicio, dura dos horas. */
export function eventEnd(event: Pick<EventSummary, 'startsAt' | 'endsAt'>): Date {
  const start = Date.parse(event.startsAt);
  const end = event.endsAt ? Date.parse(event.endsAt) : 0;
  return new Date(end > start ? end : start + DEFAULT_DURATION_MS);
}

/** Quita los datos de seguimiento de un enlace (`utm_…`, `member_id`). */
export function cleanUrl(url: string): string {
  if (!URL.canParse(url)) return url;
  const clean = new URL(url);
  for (const key of [...clean.searchParams.keys()]) if (/^(utm_|member_id$)/.test(key)) clean.searchParams.delete(key);
  return clean.href;
}
