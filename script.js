console.log("Script loaded successfully!");

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = navLinks.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      menuToggle.classList.toggle('is-open', isActive);
      console.log('Menu active:', isActive);
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.classList.remove('is-open');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.classList.remove('is-open');
      }
    });
  } else {
    console.warn('Menu elements missing: check #menuToggle and #navLinks in HTML');
  }

  // 3. Back to Top
  const footerBackTop = document.getElementById('footerBackTop');
  const floatingBackTop = document.getElementById('floatingBackTop');

  const scrollToTop = (e) => {
    if (e) e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (footerBackTop) footerBackTop.addEventListener('click', scrollToTop);
  if (floatingBackTop) floatingBackTop.addEventListener('click', scrollToTop);

  window.addEventListener('scroll', () => {
    if (floatingBackTop) {
      if (window.scrollY > 300) {
        floatingBackTop.classList.add('show');
      } else {
        floatingBackTop.classList.remove('show');
      }
    }
  });
});