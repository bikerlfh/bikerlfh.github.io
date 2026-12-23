// The CV as plain, single-column HTML that applicant tracking systems can read.
import { esc } from './escape.js';

const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`;
const list = (rows) => `<ul>${rows.map((row) => `<li>${esc(row)}</li>`).join('')}</ul>`;

export function cvMarkup(data) {
  const { ui } = data;
  return [
    section(ui.cvSummary, `<p>${esc(data.summary)}</p>`),
    section(ui.cvExperience, data.experience.map((job) => `<article>
      <div class="cv__row"><h3>${esc(job.role)}</h3><p>${esc(job.date)}</p></div>
      <p class="cv__company">${esc(job.companyFull)}</p><p>${esc(job.description)}</p></article>`).join('')),
    section(ui.cvSkills, data.skills.map(({ group, items }) => `<p><strong>${esc(group)}:</strong> ${esc(items.join(', '))}</p>`).join('')),
    section(ui.cvSoftSkills, `<p>${esc(data.softSkills.join(', '))}</p>`),
    section(ui.cvProjects, data.projects.map((project) => `<article><h3>${esc(project.name)}</h3>
      <p>${esc(project.summary)}</p><p class="cv__muted">${esc(ui.cvTech)}: ${esc(project.tech.join(', '))}</p></article>`).join('')),
    section(ui.education, data.education.map((e) => `<article><div class="cv__row"><h3>${esc(e.degree)}</h3><p>${esc(e.date)}</p></div>
      <p>${esc(e.institution)}. ${esc(e.place)}</p></article>`).join('')),
    section(ui.certifications, list(data.certifications.map((c) => `${c.name}, ${c.issuer} (${c.date})`))),
    section(ui.languages, list(data.languages.map((l) => `${l.name}: ${l.level}`))),
  ].join('');
}
