/**
 * Typing Effect
 * Creates a typewriter effect for text elements
 */

export class TypingEffect {
  constructor(element, options = {}) {
    this.element = typeof element === 'string'
      ? document.querySelector(element)
      : element;

    if (!this.element) {
      console.warn('Typing effect element not found');
      return;
    }

    this.text = this.element.textContent;
    this.options = {
      speed: options.speed || 50,
      delay: options.delay || 0,
      cursor: options.cursor !== false,
      onComplete: options.onComplete || null
    };

    this.currentIndex = 0;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;

    // Clear element and add cursor if enabled
    this.element.textContent = '';

    if (this.options.cursor) {
      this.cursor = document.createElement('span');
      this.cursor.className = 'terminal__cursor';
      this.element.appendChild(this.cursor);
    }

    // Start typing after delay
    setTimeout(() => this.type(), this.options.delay);
  }

  type() {
    if (this.currentIndex < this.text.length) {
      // Insert character before cursor
      const char = document.createTextNode(this.text.charAt(this.currentIndex));

      if (this.cursor) {
        this.element.insertBefore(char, this.cursor);
      } else {
        this.element.appendChild(char);
      }

      this.currentIndex++;
      setTimeout(() => this.type(), this.options.speed);
    } else {
      this.isRunning = false;
      if (this.options.onComplete) {
        this.options.onComplete();
      }
    }
  }

  reset() {
    this.currentIndex = 0;
    this.isRunning = false;
    this.element.textContent = this.text;
  }
}

/**
 * Initialize typing effects on elements with data-typing attribute
 */
export function initTypingEffects() {
  const elements = document.querySelectorAll('[data-typing]');

  elements.forEach((el, index) => {
    const effect = new TypingEffect(el, {
      speed: parseInt(el.dataset.typingSpeed) || 50,
      delay: index * 500, // Stagger effect
      cursor: el.dataset.typingCursor !== 'false'
    });

    effect.start();
  });
}

export default TypingEffect;
