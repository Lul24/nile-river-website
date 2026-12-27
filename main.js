/* Nile River Incorporation — shared site script */
(function () {
  'use strict';

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---------- Hero slideshow ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dots button'));
  if (slides.length > 1) {
    var current = 0;
    var timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === current); });
      dots.forEach(function (d, n) {
        d.classList.toggle('is-active', n === current);
        d.setAttribute('aria-current', n === current ? 'true' : 'false');
      });
    }
    function start() {
      if (reduce) return;
      stop();
      timer = window.setInterval(function () { show(current + 1); }, 6000);
    }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }

    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { show(n); start(); });
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { start(); }
    });
    show(0);
    start();
  }

  /* ---------- Language switcher (UI labels) ---------- */
  var STRINGS = {
    en: { home: 'Home', about: 'About Us', mission: 'Our Mission & Vision', fisheries: 'Fisheries', agriculture: 'Agricultural Development', livestock: 'Livestock Development', sustainability: 'Sustainability', community: 'Community Impact', investment: 'Investment & Partnerships', products: 'Our Products', careers: 'Careers', contact: 'Contact Us', partner: 'Partner With Us' },
    am: { home: 'መነሻ', about: 'ስለ እኛ', mission: 'ተልዕኮና ራዕያችን', fisheries: 'ዓሣ ማጥመድ', agriculture: 'የግብርና ልማት', livestock: 'የእንስሳት ልማት', sustainability: 'ዘላቂነት', community: 'የማህበረሰብ ተጽዕኖ', investment: 'ኢንቨስትመንትና አጋርነት', products: 'ምርቶቻችን', careers: 'የሥራ ዕድሎች', contact: 'አግኙን', partner: 'አብረን እንሥራ' },
    nus: { home: 'Waŋ', about: 'Kɛnɛ ɣän', mission: 'Miɛt kɛnɛ ŋic', fisheries: 'Rɛc', agriculture: 'Kɛm', livestock: 'Lɛ̈i', sustainability: 'Kɛm ɣän', community: 'Kɛnɛ mɛ̈c', investment: 'Wɛ̈t ɣän', products: 'Kɛm kɛnɛ', careers: 'Tɔ̈u', contact: 'Kɛnɛ', partner: 'Kɛnɛ ɣän' }
  };
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang-switch button'));
  function applyLang(code) {
    var dict = STRINGS[code] || STRINGS.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.documentElement.setAttribute('lang', code === 'am' ? 'am' : code === 'nus' ? 'nus' : 'en');
    langButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === code ? 'true' : 'false');
    });
    try { localStorage.setItem('nri-lang', code); } catch (e) {}
  }
  if (langButtons.length) {
    langButtons.forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
    var saved = null;
    try { saved = localStorage.getItem('nri-lang'); } catch (e) {}
    if (saved && STRINGS[saved]) applyLang(saved);
  }

  /* ---------- Forms: client-side validation + confirmation ---------- */
  var forms = Array.prototype.slice.call(document.querySelectorAll('form[data-validate]'));
  forms.forEach(function (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        var err = field.parentElement.querySelector('.field-error');
        var valid = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
        if (valid && field.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        if (valid && field.type === 'file') valid = field.files && field.files.length > 0;
        if (valid && field.type === 'file' && field.files.length) {
          var f = field.files[0];
          var allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
          if (allowed.indexOf(f.type) === -1) valid = false;
          if (f.size > 5 * 1024 * 1024) valid = false;
        }
        if (err) err.classList.toggle('is-visible', !valid);
        if (!valid) ok = false;
      });
      if (!status) return;
      status.classList.add('is-visible');
      if (ok) {
        status.className = 'form-status is-visible ok';
        status.textContent = 'Thank you — your submission has been validated. This site is a static build, so nothing has been sent yet: connect the form to your email or form service to receive it.';
        form.reset();
      } else {
        status.className = 'form-status is-visible err';
        status.textContent = 'Please complete the highlighted fields before submitting.';
      }
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
