/**
 * Matrix Rain Animation
 * Creates the iconic falling character effect
 */

export class MatrixRain {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.warn(`Canvas element #${canvasId} not found`);
      return;
    }

    this.ctx = this.canvas.getContext('2d');
    this.characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+~`|}{[]:;?><,./-=';
    this.fontSize = 16;
    this.drops = [];
    this.animationId = null;

    this.init();
    this.bindEvents();
  }

  init() {
    this.resize();
    this.initDrops();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.columns = Math.floor(this.canvas.width / this.fontSize);
  }

  initDrops() {
    this.drops = [];
    for (let i = 0; i < this.columns; i++) {
      // Start at random positions above the screen
      this.drops[i] = Math.random() * -100;
    }
  }

  draw() {
    // Semi-transparent black to create trailing effect
    this.ctx.fillStyle = 'rgba(10, 15, 20, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Phosphor green color
    this.ctx.fillStyle = '#1a801a';
    this.ctx.font = `${this.fontSize}px "Space Mono", monospace`;

    for (let i = 0; i < this.drops.length; i++) {
      const char = this.characters.charAt(
        Math.floor(Math.random() * this.characters.length)
      );

      this.ctx.fillText(char, i * this.fontSize, this.drops[i] * this.fontSize);

      // Reset drop when it goes off screen
      if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
        this.drops[i] = 0;
      }

      this.drops[i]++;
    }
  }

  animate() {
    this.draw();
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  start() {
    if (!this.animationId) {
      this.animate();
    }
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  bindEvents() {
    // Debounced resize handler
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        this.resize();
        this.initDrops();
      }, 250);
    });

    // Pause animation when tab is not visible (performance)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    });
  }
}

export default MatrixRain;
