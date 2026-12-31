import type { Album, ImageRef } from './content';
import { conAncho } from './imagen';

/** Lo que necesita el visor de fotos (Visor.astro) de cada álbum de la página. */
export interface AlbumVisor {
  slug: string;
  title: string;
  photos: { src: string; alt: string; width?: number; height?: number; note?: string }[];
  link?: { href: string; label: string };
}

/** La versión grande de una foto: la que abre el visor. */
export const fotoGrande = (photo: ImageRef) => conAncho(photo.url, 1800);

export const paraVisor = ({ slug, title, photos }: Pick<Album, 'slug' | 'title' | 'photos'>, link?: AlbumVisor['link']): AlbumVisor => ({
  slug,
  title,
  photos: photos.map((photo) => ({
    src: fotoGrande(photo),
    alt: photo.alt,
    ...(photo.width && { width: photo.width }),
    ...(photo.height && { height: photo.height }),
    ...(photo.caption && { note: photo.caption }),
  })),
  ...(link && { link }),
});
