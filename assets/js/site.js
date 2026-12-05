(function () {
  'use strict';
  window.__siteOk = 1;
  try { console.log('%cIEEE UoP Student Branch', 'font:700 14px sans-serif;color:#00629B', '\nDesigned & built by Zaid Abu Alshaar · https://github.com/ZaidAbuAlshaar'); } catch (e) {}
  // defaults keep the page useful even if site.config.js fails to load
  var S = window.SITE || {
    instagram: 'https://www.instagram.com/ieee.uop/',
    community: 'https://chat.whatsapp.com/Dfa5tcxYC8MKB0q22yl5OM',
    contacts: []
  };
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- always open at the top of the page, with the film playing (Zaid, 4/12) ----------
     The browser would otherwise put a reloaded page back where the visitor left it, or jump to #about,
     where the video is out of view and does not start. In-page links scroll without writing #… into the address. */
  function toTop() { if (scrollY) scrollTo(0, 0); }
  toTop();
  addEventListener('load', toTop);
  addEventListener('pageshow', function (e) { if (e.persisted) toTop(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute('href').slice(1);
    var el = id === 'top' || !id ? null : document.getElementById(id);
    if (id && id !== 'top' && !el) return;
    e.preventDefault();
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- language ---------- */
  function setLang(l) {
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', l); } catch (e) {}
    var v = document.getElementById('promo');
    if (v) v.setAttribute('aria-label', l === 'ar' ? 'فيديو تعريفي عن IEEE' : 'IEEE intro video');
    syncLabels(l);
    if (window.__syncPP) window.__syncPP();
    syncBranch();
  }
  // image descriptions and list labels follow the language (Arabic is in the HTML, English in data-*-en)
  function syncLabels(l) {
    document.querySelectorAll('[data-alt-en]').forEach(function (el) {
      if (!el.hasAttribute('data-alt-ar')) el.setAttribute('data-alt-ar', el.getAttribute('alt') || '');
      el.setAttribute('alt', el.getAttribute(l === 'en' ? 'data-alt-en' : 'data-alt-ar'));
    });
    document.querySelectorAll('[data-aria-en]').forEach(function (el) {
      if (!el.hasAttribute('data-aria-ar')) el.setAttribute('data-aria-ar', el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', el.getAttribute(l === 'en' ? 'data-aria-en' : 'data-aria-ar'));
    });
  }
  syncLabels(root.lang === 'en' ? 'en' : 'ar');
  (function () { var v0 = document.getElementById('promo'); if (v0 && root.lang === 'en') v0.setAttribute('aria-label', 'IEEE intro video'); })();
  document.getElementById('langBtn').addEventListener('click', function () {
    setLang(root.lang === 'ar' ? 'en' : 'ar');
  });

  /* ---------- links from site.config.js ---------- */
  function bind(key, url) {
    document.querySelectorAll('[data-link="' + key + '"]').forEach(function (a) {
      if (url) { a.href = url; a.hidden = false; } else if (key === 'instagram' || key === 'community') { a.hidden = true; }
    });
  }
  bind('join', S.joinUrl);
  bind('joinInfo', S.joinInfoUrl);
  bind('instagram', S.instagram);
  bind('community', S.community);
  if (!S.community) document.querySelectorAll('[data-community-wrap]').forEach(function (w) { w.hidden = true; });
  // the branch's full website: same page in the visitor's language (/ar or /en)
  var BRANCH = typeof S.branchSite === 'string' ? S.branchSite.replace(/\/+$/, '') : 'https://uop.ieeejordan.org';
  function syncBranch() {
    var l = root.lang === 'en' ? 'en' : 'ar';
    document.querySelectorAll('[data-branch]').forEach(function (a) {
      if (BRANCH) a.href = BRANCH + '/' + l + a.getAttribute('data-branch');
      else a.hidden = true;
    });
    if (!BRANCH) document.querySelectorAll('[data-branch-wrap]').forEach(function (w) { w.hidden = true; });
  }
  syncBranch();
  if (S.instagram) {
    var m = S.instagram.match(/instagram\.com\/([^/?#]+)/i);
    document.querySelectorAll('[data-ig-handle]').forEach(function (el) { el.textContent = m ? '@' + m[1] : S.instagram; });
  }

  /* ---------- contacts ---------- */
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pretty(p) { // +962791234567 -> +962 79 123 4567
    var d = p.replace(/[^\d+]/g, '');
    var m = d.match(/^\+962(7\d)(\d{3})(\d{4})$/);
    return m ? '+962 ' + m[1] + ' ' + m[2] + ' ' + m[3] : d;
  }
  var people = (S.contacts || []).filter(function (c) { return c && c.phone; }).map(function (c) { c.phone = String(c.phone); return c; });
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
  ul.hidden = !people.length;
  // dock WhatsApp: straight into the community (or the first contact, if one is listed)
  var dockWa = document.querySelector('.dock__wa');
  var dockTo = S.community || (people[0] ? 'https://wa.me/' + people[0].phone.replace(/\D/g, '') : '');
  if (dockWa && dockTo) { dockWa.href = dockTo; dockWa.target = '_blank'; dockWa.rel = 'noopener'; }
  // no community and no person listed: the WhatsApp shortcuts would lead nowhere, so they go
  if (!dockTo) {
    if (dockWa) dockWa.hidden = true;
    document.querySelectorAll('[data-wa-entry]').forEach(function (a) { a.hidden = true; });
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
        if (!e.isIntersecting) return;
        // the swipe row on phones: all its cards come in together, so a fast swipe never lands on a blank card
        var reel = e.target.closest('.reel'), swipe = reel && reel.scrollWidth > reel.clientWidth + 4;
        var group = swipe ? reel.querySelectorAll('[data-anim]') : [e.target];
        Array.prototype.forEach.call(group, function (el) { el.classList.add('in'); io.unobserve(el); });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    all.forEach(function (el) { if (!hero.contains(el)) io.observe(el); });
  }

  /* ---------- video: plays muted while visible, pause/play + sound buttons ---------- */
  var v = document.getElementById('promo'), b = document.getElementById('sndBtn'), pp = document.getElementById('ppBtn');
  var outro = document.getElementById('outro');
  if (v) {
    // The video always starts by itself, muted (Zaid's call, 4/12). If the browser refuses
    // (iPhone Low Power Mode, data saver), it starts at the visitor's first touch, click or key anywhere.
    var userPaused = false, blocked = false, done = false, left = false, inView = true, primed = false;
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
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopOutro();
      else if (!userPaused && !done && inView) tryPlay();
    });
    function syncPP() {
      var ar = root.lang === 'ar', paused = v.paused;
      pp.querySelector('use').setAttribute('href', paused ? '#i-play' : '#i-pause');
      pp.setAttribute('aria-label', paused ? (ar ? 'شغّل الفيديو' : 'Play video') : (ar ? 'إيقاف الفيديو مؤقتًا' : 'Pause video'));
    }
    window.__syncPP = syncPP;
    v.addEventListener('play', syncPP);
    v.addEventListener('pause', syncPP);
    syncPP();

    /* ambient light: the film's colours, averaged on a 12x15 canvas and blurred, light the page around it */
    var glow = document.getElementById('glow'), gx = glow && glow.getContext && glow.getContext('2d');
    var petraUrl = new URL('assets/img/petra-hero-' + (matchMedia('(min-width:900px)').matches ? '1600' : '900') + '.jpg', location.href).href;
    var petraImg = new Image(), glowSrc = v, glowOn = false, lastT = 0;
    if (gx) { gx.fillStyle = '#001A39'; gx.fillRect(0, 0, 12, 15); }
    function glowDraw(a) {
      var src = glowSrc, ok = src === v ? v.readyState >= 2 : (src.complete && src.naturalWidth > 0);
      if (!ok) return;
      gx.globalAlpha = a;
      try { gx.drawImage(src, 0, 0, 12, 15); } catch (e) { glowOn = false; }
    }
    function glowTick(t) {
      if (!glowOn) return;
      requestAnimationFrame(glowTick);
      if (t - lastT < 90) return;
      lastT = t; glowDraw(0.2);
    }
    function glowRun(on) {
      if (!gx) return;
      if (reduce) { glowDraw(1); return; }
      if (on && !glowOn) { glowOn = true; requestAnimationFrame(glowTick); }
      else if (!on) glowOn = false;
    }
    v.addEventListener('loadeddata', function () { if (reduce) glowDraw(1); });

    /* end of the film: Treasury + music (only for visitors who turned the sound on) + the badge */
    var ov = document.getElementById('endov'), ovPetra = ov.querySelector('.endov__petra');
    function preparePetra() {
      if (petraImg.src) return;
      petraImg.src = petraUrl;
      if (petraImg.decode) petraImg.decode().catch(function () {}); // decode early, so the reveal never stutters
      ovPetra.style.setProperty('--petra-img', 'url("' + petraUrl + '")');
    }
    v.addEventListener('timeupdate', function () { if (v.duration && v.currentTime > v.duration - 8) preparePetra(); });
    function primeOutro() { // iPhones only let audio play later if it was started inside a tap once
      if (!outro || primed) return;
      primed = true; outro.preload = 'auto'; outro.muted = true;
      var pr = outro.play();
      if (pr && pr.then) pr.then(function () { if (!done) { outro.pause(); outro.currentTime = 0; } outro.muted = v.muted; },
                                 function () { outro.muted = false; primed = false; });
    }
    function playOutro() {
      if (!outro || v.muted || !inView) return;
      primed = true; outro.muted = false;
      try { outro.currentTime = 0; } catch (e) {}
      var pr = outro.play(); if (pr && pr.catch) pr.catch(function () {});
    }
    function stopOutro() { if (outro && !outro.paused) outro.pause(); }
    function showEnd(on) {
      done = on;
      if (on) preparePetra();
      ov.classList.toggle('is-on', on);
      ov.setAttribute('aria-hidden', on ? 'false' : 'true');
      ov.querySelectorAll('a,button').forEach(function (el) { el.tabIndex = on ? 0 : -1; });
      pp.hidden = on;
      glowSrc = on ? petraImg : v;
      if (reduce) glowDraw(1);
      if (on) playOutro(); else stopOutro();
    }
    // the video plays once; scrolling it out of view and back starts it again from the top
    function restart() { showEnd(false); left = false; v.currentTime = 0; userPaused = false; tryPlay(); }
    v.addEventListener('ended', function () { left = false; showEnd(true); });
    document.getElementById('againBtn').addEventListener('click', restart);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        inView = es[0].isIntersecting;
        glowRun(inView);
        if (inView) {
          if (done && left) restart();
          else if (!userPaused && !done) tryPlay();
        } else { left = true; v.pause(); stopOutro(); }
      }, { threshold: 0.25 }).observe(v);
    } else { glowRun(true); if (!userPaused) tryPlay(); }
    function toggle() {
      if (done) { restart(); return; }
      if (v.paused) { userPaused = false; tryPlay(); } else { userPaused = true; v.pause(); }
    }
    pp.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    b.addEventListener('click', function () {
      var on = v.muted;
      v.muted = !on;
      if (on) {
        if (done) playOutro();
        else { primeOutro(); userPaused = false; tryPlay(); }
      } else if (outro) { outro.muted = true; stopOutro(); }
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.querySelector('use').setAttribute('href', on ? '#i-sound' : '#i-mute');
      b.querySelector('[data-l="ar"]').textContent = on ? 'اكتم الصوت' : 'شغّل الصوت';
      b.querySelector('[data-l="en"]').textContent = on ? 'Mute' : 'Sound on';
    });
  }

  /* ---------- why join: the four perks switch on one by one when the panel comes into view ---------- */
  var unlock = document.getElementById('unlock');
  if (unlock) {
    var perks = unlock.querySelectorAll('.perk'), ucount = document.getElementById('ucount');
    var countOn = function () {
      var n = 0;
      perks.forEach(function (p) { if (p.getAttribute('aria-checked') === 'true') n++; });
      ucount.textContent = n;
      unlock.classList.toggle('is-full', n === perks.length);
    };
    perks.forEach(function (p) {
      p.addEventListener('click', function () {
        p.setAttribute('aria-checked', p.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
        countOn();
      });
    });
    var allOn = function (stagger) {
      perks.forEach(function (p, i) {
        setTimeout(function () { p.setAttribute('aria-checked', 'true'); countOn(); }, stagger ? 450 + i * 420 : 0);
      });
    };
    if (reduce || !('IntersectionObserver' in window)) allOn(false);
    else {
      var uo = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { allOn(true); uo.disconnect(); }
      }, { threshold: 0.6 });
      uo.observe(unlock.querySelector('.unlock__list'));
    }
  }

  /* ---------- bar + dock ---------- */
  var bar = document.querySelector('.bar'), dock = document.getElementById('dock');
  var heroCta = document.getElementById('heroJoin');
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
