/**
 * Íconos pixel-art propios del sitio, en una cuadrícula de 12 × 12.
 * `#` es un píxel lleno. Dibujados para este proyecto (no son íconos de AWS).
 * Los nombres son los que admite el campo "Ícono" de los pilares en Sanity.
 */
export const PIXEL_ICONS = {
  /** Bloques apilados: construir. */
  build: [
    '............',
    '....####....',
    '....#..#....',
    '....####....',
    '..########..',
    '..#..##..#..',
    '..########..',
    '############',
    '#..##..##..#',
    '############',
    '............',
    '............',
  ],
  /** Libro abierto: aprender. */
  learn: [
    '............',
    '............',
    '.####..####.',
    '#....##....#',
    '#.##.##.##.#',
    '#....##....#',
    '#.##.##.##.#',
    '#....##....#',
    '#....##....#',
    '.####..####.',
    '.....##.....',
    '............',
  ],
  /** Dos personas (cabeza y hombros): comunidad. */
  community: [
    '............',
    '............',
    '.###....###.',
    '.###....###.',
    '.###....###.',
    '............',
    '.###....###.',
    '#####..#####',
    '#####..#####',
    '#####..#####',
    '............',
    '............',
  ],
  /** Sello circular con un visto y dos cintas: certificación. */
  certify: [
    '...######...',
    '..#......#..',
    '.#........#.',
    '.#......#.#.',
    '.#.....#..#.',
    '.#.#..#...#.',
    '.#..##....#.',
    '..#......#..',
    '...######...',
    '...##..##...',
    '..##....##..',
    '............',
  ],
  /** Globo de diálogo: charlas. */
  talk: [
    '............',
    '.##########.',
    '#..........#',
    '#..........#',
    '#.##.##.##.#',
    '#..........#',
    '#..........#',
    '.####.#####.',
    '....#.#.....',
    '....##......',
    '....#.......',
    '............',
  ],
  /** Un nodo central unido a cuatro: red. */
  network: [
    '##........##',
    '##........##',
    '..#......#..',
    '...#....#...',
    '....####....',
    '....####....',
    '....####....',
    '....####....',
    '...#....#...',
    '..#......#..',
    '##........##',
    '##........##',
  ],
} as const satisfies Record<string, readonly string[]>;

export type PixelIconName = keyof typeof PIXEL_ICONS;

/** Rectángulos SVG de un ícono (une píxeles contiguos por fila para un SVG más liviano). */
export function pixelRects(name: PixelIconName): Array<{ x: number; y: number; w: number }> {
  const rects: Array<{ x: number; y: number; w: number }> = [];
  PIXEL_ICONS[name].forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (row[x] === '#') {
        const start = x;
        while (row[x] === '#') x++;
        rects.push({ x: start, y, w: x - start });
      } else x++;
    }
  });
  return rects;
}
