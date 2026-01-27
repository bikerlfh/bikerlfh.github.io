/**
 * CV Print Module
 * Loads resume data and renders ATS-friendly CV
 */

class CVPrint {
  constructor() {
    this.data = null;
    this.init();
  }

  async init() {
    try {
      await this.loadData();
      this.render();
      this.initButtons();
    } catch (error) {
      console.error('Failed to initialize CV:', error);
      document.getElementById('cv-name').textContent = 'Error loading resume data';
    }
  }

  async loadData() {
    const response = await fetch('./data/resume.json');
    if (!response.ok) {
      throw new Error(`Failed to load resume data: ${response.status}`);
    }
    this.data = await response.json();
  }

  render() {
    this.renderHeader();
    this.renderSummary();
    this.renderExperience();
    this.renderSkills();
    this.renderSoftSkills();
    this.renderProjects();
    this.renderEducation();
    this.renderCertifications();
    this.renderLanguages();
  }

  renderHeader() {
    const { profile } = this.data;

    // Name
    const nameEl = document.getElementById('cv-name');
    nameEl.textContent = profile.name.replace(/_/g, ' ');

    // Title
    const titleEl = document.getElementById('cv-title');
    titleEl.textContent = profile.headline;

    // Update page title
    document.title = `Resume | ${profile.name.replace(/_/g, ' ')}`;

    // Avatar
    const avatarEl = document.getElementById('cv-avatar');
    if (avatarEl && profile.avatar) {
      avatarEl.style.backgroundImage = `url('${profile.avatar}')`;
    }

    // Location
    const locationEl = document.getElementById('cv-location');
    if (locationEl && profile.location) {
      locationEl.textContent = profile.location;
    }

    // Contact info
    const contactEl = document.getElementById('cv-contact');

    // All contact items in one row
    const contactItems = [];

    if (profile.contact?.email) {
      contactItems.push(`<a href="mailto:${profile.contact.email}">${profile.contact.email}</a>`);
    }

    if (profile.contact?.phone) {
      contactItems.push(`<a href="tel:${profile.contact.phone}">${profile.contact.phone}</a>`);
    }

    if (profile.socialLinks?.linkedin) {
      const linkedinUrl = profile.socialLinks.linkedin;
      const linkedinHandle = linkedinUrl.replace(/https?:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '');
      contactItems.push(`<a href="${linkedinUrl}" target="_blank">linkedin.com/in/${linkedinHandle}</a>`);
    }

    if (profile.socialLinks?.github) {
      const githubUrl = profile.socialLinks.github;
      const githubHandle = githubUrl.replace(/https?:\/\/(www\.)?github\.com\//, '').replace(/\/$/, '');
      contactItems.push(`<a href="${githubUrl}" target="_blank">github.com/${githubHandle}</a>`);
    }

    contactEl.innerHTML = `
      <div class="cv__contact-row">
        ${contactItems.join(' <span class="cv__contact-separator"></span> ')}
      </div>
    `;
  }

  renderSummary() {
    const { about } = this.data;
    const summaryEl = document.getElementById('cv-summary');

    // Clean up the description (remove [SYSTEM LOG] prefix if present)
    let summary = about.description.replace(/^\[.*?\]\s*/, '');
    if (about.secondaryDescription) {
      summary += ' ' + about.secondaryDescription;
    }

    summaryEl.textContent = summary;
  }

  renderExperience() {
    const { experience } = this.data;
    const containerEl = document.getElementById('cv-experience');

    containerEl.innerHTML = experience.map(exp => `
      <div class="cv__experience-item">
        <div class="cv__experience-header">
          <span class="cv__experience-role">${exp.role.replace(/_/g, ' ')}</span>
          <span class="cv__experience-date">${exp.date}</span>
        </div>
        <div class="cv__experience-company">${exp.company}</div>
        <p class="cv__experience-desc">${exp.description}</p>
      </div>
    `).join('');
  }

  renderSkills() {
    const { skills } = this.data;
    const containerEl = document.getElementById('cv-skills');

    // Group skills by category
    const categories = {
      'LANG': { title: 'Languages & Frameworks', skills: [] },
      'DB': { title: 'Databases', skills: [] },
      'CLOUD': { title: 'Cloud & DevOps', skills: [] },
      'INFRA': { title: 'Infrastructure', skills: [] },
      'FRONT': { title: 'Frontend', skills: [] },
      'INTEG': { title: 'Integration', skills: [] }
    };

    skills.forEach(skill => {
      if (categories[skill.category]) {
        categories[skill.category].skills.push(skill.name);
      }
    });

    // Render non-empty categories
    const html = Object.values(categories)
      .filter(cat => cat.skills.length > 0)
      .map(cat => `
        <div class="cv__skills-category">
          <div class="cv__skills-category-title">${cat.title}:</div>
          <div class="cv__skills-list">${cat.skills.join(', ')}</div>
        </div>
      `).join('');

    containerEl.innerHTML = html;
  }

  renderSoftSkills() {
    const { softSkills } = this.data;
    const containerEl = document.getElementById('cv-soft-skills');

    if (!containerEl || !softSkills) return;

    containerEl.innerHTML = softSkills.map(skill => {
      // Convert skill name from SNAKE_CASE to readable format
      const readableName = skill.name
        .replace(/_/g, ' ')
        .toLowerCase()
        .replace(/\b\w/g, c => c.toUpperCase());

      return `<span class="cv__soft-skill-item">${readableName}</span>`;
    }).join('');
  }

  renderProjects() {
    const { projects } = this.data;
    const containerEl = document.getElementById('cv-projects');

    containerEl.innerHTML = projects.map(project => `
      <div class="cv__project-item">
        <div class="cv__project-name">${project.name.replace(/_/g, ' ')}</div>
        <p class="cv__project-desc">${project.description}</p>
        ${project.skills && project.skills.length > 0
          ? `<div class="cv__project-tech">Technologies: ${project.skills.join(', ')}</div>`
          : ''}
      </div>
    `).join('');
  }

  renderEducation() {
    const { education } = this.data;
    const containerEl = document.getElementById('cv-education');

    containerEl.innerHTML = education.map(edu => `
      <div class="cv__education-item">
        <div class="cv__education-degree">${edu.degree.replace(/_/g, ' ')}</div>
        <div class="cv__education-institution">${edu.institution}</div>
        <div class="cv__education-date">${edu.date}</div>
      </div>
    `).join('');
  }

  renderCertifications() {
    const { certifications } = this.data;
    const containerEl = document.getElementById('cv-certifications');

    if (!containerEl || !certifications) return;

    containerEl.innerHTML = certifications.map(cert => `
      <div class="cv__cert-item">
        <span class="cv__cert-name">${cert.licenseId}</span> - ${cert.issuer}${cert.date ? ` (${cert.date})` : ''}
      </div>
    `).join('');
  }

  renderLanguages() {
    const { languages } = this.data;
    const containerEl = document.getElementById('cv-languages');

    if (!containerEl || !languages) return;

    containerEl.innerHTML = languages.map(lang => `
      <span class="cv__lang-item">${lang.name}: ${lang.level}</span>
    `).join('');
  }

  initButtons() {
    // Print button
    const printBtn = document.getElementById('print-btn');
    printBtn?.addEventListener('click', () => {
      window.print();
    });

    // Download PDF button
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn?.addEventListener('click', () => {
      this.downloadPDF();
    });
  }

  downloadPDF() {
    // Use browser's print to PDF functionality
    // This provides the best compatibility without external libraries
    const originalTitle = document.title;
    const fileName = this.data?.profile?.name
      ? `Resume_${this.data.profile.name.replace(/_/g, '_')}.pdf`
      : 'Resume.pdf';

    // Set document title (some browsers use this as default filename)
    document.title = fileName.replace('.pdf', '');

    // Show instruction for PDF download
    const instruction = document.createElement('div');
    instruction.id = 'pdf-instruction';
    instruction.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: #1a1a1a;
      color: white;
      padding: 2rem;
      border-radius: 8px;
      z-index: 10000;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0,0,0,0.3);
      max-width: 400px;
    `;
    instruction.innerHTML = `
      <p style="margin-bottom: 1rem; font-size: 1rem;">
        <strong>To save as PDF:</strong>
      </p>
      <p style="margin-bottom: 1rem; font-size: 0.9rem; color: #ccc;">
        In the print dialog, select <strong>"Save as PDF"</strong> as the destination/printer.
      </p>
      <button onclick="this.parentElement.remove(); window.print();" style="
        background: #2563eb;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        font-weight: 500;
      ">Open Print Dialog</button>
      <button onclick="this.parentElement.remove();" style="
        background: transparent;
        color: #999;
        border: 1px solid #444;
        padding: 0.75rem 1.5rem;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        margin-left: 0.5rem;
      ">Cancel</button>
    `;

    document.body.appendChild(instruction);

    // Restore title after a delay
    setTimeout(() => {
      document.title = originalTitle;
    }, 1000);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new CVPrint();
});
