import type { ImageRef } from './content/types';

const ANCHOS = [400, 800, 1200, 1600];

/** Versión de una imagen de Sanity con el ancho pedido, en el formato que entienda el navegador. */
export const conAncho = (url: string, ancho: number): string => {
  if (!url.startsWith('https://cdn.sanity.io/') || url.endsWith('.svg')) return url;
  const pedido = new URL(url);
  pedido.searchParams.set('w', String(ancho));
  pedido.searchParams.set('fit', 'max');
  pedido.searchParams.set('auto', 'format');
  return pedido.href;
};

/** `src` y `srcset` de una imagen: del CDN de Sanity, de las fotos de relleno o tal cual. */
export function fuentes({ url, width = 1600 }: ImageRef): { src: string; srcset?: string } {
  if (url.endsWith('-960.jpg')) return { src: url, srcset: `${url.replace('-960.jpg', '-500.jpg')} 500w, ${url} 960w` };
  if (!url.startsWith('https://cdn.sanity.io/') || url.endsWith('.svg')) return { src: url };
  // Nunca se pide más ancho del que tiene el original.
  const anchos = [...ANCHOS.filter((ancho) => ancho < width), Math.min(width, 1600)];
  return { src: conAncho(url, Math.min(width, 1200)), srcset: anchos.map((ancho) => `${conAncho(url, ancho)} ${ancho}w`).join(', ') };
}
