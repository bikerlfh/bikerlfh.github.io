/**
 * Resume Loader Module
 * Loads resume data from JSON and renders it dynamically
 */

export class ResumeLoader {
  constructor(jsonPath = './data/resume.json') {
    this.jsonPath = jsonPath;
    this.data = null;
  }

  async load() {
    try {
      const response = await fetch(this.jsonPath);
      if (!response.ok) {
        throw new Error(`Failed to load resume data: ${response.status}`);
      }
      this.data = await response.json();
      console.log('%c[SYSTEM] Resume data loaded successfully', 'color: #33ff33');
      return this.data;
    } catch (error) {
      console.error('%c[ERROR] Failed to load resume data:', 'color: #ff3333', error);
      throw error;
    }
  }

  render() {
    if (!this.data) {
      console.error('%c[ERROR] No data to render. Call load() first.', 'color: #ff3333');
      return;
    }

    this.renderProfile();
    this.renderAbout();
    this.renderExperience();
    this.renderProjects();
    this.renderSkills();
    this.renderSoftSkills();
    this.renderEducation();
    this.renderCertifications();
    this.renderLanguages();
    this.renderMeta();
    this.renderSidebarProjects();

    console.log('%c[SYSTEM] Resume rendered successfully', 'color: #33ff33');
  }

  renderProfile() {
    const { profile } = this.data;

    // Update header title from JSON
    const headerTitle = document.querySelector('.header__title');
    if (headerTitle && profile.header_title) {
      headerTitle.textContent = profile.header_title;
    }

    document.title = `Developer Portfolio | Terminal v${profile.systemVersion}`;

    // Update terminal prompts with user@{name}:~$
    const promptUser = profile.name.toLowerCase().replace(/\s+/g, '');
    const prompts = document.querySelectorAll('.terminal__prompt-user');
    prompts.forEach(prompt => {
      prompt.textContent = `user@${promptUser}:~$`;
    });

    // Update sidebar profile
    const sidebarName = document.querySelector('.sidebar__name');
    if (sidebarName) {
      sidebarName.textContent = profile.name;
    }

    // Update headline
    const sidebarHeadline = document.querySelector('.sidebar__headline');
    if (sidebarHeadline && profile.headline) {
      sidebarHeadline.textContent = profile.headline;
    }

    // Update current position
    const sidebarPosition = document.querySelector('.sidebar__position');
    if (sidebarPosition && profile.currentPosition) {
      sidebarPosition.innerHTML = `<span class="sidebar__position-icon">></span> ${profile.currentPosition}`;
    }

    // Update location
    const sidebarLocation = document.querySelector('.sidebar__location');
    if (sidebarLocation && profile.location) {
      sidebarLocation.innerHTML = `<span class="sidebar__location-icon">@</span> ${profile.location}`;
    }

    // Update avatars
    const avatars = document.querySelectorAll('.header__avatar, .sidebar__avatar');
    avatars.forEach(avatar => {
      avatar.style.backgroundImage = `url('${profile.avatar}')`;
    });

    // Update social links in header
    this.renderSocialLinks(profile.socialLinks);
  }

  renderSocialLinks(socialLinks) {
    const container = document.querySelector('#header-social');
    if (!container || !socialLinks) return;

    const links = [];

    if (socialLinks.email) {
      links.push(`
        <a href="mailto:${socialLinks.email}" class="header__social-link" aria-label="Send email" title="Email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </a>
      `);
    }

    if (socialLinks.linkedin) {
      links.push(`
        <a href="${socialLinks.linkedin}" target="_blank" rel="noopener noreferrer" class="header__social-link" aria-label="LinkedIn profile" title="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
      `);
    }

    if (socialLinks.github) {
      links.push(`
        <a href="${socialLinks.github}" target="_blank" rel="noopener noreferrer" class="header__social-link" aria-label="GitHub profile" title="GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
      `);
    }

    container.innerHTML = links.join('');
  }

  renderAbout() {
    const { about } = this.data;

    const descriptionText = document.querySelector('#about .terminal__description-text');
    if (descriptionText) {
      descriptionText.innerHTML = `
        ${about.description}
        <br><br>
        ${about.secondaryDescription}
        <span class="terminal__cursor" aria-hidden="true"></span>
      `;
    }
  }

  renderExperience() {
    const { experience } = this.data;

    const timeline = document.querySelector('#experience .terminal__timeline');
    if (!timeline) return;

    timeline.innerHTML = experience.map(exp => `
      <div class="terminal__timeline-item">
        <span class="terminal__timeline-dot${exp.current ? '' : ' terminal__timeline-dot--dim'}" aria-hidden="true"></span>
        <h3 class="terminal__timeline-role">${exp.role} <span class="terminal__timeline-date">(${exp.date})</span></h3>
        <p class="terminal__timeline-company">${exp.company}</p>
        <p class="terminal__timeline-desc">${exp.description}</p>
      </div>
    `).join('');
  }

