import type { Event } from '../types/domain';
import { dateLong, dayOf, monthShort, timeOf, yearOf } from './format';

/** Fecha, hora y lugar de un evento, listos para mostrar. Un fin anterior al inicio se ignora. */
export function datosEvento(event: Event) {
  const start = timeOf(event.startsAt);
  const hasEnd = event.endsAt && Date.parse(event.endsAt) > Date.parse(event.startsAt);
  return {
    date: dateLong(event.startsAt),
    day: dayOf(event.startsAt),
    month: monthShort(event.startsAt),
    year: yearOf(event.startsAt),
    time: hasEnd ? `${start} a ${timeOf(event.endsAt!)}` : start,
    place: event.place,
  };
}

/** Sin los de ejemplo, salvo que no haya ninguno real: para lo que cuenta la historia de la comunidad. */
export function hechos(events: Event[]): Event[] {
  const real = events.filter((event) => !event.sample);
  return real.length ? real : events;
}

/** Si se sigue en línea, en persona o de las dos formas, según lo escrito en «Lugar». */
export function modalidad(place: string): 'Online' | 'Offline' | 'Mixed' {
  const online = /en l[ií]nea|online|virtual|zoom|meet\b|teams|twitch|youtube/i;
  if (!online.test(place)) return 'Offline';
  return / y | \+ |,/.test(place) ? 'Mixed' : 'Online';
}

/** Dónde es, para los buscadores: un lugar, la página donde se sigue en línea o las dos cosas. */
export function ubicacion(place: string, url: string) {
  const modo = modalidad(place);
  const lugares = [
    ...(modo !== 'Online' ? [{ '@type': 'Place', name: place, address: place }] : []),
    ...(modo !== 'Offline' ? [{ '@type': 'VirtualLocation', url }] : []),
  ];
  return lugares.length > 1 ? lugares : lugares[0];
}

/** Parte un texto en trozos y direcciones web, para mostrar estas como enlaces. */
export function conEnlaces(text: string): { text: string; href?: string }[] {
  return text.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:)])/).flatMap((part, i) => {
    if (!part) return [];
    return i % 2 && URL.canParse(part) ? [{ text: new URL(part).hostname.replace(/^www\./, ''), href: part }] : [{ text: part }];
  });
}
/** Para tarjetas y buscadores, donde un enlace suelto estorba. */
export const sinEnlaces = (text: string) =>
  text.replace(/[^.!?\n]*https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim() || text;

/** Los `cuantos` eventos que rodean a uno en la lista; en las puntas, los del único lado que hay. */
export function vecinos(events: Event[], event: Event, cuantos: number): Event[] {
  const i = events.findIndex(({ slug }) => slug === event.slug);
  const resto = events.filter((_, j) => j !== i);
  const desde = Math.max(0, Math.min(i - 1, resto.length - cuantos));
  return resto.slice(desde, desde + cuantos);
}

/** Un encuentro del que solo se sabe el día se carga con inicio y fin iguales: la web no muestra la hora. */
export const sinHora = ({ startsAt, endsAt }: Event): boolean => endsAt !== undefined && Date.parse(endsAt) === Date.parse(startsAt);
