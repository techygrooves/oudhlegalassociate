(function () {
  // Bar Council of India disclaimer (shown once per browser session)
  var disclaimer = document.getElementById('disclaimer');
  var agreed = false;
  try { agreed = sessionStorage.getItem('ola-agreed') === '1'; } catch (e) {}
  if (!agreed) {
    disclaimer.classList.add('show');
    document.body.classList.add('locked');
  }
  document.getElementById('agree-btn').addEventListener('click', function () {
    try { sessionStorage.setItem('ola-agreed', '1'); } catch (e) {}
    disclaimer.classList.remove('show');
    document.body.classList.remove('locked');
  });

  // Header background on scroll
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav');
  function setNav(open) {
    nav.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setNav(false); });
  });

  // Reveal on scroll
  var items = document.querySelectorAll('.card, .court, .chamber, .about-photo, .about-text, .contact-info, .map-wrap, .why-item, .steps li, .post-card, .service');
  if ('IntersectionObserver' in window) {
    items.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
