import test from 'node:test';
import assert from 'node:assert/strict';
import { pickLang, readStored, store, loadResume } from '../js/i18n.js';

const fetchOnly = (...ok) => async (url) => {
  const hit = ok.find((name) => url.endsWith(name));
  return { ok: Boolean(hit), status: hit ? 200 : 404, json: async () => ({ from: hit }) };
};

test('the link wins over the saved choice, and English is the default', () => {
  assert.equal(pickLang('?lang=es', 'en'), 'es');
  assert.equal(pickLang('?lang=en', 'es'), 'en');
  assert.equal(pickLang('', 'es'), 'es');
  assert.equal(pickLang('', null), 'en');
});

test('unknown languages are ignored', () => {
  assert.equal(pickLang('?lang=xx', 'es'), 'es');
  assert.equal(pickLang('?lang=xx', 'zz'), 'en');
});

test('blocked storage does not throw', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.equal(readStored(blocked), null);
  assert.doesNotThrow(() => store('es', blocked));
});

test('loads the requested language', async () => {
  assert.deepEqual(await loadResume('es', fetchOnly('resume.json', 'resume.es.json')), { data: { from: 'resume.es.json' }, lang: 'es' });
});

test('falls back to English when Spanish fails', async () => {
  assert.deepEqual(await loadResume('es', fetchOnly('resume.json')), { data: { from: 'resume.json' }, lang: 'en' });
});

test('rejects when nothing loads', async () => {
  await assert.rejects(loadResume('en', fetchOnly()));
});
