import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createMixedSource } from '../../src/lib/content/mixed';
import { mockSource } from '../../src/lib/content/mock';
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
});
