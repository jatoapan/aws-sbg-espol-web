/** Fotos de lugares y objetos, con licencia libre y sin personas. Acompañan a las de los eventos (docs/credits.md). */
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
