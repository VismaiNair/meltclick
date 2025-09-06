/**
 * Wind Particles Animation
 * Usage: Just include this JS file after the CSS file
 * The animation will start automatically when the page loads
 */

export function addWind(intensity) {
  class WindAnimation {
    constructor(options = {}) {
      this.windIntensity = intensity;
      this.particleClass = options.particleClass || "wind-particle";
      this.animationName = options.animationName || "windParticleFloat";
      this.particles = [];
      this.isRunning = false;

      // Auto-start when DOM is ready
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => this.start());
      } else {
        this.start();
      }
    }

    createParticle() {
      const particle = document.createElement("div");
      particle.className = this.particleClass;

      // Random particle size
      const size = Math.random() * 6 + 2;
      particle.style.width = size + "px";
      particle.style.height = size + "px";

      // Start position
      particle.style.left = "-10px";
      particle.style.top = Math.random() * window.innerHeight + "px";

      // Animation duration
      const duration = 5000 + Math.random() * 3000;
      particle.style.animation = `${this.animationName} ${duration}ms linear`;

      // Add to DOM
      document.body.appendChild(particle);
      this.particles.push(particle);

      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
        this.particles = this.particles.filter((p) => p !== particle);
      }, duration);
    }

    generateParticles() {
      if (!this.isRunning) return;

      const particleRate = Math.floor(this.windIntensity / 10) + 1;
      for (let i = 0; i < particleRate; i++) {
        if (Math.random() < 0.3) {
          this.createParticle();
        }
      }

      requestAnimationFrame(() => this.generateParticles());
    }

    start() {
      if (this.isRunning) return;
      this.isRunning = true;
      this.generateParticles();
    }

    stop() {
      this.isRunning = false;

      // Clean up existing particles
      this.particles.forEach((particle) => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
      this.particles = [];
    }

    setIntensity(intensity) {
      this.windIntensity = Math.max(0, Math.min(100, intensity));
    }
  }

  // Auto-initialize with default settings
  const windAnimation = new WindAnimation();
}
