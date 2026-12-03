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
const PARES: Array<[string, string, number]> = [
  ['tinta', 'papel', 7],
  ['tenue', 'papel', 7],
  ['tenue', 'superficie', 7],
  ['azul', 'papel', 4.5],
  ['blanco', 'azul', 4.5],
  ['tinta', 'celeste', 4.5],
  ['tinta', 'menta', 4.5],
  ['tiza', 'pizarra', 7],
  ['tiza-tenue', 'pizarra', 7],
  ['celeste', 'pizarra', 4.5],
  ['menta', 'pizarra', 4.5],
  ['tiza', 'pizarra-3', 7],
  ['tiza-tenue-2', 'pizarra', 7],
  ['tiza-tenue-2', 'pizarra-2', 7],
  ['blanco', 'violeta', 4.5],
  ['tinta', 'naranja', 4.5],
  ['tiza-tenue-2', 'pizarra-3', 7],
  ['azul-claro', 'pizarra-3', 7],
  ['azul-claro', 'pizarra', 7],
  ['azul-claro', 'pizarra-2', 7],
];

describe('contraste de los pares de texto', () => {
  for (const [texto, fondo, minimo] of PARES) {
    test(`${texto} sobre ${fondo} ≥ ${minimo}:1`, () => {
      assert.ok(contraste(texto, fondo) >= minimo, `${texto}/${fondo} = ${contraste(texto, fondo).toFixed(2)}`);
    });
  }

  test('el magenta no lleva texto: ni tinta ni blanco llegan a 4,5:1 encima', () => {
    assert.ok(contraste('tinta', 'magenta') < 4.5);
    assert.ok(contraste('blanco', 'magenta') < 4.5);
  });

  test('el borde de tarjeta solo separa: no se usa como único indicio de un control', () => {
    assert.ok(contraste('borde', 'papel') < 3);
  });
});
