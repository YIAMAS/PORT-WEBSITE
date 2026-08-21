/* ---------------------------------------------------------
   YIAMAS — site behaviour
   --------------------------------------------------------- */

/* 1. MARQUEES ------------------------------------------------
   Each marquee has one group of items in the HTML. We clone it
   until the track is at least twice the screen width, so the
   loop never shows a gap on a wide monitor. Speed is derived
   from the content width, so short and long strips move at the
   same visual pace.                                          */
document.querySelectorAll('[data-marquee]').forEach(function (marquee) {
  var track = marquee.querySelector('.marquee-track');
  var group = marquee.querySelector('.marquee-group');
  if (!track || !group) return;

  function build() {
    // strip previous clones
    track.querySelectorAll('.marquee-group').forEach(function (g, i) {
      if (i > 0) g.remove();
    });

    var groupWidth = group.getBoundingClientRect().width;
    if (!groupWidth) return;

    var needed = Math.ceil((window.innerWidth * 2) / groupWidth) + 1;
    for (var i = 0; i < needed; i++) {
      var clone = group.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }

    // ~90px per second feels right against the design's pace
    var seconds = groupWidth / 90;
    track.querySelectorAll('.marquee-group').forEach(function (g) {
      g.style.animationDuration = seconds + 's';
    });
  }

  build();

  // images inside the client strip settle after load
  marquee.querySelectorAll('img').forEach(function (img) {
    if (!img.complete) img.addEventListener('load', build, { once: true });
  });

  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(build, 200);
  });
});

/* 2. CURRENT SECTION -----------------------------------------
   Underlines the nav item for whichever section is on screen,
   matching the pink bar in the PSD.                          */
var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
var sections = navLinks
  .map(function (a) { return document.querySelector(a.getAttribute('href')); })
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (a) {
        a.classList.toggle('is-current', a.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(function (s) { spy.observe(s); });
}

/* 3. MOBILE MENU --------------------------------------------- */
var toggle = document.querySelector('.menu-toggle');
var mobileNav = document.querySelector('.mobile-nav');

if (toggle && mobileNav) {
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    mobileNav.classList.toggle('is-open', !open);
  });

  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      mobileNav.classList.remove('is-open');
    });
  });
}

/* 4. SMOOTH SCROLL ------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var id = a.getAttribute('href');
    if (id === '#') return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
});

/* 6. HEADER ON SCROLL -----------------------------------------
   Once the page has moved past a few pixels the bar tightens up
   and turns semi-transparent, so it takes less off the content. */
var header = document.querySelector('.site-header');

if (header) {
  var ticking = false;
  function syncHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(syncHeader); ticking = true; }
  }, { passive: true });
  syncHeader();
}
