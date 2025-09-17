// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-navigation');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  // Contact form handling (client-side validation + simulated submit)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '';

      if (!form.checkValidity()) {
        status.textContent = 'Please fill out all required fields correctly.';
        status.style.color = 'var(--accent)';
        form.reportValidity();
        return;
      }

      // Simulate submit
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send message';
        form.reset();
        status.textContent = 'Message sent — thank you!';
        status.style.color = 'green';
      }, 900);
    });
  }
});
