// Pure functions: data in, HTML out.
import { esc } from './escape.js';
import { objectMarkup } from './scene.js';

export { esc };

// Ground colours from the surface down: [background, text]
const GROUND = [
  ['#5a2f4e', '#fff'], ['#8a3b45', '#fff'], ['#b8472f', '#fff'],
  ['#e8894f', '#2c1530'], ['#f3bd6b', '#2c1530'], ['#2f6f6d', '#fff'],
];
const CARDS = [['#2f6f6d', '#fff'], ['#f3bd6b', '#2c1530'], ['#8a3b45', '#fff']];
const EDGES = [
  'M0 20C200 0 380 34 620 16S1080 4 1400 22V36H0Z',
  'M0 12C260 36 460 2 760 20S1180 34 1400 8V36H0Z',
];

const colours = (list, i) => {
  const [background, text] = list[i % list.length];
  return `--c:${background};--t:${text}`;
};
const items = (list) => list.map((text) => `<li>${esc(text)}</li>`).join('');

export function layerMarkup(job, i) {
  const picture = job.objectAlt ? `role="img" aria-label="${esc(job.objectAlt)}"` : 'aria-hidden="true"';
  return `<article class="layer" id="${esc(job.id)}" style="${colours(GROUND, i)}">
    <svg class="layer__edge" viewBox="0 0 1400 35" preserveAspectRatio="none" aria-hidden="true"><path d="${EDGES[i % 2]}"/></svg>
    <div class="layer__inner">
      <p class="layer__year">${esc(job.year)}</p>
      <div><h3>${esc(job.company)}</h3><p class="layer__role">${esc(job.role)}</p><p class="layer__text">${esc(job.summary)}</p></div>
      <svg class="layer__object" viewBox="0 -14 460 274" ${picture}>${objectMarkup(job.object, job.objectLabels)}</svg>
    </div>
  </article>`;
}

export const railMarkup = (jobs) => jobs.map((job) => `<a href="#${esc(job.id)}">${esc(job.year)}</a>`).join('');

const diagramMarkup = (d) => `<div class="diagram" role="img" aria-label="${esc(d.alt)}">
    <ul>${items(d.from)}</ul><i></i>
    <div><b>${esc(d.title)}</b><ul>${items(d.steps)}</ul></div><i></i>
    <ul>${items(d.to)}</ul>
  </div>`;

export function featuredMarkup(project, ui) {
  const { intro, diagram, ...reasons } = project.case;
  return `<article class="case"><h3>${esc(project.name)}</h3><p class="case__intro">${esc(intro)}</p>
    ${diagram ? diagramMarkup(diagram) : ''}
    <div class="case__why">${['problem', 'decision', 'result']
    .map((part) => `<div><h4>${esc(ui[part])}</h4><p>${esc(reasons[part])}</p></div>`).join('')}</div>
  </article>`;
}

export const cardMarkup = (project, i) => `<article class="card" style="${colours(CARDS, i)}">
    <h3>${esc(project.name)}</h3><p>${esc(project.summary)}</p><p class="card__tech">${esc(project.tech.join(', '))}</p>
  </article>`;

export const toolsMarkup = (skills) => skills
  .map(({ group, items: tools }) => `<div class="tools__row"><h3>${esc(group)}</h3><ul>${items(tools)}</ul></div>`).join('');

export function backgroundMarkup({ education, certifications, languages, ui }) {
  const block = (title, rows) => `<div><h3>${esc(title)}</h3><ul>${rows
    .map(([main, detail]) => `<li><strong>${esc(main)}</strong><span>${esc(detail)}</span></li>`).join('')}</ul></div>`;
  return block(ui.education, education.map((e) => [e.degree, `${e.institution}. ${e.place}, ${e.date}`]))
    + block(ui.certifications, certifications.map((c) => [c.name, `${c.issuer}, ${c.date}`]))
    + block(ui.languages, languages.map((l) => [l.name, l.level]));
}