  renderProjects() {
    const { projects } = this.data;

    const tbody = document.querySelector('#projects .terminal__table tbody');
    if (!tbody) return;

    tbody.innerHTML = projects.map((project, index) => {
      const skillsHtml = project.skills && project.skills.length > 0
        ? `<div class="terminal__project-skills">
            <span class="terminal__project-skills-label">[TECH_STACK]</span>
            <div class="terminal__project-skills-list">
              ${project.skills.map(skill => `<span class="terminal__project-skill">${skill}</span>`).join('')}
            </div>
          </div>`
        : '';

      return `
        <tr class="terminal__project-row" data-project-index="${index}">
          <td>${project.permissions}</td>
          <td class="terminal__table-highlight">${project.name}</td>
          <td>${project.size}</td>
          <td>
            <button class="terminal__action-btn terminal__execute-btn" type="button" data-project-index="${index}">EXECUTE</button>
          </td>
        </tr>
        <tr class="terminal__project-details" data-project-index="${index}" style="display: none;">
          <td colspan="4">
            <div class="terminal__project-info">
              <div class="terminal__project-output">
                <span class="terminal__project-prompt">&gt; Executing ${project.name}...</span>
                <p class="terminal__project-desc">${project.description}</p>
              </div>
              ${skillsHtml}
              <div class="terminal__project-links">
                ${project.websiteUrl ? `<a href="${project.websiteUrl}" target="_blank" rel="noopener noreferrer" class="terminal__project-link"><span class="material-symbols-outlined">language</span>WEBSITE</a>` : ''}
                ${project.repoUrl ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="terminal__project-link"><span class="material-symbols-outlined">code</span>REPOSITORY</a>` : ''}
                ${!project.websiteUrl && !project.repoUrl ? '<span class="terminal__project-private">[PRIVATE/INTERNAL PROJECT]</span>' : ''}
              </div>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Add click event listeners to execute buttons
    this.initProjectToggle();
  }

  initProjectToggle() {
    const executeButtons = document.querySelectorAll('.terminal__execute-btn');

    executeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = e.target.dataset.projectIndex;
        const detailsRow = document.querySelector(`.terminal__project-details[data-project-index="${index}"]`);
        const isVisible = detailsRow.style.display !== 'none';

        // Toggle visibility
        if (isVisible) {
          detailsRow.style.display = 'none';
          btn.textContent = 'EXECUTE';
          btn.classList.remove('terminal__action-btn--active');
        } else {
          detailsRow.style.display = 'table-row';
          btn.textContent = 'CLOSE';
          btn.classList.add('terminal__action-btn--active');
        }
      });
    });
  }

  renderSkills() {
    const { skills } = this.data;

    const grid = document.querySelector('#skills .terminal__config-grid');
    if (!grid) return;

    grid.innerHTML = skills.map(skill => {
      const filled = Math.floor(skill.level / 10);
      const empty = 10 - filled;
      const bar = '█'.repeat(filled) + '░'.repeat(empty);

      return `
        <div class="terminal__config-item">
          <span class="terminal__config-key">[${skill.category}] ${skill.name}</span>
          <span class="terminal__config-value">${bar} ${skill.level}%</span>
        </div>
      `;
    }).join('');
  }

  renderSoftSkills() {
    const { softSkills } = this.data;

    const grid = document.querySelector('#soft-skills .terminal__config-grid');
    if (!grid) return;

    grid.innerHTML = softSkills.map(skill => `
      <div class="terminal__config-item">
        <span class="terminal__config-key">[${skill.id}] ${skill.name}</span>
        <span class="terminal__config-value">${skill.status}</span>
      </div>
    `).join('');
  }

  renderEducation() {
    const { education } = this.data;

    const timeline = document.querySelector('#education .terminal__timeline');
    if (!timeline) return;

    timeline.innerHTML = education.map(edu => `
      <div class="terminal__timeline-item">
        <span class="terminal__timeline-dot${edu.current ? '' : ' terminal__timeline-dot--dim'}" aria-hidden="true"></span>
        <span class="terminal__timeline-date">LOG: ${edu.date} :: ${edu.degree}</span>
        <h3 class="terminal__timeline-title">${edu.institution}</h3>
        <p class="terminal__timeline-desc">${edu.description}</p>
      </div>
    `).join('');
  }

  renderCertifications() {
    const { certifications } = this.data;

    const tbody = document.querySelector('#certifications .terminal__table tbody');
    if (!tbody) return;

    tbody.innerHTML = certifications.map(cert => `
      <tr>
        <td class="terminal__table-highlight">${cert.licenseId}</td>
        <td>${cert.issuer}</td>
        <td><span class="terminal__badge">${cert.status}</span></td>
        <td>${cert.date}</td>
      </tr>
    `).join('');
  }

  renderLanguages() {
    const { languages } = this.data;

    const tbody = document.querySelector('#languages-tbody');
    if (!tbody || !languages) return;

    tbody.innerHTML = languages.map(lang => `
      <tr>
        <td class="terminal__table-highlight">${lang.name}</td>
        <td>${lang.level}</td>
      </tr>
    `).join('');
  }

  renderMeta() {
    const { meta } = this.data;

    // Update Open Graph meta tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');

    if (ogTitle) ogTitle.content = meta.openGraph.title;
    if (ogDescription) ogDescription.content = meta.openGraph.description;

    // Update footer
    const footerItems = document.querySelectorAll('.footer__item');
    footerItems.forEach(item => {
      if (item.textContent.includes('IP:')) {
        item.querySelector('span:last-child').textContent = `IP: ${meta.footer.ip}`;
      }
    });

    const encoding = document.querySelector('.footer__right span:first-child');
    if (encoding) encoding.textContent = `ENCODING: ${meta.footer.encoding}`;

    const mode = document.querySelector('.footer__mode');
    if (mode) mode.textContent = `MODE: ${meta.footer.mode}`;
  }

  renderSidebarProjects() {
    const { projects } = this.data;
    const section = document.querySelector('#sidebar-projects-section');
    const list = document.querySelector('#sidebar-projects-list');
    const folder = section?.querySelector('.sidebar__folder');

    if (!section || !list) return;

    // Hide section if no projects
    if (!projects || projects.length === 0) {
      section.style.display = 'none';
      return;
    }

    section.style.display = 'block';

    // Add toggle icon to folder
    if (folder && !folder.querySelector('.sidebar__folder-toggle')) {
      folder.innerHTML += '<span class="material-symbols-outlined sidebar__folder-toggle">chevron_right</span>';
    }

    // Generate project links with tree-style prefixes
    list.innerHTML = projects.map((project, index) => {
      const isLast = index === projects.length - 1;
      const prefix = isLast ? '└──' : '├──';
      const fileName = project.name.toLowerCase().replace(/_/g, '_') + '.exe';

      return `
        <a href="#projects" class="sidebar__sublink sidebar__project-link" data-project-index="${index}">
          <span>${prefix} ${fileName}</span>
        </a>
      `;
    }).join('');

    // Add toggle functionality with navigation to #projects
    this.initFolderToggle(section, '#projects');

    // Add click handlers for individual project links
    this.initSidebarProjectLinks();
  }

  initSidebarProjectLinks() {
    const projectLinks = document.querySelectorAll('.sidebar__project-link');

    projectLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectIndex = link.dataset.projectIndex;

        // Navigate to projects section
        const projectsSection = document.querySelector('#projects');
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, null, '#projects');
        }

        // Wait for scroll to complete, then expand the project
        setTimeout(() => {
          // Find the execute button for this project
          const executeBtn = document.querySelector(`.terminal__execute-btn[data-project-index="${projectIndex}"]`);
          const detailsRow = document.querySelector(`.terminal__project-details[data-project-index="${projectIndex}"]`);

          if (executeBtn && detailsRow) {
            // Only expand if not already expanded
            if (detailsRow.style.display === 'none' || detailsRow.style.display === '') {
              executeBtn.click();
            }

            // Scroll to the specific project row after expansion
            setTimeout(() => {
              const projectRow = document.querySelector(`.terminal__project-row[data-project-index="${projectIndex}"]`);
              if (projectRow) {
                projectRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 100);
          }
        }, 400);

        // Close mobile sidebar if open
        const sidebar = document.querySelector('#sidebar');
        const overlay = document.querySelector('#sidebar-overlay');
        if (sidebar?.classList.contains('sidebar--mobile-open')) {
          sidebar.classList.remove('sidebar--mobile-open');
          sidebar.classList.add('sidebar--mobile-hidden');
          overlay?.classList.remove('sidebar-overlay--visible');
        }
      });
    });
  }

  initFolderToggle(section, targetSection) {
    const folder = section.querySelector('.sidebar__folder');
    const submenu = section.querySelector('.sidebar__submenu');
    const toggle = section.querySelector('.sidebar__folder-toggle');

    if (!folder || !submenu) return;

    folder.addEventListener('click', () => {
      const isExpanded = submenu.classList.contains('sidebar__submenu--expanded');

      // Toggle expand/collapse
      if (isExpanded) {
        submenu.classList.remove('sidebar__submenu--expanded');
        toggle?.classList.remove('sidebar__folder-toggle--expanded');
      } else {
        submenu.classList.add('sidebar__submenu--expanded');
        toggle?.classList.add('sidebar__folder-toggle--expanded');
      }

      // Navigate to section
      if (targetSection) {
        const element = document.querySelector(targetSection);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Update URL hash without jumping
          history.pushState(null, null, targetSection);
        }
      }
    });
  }
}

export default ResumeLoader;
