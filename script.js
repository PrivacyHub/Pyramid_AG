
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Mobile navigation menu
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  toggle.setAttribute('aria-expanded', String(isOpen));

  toggle.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
});

// Close navigation after clicking a menu link
document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  });
});

// Automatically update copyright year
document.getElementById('year').textContent =
  new Date().getFullYear();
