import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { OBJECTS } from '../js/scene.js';

const load = (file) => JSON.parse(readFileSync(new URL(`../data/${file}`, import.meta.url), 'utf8'));
const en = load('resume.json');
const es = load('resume.es.json');
const MAY_BE_EMPTY = new Set(['photo', 'objectAlt']);

// Reduces a value to its structure, so both languages can be compared
const shape = (v) =>
  Array.isArray(v) ? v.map(shape)
    : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]))
      : typeof v;

const eachString = (v, visit, key = '') => {
  if (typeof v === 'string') visit(v, key);
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) eachString(x, visit, Array.isArray(v) ? key : k);
};

test('both languages have the same structure', () => {
  assert.deepEqual(shape(es), shape(en));
});

for (const [name, data] of [['en', en], ['es', es]]) {
  test(`${name}: no empty texts`, () => {
    eachString(data, (text, key) => assert.ok(text.trim() || MAY_BE_EMPTY.has(key), `empty text in "${key}"`));
  });

  test(`${name}: every job uses a known object and a unique id`, () => {
    for (const job of data.experience) assert.ok(OBJECTS.includes(job.object), job.object);
    assert.equal(new Set(data.experience.map((j) => j.id)).size, data.experience.length);
  });

  test(`${name}: the featured project exists and has a case`, () => {
    assert.ok(data.projects.find((p) => p.id === data.featured)?.case);
  });

  test(`${name}: agreed facts`, () => {
    const text = JSON.stringify(data);
    assert.equal(data.experience[0].year, '2020');
    assert.match(data.experience[0].date, /^feb 2020/i);
    assert.match(text, /IBM Integration Bus/);
    assert.doesNotMatch(text, /11\+/);
  });
}

test('ids, links and years do not change with the language', () => {
  const fixed = (d) => [d.featured, d.profile.email, d.profile.linkedin, d.profile.github,
    d.experience.map((j) => [j.id, j.year, j.object]), d.projects.map((p) => p.id)];
  assert.deepEqual(fixed(es), fixed(en));
});
