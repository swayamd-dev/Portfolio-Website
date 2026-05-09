/* ── SKILLS PAGE JS ── */

// Animate proficiency bars when they scroll into view
(function initProfBars() {
  const fills = document.querySelectorAll('.prof-bar-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target;
        const target = fill.getAttribute('data-width') || '0';
        // Small delay so CSS transition has time to apply
        requestAnimationFrame(() => {
          fill.style.width = target + '%';
        });
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => {
    fill.style.width = '0%';
    observer.observe(fill);
  });
})();
