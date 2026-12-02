import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initials } from '../../src/lib/initials';

test('iniciales: primer nombre y último apellido', () => {
  assert.equal(initials('María José Pérez'), 'MP');
  assert.equal(initials('Andrea Zambrano'), 'AZ');
});
test('iniciales: una sola palabra, títulos y acentos', () => {
  assert.equal(initials('Ana'), 'A');
  assert.equal(initials('Ing. Óscar Vera'), 'ÓV');
  assert.equal(initials('   '), '');
});
