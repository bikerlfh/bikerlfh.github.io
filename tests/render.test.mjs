import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { esc, layerMarkup, featuredMarkup, cardMarkup, toolsMarkup, backgroundMarkup } from '../js/render.js';
import { objectMarkup, cityMarkup, OBJECTS } from '../js/scene.js';
import { cvMarkup } from '../js/cv-markup.js';

const data = JSON.parse(readFileSync(new URL('../data/resume.json', import.meta.url), 'utf8'));

test('escapes text that comes from the data', () => {
  assert.equal(esc('<b a="1">R&D\'s</b>'), '&lt;b a=&quot;1&quot;&gt;R&amp;D&#39;s&lt;/b&gt;');
  const job = { ...data.experience[0], company: '<img src=x>', objectLabels: ['<i>'] };
  const html = layerMarkup(job, 0);
  assert.ok(!html.includes('<img'));
  assert.ok(!html.includes('<i>'));
});

test('a job with an unknown object gets the generic one', () => {
  assert.equal(objectMarkup('spaceship', []), objectMarkup('stone', []));
  assert.equal(objectMarkup(undefined), objectMarkup('stone', []));
});

test('every object renders, even without labels', () => {
  for (const name of OBJECTS) assert.match(objectMarkup(name), /^<g>[\s\S]*<\/g>$/);
});

test('no markup contains undefined or NaN', () => {
  const html = [cityMarkup(), ...data.experience.map(layerMarkup), ...data.projects.map(cardMarkup),
    ...data.projects.filter((p) => p.case).map((p) => featuredMarkup(p, data.ui)),
    toolsMarkup(data.skills), backgroundMarkup(data), cvMarkup(data)].join('');
  assert.doesNotMatch(html, /undefined|NaN|\[object/);
});

test('more jobs than colours still renders', () => {
  assert.doesNotMatch(layerMarkup(data.experience[0], 40), /undefined/);
});

test('the featured diagram is optional', () => {
  const project = data.projects.find((p) => p.id === 'autodeployiib');
  assert.doesNotMatch(featuredMarkup(project, data.ui), /class="diagram"/);
});

test('the introduction in index.html matches the data', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const text of [data.profile.headline, data.profile.role, data.profile.lead, data.profile.linkedin, data.profile.github, `mailto:${data.profile.email}`]) {
    assert.ok(html.includes(text), text);
  }
});
