document.addEventListener('DOMContentLoaded', () => {
  // year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isVisible = siteNav.style.display === 'block';
      siteNav.style.display = isVisible ? '' : 'block';
    });
  }

  // contact form handling (supports Netlify or Formspree fallback)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';

      const data = new FormData(form);

      // If Netlify form, allow default HTML POST behavior by not intercepting
      if (form.hasAttribute('data-netlify')) {
        // Use fetch to POST to the current URL so Netlify picks it up when hosted
        try {
          const res = await fetch('/', { method: 'POST', body: data });
          if (res.ok) {
            status.textContent = 'Message sent — thank you!';
            form.reset();
          } else {
            status.textContent = 'Submission failed. Please try again.';
          }
        } catch (err) {
          status.textContent = 'Submission failed. Please try again.';
        }
        return;
      }

      // Fallback: attempt Formspree using action attribute if provided
      const action = form.getAttribute('action');
      if (action) {
        try {
          const res = await fetch(action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
          if (res.ok) {
            status.textContent = 'Message sent — thank you!';
            form.reset();
          } else {
            status.textContent = 'Submission failed. Please try again.';
          }
        } catch (err) {
          status.textContent = 'Submission failed. Please try again.';
        }
        return;
      }

      // Final fallback: open mail client using mailto
      const name = encodeURIComponent(data.get('name') || '');
      const email = encodeURIComponent(data.get('email') || '');
      const message = encodeURIComponent(data.get('message') || '');
      const mailto = `mailto:${email}?subject=Portfolio%20message%20from%20${name}&body=${message}`;
      window.location.href = mailto;
    });
  }
});
