/* ============================================================
   НЭПЦ — поведение страницы
   - шапка: фон и тень при прокрутке, смена цвета текста
   - мобильное меню: бургер, Esc, закрытие по клику на пункт
   - подсветка активного пункта меню
   - мягкое появление блоков
   ============================================================ */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));

  /* ---------- шапка ---------- */
  function menuIsOpen() {
    return nav && nav.classList.contains('is-open');
  }

  function updateHeader() {
    var solid = window.scrollY > 12 || menuIsOpen();
    header.classList.toggle('is-scrolled', solid);
  }

  /* ---------- мобильное меню ---------- */
  function setMenu(open) {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    document.body.classList.toggle('menu-open', open);
    updateHeader();
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(!menuIsOpen());
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (menuIsOpen()) setMenu(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuIsOpen()) {
      setMenu(false);
      burger.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (!menuIsOpen()) return;
    if (nav.contains(e.target) || burger.contains(e.target)) return;
    setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080 && menuIsOpen()) setMenu(false);
  });

  /* ---------- шапка при прокрутке ---------- */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateHeader();
      ticking = false;
    });
  }, { passive: true });

  updateHeader();

  /* ---------- активный пункт меню ---------- */
  var map = {
    hero: '#hero',
    about: '#about',
    directions: '#services',
    services: '#services',
    advantages: '#advantages',
    team: '#team',
    process: '#process',
    results: '#process',
    contacts: '#contacts'
  };

  function setActive(id) {
    var href = map[id];
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === href);
    });
  }

  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    document.querySelectorAll('main section[id]').forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- появление блоков ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
        var index = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(index * 60, 240) + 'ms';
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- год в подвале ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
