import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createMixedSource } from '../../src/lib/content/mixed';
import { mockSource } from '../../src/lib/content/mock';
import { eventEnd } from '../../src/lib/content/dates';
import type { ContentSource } from '../../src/lib/content/source';

/** Una "Sanity" con equipo cargado y todo lo demás vacío, como al empezar. */
const sanityVacia: ContentSource = {
  name: 'sanity',
  listEvents: async () => [],
  listProjects: async () => [],
  listPartners: async () => [],
  getMetrics: async () => ({}),
  getTexts: async () => ({}),
  listBoards: async () => [{ period: '2026', members: [{ name: 'Persona real', role: 'Líder' }] }],
};

describe('fuente mixta (solo desarrollo)', () => {
  const mixta = createMixedSource(sanityVacia, mockSource);

  test('usa Sanity donde hay contenido', async () => {
    assert.deepEqual((await mixta.listBoards()).flatMap(({ members }) => members.map(({ name }) => name)), ['Persona real']);
  });

  test('usa los datos de ejemplo donde Sanity está vacío', async () => {
    assert.ok((await mixta.listEvents()).length > 0);
    assert.ok((await mixta.listPartners()).length > 0);
  });

  test('con eventos reales solo pasados, los próximos son de ejemplo y los pasados no se mezclan', async () => {
    const real = { ...(await mockSource.listEvents())[0]!, slug: 'real', startsAt: '2020-01-01T20:00:00Z', endsAt: undefined, sample: undefined };
    const events = await createMixedSource({ ...sanityVacia, listEvents: async () => [real] }, mockSource).listEvents();
    const past = events.filter((e) => eventEnd(e) <= new Date());
    assert.deepEqual(past.map(({ slug }) => slug), ['real']);
    assert.ok(events.length > 1);
  });

  test('el primer proyecto real reemplaza a los de ejemplo', async () => {
    const real = { ...(await mockSource.listProjects())[0]!, slug: 'real', sample: undefined };
    const projects = await createMixedSource({ ...sanityVacia, listProjects: async () => [real] }, mockSource).listProjects();
    assert.deepEqual(projects.map(({ slug }) => slug), ['real']);
  });
});
