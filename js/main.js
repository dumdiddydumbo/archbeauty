(function () {
  'use strict';
  var ZH = window.ARCH_ZH || {};
  var CFG = window.ARCH_CONFIG || {};
  var EN_MSG = {
    'm.sending': 'Sending…',
    'm.ok': 'Thank you. We have your request and will reply within [1 to 2 days] on the number you gave.',
    'm.err': 'Sorry, that did not send. Please try again, or message us on WhatsApp.',
    'm.cfg': 'The booking form is not connected yet. See "Set up the booking section" in the README.',
    'wa.hi': 'Hi, I would like to book a consultation.',
  };
  var lang = 'en';
  var html = document.documentElement;
  var mode = CFG.mode || (CFG.formEndpoint ? 'form' : 'whatsapp');

  function $(id) { return document.getElementById(id); }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  $('year').textContent = new Date().getFullYear();

  // ---- booking section depends on the mode set in js/config.js ----
  var form = $('booking'), status = $('form-status'), submit = $('f-submit');
  var wa = String(CFG.whatsapp || '').replace(/\D/g, '');
  var tel = String(CFG.phone || '').replace(/[^\d+]/g, '');
  if (tel && tel.charAt(0) === '0') tel = '+44' + tel.slice(1);

  if (mode === 'link' || mode === 'embed') {
    form.hidden = true;
    if (mode === 'link') { $('link-block').hidden = false; $('book-link').href = CFG.bookingUrl || '#'; }
    if (mode === 'embed' && CFG.bookingUrl) {
      var f = document.createElement('iframe');
      f.src = CFG.bookingUrl; f.title = 'Online booking'; f.loading = 'lazy'; f.className = 'embed';
      $('embed-block').appendChild(f); $('embed-block').hidden = false;
    }
  }
  if (mode === 'whatsapp') {
    var sb = $('f-submit'); sb.setAttribute('data-i18n', 'f.submit.wa'); sb.textContent = 'Send on WhatsApp';
    // The client starts the chat themselves, so no consent tick box is needed.
    var cb = $('f-consent'); cb.required = false; cb.closest('.consent').hidden = true;
  }
  if (tel) {
    $('call-link').hidden = false; $('call-link').href = 'tel:' + tel; $('call-num').textContent = CFG.phone;
    $('stick-call').href = 'tel:' + tel; if ($('top-call')) { $('top-call').hidden = false; $('top-call').href = 'tel:' + tel; $('top-num').textContent = CFG.phone; }
  } else { $('call-link').hidden = true; $('stick-call').hidden = true; }
  if (!wa) { $('wa-link').hidden = true; $('stick-wa').hidden = true; }
  if (wa || tel) { $('stick-bar').hidden = false; document.body.classList.add('has-stick'); }

  // ---- remember the English text that is already on the page ----
  each('[data-i18n]', function (el) { el._en = el.textContent; });
  each('[data-i18n-aria]', function (el) { el._en = el.getAttribute('aria-label'); });
  each('[data-i18n-ph]', function (el) { el._en = el.getAttribute('placeholder'); });
  each('[data-i18n-content]', function (el) { el._en = el.getAttribute('content'); });

  function t(key) { return lang === 'zh' && ZH[key] ? ZH[key] : (EN_MSG[key] || ''); }

  function refreshLinks() {
    if (!wa) return;
    var href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(t('wa.hi'));
    $('wa-link').href = href; $('stick-wa').href = href;
  }

  function setLang(next) {
    lang = next === 'zh' ? 'zh' : 'en';
    html.lang = lang === 'zh' ? 'zh-HK' : 'en-GB';
    each('[data-i18n]', function (el) {
      var z = ZH[el.getAttribute('data-i18n')];
      el.textContent = lang === 'zh' && z ? z : el._en;
    });
    each('[data-i18n-aria]', function (el) {
      var z = ZH[el.getAttribute('data-i18n-aria')];
      el.setAttribute('aria-label', lang === 'zh' && z ? z : el._en);
    });
    each('[data-i18n-ph]', function (el) {
      var z = ZH[el.getAttribute('data-i18n-ph')];
      el.setAttribute('placeholder', lang === 'zh' && z ? z : el._en);
    });
    each('[data-i18n-content]', function (el) {
      var z = ZH[el.getAttribute('data-i18n-content')];
      el.setAttribute('content', lang === 'zh' && z ? z : el._en);
    });
    var title = document.querySelector('title');
    if (title) document.title = lang === 'zh' && ZH['meta.title'] ? ZH['meta.title'] : title._en;
    var btn = $('lang-btn');
    btn.textContent = lang === 'zh' ? 'EN' : '中文';
    btn.setAttribute('lang', lang === 'zh' ? 'en' : 'zh-HK');
    btn.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切換至中文');
    $('f-lang').value = lang;
    refreshLinks();
    try { localStorage.setItem('arch-lang', lang); } catch (e) { /* private mode */ }
  }

  $('lang-btn').addEventListener('click', function () { setLang(lang === 'zh' ? 'en' : 'zh'); });
  refreshLinks();

  var wanted = new URLSearchParams(location.search).get('lang');
  if (!wanted) { try { wanted = localStorage.getItem('arch-lang'); } catch (e) { wanted = null; } }
  if (wanted === 'zh') setLang('zh');

  // ---- enquiry form ----
  function say(msg, kind) { status.textContent = msg; status.className = kind || ''; }

  function waLink(data) {
    var lines = [t('wa.hi') || EN_MSG['wa.hi'], '', data.get('name') + ' · ' + data.get('phone'), data.get('treatment'), data.get('when') || '', data.get('notes') || ''];
    return 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.filter(function (l, i) { return l || i === 1; }).join('\n'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (data.get('website')) { say(t('m.ok'), 'ok'); form.reset(); return; } // spam trap: pretend it worked
    if (mode === 'whatsapp' || !CFG.formEndpoint) {
      if (wa) { window.open(waLink(data), '_blank', 'noopener'); return; }
      say(t('m.cfg'), 'err'); return;
    }
    submit.disabled = true;
    say(t('m.sending'));
    fetch(CFG.formEndpoint, { method: 'POST', body: new URLSearchParams(data), mode: 'no-cors' })
      .then(function () { say(t('m.ok'), 'ok'); form.reset(); $('f-lang').value = lang; })
      .catch(function () { say(t('m.err'), 'err'); })
      .then(function () { submit.disabled = false; });
  });

  // ---- photos: drop files into images/ with these names and they appear, no code needed ----
  function usePhoto(src, done) { var im = new Image(); im.onload = function () { done(im); }; im.src = src; }
  function fill(el, src, alt, cls) {
    usePhoto(src, function (im) { im.alt = alt || ''; im.loading = 'lazy'; if (cls) im.className = cls; el.textContent = ''; el.appendChild(im); el.classList.add('has-photo'); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.svc-photo'), function (el) { fill(el, 'images/wedding.jpg', 'Wedding makeup by Arch Beauty'); });
  Array.prototype.forEach.call(document.querySelectorAll('.treat-art'), function (el, i) { fill(el, 'images/treatment-' + (i + 1) + '.jpg', el.querySelector('svg') ? el.querySelector('svg').getAttribute('aria-label') : ''); });
})();

// gentle fade-in for the About box and each service as they scroll into view
(function () {
  var items = document.querySelectorAll('.about-card, .svc-wedding, .treat');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!items.length || reduce || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('reveal-on');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  Array.prototype.forEach.call(items, function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = ((i % 3) * 90) + 'ms';
    io.observe(el);
  });
  // safety: never leave anything hidden
  setTimeout(function () { Array.prototype.forEach.call(items, function (el) { el.classList.add('in'); }); }, 6000);
})();
