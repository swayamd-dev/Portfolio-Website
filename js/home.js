/* ── HOME PAGE JS ── */

// Show the hero text straight away (it's already on screen)
document.querySelectorAll('#hero .fade-in').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 80 + i * 130);
});

// Background particles. The settings live here rather than in a separate .json file,
// so the effect also works when you open index.html straight from your computer.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.particlesJS && !reduceMotion) {
  particlesJS('particles-js', {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: '#ffffff' },
      shape: { type: 'circle' },
      opacity: { value: 0.35 },
      size: { value: 2.5, random: true },
      line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.2, width: 1 },
      move: { enable: true, speed: 1.5, out_mode: 'out' }
    },
    interactivity: { events: { onhover: { enable: false }, onclick: { enable: false }, resize: true } },
    retina_detect: true
  });
}