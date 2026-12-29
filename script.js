// Temporary notices: anything with data-until="YYYY-MM-DD" disappears at the start of that day (New Orleans time)
document.querySelectorAll('[data-until]').forEach(el => {
  if (Date.now() >= Date.parse(el.dataset.until + 'T00:00:00-06:00')) el.remove();
});

// Homepage: tell the CSS how tall the pinned nav + member tracker are, so menu links don't land behind them
const tracker = document.getElementById('member-tracker');
if (tracker) {
  const setPinned = () => document.documentElement.style.setProperty('--pinned', `${64 + tracker.offsetHeight}px`);
  setPinned();
  new ResizeObserver(setPinned).observe(tracker);
}

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Animate chart bars on scroll (transparency page)
const bars = document.querySelectorAll('.chart-bar');
if (bars.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width;
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => {
    const target = bar.dataset.width;
    bar.style.width = '0%';
    observer.observe(bar);
  });
}
