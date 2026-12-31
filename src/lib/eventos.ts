import { eventEnd } from './content/dates';
import type { EventResource, EventSummary, ResourceKind } from './content/types';
import type { NombreIcono } from '@/components/ui/iconos';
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
    place: event.venue?.name ?? (event.format === 'virtual' ? ui.online : eventEnd(event) > new Date() ? ui.noPlace : ui.formats[event.format]),
  };
}

/** Sin los de ejemplo, salvo que no haya ninguno real: para lo que cuenta la historia del grupo. */
export function hechos<T extends EventSummary>(events: T[]): T[] {
  const real = events.filter((event) => !event.sample);
  return real.length ? real : events;
}

const iconoDeMaterial: Record<ResourceKind, NombreIcono> = { grabacion: 'play', diapositivas: 'presentation', codigo: 'code', guia: 'fileText' };
export const material = (resources: EventResource[]) => resources.map(({ kind, url, label }) => ({ url, label: label ?? ui.events.resources[kind], icon: iconoDeMaterial[kind] }));
