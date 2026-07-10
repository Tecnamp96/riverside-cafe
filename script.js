/* ============================================
   RIVERSIDE CAFE - JAVASCRIPT
   Flip book menu (desktop) / accordion (mobile),
   mobile nav overlay, scroll effects
   ============================================ */

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Set footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Sticky nav shadow on scroll ---------- */
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  /* ---------- Mobile nav overlay ---------- */
  var navToggle = document.getElementById('navToggle');
  var navClose = document.getElementById('navClose');
  var mobileNav = document.getElementById('mobileNav');

  function setOverlay(open) {
    mobileNav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  navToggle.addEventListener('click', function () { setOverlay(true); });
  navClose.addEventListener('click', function () { setOverlay(false); });
  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setOverlay(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) setOverlay(false);
  });

  /* ---------- Menu: flip book (desktop) / accordion (mobile) ---------- */
  var mq = window.matchMedia('(max-width: 767px)');
  var leaves = Array.prototype.slice.call(document.querySelectorAll('.leaf'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.menu-dots .dot'));
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var cover = document.getElementById('coverBtn');
  var flipped = 0; // number of leaves turned; 0 = cover showing, 3 = drinks

  function renderBook() {
    var n = leaves.length;
    leaves.forEach(function (leaf, i) {
      leaf.classList.toggle('flipped', i < flipped);
      leaf.style.zIndex = (i < flipped) ? String(i) : String(n - i);
    });
    dots.forEach(function (dot, d) {
      dot.classList.toggle('active', d === flipped);
    });
    prevBtn.disabled = (flipped === 0);
    nextBtn.disabled = (flipped === leaves.length - 1);
  }

  function goTo(n) {
    if (mq.matches) return;
    flipped = Math.max(0, Math.min(leaves.length - 1, n));
    renderBook();
  }

  prevBtn.addEventListener('click', function () { goTo(flipped - 1); });
  nextBtn.addEventListener('click', function () { goTo(flipped + 1); });
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goTo(parseInt(dot.getAttribute('data-spread'), 10));
    });
  });

  // Clicking a page (outside its scrollable text) advances; the cover opens the book
  leaves.forEach(function (leaf, i) {
    var front = leaf.querySelector('.leaf-front');
    front.addEventListener('click', function (e) {
      if (mq.matches) return;
      if (e.target.closest('.page-scroll')) return; // let readers select text
      goTo(flipped >= leaves.length - 1 ? 0 : flipped + 1);
    });
  });
  cover.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goTo(flipped + 1);
    }
  });

  // Keyboard arrows flip pages — only while focus is inside the menu section
  document.addEventListener('keydown', function (e) {
    if (mq.matches) return;
    var menuSection = document.getElementById('menu');
    if (!menuSection.contains(document.activeElement)) return;
    if (e.key === 'ArrowRight') goTo(flipped + 1);
    if (e.key === 'ArrowLeft') goTo(flipped - 1);
  });

  /* Accordion (mobile) */
  var accHeaders = Array.prototype.slice.call(document.querySelectorAll('.acc-header'));
  var openPanel = 1; // breakfast open by default

  function renderAccordion() {
    accHeaders.forEach(function (header) {
      var panel = parseInt(header.getAttribute('data-panel'), 10);
      var leaf = header.closest('.leaf');
      var isOpen = (panel === openPanel);
      leaf.classList.toggle('open', isOpen);
      header.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      header.querySelector('.acc-icon').textContent = isOpen ? '−' : '+';
    });
  }

  accHeaders.forEach(function (header) {
    header.addEventListener('click', function () {
      var panel = parseInt(header.getAttribute('data-panel'), 10);
      openPanel = (openPanel === panel) ? 0 : panel;
      renderAccordion();
    });
  });

  function applyMode() {
    if (mq.matches) {
      renderAccordion();
    } else {
      renderBook();
    }
  }
  if (mq.addEventListener) mq.addEventListener('change', applyMode);
  else mq.addListener(applyMode);
  applyMode();
  renderAccordion();

  /* ---------- Scroll reveal (staggered within each section) ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window) {
    // Stagger siblings: each consecutive reveal in the same parent starts a touch later
    var groups = new Map();
    reveals.forEach(function (el) {
      var parent = el.parentElement;
      var idx = groups.get(parent) || 0;
      el.style.setProperty('--reveal-delay', (idx * 0.08) + 's');
      groups.set(parent, idx + 1);
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('revealed'); });
  }

});
