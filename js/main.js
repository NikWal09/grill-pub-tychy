/* ══════════════════════════════════════
   Grill Pub Tychy — Main JavaScript
   ══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });


  /* ── Mobile menu toggle ── */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });


  /* ── Scroll reveal animation ── */
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));


  /* ── Highlight today in hours table ── */
  const days = [
    'Niedziela', 'Poniedziałek', 'Wtorek', 'Środa',
    'Czwartek', 'Piątek', 'Sobota'
  ];
  const today = days[new Date().getDay()];

  document.querySelectorAll('.hours-row').forEach(row => {
    row.classList.remove('today');
    const dayEl = row.querySelector('.day');

    if (dayEl && dayEl.textContent.includes(today)) {
      row.classList.add('today');
      dayEl.innerHTML = `🔥 ${today} (dziś)`;
    }
  });

});