/* ══════════════════════════════════════
   JONATHAN PARKER — main.js
   ══════════════════════════════════════ */

/* ─── Dark Mode Toggle ─────────────────────────────── */
(function () {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;

  // Respect system preference on first load
  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);
  updateToggleIcon(theme);

  if (toggle) {
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      updateToggleIcon(theme);
    });
  }

  function updateToggleIcon(t) {
    if (!toggle) return;
    toggle.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' mode');
    toggle.innerHTML = t === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
})();

/* ─── Nav Scroll Behavior ─────────────────────────── */
(function () {
  const nav = document.querySelector('.nav');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 40) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
})();

/* ─── Scroll Fade-In (IntersectionObserver) ─────────── */
(function () {
  const items = document.querySelectorAll('.fade-in');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
})();

/* ─── Stats Counter Animation ─────────────────────── */
(function () {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const formatNumber = (n, prefix, suffix) => {
    let formatted;
    if (n >= 1_000_000) {
      formatted = '$' + (n / 1_000_000).toFixed(0) + 'M+';
    } else if (suffix === 'K+') {
      formatted = '$' + Math.round(n / 1000) + 'K+';
    } else if (n >= 1000 && !suffix) {
      formatted = '$' + n.toLocaleString();
    } else {
      formatted = (prefix || '') + n.toLocaleString() + (suffix || '');
    }
    return formatted;
  };

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      // Custom display logic per stat
      if (el.dataset.suffix === 'K+') {
        el.textContent = '$' + Math.round((current / 1000)) + 'K+';
      } else if (target === 100000) {
        el.textContent = '$' + current.toLocaleString();
      } else if (target === 2027) {
        el.textContent = current < 2020 ? current : current;
      } else {
        el.textContent = (prefix || '') + current.toLocaleString() + (suffix || '');
      }

      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
})();

/* ─── Mobile Nav (hamburger) ─────────────────────── */
(function () {
  // Inject a minimal mobile menu toggle
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const hamburger = document.createElement('button');
  hamburger.className = 'nav-hamburger';
  hamburger.setAttribute('aria-label', 'Open menu');
  hamburger.innerHTML = `
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8">
      <line x1="3" y1="6" x2="19" y2="6"/>
      <line x1="3" y1="11" x2="19" y2="11"/>
      <line x1="3" y1="16" x2="19" y2="16"/>
    </svg>`;

  const navRight = nav.querySelector('.nav-right');
  navRight.prepend(hamburger);

  // Create mobile drawer
  const drawer = document.createElement('div');
  drawer.className = 'nav-drawer';
  drawer.innerHTML = `
    <nav class="nav-drawer-links" aria-label="Mobile navigation">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#music">Music</a>
      <a href="#investing">Investing</a>
      <a href="#contact">Contact</a>
    </nav>`;
  document.body.appendChild(drawer);

  let open = false;

  hamburger.addEventListener('click', () => {
    open = !open;
    drawer.classList.toggle('open', open);
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    hamburger.innerHTML = open
      ? `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="4" y1="4" x2="18" y2="18"/><line x1="18" y1="4" x2="4" y2="18"/></svg>`
      : `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="19" y2="6"/><line x1="3" y1="11" x2="19" y2="11"/><line x1="3" y1="16" x2="19" y2="16"/></svg>`;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      open = false;
      drawer.classList.remove('open');
      hamburger.innerHTML = `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="19" y2="6"/><line x1="3" y1="11" x2="19" y2="11"/><line x1="3" y1="16" x2="19" y2="16"/></svg>`;
    });
  });

  // Inject drawer styles
  const style = document.createElement('style');
  style.textContent = `
    .nav-hamburger {
      display: none;
      color: var(--color-text);
      padding: var(--space-1);
      transition: color var(--transition-interactive);
    }
    .nav-hamburger:hover { color: var(--color-gold); }
    .nav-drawer {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: var(--color-bg);
      z-index: 90;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s var(--ease-out);
    }
    .nav-drawer.open {
      opacity: 1;
      pointer-events: all;
    }
    .nav-drawer-links {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-8);
    }
    .nav-drawer-links a {
      font-family: var(--font-display);
      font-size: var(--text-2xl);
      font-weight: 700;
      color: var(--color-text);
      letter-spacing: -0.01em;
      transition: color var(--transition-interactive);
    }
    .nav-drawer-links a:hover { color: var(--color-gold); }
    @media (max-width: 900px) {
      .nav-hamburger { display: flex; }
    }
  `;
  document.head.appendChild(style);
})();
