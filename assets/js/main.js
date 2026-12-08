/* Ybdd site — nav, reveals, scroll highlights, unwired booking form. */
(function () {
  document.documentElement.classList.remove('no-js');

  /* Mobile nav */
  var burger = document.querySelector('.burger');
  var navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
      });
    });
  }

  /* GSAP scroll reveals */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
    var heroTitle = document.querySelector('.hero h1');
    if (heroTitle) gsap.from(heroTitle, { y: 40, opacity: 0, duration: 1, ease: 'power3.out' });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.style.opacity = 1; el.style.transform = 'none';
    });
  }

  /* Highlight the track card most in view as the visitor scrolls */
  var cards = document.querySelectorAll('.track-card');
  if ('IntersectionObserver' in window && cards.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          cards.forEach(function (c) { c.classList.remove('now-playing'); });
          entry.target.classList.add('now-playing');
        }
      });
    }, { threshold: [0.4, 0.6] });
    cards.forEach(function (c) { io.observe(c); });
  }

  /* Booking form is UNWIRED — no booking email on file. Never pretend it sent. */
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = document.getElementById('form-success');
      if (ok) ok.classList.add('show');
      form.querySelector('button[type="submit"]').textContent = 'Details ready — message him below';
    });
  }
})();
