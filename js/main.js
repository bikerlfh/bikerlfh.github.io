/**
 * Main Application Entry Point
 * Initializes all modules and components
 */

import { MatrixRain } from './matrix.js';
import { Clock } from './clock.js';
import { Navigation } from './navigation.js';
import { initTypingEffects } from './typing.js';
import { ResumeLoader } from './resume-loader.js';

class App {
  constructor() {
    this.modules = {};
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.bootstrap());
    } else {
      this.bootstrap();
    }
  }

  async bootstrap() {
    // Initialize Matrix Rain background
    this.modules.matrix = new MatrixRain('matrix-bg');
    this.modules.matrix.start();

    // Initialize Clock
    this.modules.clock = new Clock('clock');

    // Initialize Navigation
    this.modules.navigation = new Navigation();

    // Load and render resume data from JSON
    this.modules.resume = new ResumeLoader('./data/resume.json');
    try {
      await this.modules.resume.load();
      this.modules.resume.render();
    } catch (error) {
      console.error('%c[ERROR] Failed to initialize resume data', 'color: #ff3333');
    }

    // Initialize typing effects (if any elements have data-typing)
    initTypingEffects();

    // Initialize CPU load animation
    this.initCpuSimulation();

    // Log initialization
    console.log('%c[SYSTEM] Portfolio initialized successfully', 'color: #33ff33');
  }

  initCpuSimulation() {
    const progressFill = document.querySelector('.sidebar__progress-fill');
    const progressValue = document.querySelector('.sidebar__progress-value');

    if (!progressFill) return;

    // Simulate CPU load fluctuation
    setInterval(() => {
      const load = Math.floor(Math.random() * 30) + 60; // 60-90%
      progressFill.style.width = `${load}%`;
      if (progressValue) {
        progressValue.textContent = `${load}%`;
      }
    }, 3000);
  }
}

// Initialize the application
const app = new App();
app.init();

export default app;
