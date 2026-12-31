/**
 * Fotos con licencia libre que completan los muros mientras hay pocas propias (docs/credits.md).
 * Las que se suben a los eventos en Sanity van primero y las desplazan solas: ver `getMomentos`.
 */
import type { ImageRef } from './content/types';

const lugar = (name: string, alt: string, height: number, credit?: string): ImageRef => ({
  url: `/images/lugares/${name}-1600.jpg`, alt, width: 1600, height, ...(credit && { credit }),
});
export const fiec: ImageRef = { ...lugar('fiec', 'Entrada de la FIEC, en ESPOL, con su mural de mosaico', 721, 'Foto de la FIEC: Yesi B. Valdez, CC BY-SA 4.0'), width: 1160 };
export const lugares: ImageRef[] = [
  fiec,
  lugar('mesa', 'Mesa de trabajo vista desde arriba, con varias laptops abiertas', 1067),
  lugar('microfono', 'Micrófono en primer plano antes de una charla', 1067),
];

/** Fotos de banco con personas ajenas a la comunidad: nunca se ponen dentro de un evento ni con nombres. */
const banco = (name: string, alt: string, height = 1067): ImageRef => ({ url: `/images/placeholder/${name}-1600.jpg`, alt, width: 1600, height });
export const relleno: ImageRef[] = [
  banco('equipo', 'Un grupo programa alrededor de una mesa'),
  banco('presentacion', 'Presentación en una pantalla grande frente al público', 1143),
  banco('manos', 'Manos que explican una idea junto a una laptop'),
  banco('amigos', 'Un grupo de amigos de espaldas, abrazados', 900),
  banco('auditorio', 'Público sentado en un auditorio'),
  banco('taller', 'Sala con personas trabajando en sus computadoras'),
];
