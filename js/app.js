import { applyLang, applyTexts, loadResume, pickLang, readStored, rememberLang } from './i18n.js';
import { backgroundMarkup, cardMarkup, featuredMarkup, layerMarkup, railMarkup, toolsMarkup } from './render.js';
import { cityMarkup } from './scene.js';
import { initRail } from './depth-rail.js';

const $ = (selector) => document.querySelector(selector);
let stopRail = () => {};

function render(data) {
  document.title = data.meta.title;
  $('meta[name="description"]').content = data.meta.description;
  applyTexts(document, data);

  $('#layers').innerHTML = data.experience.map(layerMarkup).join('');
  $('#rail').innerHTML = railMarkup(data.experience);
  stopRail();
  stopRail = initRail($('#rail'), [...document.querySelectorAll('.layer')]);

  const featured = data.projects.find((project) => project.id === data.featured);
  $('#featured').innerHTML = featured?.case ? featuredMarkup(featured, data.ui) : '';
  $('#cards').innerHTML = data.projects.filter((project) => project !== featured).map(cardMarkup).join('');
  $('#tools-list').innerHTML = toolsMarkup(data.skills);
  $('#background-list').innerHTML = backgroundMarkup(data);

  const photo = $('#photo');
  photo.hidden = !data.profile.photo;
  if (data.profile.photo) Object.assign(photo, { src: data.profile.photo, alt: data.profile.name });

  document.querySelectorAll('[data-from-data]').forEach((section) => { section.hidden = false; });
}

async function show(wanted) {
  const { data, lang } = await loadResume(wanted);
  applyLang(document, lang);
  render(data);
  return lang;
}

async function start() {
  $('#city').innerHTML = cityMarkup();
  $('#lang').addEventListener('click', async (event) => {
    // Keep the reader on the same layer: texts change height between languages
    const anchor = [...document.querySelectorAll('.layer, main > section, footer')].find((el) => el.getBoundingClientRect().bottom > 60);
    const before = anchor?.getBoundingClientRect().top;
    const { id } = anchor ?? {};
    try {
      rememberLang(await show(event.currentTarget.dataset.to ?? 'es'));
      if (id && scrollY > 0) scrollBy({ top: document.getElementById(id).getBoundingClientRect().top - before, behavior: 'instant' });
    } catch (error) {
      console.error(error);
    }
  });
  try {
    await show(pickLang(location.search, readStored()));
    // The target of a link such as #mo exists only now
    if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
  } catch (error) {
    console.error('Could not load the resume data', error);
    $('#load-error').hidden = false;
  }
}

start();
