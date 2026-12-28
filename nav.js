/* ざつね屋 グローバルナビゲーション制御 */
(function () {
  'use strict';

  /* ── ハンバーガーメニュー ── */
  var hamburger = document.getElementById('nav-hamburger');
  var siteNav   = document.getElementById('site-nav');

  if (hamburger && siteNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!isOpen));
      hamburger.classList.toggle('is-open', !isOpen);
      siteNav.classList.toggle('is-open', !isOpen);
    });
  }

  /* ── ドロップダウンメニュー ── */
  document.querySelectorAll('.site-nav__dropdown-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';

      /* 他のドロップダウンをすべて閉じる */
      document.querySelectorAll('.site-nav__item--dropdown.is-open').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.site-nav__dropdown-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        var parent = trigger.closest('.site-nav__item--dropdown');
        if (parent) parent.classList.add('is-open');
      }
    });
  });

  /* ナビ外クリックでメニュー・ドロップダウンを閉じる */
  document.addEventListener('click', function (e) {
    /* ハンバーガーメニューを閉じる */
    if (hamburger && siteNav && siteNav.classList.contains('is-open') &&
        !siteNav.contains(e.target) && !hamburger.contains(e.target)) {
      siteNav.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    /* ドロップダウンを閉じる */
    if (!e.target.closest('.site-nav__item--dropdown')) {
      document.querySelectorAll('.site-nav__item--dropdown.is-open').forEach(function (el) {
        el.classList.remove('is-open');
        el.querySelector('.site-nav__dropdown-trigger').setAttribute('aria-expanded', 'false');
      });
    }
  });

  /* ── アクティブなナビリンクのハイライト ── */
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav__link[href]').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href.startsWith('http')) return; /* 絶対URLはスキップ */
    var file = href.split('#')[0].split('/').pop();
    if (file && file === here) {
      a.classList.add('is-active');
    }
  });
})();

/* ── FAQ アコーディオン ── */
(function () {
  'use strict';
  var faqButtons = document.querySelectorAll('.faq-question__btn');
  if (!faqButtons.length) return;

  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));

      var answer = document.getElementById(btn.getAttribute('aria-controls'));
      if (answer) {
        answer.hidden = isOpen; /* 開く場合は hidden を外す（false）、閉じる場合は付与（true） */
      }
    });
  });
})();

/* ── フェードインアニメーション（Intersection Observer） ── */
(function () {
  var els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(function (el) { io.observe(el); });
})();

/* ── スマホ固定バー：お問い合わせの区画が画面に入っている間は隠す ── */
(function () {
  'use strict';
  var bar = document.querySelector('.mobile-cta-bar');
  /* トップは #contact、下層ページは .cv-section がお問い合わせの区画 */
  var targets = document.querySelectorAll('#contact, .cv-section');
  if (!bar || !targets.length || !window.IntersectionObserver) return;
  var visible = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) visible.add(e.target);
      else visible.delete(e.target);
    });
    bar.classList.toggle('is-hidden', visible.size > 0);
  });
  targets.forEach(function (el) { io.observe(el); });
})();
