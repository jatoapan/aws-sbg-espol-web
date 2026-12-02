const TITLES = new Set(['ing', 'lic', 'dr', 'dra', 'msc', 'mgs', 'sr', 'sra']);

/** Iniciales para el avatar sin foto: "María José Pérez" → "MP". Nunca una cara generada. */
export function initials(name: string): string {
  const words = name
    .split(/\s+/)
    .filter((word) => word && !TITLES.has(word.replace(/\.$/, '').toLowerCase()));
  if (words.length === 0) return '';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toLocaleUpperCase('es');
}
