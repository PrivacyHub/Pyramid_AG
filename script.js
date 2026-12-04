
// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.setAttribute('aria-expanded', 'false');

  menuButton.addEventListener('click', () => {
    const opened = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.setAttribute(
      'aria-label',
      opened ? 'Close menu' : 'Open menu'
    );
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Automatic copyright year
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Contact form: open WhatsApp with the inquiry
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone || !message) {
      alert('Please complete all required fields.');
      return;
    }

    const whatsappMessage =
      `Hello PYRAMID AG,\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Inquiry: ${subject}\n` +
      `Message: ${message}`;

    const whatsappURL =
      'https://wa.me/923399910111?text=' +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, '_blank', 'noopener');
  });
}
