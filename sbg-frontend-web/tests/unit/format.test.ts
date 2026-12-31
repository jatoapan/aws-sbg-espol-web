import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { dateLong, dateShort, dayOf, monthShort, timeOf } from '../../src/lib/format';

describe('formato de fechas', () => {
  test('una fecha con hora se muestra en la hora de Guayaquil (UTC−5)', () => {
    assert.equal(timeOf('2026-10-17T23:00:00.000Z'), '18:00');
    assert.equal(dateShort('2026-10-17T23:00:00.000Z'), '17 oct 2026');
  });

  test('la hora de Guayaquil puede cambiar el día respecto a UTC', () => {
    // 02:00 UTC del 18 es todavía las 21:00 del 17 en Guayaquil.
    assert.equal(dayOf('2026-10-18T02:00:00.000Z'), '17');
  });

  test('una fecha sin hora es un día de calendario: no retrocede un día', () => {
    assert.equal(dayOf('2026-04-24'), '24');
    assert.equal(monthShort('2026-04-24'), 'abr');
    assert.equal(dateShort('2026-01-01'), '1 ene 2026');
  });

  test('la fecha larga incluye el día de la semana', () => {
    assert.match(dateLong('2026-12-20T22:00:00.000Z'), /^domingo,? 20 de diciembre de 2026$/);
  });
});
