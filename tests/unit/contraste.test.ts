import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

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
const VIVOS = ['azul', 'verde', 'naranja', 'violeta', 'rosa'];
const PARES: Array<[string, string, number]> = [
  ['tinta', 'papel', 7],
  ['tenue', 'papel', 7],
  ['tenue', 'superficie', 7],
  ['tiza', 'pizarra', 7],
  ['tiza-tenue', 'pizarra', 7],
  ['tiza-tenue', 'pizarra-2', 7],
  ...VIVOS.map((c): [string, string, number] => ['tinta', c, 4.5]),
  ...VIVOS.map((c): [string, string, number] => [`${c}-hondo`, 'papel', 4.5]),
  ...VIVOS.map((c): [string, string, number] => [`${c}-hondo`, 'superficie', 4.5]),
];

describe('contraste de los pares de texto', () => {
  for (const [texto, fondo, minimo] of PARES) {
    test(`${texto} sobre ${fondo} ≥ ${minimo}:1`, () => {
      assert.ok(contraste(texto, fondo) >= minimo, `${texto}/${fondo} = ${contraste(texto, fondo).toFixed(2)}`);
    });
  }

  test('los colores vivos no sirven como texto sobre papel', () => {
    for (const c of VIVOS) assert.ok(contraste(c, 'papel') < 4.5, c);
  });

  test('el borde solo separa: no se usa como único indicio de un control', () => {
    assert.ok(contraste('borde', 'papel') < 3);
  });
});
