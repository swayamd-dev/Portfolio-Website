/* ── SHARED PORTFOLIO JS ── */

// Custom cursor
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  // Hidden until the mouse first moves, so it doesn't sit in the top-left corner
  dot.style.opacity = ring.style.opacity = '0';

  document.addEventListener('mousemove', e => {
    if (dot.style.opacity === '0') {
      dot.style.opacity = ring.style.opacity = '1';
      rx = e.clientX; ry = e.clientY;
    }
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '48px';
      ring.style.height = '48px';
      ring.style.borderColor = 'rgba(59,130,246,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '30px';
      ring.style.height = '30px';
      ring.style.borderColor = 'rgba(59,130,246,0.4)';
    });
  });
})();

// Scroll fade-in observer
(function initFadeIn() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Immediately reveal elements already in view
  document.querySelectorAll('.fade-in').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('visible');
    }
  });
})();

// Active nav link highlighting
(function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkPage = href.split('/').pop();
    if (linkPage === path) {
      link.classList.add('active');
    }
  });
})();