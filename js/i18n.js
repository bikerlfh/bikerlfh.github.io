// Language choice and data loading. English is the default.
const FILES = { en: 'data/resume.json', es: 'data/resume.es.json' };
const STORE_NAME = 'lang';

const known = (lang) => (Object.hasOwn(FILES, lang ?? '') ? lang : null);

/** ?lang= wins over the saved choice. */
export function pickLang(search, stored) {
  return known(new URLSearchParams(search).get('lang')) ?? known(stored) ?? 'en';
}

export function readStored(storage) {
  try {
    return (storage ?? localStorage).getItem(STORE_NAME);
  } catch {
    return null; // storage blocked by the browser
  }
}

export function store(lang, storage) {
  try {
    (storage ?? localStorage).setItem(STORE_NAME, lang);
  } catch {
    // The choice just lasts for this page
  }
}

/** Loads the data for a language; falls back to English if that file fails. */
export async function loadResume(lang, fetchFn = fetch) {
  try {
    // no-cache: always check for a newer file, so old data never meets new code
    const response = await fetchFn(FILES[lang], { cache: 'no-cache' });
    if (!response.ok) throw new Error(`${FILES[lang]}: ${response.status}`);
    return { data: await response.json(), lang };
  } catch (error) {
    if (lang === 'en') throw error;
    return loadResume('en', fetchFn);
  }
}

/** Fills every element that names a text: data-text="ui.viewCv", data-label="ui.jumpToYear". */
export function applyTexts(root, data) {
  const at = (path) => path.split('.').reduce((value, part) => value?.[part], data);
  for (const el of root.querySelectorAll('[data-text]')) el.textContent = at(el.dataset.text) ?? el.textContent;
  for (const el of root.querySelectorAll('[data-label]')) el.setAttribute('aria-label', at(el.dataset.label) ?? '');
}

/** Points the button at the other language and keeps links to the CV or the site in the current one. */
export function applyLang(doc, lang) {
  doc.documentElement.lang = lang;
  const other = lang === 'es' ? 'en' : 'es';
  const button = doc.querySelector('#lang');
  button.textContent = other === 'es' ? 'Español' : 'English';
  button.lang = other;
  button.dataset.to = other;
  for (const link of doc.querySelectorAll('a[data-keep-lang]')) {
    link.href = `${link.getAttribute('href').split('?')[0]}?lang=${lang}`;
  }
}

/** Saves the choice and updates ?lang= so a copied link opens in the same language. */
export function rememberLang(lang) {
  store(lang);
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}
