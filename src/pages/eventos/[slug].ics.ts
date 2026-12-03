/**
 * Archivo de calendario (.ics) de cada evento: «Añadir a mi calendario». Se genera en el build
 * y no depende de ningún servicio. Las fechas van en UTC (`Z`), así cualquier calendario las convierte.
 */
import type { APIRoute } from 'astro';
import { getEvent, getEvents } from '@/lib/content';

export async function getStaticPaths() {
  const events = await getEvents();
  return events.map((e) => ({ params: { slug: e.slug } }));
}

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
// Texto ICS: escapa \ ; , y saltos de línea.
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/([;,])/g, '\\$1').replace(/\r?\n/g, '\\n');

export const GET: APIRoute = async ({ params, site }) => {
  const event = await getEvent(params.slug!);
  if (!event) return new Response('Not found', { status: 404 });
  const end = event.endsAt ?? new Date(new Date(event.startsAt).getTime() + 2 * 3600 * 1000).toISOString();
  const url = site ? new URL(`/eventos/${event.slug}/`, site).href : undefined;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AWS Student Builder Group at ESPOL//Eventos//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event._id}@sbg-espol`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(event.startsAt)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(event.title)}`,
    `DESCRIPTION:${esc(event.summary)}`,
    ...(event.venue ? [`LOCATION:${esc([event.venue.name, event.venue.address].filter(Boolean).join(', '))}`] : []),
    ...(url ? [`URL:${url}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
