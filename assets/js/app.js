/* ============================================================
   Centre Dentaire Messnana — interactions
   No dependencies. Degrades gracefully without JS.
   ============================================================ */
(function () {
  'use strict';

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rtl = document.documentElement.dir === 'rtl';
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- year ---------- */
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- header state + to-top ---------- */
  var hdr = $('#hdr'), totop = $('#totop'), heroImg = $('.hero__bg img');
  function onScroll() {
    var y = window.pageYOffset;
    if (hdr) hdr.classList.toggle('is-stuck', y > 12);
    if (totop) totop.classList.toggle('is-on', y > 700);
    if (heroImg && !reduce && y < innerHeight * 1.3) {
      heroImg.style.transform = 'scale(1.08) translate3d(0,' + (y * 0.12) + 'px,0)';
    }
  }
  addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();
  if (totop) totop.addEventListener('click', function () {
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- language menu ---------- */
  var lang = $('#lang');
  if (lang) {
    var lBtn = $('.lang__btn', lang);
    lBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = lang.classList.toggle('is-open');
      lBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function () {
      lang.classList.remove('is-open');
      lBtn.setAttribute('aria-expanded', 'false');
    });
  }

  /* ---------- mobile drawer ---------- */
  var burger = $('#burger'), drawer = $('#drawer'), scrim = $('#scrim'), dx = $('#drawerX');
  function setDrawer(on) {
    if (!drawer) return;
    drawer.classList.toggle('is-on', on);
    scrim.classList.toggle('is-on', on);
    burger.classList.toggle('is-on', on);
    burger.setAttribute('aria-expanded', String(on));
    drawer.setAttribute('aria-hidden', String(!on));
    document.body.style.overflow = on ? 'hidden' : '';
  }
  if (burger) {
    burger.addEventListener('click', function () { setDrawer(!drawer.classList.contains('is-on')); });
    scrim.addEventListener('click', function () { setDrawer(false); });
    dx.addEventListener('click', function () { setDrawer(false); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
  }
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setDrawer(false);
      if (lang) lang.classList.remove('is-open');
    }
  });

  /* ---------- reveal on scroll ---------- */
  var rvs = $$('.rv, .rvm');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    rvs.forEach(function (el) {
      // stagger siblings that share a parent
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) {
        return c.classList && (c.classList.contains('rv') || c.classList.contains('rvm'));
      });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.transitionDelay = Math.min(i, 6) * 0.06 + 's';
      io.observe(el);
    });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- animated counters ---------- */
  var counts = $$('.count');
  function runCount(el) {
    var to = parseInt(el.getAttribute('data-to'), 10) || 0;
    if (reduce) { el.textContent = to; return; }
    var t0 = null, dur = 1400;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { runCount(x.target); cio.unobserve(x.target); }
      });
    }, { threshold: 0.5 });
    counts.forEach(function (el) { cio.observe(el); });
  } else {
    counts.forEach(runCount);
  }

  /* ---------- service filters ---------- */
  var filters = $('#filters'), grid = $('#svcGrid');
  if (filters && grid) {
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('.chip');
      if (!b) return;
      $$('.chip', filters).forEach(function (c) {
        c.classList.remove('is-on'); c.setAttribute('aria-selected', 'false');
      });
      b.classList.add('is-on'); b.setAttribute('aria-selected', 'true');
      var f = b.getAttribute('data-f');
      $$('.scard', grid).forEach(function (card) {
        card.classList.toggle('is-off', f !== 'all' && card.getAttribute('data-g') !== f);
      });
    });
  }

  /* ---------- before / after slider ---------- */
  var box = $('#baBox'), range = $('#baRange'), before = $('#baBefore'), handle = $('#baHandle');
  if (box && range) {
    var paint = function (v) {
      box.style.setProperty('--p', v + '%');
      before.style.setProperty('--p', v + '%');
      handle.style.setProperty('--p', v + '%');
    };
    paint(50);
    range.addEventListener('input', function () { paint(this.value); });

    // pointer drag anywhere on the image
    var drag = false;
    var fromEvent = function (clientX) {
      var r = box.getBoundingClientRect();
      var p = ((clientX - r.left) / r.width) * 100;
      if (rtl) p = 100 - p;
      p = Math.max(0, Math.min(100, p));
      range.value = p; paint(p);
    };
    box.addEventListener('pointerdown', function (e) { drag = true; fromEvent(e.clientX); box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', function (e) { if (drag) fromEvent(e.clientX); });
    box.addEventListener('pointerup',   function () { drag = false; });
    box.addEventListener('pointercancel', function () { drag = false; });
  }

  /* ---------- toast ---------- */
  var toast = $('#toast'), tT;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(tT);
    tT = setTimeout(function () { toast.classList.remove('is-on'); }, 4000);
  }

  /* ---------- booking form → WhatsApp ---------- */
  var form = $('#bkForm');
  if (form) {
    var wa = form.getAttribute('data-wa');
    var intro = form.getAttribute('data-intro');

    var bad = function (id, on) {
      var f = $('#' + id).closest('.fld');
      f.classList.toggle('is-bad', on);
      $('#' + id).setAttribute('aria-invalid', String(on));
    };
    // clear the error as soon as the field is corrected
    ['bName', 'bPhone'].forEach(function (id) {
      $('#' + id).addEventListener('input', function () {
        if (this.value.trim()) bad(id, false);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name  = $('#bName').value.trim();
      var phone = $('#bPhone').value.trim();
      var svc   = $('#bSvc').value;
      var day   = $('#bDay').value;
      var time  = $('#bTime').value;
      var msg   = $('#bMsg').value.trim();

      var ok = true;
      bad('bName', !name);   if (!name)  ok = false;
      bad('bPhone', !phone); if (!phone) ok = false;
      if (!ok) {
        var first = $('.fld.is-bad input');
        if (first) first.focus();
        return;
      }

      var L = [intro, ''];
      L.push('• ' + name);
      L.push('• ' + phone);
      if (svc)  L.push('• ' + svc);
      if (day)  L.push('• ' + day + (time ? ' — ' + time : ''));
      else if (time) L.push('• ' + time);
      if (msg)  L.push('', msg);

      var url = wa + '?text=' + encodeURIComponent(L.join('\n'));
      window.open(url, '_blank', 'noopener');
      say('WhatsApp ✓');
      form.reset();
    });
  }

  /* ---------- FAQ: one open at a time (keeps the page short) ---------- */
  var qas = $$('.qa');
  qas.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      qas.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
