/**
 * Real-time Clock Display
 * Updates the time display in the footer
 */

export class Clock {
  constructor(elementId) {
    this.element = document.getElementById(elementId);
    this.intervalId = null;

    if (!this.element) {
      console.warn(`Clock element #${elementId} not found`);
      return;
    }

    this.start();
  }

  formatTime(date) {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  }

  update() {
    const now = new Date();
    this.element.textContent = this.formatTime(now);
  }

  start() {
    // Update immediately, then every second
    this.update();
    this.intervalId = setInterval(() => this.update(), 1000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export default Clock;
