/* ============================================
   RIVERSIDE CAFE - JAVASCRIPT
   Flip menu, mobile nav, scroll effects
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Set footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Sticky nav shadow on scroll ---------- */
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  /* ---------- Mobile menu toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- FLIP MENU LOGIC ---------- */
  // Pages in order. The cover is index 0, then the three content pages.
  var pages = [
    document.getElementById('page-cover'),
    document.getElementById('page-1'),
    document.getElementById('page-2'),
    document.getElementById('page-3')
  ];
  // The "spreads" the visitor can land on: 0 = cover showing, 1 = breakfast, 2 = lunch, 3 = drinks
  var totalSpreads = 4;
  var current = 0; // start on the cover

  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var dotsWrap = document.getElementById('menuDots');

  // Build the page indicator dots (one per content page: breakfast, lunch, drinks)
  var dotLabels = ['Breakfast', 'Lunch', 'Drinks'];
  var dots = [];
  for (var i = 0; i < dotLabels.length; i++) {
    var dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', dotLabels[i]);
    (function (targetSpread) {
      dot.addEventListener('click', function () { goTo(targetSpread); });
    })(i + 1);
    dotsWrap.appendChild(dot);
    dots.push(dot);
  }

  function render() {
    // A page is flipped (turned to the left) if its index is less than current
    for (var i = 0; i < pages.length; i++) {
      if (i < current) {
        pages[i].classList.add('flipped');
      } else {
        pages[i].classList.remove('flipped');
      }
    }
    // Update dots: active dot matches the current content page
    for (var d = 0; d < dots.length; d++) {
      if (d === current - 1) {
        dots[d].classList.add('active');
      } else {
        dots[d].classList.remove('active');
      }
    }
    // Update arrow states
    prevBtn.disabled = (current === 0);
    nextBtn.disabled = (current === totalSpreads - 1);
  }

  function goTo(spread) {
    if (spread < 0) spread = 0;
    if (spread > totalSpreads - 1) spread = totalSpreads - 1;
    current = spread;
    render();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // The cover acts as a button (role="button" tabindex="0" in the HTML):
  // open on click, Enter, or Space
  var cover = document.getElementById('page-cover');
  cover.addEventListener('click', function () {
    if (current === 0) next();
  });
  cover.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (current === 0) next();
    }
  });

  // Keyboard arrows flip pages — but only while focus is inside the menu,
  // so arrow-key page scrolling elsewhere is left alone
  document.addEventListener('keydown', function (e) {
    var menuSection = document.getElementById('menu');
    if (!menuSection.contains(document.activeElement)) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  render();

  /* ---------- Fade-up on scroll ---------- */
  var faders = document.querySelectorAll('.review-card, .gallery-item, .stat, .find-row');
  if ('IntersectionObserver' in window) {
    faders.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    faders.forEach(function (el) { observer.observe(el); });
  }

});
