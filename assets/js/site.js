(function () {
  'use strict';
  window.__siteOk = 1;
  // defaults keep the page useful even if site.config.js fails to load
  var S = window.SITE || {
    instagram: 'https://www.instagram.com/ieee.uop/',
    contacts: [{ nameAr: 'زيد أبو الشعر', nameEn: 'Zaid Abu Alshaar', roleAr: '', roleEn: '', phone: '+962799569573' }]
  };
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- language ---------- */
  function setLang(l) {
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', l); } catch (e) {}
    var v = document.getElementById('promo');
    if (v) v.setAttribute('aria-label', l === 'ar' ? 'فيديو تعريفي عن IEEE' : 'IEEE intro video');
    if (window.__syncPP) window.__syncPP();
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
      '<div class="person__av" aria-hidden="true"><span data-l="ar" lang="ar">' + esc(initAr) + '</span><span data-l="en" lang="en">' + esc(initEn) + '</span></div>' +
      '<div><p class="person__name"><span data-l="ar" lang="ar">' + esc(c.nameAr) + '</span><span data-l="en" lang="en">' + esc(c.nameEn) + '</span></p>' +
      (c.roleAr || c.roleEn ? '<p class="person__role"><span data-l="ar" lang="ar">' + esc(c.roleAr || c.roleEn) + '</span><span data-l="en" lang="en">' + esc(c.roleEn || c.roleAr) + '</span></p>' : '') +
      '<p class="person__num">' + esc(pretty(c.phone)) + '</p></div>' +
      '<div class="person__acts">' +
        '<a class="btn btn--wa" href="https://wa.me/' + digits + '" target="_blank" rel="noopener"><svg aria-hidden="true" class="ico"><use href="#i-wa"/></svg><span>WhatsApp</span></a>' +
        '<a class="btn" href="tel:+' + digits + '"><svg aria-hidden="true" class="ico"><use href="#i-phone"/></svg><span data-l="ar" lang="ar">اتصال</span><span data-l="en" lang="en">Call</span></a>' +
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
  document.querySelectorAll('.stats, .perks, .reel, .steps').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', (Math.min(i, 3) * 0.07) + 's'); });
  });

  /* ---------- photo reel: progress line under the swipe row (RTL-safe) ---------- */
  var reel = document.getElementById('reel'), reelBar = document.querySelector('.reel-bar i');
  if (reel && reelBar) {
    var tick = function () {
      var max = reel.scrollWidth - reel.clientWidth;
      var w = max > 0 ? reel.clientWidth / reel.scrollWidth : 1;
      var p = max > 0 ? Math.min(Math.abs(reel.scrollLeft) / max, 1) : 0;
      reelBar.style.setProperty('--w', (w * 100).toFixed(2) + '%');
      reelBar.style.setProperty('--x', (p * (1 - w) * 100).toFixed(2) + '%');
    };
    reel.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
  }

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

  /* ---------- video: plays muted while visible, pause/play + sound buttons ---------- */
  var v = document.getElementById('promo'), b = document.getElementById('sndBtn'), pp = document.getElementById('ppBtn');
  if (v) {
    // The video always starts by itself, muted (Zaid's call, 4/12). If the browser refuses
    // (iPhone Low Power Mode, data saver), it starts at the visitor's first touch, click or key anywhere.
    var userPaused = false, blocked = false;
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    function tryPlay() {
      var pr = v.play();
      if (pr && pr.then) pr.then(function () { blocked = false; }, function () { blocked = true; });
    }
    function kick() { if (blocked && !userPaused && !done) tryPlay(); }
    ['pointerdown', 'touchstart', 'touchend', 'keydown', 'scroll'].forEach(function (e) {
      addEventListener(e, kick, { passive: true });
    });
    v.addEventListener('loadeddata', function () { if (!userPaused && !done && v.paused) tryPlay(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !userPaused && !done && inView) tryPlay(); });
    function syncPP() {
      var ar = root.lang === 'ar', paused = v.paused;
      pp.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
      pp.setAttribute('aria-label', paused ? (ar ? 'شغّل الفيديو' : 'Play video') : (ar ? 'إيقاف الفيديو مؤقتًا' : 'Pause video'));
    }
    window.__syncPP = syncPP;
    v.addEventListener('play', syncPP);
    v.addEventListener('pause', syncPP);
    syncPP();
    // the video plays once; at the end an invitation shows over the last frame.
    // Scrolling the video out of view and back starts it again from the top.
    var ov = document.getElementById('endov'), done = false, left = false, inView = true;
    function showEnd(on) {
      done = on;
      ov.classList.toggle('is-on', on);
      ov.setAttribute('aria-hidden', on ? 'false' : 'true');
      ov.querySelectorAll('a,button').forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      pp.hidden = on;
    }
    function restart() { showEnd(false); left = false; v.currentTime = 0; userPaused = false; tryPlay(); }
    v.addEventListener('ended', function () { left = false; showEnd(true); });
    document.getElementById('againBtn').addEventListener('click', restart);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        inView = es[0].isIntersecting;
        if (es[0].isIntersecting) {
          if (done && left) restart();
          else if (!userPaused && !done) tryPlay();
        } else { left = true; v.pause(); }
      }, { threshold: 0.25 }).observe(v);
    } else if (!userPaused) tryPlay();
    function toggle() {
      if (done) { restart(); return; }
      if (v.paused) { userPaused = false; tryPlay(); } else { userPaused = true; v.pause(); }
    }
    pp.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    b.addEventListener('click', function () {
      var on = v.muted;
      v.muted = !on;
      if (on) { userPaused = false; tryPlay(); }
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.querySelector('use').setAttribute('href', on ? '#i-sound' : '#i-mute');
      b.querySelector('[data-l="ar"]').textContent = on ? 'اكتم الصوت' : 'شغّل الصوت';
      b.querySelector('[data-l="en"]').textContent = on ? 'Mute' : 'Sound on';
    });
  }

  /* ---------- bar + dock ---------- */
  var bar = document.querySelector('.bar'), dock = document.getElementById('dock');
  var heroCta = document.querySelector('.lan--hero .badge');
  var joinSec = document.getElementById('join');
  function onScroll() {
    bar.classList.toggle('is-scrolled', scrollY > 8);
    // dock = the join button in thumb reach, whenever no other join button is on screen
    var hr = heroCta.getBoundingClientRect();
    var heroVisible = hr.top < innerHeight - 70 && hr.bottom > 60;
    var jr = joinSec.getBoundingClientRect();
    var atJoin = jr.top < innerHeight && jr.bottom > 0;
    var on = scrollY > 160 && !heroVisible && !atJoin; // never over the title on first load
    dock.classList.toggle('is-on', on);
    dock.setAttribute('aria-hidden', on ? 'false' : 'true');
    dock.querySelectorAll('a').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
