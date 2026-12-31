import type { ImageRef } from '../types/domain';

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

/** Versión para la tarjeta que se ve al compartir: 1200 × 630, entera sobre negro y liviana (WhatsApp descarta las pesadas). */
export function paraCompartir(url: string): string {
  if (!url.startsWith('https://cdn.sanity.io/') || url.endsWith('.svg')) return url;
  const pedido = new URL(url);
  for (const [clave, valor] of Object.entries({ w: '1200', h: '630', fit: 'fill', bg: '000000', fm: 'jpg', q: '80' })) pedido.searchParams.set(clave, valor);
  return pedido.href;
}

/** `src` y `srcset` de una imagen: del CDN de Sanity, de `public/images/` o tal cual. */
export function fuentes({ url, width = 1600 }: ImageRef): { src: string; srcset?: string } {
  if (url.startsWith('/images/')) {
    const de = (ancho: number) => url.replace('-1600.jpg', `-${ancho}.jpg`);
    return { src: de(960), srcset: `${de(500)} 500w, ${de(960)} 960w, ${url} ${Math.min(width, 1600)}w` };
  }
  if (!url.startsWith('https://cdn.sanity.io/') || url.endsWith('.svg')) return { src: url };
  // Nunca se pide más ancho del que tiene el original.
  const anchos = [...ANCHOS.filter((ancho) => ancho < width), Math.min(width, 1600)];
  return { src: conAncho(url, Math.min(width, 1200)), srcset: anchos.map((ancho) => `${conAncho(url, ancho)} ${ancho}w`).join(', ') };
}
