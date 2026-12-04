(function () {
  'use strict';
  var S = window.SITE || {};
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  function setLang(l) {
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', l); } catch (e) {}
    var v = document.getElementById('promo');
    if (v) v.setAttribute('aria-label', l === 'ar' ? 'فيديو تعريفي عن IEEE' : 'IEEE intro video');
  }
  document.getElementById('langBtn').addEventListener('click', function () {
    setLang(root.lang === 'ar' ? 'en' : 'ar');
  });

  /* ---------- links from site.config.js ---------- */
  function bind(key, url) {
    document.querySelectorAll('[data-link="' + key + '"]').forEach(function (a) {
      if (url) { a.href = url; a.hidden = false; } else if (key === 'instagram') { a.hidden = true; }
    });
  }
  bind('join', S.joinUrl);
  bind('joinInfo', S.joinInfoUrl);
  bind('instagram', S.instagram);
  if (S.instagram) {
    var m = S.instagram.match(/instagram\.com\/([^/?#]+)/i);
    document.querySelectorAll('[data-ig-handle]').forEach(function (el) { el.textContent = m ? '@' + m[1] : S.instagram; });
  }

  /* ---------- contacts ---------- */
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pretty(p) { // +962799569573 -> +962 79 956 9573
    var d = p.replace(/[^\d+]/g, '');
    var m = d.match(/^\+962(7\d)(\d{3})(\d{4})$/);
    return m ? '+962 ' + m[1] + ' ' + m[2] + ' ' + m[3] : d;
  }
  var people = (S.contacts || []).filter(function (c) { return c && c.phone; });
  var ul = document.getElementById('people');
  people.forEach(function (c, i) {
    var digits = c.phone.replace(/\D/g, '');
    var initAr = (c.nameAr || '').trim().charAt(0);
    var initEn = (c.nameEn || '').trim().charAt(0);
    var li = document.createElement('li');
    li.className = 'person';
    li.setAttribute('data-anim', 'up');
    li.style.setProperty('--d', (i * 0.08) + 's');
    li.innerHTML =
      '<div class="person__av" aria-hidden="true"><span lang="ar">' + esc(initAr) + '</span><span lang="en">' + esc(initEn) + '</span></div>' +
      '<div><p class="person__name"><span lang="ar">' + esc(c.nameAr) + '</span><span lang="en">' + esc(c.nameEn) + '</span></p>' +
      (c.roleAr || c.roleEn ? '<p class="person__role"><span lang="ar">' + esc(c.roleAr || c.roleEn) + '</span><span lang="en">' + esc(c.roleEn || c.roleAr) + '</span></p>' : '') +
      '<p class="person__num">' + esc(pretty(c.phone)) + '</p></div>' +
      '<div class="person__acts">' +
        '<a class="btn btn--wa" href="https://wa.me/' + digits + '" target="_blank" rel="noopener"><svg class="ico"><use href="#i-wa"/></svg><span>WhatsApp</span></a>' +
        '<a class="btn" href="tel:+' + digits + '"><svg class="ico"><use href="#i-phone"/></svg><span lang="ar">اتصال</span><span lang="en">Call</span></a>' +
      '</div>';
    ul.appendChild(li);
  });
  if (!people.length) ul.hidden = true;
  // dock WhatsApp goes straight to the first contact when there is one
  if (people[0]) {
    var wa = document.querySelector('.dock__wa');
    wa.href = 'https://wa.me/' + people[0].phone.replace(/\D/g, '');
    wa.target = '_blank'; wa.rel = 'noopener';
  }

  /* ---------- hero title: split into words (per word keeps Arabic letters joined) ---------- */
  document.querySelectorAll('[data-anim="words"] > span').forEach(function (span) {
    var n = 0;
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement('span');
            w.className = 'w'; w.textContent = part;
            w.style.setProperty('--d', (0.25 + n++ * 0.085).toFixed(3) + 's');
            frag.appendChild(w);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1) {
          if (ch.classList.contains('hl')) {
            ch.classList.add('w'); ch.style.setProperty('--d', (0.25 + n++ * 0.085).toFixed(3) + 's');
          } else walk(ch);
        }
      });
    }
    walk(span);
  });

  /* ---------- reveal on scroll ---------- */
  var hero = document.querySelector('.hero');
  var heroItems = hero.querySelectorAll('[data-anim]');
  heroItems.forEach(function (el, i) { if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (i * 0.12) + 's'); });
  // stagger siblings inside grids
  document.querySelectorAll('.stats, .perks, .moments, .steps').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', (i * 0.07) + 's'); });
  });

  var all = document.querySelectorAll('[data-anim]');
  if (reduce || !('IntersectionObserver' in window)) {
    all.forEach(function (el) { el.classList.add('in'); });
  } else {
    requestAnimationFrame(function () { heroItems.forEach(function (el) { el.classList.add('in'); }); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    all.forEach(function (el) { if (!hero.contains(el)) io.observe(el); });
  }

  /* ---------- counters ---------- */
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function count(el) {
    var to = +el.getAttribute('data-to'), suf = el.getAttribute('data-suffix') || (el.hasAttribute('data-plus') ? '+' : '');
    if (reduce) { el.textContent = fmt(to) + suf; return; }
    var t0 = null, dur = 1400;
    function step(t) {
      if (el._done) return;
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    // never leave a half-counted number on screen (throttled/background tabs)
    setTimeout(function () { el._done = true; el.textContent = fmt(to) + suf; }, dur + 250);
  }
  var nums = document.querySelectorAll('.num[data-to]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { cio.observe(n); });
  }

  /* ---------- video: autoplay muted, play only while visible, sound toggle ---------- */
  var v = document.getElementById('promo'), b = document.getElementById('sndBtn');
  if (v) {
    var visible = true;
    function tryPlay() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible && !reduce) tryPlay(); else if (!visible) v.pause();
      }, { threshold: 0.25 }).observe(v);
    } else if (!reduce) tryPlay();
    if (reduce) v.removeAttribute('autoplay');
    b.addEventListener('click', function () {
      var on = v.muted;
      v.muted = !on;
      if (on) { if (v.ended || v.currentTime > v.duration - 0.5) v.currentTime = 0; tryPlay(); }
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.querySelector('use').setAttribute('href', on ? '#i-sound' : '#i-mute');
      b.querySelector('[lang="ar"]').textContent = on ? 'اكتم الصوت' : 'شغّل الصوت';
      b.querySelector('[lang="en"]').textContent = on ? 'Mute' : 'Sound on';
    });
    v.addEventListener('click', function () { if (v.paused) tryPlay(); });
  }

  /* ---------- bar + dock ---------- */
  var bar = document.querySelector('.bar'), dock = document.getElementById('dock');
  var heroCta = document.querySelector('.hero .btn--main');
  var joinSec = document.getElementById('join');
  function onScroll() {
    bar.classList.toggle('is-scrolled', scrollY > 8);
    // dock = the join button in thumb reach, whenever no other join button is on screen
    var hr = heroCta.getBoundingClientRect();
    var heroVisible = hr.top < innerHeight - 70 && hr.bottom > 60;
    var jr = joinSec.getBoundingClientRect();
    var atJoin = jr.top < innerHeight && jr.bottom > 0;
    var on = !heroVisible && !atJoin;
    dock.classList.toggle('is-on', on);
    dock.setAttribute('aria-hidden', on ? 'false' : 'true');
    dock.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
