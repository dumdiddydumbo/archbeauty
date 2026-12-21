(function () {
  'use strict';
  var ZH = window.ARCH_ZH || {};
  var CFG = window.ARCH_CONFIG || {};
  var EN_MSG = {
    'm.sending': 'Sending…',
    'm.ok': 'Thank you. We have your request and will reply within [1 to 2 days] on the number you gave.',
    'm.err': 'Sorry, that did not send. Please try again, or message us on WhatsApp.',
    'm.cfg': 'The booking form is not connected yet. See "Connect the booking form" in the README.',
    'wa.hi': 'Hi, I would like to book a consultation.',
  };
  var lang = 'en';
  var html = document.documentElement;

  document.getElementById('year').textContent = new Date().getFullYear();

  // ---- remember the English text that is already on the page ----
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  each('[data-i18n]', function (el) { el._en = el.textContent; });
  each('[data-i18n-aria]', function (el) { el._en = el.getAttribute('aria-label'); });
  each('[data-i18n-ph]', function (el) { el._en = el.getAttribute('placeholder'); });
  each('[data-i18n-content]', function (el) { el._en = el.getAttribute('content'); });

  function t(key) { return lang === 'zh' && ZH[key] ? ZH[key] : (EN_MSG[key] || ''); }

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
    var btn = document.getElementById('lang-btn');
    btn.textContent = lang === 'zh' ? 'EN' : '中文';
    btn.setAttribute('lang', lang === 'zh' ? 'en' : 'zh-HK');
    btn.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切換至中文');
    document.getElementById('f-lang').value = lang;
    try { localStorage.setItem('arch-lang', lang); } catch (e) { /* private mode */ }
  }

  document.getElementById('lang-btn').addEventListener('click', function () { setLang(lang === 'zh' ? 'en' : 'zh'); });

  var wanted = new URLSearchParams(location.search).get('lang');
  if (!wanted) { try { wanted = localStorage.getItem('arch-lang'); } catch (e) { wanted = null; } }
  if (wanted === 'zh') setLang('zh');

  // ---- booking form ----
  var form = document.getElementById('booking');
  var status = document.getElementById('form-status');
  var submit = document.getElementById('f-submit');

  function say(msg, kind) { status.textContent = msg; status.className = kind || ''; }

  function waLink(data) {
    var lines = [t('wa.hi') || EN_MSG['wa.hi'], '', data.get('name') + ' · ' + data.get('phone'), data.get('treatment'), data.get('when') || '', data.get('notes') || ''];
    return 'https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(lines.filter(function (l, i) { return l || i === 1; }).join('\n'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (data.get('website')) { say(t('m.ok'), 'ok'); form.reset(); return; } // spam trap: pretend it worked
    if (!CFG.formEndpoint) {
      if (CFG.whatsapp) { window.open(waLink(data), '_blank', 'noopener'); return; }
      say(t('m.cfg'), 'err'); return;
    }
    submit.disabled = true;
    say(t('m.sending'));
    fetch(CFG.formEndpoint, { method: 'POST', body: new URLSearchParams(data), mode: 'no-cors' })
      .then(function () { say(t('m.ok'), 'ok'); form.reset(); document.getElementById('f-lang').value = lang; })
      .catch(function () { say(t('m.err'), 'err'); })
      .then(function () { submit.disabled = false; });
  });
})();
