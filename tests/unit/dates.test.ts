import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { cleanUrl, eventEnd } from '../../src/lib/content/dates';

const startsAt = '2026-05-01T22:00:00Z';

describe('fin de un evento', () => {
  test('usa la hora de fin', () => assert.equal(eventEnd({ startsAt, endsAt: '2026-05-01T23:00:00Z' }).toISOString(), '2026-05-01T23:00:00.000Z'));
  test('sin fin, dura dos horas', () => assert.equal(eventEnd({ startsAt }).toISOString(), '2026-05-02T00:00:00.000Z'));
  test('con un fin anterior al inicio, dura dos horas', () => assert.equal(eventEnd({ startsAt, endsAt: '2026-05-01T20:00:00Z' }).toISOString(), '2026-05-02T00:00:00.000Z'));
});

describe('enlaces compartidos', () => {
  test('quita el identificador de quien compartió y conserva el resto', () =>
    assert.equal(cleanUrl('https://www.meetup.com/g/events/1/?member_id=9&utm_source=x&a=b'), 'https://www.meetup.com/g/events/1/?a=b'));
  test('deja igual lo que no es una dirección', () => assert.equal(cleanUrl('nada'), 'nada'));
});
