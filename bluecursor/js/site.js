/* Blue Cursor: page behaviour around the scene. */
(function () {
  'use strict';
  var PX = window.BCPixels, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var EMAIL = 'hello@bluecursor.agency'; /* PLACEHOLDER: replace with the real address (also in index.html) */

  /* ---------- the bestiary: edit names and lines here ---------- */
  var BEASTS = [
    { id: 'bad_ux',        name: 'Bad UX',        danger: 5, desc: 'Points five ways at once. Users pick the sixth: leaving.',  weak: 'User flows mapped before a single pixel.' },
    { id: 'ugly_ui',       name: 'Ugly UI',       danger: 4, desc: 'Believes more gradients means more premium.',               weak: 'A calm, consistent visual system.' },
    { id: 'scary_spacing', name: 'Scary Spacing', danger: 3, desc: '8px here, 13px there, 7px for luck.',                       weak: 'One spacing scale. No exceptions.' },
    { id: 'popup',         name: 'Pop-up',        danger: 3, desc: 'Asks for your email before saying hello.',                  weak: 'Asking once, at the right moment.' },
    { id: 'cookie_banner', name: 'Cookie Banner', danger: 2, desc: 'Covers half the screen and calls it a welcome.',            weak: 'A small, honest consent pattern.' },
    { id: 'lorem_ipsum',   name: 'Lorem Ipsum',   danger: 2, desc: 'Promises the real copy is coming. It never is.',            weak: 'Real content from the first draft.' },
    { id: 'loading',       name: 'Still Loading', danger: 3, desc: 'Spins forever. Explains nothing.',                          weak: 'Skeletons, feedback, honest progress.' },
    { id: 'error_404',     name: '404',           danger: 2, desc: 'Got lost and took your users along.',                       weak: 'Helpful empty and error states.' },
    { id: 'logo_bigger',   name: 'Logo Bigger',   danger: 4, desc: 'Grows a little in every review round.',                     weak: 'Hierarchy that makes the brand obvious.' },
    { id: 'scope_creep',   name: 'Scope Creep',   danger: 5, desc: 'Just one more small thing. Then another.',                  weak: 'Clear scope and honest trade-offs.' },
    { id: 'deadline',      name: 'Deadline',      danger: 5, desc: 'Was due yesterday. Still running at you.',                  weak: 'Short rounds, real screens, early.' },
    { id: 'dark_pattern',  name: 'Dark Pattern',  danger: 4, desc: 'Pre-checks boxes when nobody is looking.',                  weak: 'Design that earns the click.' }
  ];

  /* ---------- pixel canvases: <canvas class="px" data-sprite data-anim data-fps data-scale> ---------- */
  var animated = [];
  function paint(c, anim, i) {
    var name = c.dataset.sprite, s = PX.sprite(name), sc = +(c.dataset.scale || 2);
    if (c.width !== s.w) { c.width = s.w; c.height = s.h; c.style.width = s.w * sc + 'px'; c.style.height = s.h * sc + 'px'; }
    var x = c.getContext('2d'); x.clearRect(0, 0, s.w, s.h);
    if (!s.placeholder) x.drawImage(PX.frameCanvas(name, anim, i, c.dataset.flip ? 'flip' : ''), 0, 0);
  }
  function mount(c) {
    var anim = c.dataset.anim || Object.keys(PX.sprite(c.dataset.sprite).frames)[0];
    paint(c, anim, 0);
    if (c.dataset.fps && PX.frames(c.dataset.sprite, anim).length > 1 && !reduce) animated.push({ c: c, anim: anim, fps: +c.dataset.fps });
  }
  function tick(now) { animated.forEach(function (a) { var n = PX.frames(a.c.dataset.sprite, a.c.dataset.anim || a.anim).length, i = Math.floor(now / 1000 * a.fps) % n; if (i !== a.i) { a.i = i; paint(a.c, a.c.dataset.anim || a.anim, i); } }); requestAnimationFrame(tick); }

  /* ---------- bestiary cards ---------- */
  var beasts = $('beasts');
  BEASTS.forEach(function (b) {
    var el = document.createElement('button'); el.type = 'button'; el.className = 'beast reveal'; el.setAttribute('aria-label', b.name + '. ' + b.desc + ' Weakness: ' + b.weak + ' Press to let Blue Cursor handle it.');
    var dots = ''; for (var i = 1; i <= 5; i++) dots += '<i' + (i <= b.danger ? ' class="on"' : '') + '></i>';
    el.innerHTML = '<span class="danger" title="Danger ' + b.danger + ' of 5" aria-hidden="true">' + dots + '</span>' +
      '<span class="stage"><canvas class="px mon" data-sprite="' + b.id + '" data-anim="move" data-fps="6" data-scale="' + (matchMedia('(max-width: 760px)').matches ? 2 : 3) + '" data-flip="" aria-hidden="true"></canvas><span class="stamp" aria-hidden="true">Handled</span></span>' +
      '<span class="name">' + b.name + '</span><p class="desc">' + b.desc + '</p><p class="weak"><b>Weakness</b>' + b.weak + '</p>';
    var mon = el.querySelector('.mon'); mon.removeAttribute('data-flip');
    el.addEventListener('pointerenter', function () { if (!el.classList.contains('kicked')) mon.dataset.anim = 'hit'; });
    el.addEventListener('pointerleave', function () { mon.dataset.anim = 'move'; });
    el.addEventListener('click', function () {
      if (el.classList.contains('kicked')) return;
      el.classList.remove('back'); el.classList.add('kicked'); mon.dataset.anim = 'hit'; bump();
      if (!reduce) { var r = mon.getBoundingClientRect(); PX.fling(b.id, r.left + r.width / 2, r.top + r.height / 2, +mon.dataset.scale, .8); }
      setTimeout(function () { el.classList.remove('kicked'); el.classList.add('back'); mon.dataset.anim = 'move'; }, reduce ? 1800 : 2600);
    });
    beasts.appendChild(el);
  });

  document.querySelectorAll('canvas[data-sprite]').forEach(mount);
  if (!reduce) requestAnimationFrame(tick);

  /* ---------- the scene ---------- */
  var note = $('throw-note'), score = $('score'), footScore = $('foot-score'), start = $('start'), total = 0, lastMine = null;
  var hudFixed = $('hud-fixed');
  function bump() { total++; footScore.textContent = total; hudFixed.textContent = ('000' + total).slice(-4); }
  var scene = new window.BCScene($('scene'), {
    hud: false,
    onFix: function (n, e) {
      bump();
      if (n % 5 === 0) score.textContent = 'Problems fixed: ' + n + '. Your effort: 0.';
      if (e && e.mine) {
        note.innerHTML = '<b>' + e.label + '</b> handled. Now send us the real one.';
        start.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Our problem: ' + e.label.toLowerCase());
        lastMine = e.label;
      }
    }
  });
  window.bcScene = scene;
  $('throw').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var inp = $('problem'), said = scene.throwProblem(inp.value);
    note.innerHTML = '<b>' + said + '</b> is on its way. Keep walking.';
    inp.value = '';
  });

  /* ---------- pixel mouse cursors ---------- */
  function cursorUrl(name, scale) { var s = PX.sprite(name); if (s.placeholder) return null; var c = document.createElement('canvas'); c.width = s.w * scale; c.height = s.h * scale; var x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(PX.frameCanvas(name, Object.keys(s.frames)[0], 0, ''), 0, 0, c.width, c.height); return c.toDataURL(); }
  if (fine) {
    var arrow = cursorUrl('cursor_px', 2), hand = cursorUrl('pointer_hand', 2), css = '';
    if (arrow) css += 'html{cursor:url(' + arrow + ') 0 0,auto}';
    if (hand) css += 'a,button,.beast,[role=button]{cursor:url(' + hand + ') 10 0,pointer}';
    if (arrow) css += 'input[type=text]{cursor:text}';
    if (css) { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }
  }

  /* ---------- top bar, reveals, the walker on the map ---------- */
  var bar = $('bar'), walker = $('walker'), map = $('map'), stops = document.querySelectorAll('.stop');
  function onScroll() {
    bar.classList.toggle('scrolled', window.scrollY > 16);
    if (!walker || !map) return;
    var r = map.getBoundingClientRect(), vh = innerHeight, p = Math.max(0, Math.min(1, (vh * .85 - r.top) / (vh * .6)));
    var max = r.width - walker.offsetWidth;
    walker.style.transform = 'translateX(' + Math.round(p * max / 4) * 4 + 'px)';
    stops.forEach(function (s, i) { s.classList.toggle('active', p >= (i + .5) / 3.4); });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll, { passive: true }); onScroll();
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (entries) { var k = 0; entries.forEach(function (en) { if (!en.isIntersecting) return; var e = en.target; e.style.transitionDelay = Math.min(k++, 5) * 70 + 'ms'; e.classList.add('in'); io.unobserve(e); setTimeout(function () { e.style.transitionDelay = ''; }, 900); }); }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- easter egg: the Konami code starts a boss rush ---------- */
  var code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], at = 0;
  function toast(msg) { var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3600); }
  document.addEventListener('keydown', function (e) {
    at = (e.key === code[at] || e.key.toLowerCase() === code[at]) ? at + 1 : (e.key === code[0] ? 1 : 0);
    if (at === code.length) { at = 0; window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); scene.rush(10); toast('Boss rush! Blue Cursor has this.'); }
  });
})();
