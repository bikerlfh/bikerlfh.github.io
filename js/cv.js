import { applyLang, applyTexts, loadResume, pickLang, readStored, rememberLang } from './i18n.js';
import { cvMarkup } from './cv-markup.js';

const $ = (selector) => document.querySelector(selector);

async function show(wanted) {
  const { data, lang } = await loadResume(wanted);
  applyLang(document, lang);
  applyTexts(document, data);
  // Browsers suggest the page title as the PDF file name
  document.title = `${data.ui.cvPageTitle}, ${data.profile.name}`;
  $('#cv-body').innerHTML = cvMarkup(data);
  const photo = $('#photo');
  photo.hidden = !data.profile.photo;
  if (data.profile.photo) Object.assign(photo, { src: data.profile.photo, alt: data.profile.name });
  return lang;
}

$('#print').addEventListener('click', () => window.print());
$('#lang').addEventListener('click', (event) => {
  show(event.currentTarget.dataset.to).then(rememberLang).catch(console.error);
});

show(pickLang(location.search, readStored())).catch((error) => {
  console.error('Could not load the resume data', error);
  $('#load-error').hidden = false;
});
