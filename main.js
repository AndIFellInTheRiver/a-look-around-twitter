(function () {
  'use strict';

  var S = window.STORY;
  if (!S) return;

  /* ------------------------------------------------------------ helpers */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var mk = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobileMQ = window.matchMedia('(max-width: 860px)');

  var pageEl = $('#page');
  var stageEl = $('#stage');
  var panelsEl = $('#panels');
  var stepsEl = $('#steps');
  var labelEl = $('#stage-label');
  var countEl = $('#stage-count');
  var barEl = $('#stage-bar');

  var cats = S.sections.filter(function (s) { return s.kind === 'collage'; });
  var panels = {};
  var stepEls = [];

  /* ---------------------------------------------------------- row packing
     Lays n items into justified rows inside W x H. It tries every ordering
     (n <= 7) and every way of breaking the order into rows, and keeps the
     arrangement with the best balanced score (sum of log areas), so no card
     ends up tiny next to a huge one. Returns [{x,y,w,h}] in item order. */
  var permCache = {};
  function permutations(n) {
    if (permCache[n]) return permCache[n];
    var base = [], i;
    for (i = 0; i < n; i++) base.push(i);
    var out = [];
    if (n > 7) { out.push(base); }
    else (function gen(a, k) {
      if (k === a.length) { out.push(a.slice()); return; }
      for (var j = k; j < a.length; j++) {
        var t = a[k]; a[k] = a[j]; a[j] = t;
        gen(a, k + 1);
        t = a[k]; a[k] = a[j]; a[j] = t;
      }
    })(base.slice(), 0);
    return (permCache[n] = out);
  }

  var rs = new Float64Array(9), hs = new Float64Array(9), rl = new Int8Array(9);
  function packRows(aspects, W, H, gap) {
    var n = aspects.length, perms = permutations(n);
    var best = null, bestScore = -Infinity;
    for (var p = 0; p < perms.length; p++) {
      var perm = perms[p];
      for (var mask = 0; mask < (1 << (n - 1)); mask++) {
        var nr = 0, i, r, k;
        rs[0] = 0; rl[0] = 0;
        for (i = 0; i < n; i++) {
          if (i > 0 && ((mask >> (i - 1)) & 1)) { nr++; rs[nr] = 0; rl[nr] = 0; }
          rs[nr] += aspects[perm[i]]; rl[nr]++;
        }
        nr++;
        var totalH = 0;
        for (r = 0; r < nr; r++) { hs[r] = (W - gap * (rl[r] - 1)) / rs[r]; totalH += hs[r]; }
        var availH = H - gap * (nr - 1);
        if (availH <= 0) continue;
        var s = Math.min(1, availH / totalH), score = 0, ii = 0;
        for (r = 0; r < nr; r++) {
          for (k = 0; k < rl[r]; k++) {
            var h = hs[r] * s;
            score += Math.log(aspects[perm[ii++]] * h * h);
          }
        }
        if (score > bestScore) { bestScore = score; best = { perm: perm, mask: mask }; }
      }
    }
    /* rebuild the winning arrangement */
    var rows = [], cur = [best.perm[0]];
    for (var q = 1; q < n; q++) {
      if ((best.mask >> (q - 1)) & 1) { rows.push(cur); cur = []; }
      cur.push(best.perm[q]);
    }
    rows.push(cur);
    var rh = rows.map(function (row) {
      var sum = row.reduce(function (a, idx) { return a + aspects[idx]; }, 0);
      return (W - gap * (row.length - 1)) / sum;
    });
    var tot = rh.reduce(function (a, b) { return a + b; }, 0);
    var sc = Math.min(1, (H - gap * (rows.length - 1)) / tot);
    var used = tot * sc + gap * (rows.length - 1);
    var out = new Array(n), y = Math.max(0, (H - used) / 2);
    rows.forEach(function (row, ri) {
      var hh = rh[ri] * sc;
      var rowW = row.reduce(function (a, idx) { return a + aspects[idx] * hh; }, 0) + gap * (row.length - 1);
      var x = Math.max(0, (W - rowW) / 2);
      row.forEach(function (idx) {
        var w = aspects[idx] * hh;
        out[idx] = { x: x, y: y, w: w, h: hh };
        x += w + gap;
      });
      y += hh + gap;
    });
    return out;
  }

  function place(el, r) {
    el.style.left = r.x + 'px';
    el.style.top = r.y + 'px';
    el.style.width = r.w + 'px';
    el.style.height = r.h + 'px';
  }

  /* -------------------------------------------------------------- render */
  function buildCollage(sec, p) {
    p.setAttribute('role', 'button');
    p.tabIndex = 0;
    p.setAttribute('aria-label', 'Open gallery: ' + sec.title + ' (' + sec.images.length + ' screenshot' + (sec.images.length > 1 ? 's' : '') + ')');
    var field = mk('div', 'collage-field');
    sec.rots = [];
    sec.cards = sec.images.map(function (im, i) {
      var rot = ((i * 37) % 5 - 2) * 0.9;
      sec.rots.push(rot);
      var c = mk('div', 'card');
      c.style.setProperty('--rot', rot + 'deg');
      c.style.setProperty('--dur', (6 + (i % 3) * 1.4) + 's');
      c.style.setProperty('--delay', (-i * 1.7) + 's');
      var inner = mk('div', 'card-inner');
      var img = new Image();
      img.src = im.src;
      img.alt = im.alt;
      img.decoding = 'async';
      img.draggable = false;
      inner.appendChild(img);
      c.appendChild(inner);
      field.appendChild(c);
      return c;
    });
    p.appendChild(field);
    p.appendChild(mk('div', 'hint', 'Click to expand <span aria-hidden="true">↗</span>'));
    p.addEventListener('click', function () { openGallery(sec); });
    p.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGallery(sec); }
    });
    sec.field = field;
    sec.panelEl = p;
    sec.stale = true;
    if (window.ResizeObserver) new ResizeObserver(function () { sec.stale = true; if (current === sec.id) layoutCollage(sec); }).observe(field);
  }

  function layoutCollage(sec) {
    var W = sec.field.clientWidth, H = sec.field.clientHeight;
    if (!W || !H) return;
    sec.stale = false;
    var aspects = sec.images.map(function (im) { return Math.max(0.5, im.w / im.h); });
    sec.rects = packRows(aspects, W, H, mobileMQ.matches ? 16 : 28);
    sec.cards.forEach(function (c, i) { place(c, sec.rects[i]); });
  }

  S.sections.forEach(function (sec) {
    var p = mk('div', 'panel panel-' + sec.kind);
    p.dataset.section = sec.id;
    p.style.setProperty('--c', sec.color);
    if (sec.kind === 'collage') {
      buildCollage(sec, p);
    } else if (sec.kind === 'timeline') {
      p.innerHTML = '<ol class="timeline">' + sec.timeline.map(function (t) {
        return '<li><time>' + esc(t[0]) + '</time><span>' + esc(t[1]) + '</span></li>';
      }).join('') + '</ol>';
    } else {
      p.innerHTML = '<ol class="recap">' + sec.recap.map(function (t, i) {
        return '<li><b>' + (i + 1) + '</b><div><strong>' + esc(t[0]) + '</strong><span>' + esc(t[1]) + '</span></div></li>';
      }).join('') + '</ol>';
    }
    p.inert = true;
    panelsEl.appendChild(p);
    panels[sec.id] = { sec: sec, el: p };

    sec.steps.forEach(function (st, i) {
      var a = mk('article', 'step');
      a.dataset.section = sec.id;
      a.style.setProperty('--c', sec.color);
      var head = '';
      if (i === 0) {
        var ci = cats.indexOf(sec);
        var num = ci >= 0 ? ('0' + (ci + 1)).slice(-2) + ' · ' : '';
        head += '<p class="chip">' + num + esc(sec.label) + '</p>';
        if (sec.kind === 'collage') head += '<h2>' + esc(sec.title) + '</h2><h3>' + esc(st.h) + '</h3>';
        else head += '<h2>' + esc(st.h) + '</h2>';
      } else {
        head += '<h3>' + esc(st.h) + '</h3>';
      }
      a.innerHTML = head + st.html;
      stepsEl.appendChild(a);
      stepEls.push(a);
    });
  });

  /* --------------------------------------------------- scroll -> panels */
  var current = null;
  function activate(id, stepEl) {
    stepEls.forEach(function (s) { s.classList.toggle('is-active', s === stepEl); });
    if (id === current) return;
    current = id;
    Object.keys(panels).forEach(function (k) {
      var on = k === id;
      panels[k].el.classList.toggle('is-active', on);
      panels[k].el.inert = !on;
    });
    var sec = panels[id].sec;
    if (sec.kind === "collage" && sec.stale) layoutCollage(sec);
    labelEl.textContent = sec.label;
    stageEl.style.setProperty('--c', sec.color);
    var ci = cats.indexOf(sec);
    countEl.textContent = ci >= 0 ? (ci + 1) + ' / ' + cats.length : '';
    barEl.style.width = (S.sections.indexOf(sec) / (S.sections.length - 1) * 100) + '%';
  }

  var scroller = null, io = null;
  function setupScroll() {
    if (typeof scrollama === 'function') {
      if (scroller) scroller.destroy();
      scroller = scrollama();
      scroller.setup({ step: '.step', offset: mobileMQ.matches ? 0.72 : 0.5 })
        .onStepEnter(function (r) { activate(r.element.dataset.section, r.element); });
      return;
    }
    /* fallback if the CDN is blocked: plain IntersectionObserver */
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) activate(e.target.dataset.section, e.target);
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    stepEls.forEach(function (s) { io.observe(s); });
  }
  mobileMQ.addEventListener('change', function () { setupScroll(); stageResize(); });
  window.addEventListener('resize', function () { if (scroller) scroller.resize(); });
  function stageResize() { cats.forEach(function (c) { c.stale = true; }); var s = panels[current] && panels[current].sec; if (s && s.kind === "collage") layoutCollage(s); }

  activate('intro', null);
  setupScroll();

  /* ------------------------------------------------- overlay plumbing */
  var level = 0;          // 0 = story, 1 = gallery, 2 = viewer
  var lastFocus = null;
  var galleryCtx = null;
  var viewerCtx = null;

  function lock() {
    var sw = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.paddingRight = sw + 'px';
    pageEl.inert = true;
  }
  function unlock() {
    document.documentElement.style.overflow = '';
    document.body.style.paddingRight = '';
    pageEl.inert = false;
  }
  function pushLevel() { try { history.pushState({ lvl: level }, ''); } catch (e) { /* ignore */ } }
  function goBack() {
    if (history.state && history.state.lvl === level) history.back();
    else closeTop();
  }
  function closeTop() {
    if (level === 2) closeViewer();
    else if (level === 1) closeGallery();
  }
  window.addEventListener('popstate', function () {
    var t = (history.state && history.state.lvl) || 0;
    while (level > t) closeTop();
  });
  try { if (history.state && history.state.lvl) history.replaceState(null, ''); } catch (e) { /* ignore */ }

  function overlayShell(cls, label) {
    var ov = mk('div', 'overlay ' + cls);
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', label);
    return ov;
  }

  /* ------------------------------------------------------------ gallery */
  function layoutGallery(g) {
    var W = g.field.clientWidth, H = g.field.clientHeight;
    if (!W || !H) return;
    var aspects = g.sec.images.map(function (im) { return Math.max(0.3, im.w / im.h); });
    g.rects = packRows(aspects, W, H, mobileMQ.matches ? 12 : 18);
    g.cards.forEach(function (c, i) { place(c, g.rects[i]); });
  }

  function openGallery(sec) {
    if (level) return;
    lastFocus = document.activeElement;
    var ov = overlayShell('gallery', 'Gallery: ' + sec.title);
    ov.innerHTML =
      '<div class="overlay-bar">' +
        '<button class="back-btn" type="button"><span aria-hidden="true">←</span> Back</button>' +
        '<div class="overlay-title"><strong></strong><span></span></div>' +
      '</div>' +
      '<div class="gallery-field"></div>';
    $('.overlay-title strong', ov).textContent = sec.title;
    $('.overlay-title span', ov).textContent = sec.images.length + (sec.images.length > 1 ? ' screenshots' : ' screenshot') + ' · click one to zoom';
    var field = $('.gallery-field', ov);
    var g = { sec: sec, ov: ov, field: field, cards: [], rects: [] };

    sec.images.forEach(function (im, i) {
      var b = mk('button', 'g-card');
      b.type = 'button';
      b.setAttribute('aria-label', 'Open screenshot ' + (i + 1) + ': ' + im.alt);
      var img = new Image();
      img.src = im.src; img.alt = ''; img.draggable = false;
      b.appendChild(img);
      var cap = mk('span', 'g-cap');
      cap.textContent = im.caption;
      b.appendChild(cap);
      b.addEventListener('click', function () { openViewer(g, i); });
      field.appendChild(b);
      g.cards.push(b);
    });

    document.body.appendChild(ov);
    galleryCtx = g;
    level = 1;
    pushLevel();
    lock();
    layoutGallery(g);
    $('.back-btn', ov).addEventListener('click', goBack);

    /* FLIP: grow each card from its place in the collage */
    var base = sec.field.getBoundingClientRect();
    var fr = field.getBoundingClientRect();
    sec.panelEl.classList.add('is-lifted');
    if (!reduce) {
      ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      g.cards.forEach(function (c, i) {
        var r0 = sec.rects[i], r1 = g.rects[i];
        c.animate([
          { left: (base.left + r0.x - fr.left) + 'px', top: (base.top + r0.y - fr.top) + 'px', width: r0.w + 'px', height: r0.h + 'px', rotate: sec.rots[i] + 'deg' },
          { left: r1.x + 'px', top: r1.y + 'px', width: r1.w + 'px', height: r1.h + 'px', rotate: '0deg' }
        ], { duration: 540, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    }
    $('.back-btn', ov).focus({ preventScroll: true });
  }

  function closeGallery() {
    var g = galleryCtx;
    if (!g) return;
    level = 0;
    galleryCtx = null;
    var sec = g.sec;
    function done() {
      g.ov.remove();
      sec.panelEl.classList.remove('is-lifted');
      unlock();
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    if (reduce) { done(); return; }
    var base = sec.field.getBoundingClientRect();
    var fr = g.field.getBoundingClientRect();
    g.ov.style.pointerEvents = 'none';
    g.ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
    g.cards.forEach(function (c, i) {
      var r0 = sec.rects[i], r1 = g.rects[i];
      c.animate([
        { left: r1.x + 'px', top: r1.y + 'px', width: r1.w + 'px', height: r1.h + 'px', rotate: '0deg' },
        { left: (base.left + r0.x - fr.left) + 'px', top: (base.top + r0.y - fr.top) + 'px', width: r0.w + 'px', height: r0.h + 'px', rotate: sec.rots[i] + 'deg' }
      ], { duration: 380, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    });
    setTimeout(done, 400);
  }

  /* ------------------------------------------------------------- viewer */
  function openViewer(g, index) {
    if (level !== 1) return;
    var ov = overlayShell('viewer', 'Screenshot viewer');
    ov.innerHTML =
      '<div class="overlay-bar">' +
        '<button class="back-btn" type="button"><span aria-hidden="true">←</span> Back</button>' +
        '<div class="overlay-title"><strong></strong><span></span></div>' +
        '<div class="zoom-ctl">' +
          '<button type="button" data-z="out" aria-label="Zoom out">−</button>' +
          '<output aria-live="polite">100%</output>' +
          '<button type="button" data-z="in" aria-label="Zoom in">+</button>' +
          '<button type="button" data-z="reset">Reset</button>' +
        '</div>' +
      '</div>' +
      '<div class="v-stage"><img class="v-img" alt="" draggable="false"></div>' +
      '<button class="nav prev" type="button" aria-label="Previous screenshot">‹</button>' +
      '<button class="nav next" type="button" aria-label="Next screenshot">›</button>' +
      '<div class="v-cap"><p></p><small>Scroll or pinch to zoom · drag to pan · double-click to reset · ← → for other screenshots</small></div>';

    var stage = $('.v-stage', ov), img = $('.v-img', ov), out = $('output', ov);
    var prev = $('.prev', ov), next = $('.next', ov);
    var images = g.sec.images;
    var v = { g: g, ov: ov, i: index, scale: 1, x: 0, y: 0, fit: 1, init: 1, min: .1, max: 8, nw: 1, nh: 1 };
    viewerCtx = v;
    g.ov.inert = true;
    document.body.appendChild(ov);
    level = 2;
    pushLevel();

    function apply() {
      img.style.transform = 'translate(' + v.x + 'px,' + v.y + 'px) scale(' + v.scale + ')';
      out.textContent = Math.round(v.scale / v.init * 100) + '%';
    }
    function constrain() {
      var sw = stage.clientWidth, sh = stage.clientHeight;
      var w = v.nw * v.scale, h = v.nh * v.scale;
      v.x = w <= sw ? (sw - w) / 2 : clamp(v.x, sw - w - 40, 40);
      v.y = h <= sh ? (sh - h) / 2 : clamp(v.y, sh - h - 40, 40);
    }
    function computeFit() {
      var sw = stage.clientWidth, sh = stage.clientHeight;
      v.fit = Math.min((sw - 32) / v.nw, (sh - 24) / v.nh);
      var tall = v.nw / v.nh < 0.45;
      v.init = tall ? Math.max(v.fit, Math.min((sw - 32) / v.nw, 1.6)) : v.fit;
      v.min = Math.min(v.fit, v.init) * 0.5;
      v.max = Math.max(v.init * 8, 8);
    }
    function resetView() {
      v.scale = v.init;
      v.x = (stage.clientWidth - v.nw * v.scale) / 2;
      v.y = v.nh * v.scale > stage.clientHeight ? 12 : (stage.clientHeight - v.nh * v.scale) / 2;
      constrain(); apply();
    }
    function scaleAt(cx, cy, f) {
      var ns = clamp(v.scale * f, v.min, v.max), k = ns / v.scale;
      v.x = cx - (cx - v.x) * k;
      v.y = cy - (cy - v.y) * k;
      v.scale = ns;
    }
    function zoomAt(cx, cy, f) { scaleAt(cx, cy, f); constrain(); apply(); }
    function zoomCenter(f) { zoomAt(stage.clientWidth / 2, stage.clientHeight / 2, f); }
    function pan(dx, dy) { v.x += dx; v.y += dy; constrain(); apply(); }

    function show(idx) {
      v.i = idx;
      var im = images[idx];
      v.nw = im.w; v.nh = im.h;
      img.style.opacity = 0;
      img.style.width = im.w + 'px';
      img.style.height = im.h + 'px';
      img.alt = im.alt;
      img.src = im.src;
      computeFit(); resetView();
      $('.overlay-title strong', ov).textContent = g.sec.title;
      $('.overlay-title span', ov).textContent = 'Screenshot ' + (idx + 1) + ' of ' + images.length;
      $('.v-cap p', ov).textContent = im.caption;
      prev.disabled = idx === 0;
      next.disabled = idx === images.length - 1;
      prev.hidden = next.hidden = images.length < 2;
      requestAnimationFrame(function () { img.style.opacity = 1; });
    }
    v.show = show; v.computeFit = computeFit; v.constrain = constrain; v.apply = apply;
    v.zoomCenter = zoomCenter; v.pan = pan; v.resetView = resetView;

    /* wheel zoom */
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = stage.getBoundingClientRect();
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0016)));
    }, { passive: false });

    /* drag to pan, two-finger pinch */
    var ptrs = new Map(), lastDist = 0, lastMid = null;
    function pinch() {
      var a = Array.from(ptrs.values());
      return { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, mid: { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 } };
    }
    stage.addEventListener('pointerdown', function (e) {
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 2) { var p = pinch(); lastDist = p.d; lastMid = p.mid; }
      stage.classList.add('grabbing');
    });
    stage.addEventListener('pointermove', function (e) {
      var p = ptrs.get(e.pointerId);
      if (!p) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (ptrs.size === 1) {
        pan(dx, dy);
      } else if (ptrs.size === 2) {
        var q = pinch(), r = stage.getBoundingClientRect();
        scaleAt(q.mid.x - r.left, q.mid.y - r.top, q.d / lastDist);
        v.x += q.mid.x - lastMid.x; v.y += q.mid.y - lastMid.y;
        lastDist = q.d; lastMid = q.mid;
        constrain(); apply();
      }
    });
    function endPtr(e) {
      ptrs.delete(e.pointerId);
      if (ptrs.size === 0) stage.classList.remove('grabbing');
    }
    stage.addEventListener('pointerup', endPtr);
    stage.addEventListener('pointercancel', endPtr);

    stage.addEventListener('dblclick', function (e) {
      var r = stage.getBoundingClientRect();
      if (v.scale > v.init * 1.2) { resetView(); }
      else { zoomAt(e.clientX - r.left, e.clientY - r.top, (v.init * 2.5) / v.scale); }
    });

    ov.addEventListener('click', function (e) {
      var z = e.target.closest && e.target.closest('[data-z]');
      if (!z) return;
      if (z.dataset.z === 'in') zoomCenter(1.35);
      else if (z.dataset.z === 'out') zoomCenter(1 / 1.35);
      else resetView();
    });
    prev.addEventListener('click', function () { if (v.i > 0) show(v.i - 1); });
    next.addEventListener('click', function () { if (v.i < images.length - 1) show(v.i + 1); });
    $('.back-btn', ov).addEventListener('click', goBack);

    show(index);
    if (!reduce) ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    $('.back-btn', ov).focus({ preventScroll: true });
  }

  function closeViewer() {
    var v = viewerCtx;
    if (!v) return;
    viewerCtx = null;
    level = 1;
    v.g.ov.inert = false;
    function done() {
      v.ov.remove();
      var c = v.g.cards[v.i];
      if (c) c.focus({ preventScroll: true });
    }
    if (reduce) { done(); return; }
    v.ov.style.pointerEvents = 'none';
    v.ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-in', fill: 'forwards' });
    setTimeout(done, 210);
  }

  /* -------------------------------------------------- global listeners */
  document.addEventListener('keydown', function (e) {
    if (!level) return;
    if (e.key === 'Escape') { e.preventDefault(); goBack(); return; }
    if (level !== 2 || !viewerCtx) return;
    var v = viewerCtx, step = 80;
    switch (e.key) {
      case 'ArrowLeft': if (v.i > 0) v.show(v.i - 1); break;
      case 'ArrowRight': if (v.i < v.g.sec.images.length - 1) v.show(v.i + 1); break;
      case '+': case '=': v.zoomCenter(1.35); break;
      case '-': case '_': v.zoomCenter(1 / 1.35); break;
      case '0': v.resetView(); break;
      case 'ArrowUp': v.pan(0, step); break;
      case 'ArrowDown': v.pan(0, -step); break;
      case 'PageUp': v.pan(0, window.innerHeight * 0.7); break;
      case 'PageDown': v.pan(0, -window.innerHeight * 0.7); break;
      default: return;
    }
    e.preventDefault();
  });

  window.addEventListener('resize', function () {
    if (galleryCtx) layoutGallery(galleryCtx);
    if (viewerCtx) { viewerCtx.computeFit(); viewerCtx.constrain(); viewerCtx.apply(); }
  });
})();
