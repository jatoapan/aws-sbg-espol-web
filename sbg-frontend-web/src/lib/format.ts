/**
 * Formato de fechas para la interfaz (español de Ecuador, hora de Guayaquil).
 *
 * Las fechas con hora (`2026-10-17T23:00:00Z`) se muestran en la hora de Guayaquil.
 * Las fechas sin hora (`2026-10-17`, como la de las charlas) son un día de calendario:
 * se formatean en UTC para que no retrocedan un día por la zona horaria.
 */
const TZ = 'America/Guayaquil';
const LOCALE = 'es-EC';

function parts(iso: string): { date: Date; timeZone: string } {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(iso);
  return { date: new Date(dateOnly ? `${iso}T00:00:00Z` : iso), timeZone: dateOnly ? 'UTC' : TZ };
}

const fmt = (iso: string, options: Intl.DateTimeFormatOptions) => {
  const { date, timeZone } = parts(iso);
  return new Intl.DateTimeFormat(LOCALE, { ...options, timeZone }).format(date).replace(/\./g, '');
};

/** "20 dic 2026" */
export const dateShort = (iso: string) => fmt(iso, { day: 'numeric', month: 'short', year: 'numeric' });
/** "sábado 20 de diciembre de 2026" */
export const dateLong = (iso: string) => fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
/** "17:00" */
export const timeOf = (iso: string) => fmt(iso, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
/** "20" */
export const dayOf = (iso: string) => fmt(iso, { day: 'numeric' });
/** "dic" */
export const monthShort = (iso: string) => fmt(iso, { month: 'short' });
/** "2026" */
export const yearOf = (iso: string) => fmt(iso, { year: 'numeric' });
/** "2026-12-20", el día en Guayaquil: para datos que lee una máquina. */
export const diaLocal = (iso: string) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date(iso));
