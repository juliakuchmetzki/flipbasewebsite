// Smooth scroll only for in-page anchor link clicks, not for wheel/trackpad scrolling
document.querySelectorAll('a[href*="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const url = new URL(link.href, window.location.href);
    if (url.pathname !== window.location.pathname || !url.hash) return;
    const target = document.querySelector(url.hash);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Floating pill nav: shrink + blur once the page has scrolled
const siteHeader = document.getElementById('site-header');

if (siteHeader) {
  const updateHeaderState = () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 24);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('is-open');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('is-open'));
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Platform bar animation trigger
const platformRows = document.querySelectorAll('.platform-row');

if ('IntersectionObserver' in window) {
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  platformRows.forEach((row) => barObserver.observe(row));
} else {
  platformRows.forEach((row) => row.classList.add('is-visible'));
}

// KPI count-up animation
function formatDE(value, decimals) {
  return value.toLocaleString('de-DE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function animateCount(el) {
  const target = parseFloat(el.dataset.countTo);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    el.textContent = formatDE(current, decimals) + suffix;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = formatDE(target, decimals) + suffix;
    }
  }
  requestAnimationFrame(tick);
}

const kpiGroup = document.querySelector('.dashboard-kpis');

if (kpiGroup) {
  if ('IntersectionObserver' in window) {
    const kpiObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-count-to]').forEach(animateCount);
            kpiObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    kpiObserver.observe(kpiGroup);
  } else {
    kpiGroup.querySelectorAll('[data-count-to]').forEach(animateCount);
  }
}
