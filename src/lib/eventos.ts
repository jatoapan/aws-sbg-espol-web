import type { EventSummary } from './content/types';
import { dateLong, dayOf, monthShort, timeOf, yearOf } from './format';
import { ui } from './i18n/es';

/** Fecha, hora y lugar de un evento, listos para mostrar. Un fin anterior al inicio se ignora. */
export function datosEvento(event: EventSummary) {
  const start = timeOf(event.startsAt);
  const hasEnd = event.endsAt && Date.parse(event.endsAt) > Date.parse(event.startsAt);
  return {
    date: dateLong(event.startsAt),
    day: dayOf(event.startsAt),
    month: monthShort(event.startsAt),
    year: yearOf(event.startsAt),
    time: hasEnd ? `${start} a ${timeOf(event.endsAt!)}` : start,
    place: event.venue?.name ?? (event.format === 'virtual' ? ui.online : ui.noPlace),
  };
}
