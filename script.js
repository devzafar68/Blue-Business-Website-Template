/* ============================================
   BizTemplate - Standalone JavaScript
   ============================================ */

// --- Mobile Menu Toggle ---
document.addEventListener('DOMContentLoaded', function () {
  const toggleBtn = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('icon-menu');
  const closeIcon = document.getElementById('icon-close');

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('active');
      openIcon.style.display = isOpen ? 'none' : 'block';
      closeIcon.style.display = isOpen ? 'block' : 'none';
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('active');
        openIcon.style.display = 'block';
        closeIcon.style.display = 'none';
      });
    });
  }

  // --- Contact Form (prevent default) ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you soon.');
      contactForm.reset();
    });
  }

  // --- Footer year ---
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
