import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import { COLUMNAS } from '../../src/lib/marca/logo';

/** Lee los tokens de color reales de `tokens.css`: si alguien los cambia, esta prueba los vuelve a medir. */
const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const color = (name: string): string => {
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  assert.ok(m, `falta el token --color-${name}`);
  return m[1];
};

function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a: string, b: string): number {
  const [x, y] = [luminancia(color(a)), luminancia(color(b))].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** [texto, fondo, mínimo]: 4,5 es AA; 7 es AAA. */
const VIVOS = ['naranja', 'verde', 'azul', 'violeta', 'rosa'];
const FONDOS = ['bg', 'surface-1', 'surface-2'];
const PARES: Array<[string, string, number]> = [
  ...FONDOS.flatMap((fondo): Array<[string, string, number]> => [
    ['text-strong', fondo, 7],
    ['text', fondo, 7],
    ['text-muted', fondo, 7],
    ['link', fondo, 7],
    // El borde de un control se tiene que ver: 3:1.
    ['border-control', fondo, 3],
  ]),
  // Interior claro: lo mismo sobre blanco y grises.
  ...['claro-bg', 'claro-surface-1', 'claro-surface-2'].flatMap((fondo): Array<[string, string, number]> => [
    ['claro-text-strong', fondo, 7],
    ['claro-text', fondo, 7],
    ['claro-text-muted', fondo, 4.5],
    ['claro-link', fondo, 7],
    ['claro-border-control', fondo, 3],
  ]),
  // Texto negro sobre las piezas de color, y fechas de color sobre los paneles.
  ...VIVOS.map((c): [string, string, number] => ['bg', c, 4.5]),
  ...VIVOS.map((c): [string, string, number] => [c, 'surface-1', 4.5]),
  ...VIVOS.map((c): [string, string, number] => ['text-strong', `${c}-hondo`, 4.5]),
];

describe('contraste de los pares de texto', () => {
  for (const [texto, fondo, minimo] of PARES) {
    test(`${texto} sobre ${fondo} ≥ ${minimo}:1`, () => {
      assert.ok(contraste(texto, fondo) >= minimo, `${texto}/${fondo} = ${contraste(texto, fondo).toFixed(2)}`);
    });
  }

  test('el borde suave solo separa: no se usa como único indicio de un control', () => {
    assert.ok(contraste('border', 'bg') < 3);
  });

  test('`.oscuro` repite los valores oscuros de los tokens', () => {
    const global = readFileSync(new URL('../../src/styles/global.css', import.meta.url), 'utf8');
    const bloque = global.match(/\n\.oscuro \{([^}]*)\}/)?.[1] ?? '';
    const pares = [...bloque.matchAll(/--color-([\w-]+): (#\w{6})/g)];
    assert.equal(pares.length, 9);
    for (const [, name, valor] of pares) assert.equal(valor, color(name!));
  });

  test('el logo usa los mismos colores que los tokens', () => {
    assert.deepEqual(COLUMNAS.map((par) => [...par]), VIVOS.map((c) => [color(c), color(`${c}-hondo`)]));
  });
});
