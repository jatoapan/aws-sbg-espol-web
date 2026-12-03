import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { buildBitacora } from '../../src/lib/content/bitacora';
import type { EventSummary } from '../../src/lib/content/types';

const ev = (startsAt: string, extra: Partial<EventSummary> = {}): EventSummary => ({
  _id: startsAt,
  lang: 'es',
  title: `Evento ${startsAt}`,
  slug: `evento-${startsAt}`,
  startsAt,
  summary: 'Resumen',
  kind: 'taller',
  speakers: [],
  format: 'presencial',
  isMilestone: false,
  showOnHome: true,
  tags: [],
  ...extra,
});

const NOW = new Date('2026-11-01T12:00:00Z');

describe('bitácora del año', () => {
  test('sin eventos en el año no hay bitácora', () => {
    assert.equal(buildBitacora([ev('2025-05-01T20:00:00Z')], 2026, NOW), undefined);
    assert.equal(buildBitacora([], 2026, NOW), undefined);
  });

  test('siempre hay 52 semanas', () => {
    assert.equal(buildBitacora([ev('2026-05-01T20:00:00Z')], 2026, NOW)?.semanas.length, 52);
  });

  test('realizado, hito y próximo se distinguen, y el contador separa realizados de próximos', () => {
    const b = buildBitacora(
      [
        ev('2026-01-10T20:00:00Z'),
        ev('2026-05-02T20:00:00Z', { isMilestone: true }),
        ev('2026-12-20T22:00:00Z', { endsAt: '2026-12-21T01:00:00Z' }),
      ],
      2026,
      NOW,
    )!;
    const estados = b.semanas.map((s) => s.estado);
    assert.equal(estados.filter((e) => e === 'evento').length, 1);
    assert.equal(estados.filter((e) => e === 'hito').length, 1);
    assert.equal(estados.filter((e) => e === 'proximo').length, 1);
    assert.deepEqual([b.realizados, b.proximos], [2, 1]);
  });

  test('un evento que ya empezó pero no terminó sigue siendo próximo', () => {
    const enCurso = ev('2026-11-01T10:00:00Z', { endsAt: '2026-11-01T15:00:00Z' });
    const b = buildBitacora([enCurso], 2026, NOW)!;
    assert.deepEqual([b.realizados, b.proximos], [0, 1]);
  });

  test('en una semana con varios eventos gana el más "hecho": hito > evento > próximo', () => {
    // 5 y 6 de mayo de 2026 caen en la misma semana (días 124 y 125 del año).
    const b = buildBitacora(
      [ev('2026-05-05T20:00:00Z'), ev('2026-05-06T20:00:00Z', { isMilestone: true })],
      2026,
      NOW,
    )!;
    const semana = b.semanas.find((s) => s.eventos.length === 2)!;
    assert.equal(semana.estado, 'hito');
  });

  test('el año se cuenta en hora de Guayaquil, no en UTC', () => {
    // 31 dic 2026, 23:00 en Guayaquil = 1 ene 2027, 04:00 UTC: sigue siendo 2026 (semana 52).
    const finDeAnio = ev('2027-01-01T04:00:00Z');
    assert.equal(buildBitacora([finDeAnio], 2027, NOW), undefined);
    const b = buildBitacora([finDeAnio], 2026, NOW)!;
    assert.equal(b.semanas[51].estado, 'proximo');
    // 1 ene 2026, 02:00 en Guayaquil = 1 ene 07:00 UTC: primera semana de 2026.
    assert.equal(buildBitacora([ev('2026-01-01T07:00:00Z')], 2026, NOW)!.semanas[0].estado, 'evento');
  });

  test('el último día del año cae en la semana 52 y no se sale de la cuadrícula', () => {
    const b = buildBitacora([ev('2026-12-31T20:00:00Z')], 2026, NOW)!;
    assert.equal(b.semanas[51].eventos.length, 1);
  });

  test('semana en curso: 1 a 52 en hora de Guayaquil, solo en el año de hoy', () => {
    const e = [ev('2026-05-01T20:00:00Z')];
    // 1 de enero 04:00 UTC = 31 de diciembre 23:00 en Guayaquil: aún es el año anterior.
    assert.equal(buildBitacora([ev('2025-05-01T20:00:00Z')], 2025, new Date('2026-01-01T04:00:00Z'))?.semanaActual, 52);
    assert.equal(buildBitacora(e, 2026, new Date('2026-01-01T04:00:00Z'))?.semanaActual, undefined);
    assert.equal(buildBitacora(e, 2026, new Date('2026-01-01T05:00:00Z'))?.semanaActual, 1);
    assert.equal(buildBitacora(e, 2026, new Date('2026-01-08T05:00:00Z'))?.semanaActual, 2);
    assert.equal(buildBitacora(e, 2026, new Date('2026-12-02T12:00:00Z'))?.semanaActual, 48);
    // Los días 365 y 366 caen en la semana 52, no en una 53.
    assert.equal(buildBitacora(e, 2026, new Date('2026-12-31T12:00:00Z'))?.semanaActual, 52);
    // Otro año distinto al de hoy: sin semana en curso.
    assert.equal(buildBitacora(e, 2026, new Date('2027-03-01T12:00:00Z'))?.semanaActual, undefined);
  });
});
