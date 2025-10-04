// Smooth scroll for internal links
(function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu after navigating
      menu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// Sticky header style on scroll
(function initStickyHeader() {
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (window.scrollY > 4) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Reveal on scroll using IntersectionObserver
(function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
})();

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('site-menu');
if (navToggle && menu) {
  navToggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Theme toggle with localStorage preference and system sync
(function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');

  const getSystemTheme = () => window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  const saved = localStorage.getItem('theme');
  const initial = saved || getSystemTheme();
  root.setAttribute('data-theme', initial);

  // keep meta theme-color in sync for mobile chrome UI
  const metaThemeLight = document.querySelector('meta[name="theme-color"][media*="light"]');
  const metaThemeDark = document.querySelector('meta[name="theme-color"][media*="dark"]');
  const syncMeta = () => {
    const theme = root.getAttribute('data-theme');
    if (theme === 'dark') {
      metaThemeDark?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
    } else {
      metaThemeLight?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
    }
  };
  syncMeta();

  // respond to system changes if user hasn't manually set a theme
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = (e) => {
    if (!localStorage.getItem('theme')) {
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      syncMeta();
    }
  };
  media.addEventListener?.('change', onSystemChange);

  if (btn) {
    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      syncMeta();
    });
  }
})();

// Contact form: open mailto with prefilled subject/body
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = /** @type {HTMLInputElement} */ (document.getElementById('name')).value.trim();
    const email = /** @type {HTMLInputElement} */ (document.getElementById('email')).value.trim();
    const message = /** @type {HTMLTextAreaElement} */ (document.getElementById('message')).value.trim();

    const to = 'your-email@example.com'; // TODO: replace with your email
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
})();
