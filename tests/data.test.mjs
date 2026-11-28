/**
 * Cohérence des données et des redirections. Lancer : npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { REDIRECTS } from '../src/data/redirects.js';
import { SERVICES } from '../src/data/services.js';
import { PROJECT_TYPES } from '../src/data/quote.js';

const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));

test('chaque redirection du routeur existe en 301 dans vercel.json', () => {
  for (const [from, to] of REDIRECTS) {
    const r = vercel.redirects.find((x) => x.source === from && !x.has);
    assert.ok(r, `redirection manquante dans vercel.json : ${from}`);
    assert.equal(r.destination, to);
    assert.equal(r.permanent, true);
  }
});

test('les anciennes URL du site historique mènent à une page qui existe', () => {
  const targets = new Set(['/', '/devis', '/realisations', ...SERVICES.map((s) => `/services/${s.slug}`)]);
  for (const [from, to] of REDIRECTS.filter(([f]) => f.startsWith('/fr'))) assert.ok(targets.has(to), `${from} → ${to}`);
});

test('chaque métier a une vraie photo ou un emplacement décrit, et tous ses champs', () => {
  assert.equal(SERVICES.length, 6);
  for (const s of SERVICES) {
    assert.ok(s.image || s.missingPhoto, `${s.slug} : ni photo ni description de la photo attendue`);
    if (s.image) assert.ok(s.image.alt && s.image.w && s.image.h, `${s.slug} : photo incomplète`);
    assert.ok(s.approach.length >= 3 && s.groups.length >= 2 && s.seo.title && s.seo.description, s.slug);
    assert.ok(s.seo.description.length <= 165, `${s.slug} : description SEO trop longue`);
    assert.ok(s.seo.title.length <= 62, `${s.slug} : titre SEO trop long`);
  }
});

test('le formulaire de devis propose les six métiers', () => {
  for (const s of SERVICES) assert.ok(PROJECT_TYPES.some((t) => t.service === s.slug), s.slug);
});
