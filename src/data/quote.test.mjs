// Contrôle rapide : node src/data/quote.test.mjs
import assert from 'node:assert/strict';
import { PROVINCES } from './belgium.js';
import { PROJECT_TYPES, provinceFromPostal, quoteSummary } from './quote.js';

const cases = {
  1030: 'Bruxelles-Capitale',
  1000: 'Bruxelles-Capitale',
  1299: 'Bruxelles-Capitale',
  1300: 'Brabant wallon',
  1410: 'Brabant wallon',
  1500: 'Brabant flamand',
  3000: 'Brabant flamand',
  3500: 'Limbourg',
  2000: 'Anvers',
  4000: 'Liège',
  5000: 'Namur',
  6000: 'Hainaut',
  6700: 'Luxembourg',
  7000: 'Hainaut',
  8000: 'Flandre-Occidentale',
  9000: 'Flandre-Orientale',
};
for (const [code, name] of Object.entries(cases)) assert.equal(provinceFromPostal(code), name, code);
for (const bad of ['', '999', '10300', 'abcd', null, ' 1030 ']) {
  assert.equal(provinceFromPostal(bad), bad === ' 1030 ' ? 'Bruxelles-Capitale' : null, String(bad));
}

// Chaque province renvoyée existe sur la carte.
const names = new Set(PROVINCES.map((p) => p.name));
for (const name of new Set(Object.values(cases))) assert.ok(names.has(name), name);

// Slugs uniques, libellés uniques.
assert.equal(new Set(PROJECT_TYPES.map((t) => t.slug)).size, PROJECT_TYPES.length);
assert.equal(new Set(PROJECT_TYPES.map((t) => t.label)).size, PROJECT_TYPES.length);

assert.match(quoteSummary({ projectType: 'Toiture', postalCode: '1030', province: 'Bruxelles-Capitale' }), /Lieu : 1030, Bruxelles-Capitale/);

console.log('quote: ok');
