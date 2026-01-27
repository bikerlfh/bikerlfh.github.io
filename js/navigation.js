/**
 * Navigation Controller
 * Handles sidebar navigation, section highlighting, and mobile menu
 */

export class Navigation {
  constructor() {
    this.sidebarLinks = document.querySelectorAll('.sidebar__link, .sidebar__sublink');
    this.sections = document.querySelectorAll('.terminal__section');
    this.terminal = document.querySelector('.terminal');

    // Mobile menu elements
    this.sidebar = document.getElementById('sidebar');
    this.menuToggle = document.getElementById('menu-toggle');
    this.sidebarClose = document.getElementById('sidebar-close');
    this.sidebarOverlay = document.getElementById('sidebar-overlay');

    this.init();
  }

  init() {
    this.bindEvents();
    this.setupIntersectionObserver();
  }

  bindEvents() {
    // Smooth scroll to sections
    this.sidebarLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          this.scrollToSection(href.substring(1));
          this.setActiveLink(link);
          this.closeMobileMenu();
        }
      });
    });

    // Mobile menu toggle
    if (this.menuToggle) {
      this.menuToggle.addEventListener('click', () => this.openMobileMenu());
    }

    // Close button
    if (this.sidebarClose) {
      this.sidebarClose.addEventListener('click', () => this.closeMobileMenu());
    }

    // Overlay click
    if (this.sidebarOverlay) {
      this.sidebarOverlay.addEventListener('click', () => this.closeMobileMenu());
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMobileMenu();
      }
    });

    // Close on window resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) {
        this.closeMobileMenu();
      }
    });
  }

  openMobileMenu() {
    if (this.sidebar) {
      this.sidebar.classList.remove('sidebar--mobile-hidden');
      this.sidebar.classList.add('sidebar--mobile-open');
    }
    if (this.sidebarOverlay) {
      this.sidebarOverlay.classList.add('sidebar-overlay--visible');
    }
    document.body.style.overflow = 'hidden';
  }

  closeMobileMenu() {
    if (this.sidebar) {
      this.sidebar.classList.remove('sidebar--mobile-open');
      this.sidebar.classList.add('sidebar--mobile-hidden');
    }
    if (this.sidebarOverlay) {
      this.sidebarOverlay.classList.remove('sidebar-overlay--visible');
    }
    document.body.style.overflow = '';
  }

  scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section && this.terminal) {
      // Calculate the offset position within the terminal container
      const terminalRect = this.terminal.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const scrollTop = this.terminal.scrollTop + (sectionRect.top - terminalRect.top);

      this.terminal.scrollTo({
        top: scrollTop,
        behavior: 'smooth'
      });
    }
  }

  setActiveLink(activeLink) {
    this.sidebarLinks.forEach(link => {
      link.classList.remove('sidebar__link--active');
    });
    activeLink.classList.add('sidebar__link--active');
  }

  setupIntersectionObserver() {
    if (!this.sections.length || !this.terminal) return;

    const options = {
      root: this.terminal, // Use terminal as the scroll container
      rootMargin: '-10% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          const correspondingLink = document.querySelector(
            `.sidebar__link[href="#${sectionId}"], .sidebar__sublink[href="#${sectionId}"]`
          );
          if (correspondingLink) {
            this.setActiveLink(correspondingLink);
          }
        }
      });
    }, options);

    this.sections.forEach(section => {
      if (section.id) {
        observer.observe(section);
      }
    });
  }
}

export default Navigation;
