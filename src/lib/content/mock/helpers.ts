/**
 * Fecha relativa al momento del build, para que en los datos de ejemplo siempre
 * haya un "próximo evento" que mostrar. Solo en mock: en Sanity las fechas son reales.
 */
export function daysFromNow(days: number, hour = 18): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  // Hora de Guayaquil (UTC−5) expresada en UTC.
  d.setUTCHours(hour + 5, 0, 0, 0);
  return d.toISOString();
}
