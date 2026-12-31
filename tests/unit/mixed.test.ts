import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createMixedSource } from '../../src/lib/content/mixed';
import { mockSource } from '../../src/lib/content/mock';
import { eventEnd } from '../../src/lib/content/dates';
import type { ContentSource } from '../../src/lib/content/source';

/** Una "Sanity" con equipo cargado y todo lo demás vacío, como al empezar. */
const sanityVacia: ContentSource = {
  ...mockSource,
  name: 'sanity',
  listEvents: async () => [],
  getEvent: async () => undefined,
  listEventsWithGallery: async () => [],
  listNews: async () => [],
  getNewsPost: async () => undefined,
  listSponsors: async () => [],
  getSiteSettings: async () => {
    throw new Error('sin ajustes');
  },
  listTeamMembers: async () => [{ ...(await mockSource.listTeamMembers('es'))[0]!, name: 'Persona real' }],
};

describe('fuente mixta (solo desarrollo)', () => {
  const mixta = createMixedSource(sanityVacia, mockSource);

  test('usa Sanity donde hay contenido', async () => {
    const team = await mixta.listTeamMembers('es');
    assert.equal(team.length, 1);
    assert.equal(team[0]!.name, 'Persona real');
  });

  test('usa los datos de ejemplo donde Sanity está vacío o falla', async () => {
    assert.ok((await mixta.listEvents('es')).length > 0);
    assert.ok((await mixta.listNews('es')).length > 0);
    assert.ok((await mixta.listSponsors('es')).length > 0);
    assert.ok((await mixta.getSiteSettings('es')).name);
    const [first] = await mixta.listEvents('es');
    assert.ok(await mixta.getEvent(first!.slug, 'es'));
  });

  test('con eventos reales solo pasados, los próximos son de ejemplo y entre los pasados solo entra el que lleva material', async () => {
    const real = { ...(await mockSource.listEvents('es'))[0]!, slug: 'real', startsAt: '2020-01-01T20:00:00Z', endsAt: undefined, sample: undefined };
    const events = await createMixedSource({ ...sanityVacia, listEvents: async () => [real] }, mockSource).listEvents('es');
    const past = events.filter((e) => eventEnd(e) <= new Date());
    assert.deepEqual(past.filter((e) => !e.sample).map(({ slug }) => slug), ['real']);
    assert.ok(past.filter((e) => e.sample).every((e) => e.resources.length > 0));
    assert.ok(events.length > 1);
  });

  test('los proyectos reales van junto a los de ejemplo', async () => {
    const real = { ...(await mockSource.listProjects('es'))[0]!, slug: 'real', sample: undefined };
    const projects = await createMixedSource({ ...sanityVacia, listProjects: async () => [real] }, mockSource).listProjects('es');
    assert.equal(projects[0]!.slug, 'real');
    assert.ok(projects.slice(1).length > 0 && projects.slice(1).every((project) => project.sample));
  });
});
