/* Blue Cursor: page behaviour around the scene. */
(function () {
  'use strict';
  var PX = window.BCPixels, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (id) { return document.getElementById(id); };
  function sfx(name) { if (window.BCSfx) window.BCSfx.play(name); }   /* silent unless the visitor turned sound on */
  var EMAIL = 'denizonatworks@gmail.com';   /* the contact address (also in index.html) */

  /* ---------- boss fights: the real problems. Edit the copy here. ----------
     quote = how a founder says it, looks = how it shows up, fix = what we do, ask = what is prefilled in the form,
     fight = how Blue Cursor beats it in the card: patch, undo, select, brawl, shrink or ult */
  var BOSSES = [
    { id: 'boss_funnel', fight: 'patch', name: 'The Leaky Funnel', quote: 'People sign up and never come back.',
      looks: 'Signups go up, active users do not, and nobody can say where people drop off.',
      fix: ['We map the first session, step by step.', 'We cut everything between signup and first value.', 'You get an onboarding flow, designed screen by screen.'],
      ask: 'People sign up but do not become active users.' },
    { id: 'boss_stare', fight: 'undo', name: 'The Blank Stare', quote: 'Nobody gets what we do.',
      looks: 'Visitors read the page, nod and leave. Every demo starts with ten minutes of explaining.',
      fix: ['We find the one sentence that lands.', 'We redesign the first screen around it.', 'Your website and your product tell the same story.'],
      ask: 'People do not understand what our product does.' },
    { id: 'boss_franken', fight: 'select', name: 'The Frankenproduct', quote: 'Every screen looks like a different app.',
      looks: 'Three button styles, five greys, and each new feature adds one more. The product grew faster than its design.',
      fix: ['We audit what exists and keep what works.', 'We build one system: tokens, components, rules.', 'Designers and developers ship the same thing.'],
      ask: 'Our product looks inconsistent from screen to screen.' },
    { id: 'boss_bottleneck', fight: 'brawl', name: 'The Design Bottleneck', quote: 'Developers are waiting on designs.',
      looks: 'The founder designs at midnight. Tickets sit in "needs design". Releases slip for reasons nobody planned.',
      fix: ['A designer inside your team, not beside it.', 'Weekly rounds with real screens.', 'Specs developers can build from without a meeting.'],
      ask: 'Design is slowing our team down.' },
    { id: 'boss_pile', fight: 'shrink', name: 'The Feature Pile', quote: 'We kept adding. Now nobody can find anything.',
      looks: 'There is a "More" menu inside the "More" menu. New users feel lost and old users build workarounds.',
      fix: ['We look at what people actually use.', 'We rebuild navigation around their jobs.', 'We cut or hide the rest, with reasons.'],
      ask: 'Our product has become too complicated to use.' },
    { id: 'boss_demo', fight: 'ult', name: 'The Demo Day Dragon', quote: 'The demo is in two weeks and it looks unfinished.',
      looks: 'It works. It does not look like it works. Investors and first customers decide in seconds.',
      fix: ['A focused sprint on the screens people will see.', 'A prototype that looks and feels real.', 'Planned backwards from your date.'],
      ask: 'We have a demo or launch coming and the product looks unfinished.' }
  ];
  /* the small everyday ones (the same monsters Blue Cursor fights in the hero) */
  var BEASTS = [
    { id: 'bad_ux',        name: 'Bad UX',        desc: 'Points five ways at once. Users pick the sixth: leaving.',  weak: 'user flows mapped before a single pixel.' },
    { id: 'ugly_ui',       name: 'Ugly UI',       desc: 'Believes more gradients means more premium.',               weak: 'a calm, consistent visual system.' },
    { id: 'scary_spacing', name: 'Scary Spacing', desc: '8px here, 13px there, 7px for luck.',                       weak: 'one spacing scale, no exceptions.' },
    { id: 'popup',         name: 'Pop-up',        desc: 'Asks for your email before saying hello.',                  weak: 'asking once, at the right moment.' },
    { id: 'cookie_banner', name: 'Cookie Banner', desc: 'Covers half the screen and calls it a welcome.',            weak: 'a small, honest consent pattern.' },
    { id: 'lorem_ipsum',   name: 'Lorem Ipsum',   desc: 'Promises the real copy is coming. It never is.',            weak: 'real content from the first draft.' },
    { id: 'loading',       name: 'Still Loading', desc: 'Spins forever. Explains nothing.',                          weak: 'skeletons, feedback, honest progress.' },
    { id: 'error_404',     name: '404',           desc: 'Got lost and took your users along.',                       weak: 'helpful empty and error states.' },
    { id: 'logo_bigger',   name: 'Logo Bigger',   desc: 'Grows a little in every review round.',                     weak: 'hierarchy that makes the brand obvious.' },
    { id: 'scope_creep',   name: 'Scope Creep',   desc: 'Just one more small thing. Then another.',                  weak: 'clear scope and honest trade-offs.' },
    { id: 'deadline',      name: 'Deadline',      desc: 'Was due yesterday. Still running at you.',                  weak: 'short rounds with real screens, early.' },
    { id: 'dark_pattern',  name: 'Dark Pattern',  desc: 'Pre-checks boxes when nobody is looking.',                  weak: 'design that earns the click.' }
  ];
  var openGame = null;   /* set by the New game form below */

  /* ---------- high scores: results. Edit the rows here. ----------
     SAMPLE DATA. Replace with real results, then set SCORES_ARE_SAMPLE to false (that removes the "Demo mode" tag).
     slug = its case file, the <article data-case="..."> in index.html, boss = which boss was beaten (an id from BOSSES),
     score = the number, unit = what it measures, time = how long it took */
  var SCORES_ARE_SAMPLE = true;
  var SCORES = [
    { slug: 'fintech-app', player: 'Fintech app', quest: 'Onboarding flow', boss: 'boss_funnel', score: '+38%', unit: 'signups that finish setup', time: '6 weeks',
      quote: 'We were losing half our signups before they saw the product. Six weeks later the funnel was the thing we stopped talking about.', who: 'Founder, fintech app' },
    { slug: 'b2b-dashboard', player: 'B2B dashboard', quest: 'Design system', boss: 'boss_franken', score: '3x', unit: 'faster from design to build', time: '8 weeks',
      quote: 'Four designers had built four products. Now a new screen takes an afternoon and nobody can tell who made it.', who: 'Head of product, B2B dashboard' },
    { slug: 'health-startup', player: 'Health startup', quest: 'Prototype', boss: 'boss_demo', score: '9 days', unit: 'from idea to investor demo', time: '9 days',
      quote: 'We walked into the pitch with something people could click. Nobody asked to see the slides.', who: 'CEO, health startup' },
    { slug: 'developer-tool', player: 'Developer tool', quest: 'Product UI', boss: 'boss_pile', score: '-41%', unit: 'fewer "where is it" tickets', time: '5 weeks',
      quote: 'Same features, a third of the menu. Support noticed before we announced anything.', who: 'CTO, developer tool' }
  ];

  /* ---------- pixel canvases: <canvas class="px" data-sprite data-anim data-fps data-scale> ---------- */
  var animated = [];
  function paint(c, anim, i) {
    var name = c.dataset.sprite, s = PX.sprite(name), sc = +(c.dataset.scale || 2);
    if (c.width !== s.w) { c.width = s.w; c.height = s.h; c.style.width = s.w * sc + 'px'; c.style.height = s.h * sc + 'px'; }
    var x = c.getContext('2d'); x.clearRect(0, 0, s.w, s.h);
    if (!s.placeholder) x.drawImage(PX.frameCanvas(name, anim, i, c.dataset.variant || (c.dataset.flip ? 'flip' : '')), 0, 0);
  }
  function mount(c) {
    var anim = c.dataset.anim || Object.keys(PX.sprite(c.dataset.sprite).frames)[0];
    paint(c, anim, 0);
    if (c.dataset.fps && PX.frames(c.dataset.sprite, anim).length > 1 && !reduce) animated.push({ c: c, anim: anim, fps: +c.dataset.fps });
  }
  function unmount(c) { animated = animated.filter(function (a) { return a.c !== c; }); c.remove(); }
  function tick(now) {
    animated.forEach(function (a) {
      var c = a.c; if (c.dataset.paused === '1') return;
      var anim = c.dataset.anim || a.anim, key = c.dataset.sprite + '|' + anim;
      if (key !== a.key) { a.t0 = a.key ? now : 0; a.key = key; a.i = -1; }   /* a new animation starts at its first frame */
      var n = PX.frames(c.dataset.sprite, anim).length, i = Math.floor((now - a.t0) / 1000 * (+c.dataset.fps || a.fps)) % n;
      if (i !== a.i || a.v !== c.dataset.variant) { a.i = i; a.v = c.dataset.variant; paint(c, anim, i); }
    });
    requestAnimationFrame(tick);
  }

  /* ---------- boss cards ----------
     Every boss is beaten its own way (b.fight): patch = clicks that plug the leaks, undo = Ctrl+Z until it never happened,
     select = select and Delete, brawl = fists and sneakers, shrink = scaled down then kicked out, ult = select all and the rainbow beam. */
  var small = matchMedia('(max-width: 700px)').matches, POW = ['POW!', 'BAM!', 'WHAM!', 'BONK!'];
  var bossWrap = $('bosses'), hasBuff = !PX.sprite('cursor_buff').placeholder;
  BOSSES.forEach(function (b) {
    var card = document.createElement('article'); card.className = 'boss reveal'; card.dataset.hp = '3';
    card.innerHTML =
      '<button class="arena" type="button" aria-label="Send Blue Cursor at ' + b.name + '">' +
        '<span class="hp" aria-hidden="true"><b>' + b.name + '</b><span><i></i></span></span>' +
        '<canvas class="px champ" data-sprite="cursor" data-anim="idle" data-fps="2" data-scale="2" aria-hidden="true"></canvas>' +
        '<canvas class="px mon" data-sprite="' + b.id + '" data-anim="move" data-fps="6" data-scale="' + (small ? 2 : 3) + '" aria-hidden="true"></canvas>' +
        '<span class="fx" aria-hidden="true"></span>' +
        '<span class="stamp" aria-hidden="true">Handled</span><span class="prompt" aria-hidden="true">Click to fight</span>' +
      '</button>' +
      '<div class="boss-body"><h3>' + b.quote + '</h3><p class="looks">' + b.looks + '</p>' +
        '<p class="how">How we beat it</p><ul class="fix">' + b.fix.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
        '<button class="boss-cta" type="button">This is our problem</button></div>';
    var arena = card.querySelector('.arena'), mon = card.querySelector('.mon'), champ = card.querySelector('.champ'), fx = card.querySelector('.fx'), ticks = card.querySelectorAll('.fix li');
    if (!reduce) mon.dataset.variant = 'ink';   /* an unknown silhouette until it scrolls into view */
    var words = 0;
    function at(ms, fn) { setTimeout(fn, ms); }
    function strike(sprite, anim, fps) { champ.dataset.sprite = sprite; champ.dataset.anim = anim; champ.dataset.fps = fps; }
    function rest() { champ.style.transform = ''; strike('cursor', 'idle', 2); }
    function box() { return { x: mon.offsetLeft, y: mon.offsetTop, w: mon.offsetWidth, h: mon.offsetHeight }; }
    function reach() { return Math.max(18, Math.round((mon.offsetLeft - champ.offsetLeft - champ.offsetWidth) * .8) + 16); }
    function lunge(sprite, anim, fps) { strike(sprite, anim, fps); champ.style.transform = 'translateX(' + reach() + 'px)'; at(90, function () { sfx(anim === 'punch' ? 'punch' : anim === 'kick' ? 'kick' : 'click'); }); at(330, rest); }
    function tap(anim, sound) { strike('cursor', anim || 'click', 10); if (sound !== '') sfx(sound || (anim === 'select' ? 'marquee' : 'click')); at(330, rest); }
    function hurt(hp) { card.dataset.hp = String(hp); mon.dataset.anim = 'hit'; at(260, function () { if (!card.classList.contains('beaten')) mon.dataset.anim = 'move'; }); }
    function shake() { arena.classList.remove('shake'); void arena.offsetWidth; arena.classList.add('shake'); }
    function flash() { mon.dataset.variant = 'white'; at(100, function () { if (mon.dataset.variant === 'white') delete mon.dataset.variant; }); }
    function say(txt, x, y) { var m = box(), w = document.createElement('span'); w.className = 'pow'; w.textContent = txt; w.style.left = Math.round(x == null ? m.x - 8 + (words % 3) * 14 : x) + 'px'; w.style.top = Math.round(y == null ? m.y - 4 + (words % 2) * 22 : y) + 'px'; words++; fx.appendChild(w); at(620, function () { w.remove(); }); }
    function add(cls, html, x, y) { var e = document.createElement('span'); e.className = cls; e.innerHTML = html || ''; e.style.left = Math.round(x) + 'px'; e.style.top = Math.round(y) + 'px'; fx.appendChild(e); return e; }
    function prop(sprite, fps, scale, x, y) { var c = document.createElement('canvas'), sp = PX.sprite(sprite); c.className = 'px prop'; c.dataset.sprite = sprite; c.dataset.anim = Object.keys(sp.frames)[0]; if (fps) c.dataset.fps = fps; c.dataset.scale = scale; c.style.left = Math.round(x - sp.w * scale / 2) + 'px'; c.style.top = Math.round(y - sp.h * scale / 2) + 'px'; fx.appendChild(c); mount(c); return c; }
    function keys(labels, x, y) { var k = add('keys', labels.map(function (l) { return '<i>' + l + '</i>'; }).join(''), x, y); k.press = function () { sfx('key'); k.classList.add('down'); at(170, function () { k.classList.remove('down'); }); }; return k; }
    function marquee(pad) { var m = box(), q = add('marquee', '<i></i><i></i><i></i><i></i>', 0, 0); q.fit = function (sc) { var w = m.w * sc, h = m.h * sc, p = (pad == null ? .08 : pad); q.style.left = Math.round(m.x + (m.w - w) / 2 + w * p) + 'px'; q.style.top = Math.round(m.y + (m.h - h) + h * p * 1.4) + 'px'; q.style.width = Math.round(w * (1 - 2 * p)) + 'px'; q.style.height = Math.round(h * (1 - p * 1.4)) + 'px'; }; q.fit(1); void q.offsetWidth; q.classList.add('on'); return q; }
    function center() { var r = mon.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }

    var FIGHTS = {
      /* fists and sneakers, then out of the window */
      brawl: function () { var n = 0; (function hit() { n++; hurt(3 - n); if (n % 2 && hasBuff) lunge('cursor_buff', 'punch', 12); else lunge('cursor', 'kick', 12); shake(); say(n === 3 ? 'POP!' : POW[(n + b.id.length) % POW.length]); at(n < 3 ? 500 : 330, n < 3 ? hit : function () { win({ fling: 1 }); }); })(); },
      /* three clicks plug three leaks; the fixed funnel turns blue and leaves on its own */
      patch: function () { var spots = [[.34, .5], [.64, .62], [.5, .3]], n = 0; (function hit() { var m = box(), sp = spots[n]; n++; lunge('cursor', 'click', 10); at(140, function () { hurt(3 - n); sfx('plug'); prop('check', 0, small ? 2 : 3, m.x + m.w * sp[0], m.y + m.h * sp[1]).classList.add('pop'); say(n < 3 ? 'PLUG!' : 'SEALED!'); }); if (n < 3) at(520, hit); else at(560, function () { mon.dataset.variant = 'blue'; fx.classList.add('clear'); at(380, function () { mon.classList.add('leave'); sfx('whoosh'); at(620, function () { win({}); }); }); }); })(); },
      /* Ctrl+Z, three times: it steps back to before it existed */
      undo: function () { var k = keys(['Ctrl', 'Z'], champ.offsetLeft + 4, champ.offsetTop - 34), n = 0; (function hit() { var m = box(); n++; tap('click', ''); k.press(); at(60, function () { sfx('undo'); }); hurt(3 - n); flash(); var rw = prop('rewind', 6, 3, m.x + m.w / 2 + n * 30, m.y + 8); at(420, function () { unmount(rw); }); say(n < 3 ? 'UNDO!' : 'GONE!', m.x - 30 + n * 18); if (n < 3) { mon.style.transform = 'translateX(' + n * 30 + 'px)'; at(540, hit); } else { mon.classList.add('leave'); at(560, function () { win({}); }); } })(); },
      /* select, Delete, clean */
      select: function () { var m = box(), q = marquee(); tap('select'); hurt(2); say('SELECT', m.x - 20, m.y - 8);
        at(620, function () { var k = keys(['Del'], m.x - (small ? 44 : 58), m.y + m.h * .34); q.classList.add('armed'); tap('click'); at(150, function () { k.press(); hurt(1); say('DELETE', m.x - 20, m.y + 30); }); });
        at(1300, function () { flash(); hurt(0); sfx('delete'); at(110, function () { mon.style.visibility = 'hidden'; q.classList.add('gone'); [0, 1, 2].forEach(function (i) { var d = prop('dust', 12, small ? 2 : 3, m.x + m.w * (.25 + i * .25), m.y + m.h * (.78 - (i % 2) * .3)); at(320, function () { unmount(d); }); }); say('CLEAN!', m.x + 10, m.y + 20); }); at(520, function () { win({}); }); }); },
      /* scaled down, twice, until it is small enough to kick */
      shrink: function () { var q = marquee(0), sizes = [.66, .4], n = 0; (function hit() { n++; if (n < 3) { tap('select', 'shrink'); hurt(3 - n); mon.style.transform = 'scale(' + sizes[n - 1] + ')'; q.fit(sizes[n - 1]); say(n === 1 ? 'LESS!' : 'EVEN LESS!', box().x - 34 + n * 10); at(620, hit); } else { q.classList.add('gone'); lunge('cursor', 'kick', 12); at(150, function () { hurt(0); shake(); say('SHIP IT!'); }); at(330, function () { win({ fling: 1, scale: sizes[1] }); }); } })(); },
      /* the last boss gets the ultimate: select all, then the beam */
      ult: function () { var m = box(), q, k; hurt(2); if (hasBuff) lunge('cursor_buff', 'punch', 12); else lunge('cursor', 'kick', 12); shake(); say('BAM!');
        at(560, function () { sfx('charge'); strike(hasBuff ? 'cursor_buff' : 'cursor', hasBuff ? 'flex' : 'cheer', 8); k = keys(['Ctrl', 'A'], champ.offsetLeft + 4, champ.offsetTop - 34); q = marquee(); q.classList.add('armed'); at(220, function () { k.press(); if (!small) say('SELECT ALL', champ.offsetLeft + 6, champ.offsetTop - 70); }); });
        at(1380, function () { var x0 = champ.offsetLeft + champ.offsetWidth - 8, beam = add('beam', '', x0, champ.offsetTop + champ.offsetHeight * .38); beam.style.width = (arena.clientWidth - x0 + 8) + 'px'; arena.classList.remove('ulting'); void arena.offsetWidth; arena.classList.add('ulting'); sfx('beam'); shake(); hurt(0); mon.dataset.variant = 'white'; say('ZAP!', m.x + m.w * .2, m.y - 6); });
        at(1840, function () { mon.style.visibility = 'hidden'; if (q) q.classList.add('gone'); var cols = ['confetti', 'confetti_r', 'confetti_n']; for (var i = 0; i < 12; i++) { var c = prop(cols[i % 3], 10, 3, m.x + m.w * (.2 + .6 * ((i * 37) % 10) / 10), m.y + m.h * (.25 + .4 * ((i * 53) % 10) / 10)); c.classList.add('confetto'); c.style.setProperty('--dx', (((i * 29) % 11) - 5) * 14 + 'px'); c.style.setProperty('--up', -(20 + (i * 17) % 50) + 'px'); c.style.animationDelay = (i % 4) * 40 + 'ms'; } });
        at(2150, function () { win({}); }); }
    };
    function win(o) {
      o = o || {}; card.classList.add('beaten'); bump();
      if (o.fling && !reduce) { var c = center(); PX.fling(b.id, c[0], c[1], +mon.dataset.scale * (o.scale || 1), .85); sfx('whoosh'); }
      at(reduce ? 0 : 260, function () { sfx('win'); });
      champ.style.transform = ''; strike(hasBuff ? 'cursor_buff' : 'cursor', hasBuff ? 'flex' : 'cheer', 6);
      ticks.forEach(function (li, i) { at(reduce ? 0 : 350 + i * 220, function () { li.classList.add('on'); }); });
      fx.classList.add('clear');   /* keys, frames and patches go; words and confetti finish on their own */
      at(1700, rest);
      if (!reduce) at(5200, function () {
        fx.querySelectorAll('canvas').forEach(unmount); fx.innerHTML = ''; fx.classList.remove('clear'); arena.classList.remove('ulting'); words = 0;
        mon.classList.remove('leave'); mon.style.transform = ''; mon.style.visibility = ''; delete mon.dataset.variant; mon.dataset.anim = 'move';
        card.classList.remove('beaten', 'busy'); card.classList.add('back'); card.dataset.hp = '3';
      });
    }
    arena.addEventListener('click', function () {
      if (card.classList.contains('busy')) return; card.classList.add('busy'); card.classList.remove('back');
      if (reduce) { card.dataset.hp = '0'; win(); return; }
      delete mon.dataset.variant; (FIGHTS[b.fight] || FIGHTS.brawl)();
    });
    card.querySelector('.boss-cta').addEventListener('click', function () { if (openGame) openGame(this, b.ask); else location.hash = '#contact'; });
    bossWrap.appendChild(card);
  });
  /* phones show the bosses as a swipeable row: keep the little pager in step */
  (function () {
    var pager = $('boss-pager'); if (!pager) return;
    pager.innerHTML = BOSSES.map(function () { return '<i></i>'; }).join('') + '<span>Swipe for the next boss</span>';
    var pips = pager.querySelectorAll('i'), label = pager.querySelector('span');
    function page() { var c = bossWrap.firstElementChild, step = c.offsetWidth + (parseFloat(getComputedStyle(bossWrap).columnGap) || 0), k = Math.round(bossWrap.scrollLeft / Math.max(1, step)); pips.forEach(function (p, i) { p.classList.toggle('on', i === k); }); label.textContent = k >= pips.length - 1 ? 'Boss ' + pips.length + ' of ' + pips.length : 'Swipe for the next boss'; }
    bossWrap.addEventListener('scroll', page, { passive: true }); window.addEventListener('resize', page, { passive: true }); page();
  })();

  /* ---------- minions ---------- */
  var beasts = $('beasts'), minionNote = $('minion-note'), noteHome = minionNote.innerHTML, noteFor = null;
  function file(name, desc, weak) { minionNote.innerHTML = '<p class="mn-name">' + name + '</p><p class="mn-desc">' + desc + '</p><p class="mn-weak">' + (weak ? 'Weak against: ' + weak : '') + '</p>'; if (!reduce) { minionNote.classList.remove('pop'); void minionNote.offsetWidth; minionNote.classList.add('pop'); } }
  BEASTS.forEach(function (b) {
    var el = document.createElement('button'); el.type = 'button'; el.className = 'minion'; el.setAttribute('aria-label', b.name + '. ' + b.desc + ' We answer with ' + b.weak);
    el.innerHTML = '<span class="tile"><canvas class="px" data-sprite="' + b.id + '" data-anim="move" data-fps="6" data-scale="2" aria-hidden="true"></canvas></span><span>' + b.name + '</span>';
    var mon = el.querySelector('canvas');
    function tell() { if (noteFor !== b.id) { noteFor = b.id; file(b.name, b.desc, b.weak.replace(/\.$/, '')); } if (!el.classList.contains('kicked')) mon.dataset.anim = 'hit'; }
    function hush() { mon.dataset.anim = 'move'; }
    el.addEventListener('pointerenter', tell); el.addEventListener('focus', tell); el.addEventListener('pointerleave', hush); el.addEventListener('blur', hush);
    el.addEventListener('click', function () {
      tell(); if (el.classList.contains('kicked')) return; el.classList.add('kicked'); bump(); sfx('kick'); sfx('whoosh');
      if (!reduce) { var r = mon.getBoundingClientRect(); PX.fling(b.id, r.left + r.width / 2, r.top + r.height / 2, 2, .8); }
      setTimeout(function () { el.classList.remove('kicked'); mon.dataset.anim = 'move'; }, reduce ? 1800 : 2600);
    });
    beasts.appendChild(el);
  });
  beasts.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; noteFor = null; minionNote.innerHTML = noteHome; });

  /* ---------- high scores ----------
     An arcade table. Point at a row (or focus it, or use the arrow keys) and the card next to it replays that fight;
     click it and its case file opens. The last row is the visitor's: it opens the form. */
  var scoreboard = (function () {
    var list = $('score-rows'), card = $('replay'); if (!list || !card) return null;
    var RANK = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'], cur = -1, rows = [];
    function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function bossName(id) { for (var i = 0; i < BOSSES.length; i++) if (BOSSES[i].id === id) return BOSSES[i].name; return 'Boss'; }
    if (!SCORES_ARE_SAMPLE) document.querySelectorAll('.demo').forEach(function (d) { d.hidden = true; });
    SCORES.forEach(function (r, i) {
      var li = document.createElement('li');
      li.innerHTML = '<a class="score" href="#case-' + r.slug + '"><span class="rk">' + RANK[i] + '</span><span class="pl">' + esc(r.player) + '</span><span class="qs">' + esc(r.quest) + '</span>' +
        '<b class="sc">' + esc(r.score) + '</b><span class="un">' + esc(r.unit) + '</span></a>';
      list.appendChild(li); rows.push(li.firstChild);
    });
    var you = document.createElement('li');
    you.innerHTML = '<a class="score you" href="#contact" data-newgame><span class="rk">' + RANK[SCORES.length] + '</span><span class="pl">You</span><span class="qs">Your product</span>' +
      '<b class="sc">???</b><span class="un"><i>Insert coin</i></span></a>';
    list.appendChild(you); rows.push(you.firstChild);

    var foe = $('ko-foe'), ko = card.querySelector('.ko'), kicker = $('rp-kicker'), name = $('rp-name'), quote = $('rp-quote'), who = $('rp-who'), meta = $('rp-meta'), cta = $('rp-cta'), more = $('rp-open');
    var champ = card.querySelector('.ko-champ'), youSprite = card.querySelector('.ko-you'), fallT = 0;
    var gaps = {};
    function gap(id) {   /* empty columns on the right of the knocked-out frame: tipped over, that is how far it floats above the ground */
      if (id in gaps) return gaps[id];
      var c = PX.frameCanvas(id, 'hit', 0), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, x, y;
      for (x = c.width - 1; x >= 0; x--) for (y = 0; y < c.height; y++) if (d[(y * c.width + x) * 4 + 3]) return (gaps[id] = c.width - 1 - x);
      return (gaps[id] = 0);
    }
    function select(i, quiet) {
      if (i === cur) return; cur = i;
      rows.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      var r = SCORES[i], open = !r;
      ko.classList.toggle('open', open); youSprite.hidden = !open; cta.hidden = !open; who.hidden = open; meta.hidden = open; more.hidden = open;
      champ.dataset.anim = open ? 'idle' : 'cheer';
      if (open) {
        kicker.textContent = 'Open slot'; name.textContent = 'Your boss here';
        quote.textContent = 'This row is free. Tell us what stands in your way and we will put a number next to your name.';
      } else {
        kicker.textContent = 'Boss beaten'; name.textContent = bossName(r.boss);
        quote.textContent = '\u201C' + r.quote + '\u201D'; who.textContent = r.who;
        meta.innerHTML = '<span>' + esc(r.quest) + '</span><span>Cleared in ' + esc(r.time) + '</span>';
        more.href = '#case-' + r.slug;
        foe.dataset.sprite = r.boss; foe.dataset.anim = 'hit'; paint(foe, 'hit', 0);
        ko.style.setProperty('--drop', gap(r.boss) * (+foe.dataset.scale || 2) + 'px');
        clearTimeout(fallT); ko.classList.remove('down');
        if (reduce || quiet) ko.classList.add('down');
        else { void ko.offsetWidth; fallT = setTimeout(function () { ko.classList.add('down'); }, 200); }   /* one last hit, then it tips over */
      }
      if (!quiet && !reduce) { card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop'); }
    }
    rows.forEach(function (b, i) {
      b.addEventListener('focus', function () { select(i); });
      if (fine) b.addEventListener('mouseenter', function () { select(i); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!d) return;
        e.preventDefault(); rows[(i + d + rows.length) % rows.length].focus();
      });
    });
    select(0, true);

    /* the numbers count up when the board scrolls in */
    var cells = rows.slice(0, SCORES.length).map(function (b, i) {
      var m = /^(\D*)(\d+)(.*)$/.exec(SCORES[i].score); return m ? { el: b.querySelector('.sc'), pre: m[1], n: +m[2], post: m[3] } : null;
    });
    var counting = !reduce && 'IntersectionObserver' in window;
    if (counting) cells.forEach(function (c) { if (c) c.el.textContent = c.pre + '0' + c.post; });
    function arrive(delay) {
      if (!counting) return; counting = false;
      cells.forEach(function (c, i) {
        if (!c) return;
        setTimeout(function () {
          var k = 0, N = 12, t = setInterval(function () {
            k++; c.el.textContent = c.pre + Math.round(c.n * k / N) + c.post;
            if (k >= N) { clearInterval(t); sfx('coin'); c.el.classList.add('hit'); }
          }, 45);
        }, delay + 420 + i * 240);
      });
    }
    return { arrive: arrive };
  })();

  document.querySelectorAll('canvas[data-sprite]').forEach(mount);
  if (!reduce) requestAnimationFrame(tick);

  /* ---------- the scene ---------- */
  var note = $('throw-note'), score = $('score'), footScore = $('foot-score'), start = $('start'), total = 0, lastMine = null;
  var hudFixed = $('hud-fixed');
  function bump() { total++; footScore.textContent = total; hudFixed.textContent = ('000' + total).slice(-4); }
  /* the visitor's own words go in as text, never as HTML */
  function say(label, rest) { var b = document.createElement('b'); b.textContent = label; note.textContent = ''; note.appendChild(b); note.appendChild(document.createTextNode(rest)); }
  var scene = new window.BCScene($('scene'), {
    hud: false,
    onSfx: function (name) { if (!document.hidden && window.scrollY < innerHeight * .7 && !document.body.classList.contains('casing')) sfx(name); },
    onUlt: function () { var c = document.querySelector('.console'); if (!c || reduce) return; c.classList.remove('ult'); void c.offsetWidth; c.classList.add('ult'); note.innerHTML = '<b>ULTIMATE.</b> Select all. Delete.'; },
    onFix: function (n, e) {
      bump();
      if (n % 5 === 0) score.textContent = 'Problems fixed: ' + n + '. Your effort: 0.';
      if (e && e.mine) {
        say(e.label, ' handled. Now send us the real one.');
        start.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Our problem: ' + e.label.toLowerCase());
        lastMine = e.label;
      }
    }
  });
  window.bcScene = scene;
  $('throw').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var inp = $('problem'), said = scene.throwProblem(inp.value); sfx('throw');
    say(said, ' is on its way. Keep walking.');
    inp.value = '';
  });

  /* ---------- pixel mouse cursors ---------- */
  function cursorUrl(name, scale) { var s = PX.sprite(name); if (s.placeholder) return null; var c = document.createElement('canvas'); c.width = s.w * scale; c.height = s.h * scale; var x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(PX.frameCanvas(name, Object.keys(s.frames)[0], 0, ''), 0, 0, c.width, c.height); return c.toDataURL(); }
  if (fine) {   /* the rules are in site.css (html.cur-arrow, html.cur-hand); here we only draw the pictures */
    var arrow = cursorUrl('cursor_px', 2), hand = cursorUrl('pointer_hand', 2), de = document.documentElement;
    if (arrow) { de.style.setProperty('--cur-arrow', 'url(' + arrow + ') 0 0'); de.classList.add('cur-arrow'); }
    if (hand) { de.style.setProperty('--cur-hand', 'url(' + hand + ') 10 0'); de.classList.add('cur-hand'); }
  }

  /* ---------- top bar ---------- */
  var bar = $('bar'), map = $('map');
  function onBar() { bar.classList.toggle('scrolled', window.scrollY > 16); }
  window.addEventListener('scroll', onBar, { passive: true }); onBar();

  /* ---------- the world map ----------
     A winding road with three level tiles. Blue Cursor walks it as you scroll (or to the level you point at), turns the road blue behind him
     and picks up the coins. Wide screens: the road runs left to right. Narrow screens: it zigzags down, phone-game style.
     Everything is laid out here from the board's width; the road and the props are drawn on one low-resolution canvas. */
  var worldMap = (function () {
    var board = $('map-board'), cv = $('map-canvas'), walker = $('walker');
    if (!map || !board || !cv || !walker || !cv.getContext) return null;
    var stops = [].slice.call(map.querySelectorAll('.stop')), S = 2, k = cv.getContext('2d'), PAL = window.BC_PAL || {};
    var INK = PAL.k || '#16151f', SAND = '#ffe9d2', DASH = PAL.c || '#d9a066', WALKED = PAL.L || '#cfdcff', BLUE = PAL.b || '#2a5bff';
    var geo = null, base = null, cur = 0, drawn = reduce ? 1 : 0, started = reduce, hoverT = null, raf = 0, last = 0, lastW = 0, sparks = [], facing = 1, seen = false;
    var ground = (PX.sprite('cursor').meta || {}).ground || [14, 41], cw = PX.sprite('cursor').w;
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    function disc(x, y, r, color) { k.fillStyle = color; for (var dy = -r; dy <= r; dy++) { var hw = Math.floor(Math.sqrt(r * r - dy * dy) + .4); k.fillRect(x - hw, y + dy, hw * 2 + 1, 1); } }
    function rnd(seed) { var v = seed; return function () { v = (v * 16807 + 11) % 2147483647; return (v % 100000) / 100000; }; }
    function at(t) {
      var g = geo, d = clamp(t) * g.total, lo = 0, hi = g.len.length - 1, mid;
      while (hi - lo > 1) { mid = (lo + hi) >> 1; if (g.len[mid] <= d) lo = mid; else hi = mid; }
      var f = (d - g.len[lo]) / Math.max(.0001, g.len[hi] - g.len[lo]);
      return [g.pts[lo][0] + (g.pts[hi][0] - g.pts[lo][0]) * f, g.pts[lo][1] + (g.pts[hi][1] - g.pts[lo][1]) * f, g.pts[hi][0] - g.pts[lo][0]];
    }
    function layout() {
      var W = board.clientWidth; if (!W) return; lastW = W;
      var tall = W < 820, pts = [], i, n, H, nodes, rects = [];
      map.classList.add('live'); map.classList.toggle('tall', tall);
      var cards = stops.map(function (st) { return st.querySelector('.stop-card'); });
      cards.forEach(function (c) { c.style.width = (tall ? Math.max(150, Math.min(330, W - 124 - 14)) : Math.min(290, Math.round(W * .3))) + 'px'; });
      var hs = cards.map(function (c) { return c.offsetHeight; }), ws = cards.map(function (c) { return c.offsetWidth; });
      if (tall) {   /* zigzag down: left, right, left */
        var xl = 62, xr = W - 62, D = Math.max(250, Math.max.apply(null, hs) + 104), y1 = Math.max(160, hs[0] / 2 + 88), ya = 30, yb = y1 + 2.55 * D;
        var ease = function (f) { return f * f * (3 - 2 * f); };   /* the road lingers at each side, so the cards next to the tiles stay clear */
        var fx = function (y) { if (y <= y1) return xl; var q = (y - y1) / D, seg = Math.floor(q), a = seg % 2 ? xr : xl, b2 = seg % 2 ? xl : xr; return a + (b2 - a) * (1 - Math.cos(Math.PI * ease(q - seg))) / 2; };
        H = yb + 64; n = 300;
        for (i = 0; i <= n; i++) { var y = ya + (yb - ya) * i / n; pts.push([fx(y), y]); }
        nodes = [[xl, y1], [xr, y1 + D], [xl, y1 + 2 * D]];
      } else {      /* a wave from left to right: valley, peak, valley */
        var Amp = 76, yPeak = 30 + hs[1] + 18 + 44, ym = yPeak + Amp, x0 = 34, x1 = W - 92;
        var fy = function (u) { return ym + Amp * Math.cos(2 * Math.PI * (u - .17) / .66); };
        H = yPeak + 2 * Amp + 44 + 18 + Math.max(hs[0], hs[2]) + 30; n = 320;
        for (i = 0; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, fy(i / n)]);
        nodes = [.17, .5, .83].map(function (u) { return [x0 + (x1 - x0) * u, fy(u)]; });
      }
      var len = [0]; for (i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      geo = { W: W, H: H, tall: tall, pts: pts, len: len, total: len[len.length - 1], nodes: nodes };
      geo.nodeT = nodes.map(function (p) { var best = 0, bd = 1e9; for (var j = 0; j < pts.length; j++) { var d = Math.hypot(pts[j][0] - p[0], pts[j][1] - p[1]); if (d < bd) { bd = d; best = j; } } return len[best] / geo.total; });
      geo.road = []; for (var d2 = 0; d2 <= geo.total; d2 += S) { var q = at(d2 / geo.total); geo.road.push([Math.round(q[0] / S), Math.round(q[1] / S)]); }
      board.style.height = Math.round(H) + 'px';
      cv.width = Math.ceil(W / S); cv.height = Math.ceil(H / S); cv.style.width = cv.width * S + 'px'; cv.style.height = cv.height * S + 'px';
      stops.forEach(function (st, j) {
        var x = Math.round(nodes[j][0]), y = Math.round(nodes[j][1]), side = tall ? (j === 1 ? 'left' : 'right') : (j === 1 ? 'above' : 'below');
        st.style.left = x + 'px'; st.style.top = y + 'px'; st.classList.remove('above', 'below', 'left', 'right'); st.classList.add(side);
        rects.push([x - 50, y - 50, x + 50, y + 50]);
        rects.push(side === 'below' ? [x - ws[j] / 2, y + 62, x + ws[j] / 2, y + 62 + hs[j]] : side === 'above' ? [x - ws[j] / 2, y - 62 - hs[j], x + ws[j] / 2, y - 62] : side === 'right' ? [x + 62, y - hs[j] / 2, x + 62 + ws[j], y + hs[j] / 2] : [x - 62 - ws[j], y - hs[j] / 2, x - 62, y + hs[j] / 2]);
      });
      /* signpost at the start, flag at the end */
      var p0 = pts[0], p1 = pts[pts.length - 1];
      geo.sign = tall ? [p0[0] + 74, p0[1] + 46] : [p0[0] + 30, p0[1] - 18];
      geo.flag = tall ? [p1[0] + 44, p1[1] + 16] : [p1[0] + 46, p1[1] - 4];
      rects.push([geo.sign[0] - 36, geo.sign[1] - 62, geo.sign[0] + 36, geo.sign[1]], [geo.flag[0] - 30, geo.flag[1] - 82, geo.flag[0] + 30, geo.flag[1]]);
      /* coins along the road, between the tiles */
      geo.coins = []; var marks = [0].concat(geo.nodeT, [1]);
      for (i = 0; i < marks.length - 1; i++) [.25, .5, .75].forEach(function (f) { var t = marks[i] + (marks[i + 1] - marks[i]) * f, c = at(t); if (t * geo.total < 60 || (1 - t) * geo.total < 50) return; for (var j = 0; j < nodes.length; j++) if (Math.hypot(nodes[j][0] - c[0], nodes[j][1] - c[1]) < 66) return; geo.coins.push({ t: t, x: c[0], y: c[1] }); });
      /* props: scattered on a jittered grid, never on the road, a tile or a card */
      var r = rnd(tall ? 23 : 11), PS = tall ? 1 : 2, cell = tall ? 44 : 78, props = [];
      function free(x, y, hw, hh) {   /* the prop's box: x +- hw, y - hh .. y */
        if (x - hw < 8 || x + hw > W - 8 || y - hh < 10 || y > H - 8) return false;
        for (var j = 0; j < rects.length; j++) { var q2 = rects[j]; if (x + hw > q2[0] - 8 && x - hw < q2[2] + 8 && y > q2[1] - 8 && y - hh < q2[3] + 8) return false; }
        for (j = 0; j < geo.road.length; j += 3) { var rx = geo.road[j][0] * S, ry = geo.road[j][1] * S; if (rx > x - hw - 22 && rx < x + hw + 22 && ry > y - hh - 20 && ry < y + 22) return false; }
        return true;
      }
      function put(name, x, y) { var sp = PX.sprite(name), hw = sp.w * S * PS / 2, hh = sp.h * S * PS; if (!free(x, y, hw, hh)) return false; props.push({ name: name, x: x, y: y, ps: PS }); rects.push([x - hw, y - hh, x + hw, y]); return true; }
      for (i = 0; i < 40; i++) if (put('map_pond', 30 + r() * (W - 60), 40 + r() * (H - 60))) break;
      var kinds = ['map_tree', 'map_tree', 'map_pine', 'map_pine', 'map_bush', 'map_bush', 'map_rock', 'map_tuft', 'map_tuft', 'map_flower'];
      for (var gy = cell * .6; gy < H; gy += cell) for (var gx = cell * .5; gx < W; gx += cell) { var kind = kinds[Math.floor(r() * kinds.length)], jx = (r() - .5) * cell * .7, jy = (r() - .5) * cell * .6; if (r() < .62) put(kind, gx + jx, gy + jy); }
      props.sort(function (m, o) { return m.y - o.y; });
      base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height; var bx = base.getContext('2d'); bx.imageSmoothingEnabled = false;
      props.forEach(function (o) { if (o.name === 'map_pond') return; var sp = PX.sprite(o.name); bx.drawImage(PX.frameCanvas(o.name, 'idle', 0, ''), Math.round(o.x / S - sp.w * o.ps / 2), Math.round(o.y / S - sp.h * o.ps), sp.w * o.ps, sp.h * o.ps); });
      var sg = PX.sprite('sign'), sx = Math.round(geo.sign[0] / S - sg.w / 2), sy = Math.round(geo.sign[1] / S - sg.h), bd2 = (sg.meta || {}).board || [2, 4, 30, 13], tx = PX.textCanvas('small', 'START', INK);
      bx.drawImage(PX.frameCanvas('sign', 'idle', 0, ''), sx, sy); bx.drawImage(tx, sx + bd2[0] + Math.round((bd2[2] - tx.width) / 2), sy + bd2[1] + Math.round((bd2[3] - tx.height) / 2));
      geo.pond = props.filter(function (o) { return o.name === 'map_pond'; })[0] || null;
      cur = clamp(cur); place(false); draw(performance.now());
    }
    function place(moving) {
      var p = at(cur), q = at(cur + (cur > .99 ? -.004 : .004)), dx = (q[0] - p[0]) * (cur > .99 ? -1 : 1);
      if (moving && Math.abs(dx) > .15) facing = dx * (moving > 0 ? 1 : -1) >= 0 ? 1 : -1;
      if (facing < 0) walker.dataset.variant = 'flip'; else delete walker.dataset.variant;
      var x = Math.round(p[0] / S) * S - (facing < 0 ? (cw - ground[0]) : ground[0]) * 2, y = Math.round(p[1] / S) * S - ground[1] * 2 + 4;
      walker.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      var end = cur > .985 && !moving;
      walker.dataset.anim = moving ? 'walk' : end ? 'cheer' : 'idle'; walker.dataset.fps = moving ? 10 : end ? 4 : 2;
      if (reduce) paint(walker, 'idle', 0);
    }
    function draw(now) {
      var g = geo, j, n = g.road.length, nd = Math.floor(n * drawn), nc = Math.floor(n * Math.min(cur, drawn)), f = Math.floor(now / 170);
      k.clearRect(0, 0, cv.width, cv.height); k.imageSmoothingEnabled = false;
      for (j = 0; j < nd; j++) disc(g.road[j][0], g.road[j][1], 7, INK);
      for (j = nc; j < nd; j++) disc(g.road[j][0], g.road[j][1], 5, SAND);
      for (j = 0; j < nc; j++) disc(g.road[j][0], g.road[j][1], 5, WALKED);
      for (j = 0; j < nd; j++) if (j % 10 < 4) { k.fillStyle = j < nc ? BLUE : DASH; k.fillRect(g.road[j][0] - 1, g.road[j][1] - 1, 2, 2); }
      if (g.pond) { var ps = PX.sprite('map_pond'); k.drawImage(PX.frameCanvas('map_pond', 'idle', reduce ? 0 : Math.floor(f / 3) % 2, ''), Math.round(g.pond.x / S - ps.w * g.pond.ps / 2), Math.round(g.pond.y / S - ps.h * g.pond.ps), ps.w * g.pond.ps, ps.h * g.pond.ps); }
      k.drawImage(base, 0, 0);
      if (drawn >= 1) {
        var fl = PX.sprite('flag'), fx2 = Math.round(g.flag[0] / S - fl.w / 2), fy2 = Math.round(g.flag[1] / S - fl.h), won = cur > .985, tag = PX.textCanvas('small', won ? 'LIVE!' : 'GOAL', won ? BLUE : INK);
        k.drawImage(PX.frameCanvas('flag', 'wave', reduce ? 0 : f % 3, ''), fx2, fy2);
        k.drawImage(tag, fx2 + Math.round((fl.w - tag.width) / 2) + 1, fy2 - tag.height - 3);
      }
      var cs = PX.sprite('coin');
      g.coins.forEach(function (c, i) { if (c.t > drawn || c.t <= cur) return; k.drawImage(PX.frameCanvas('coin', 'idle', reduce ? 0 : (f + i) % 4, ''), Math.round(c.x / S - cs.w / 2), Math.round(c.y / S - cs.h / 2) - 1); });
      var sp = PX.sprite('sparkle');
      sparks = sparks.filter(function (o) { var a = (now - o.t0) / 80; if (a >= 4) return false; k.drawImage(PX.frameCanvas('sparkle', 'idle', Math.floor(a), ''), Math.round(o.x / S - sp.w / 2), Math.round(o.y / S - sp.h / 2) - 3 - Math.floor(a)); return true; });
    }
    function want() {
      if (hoverT != null) return hoverT;
      var r = board.getBoundingClientRect(), vh = innerHeight, g = geo;
      if (g.tall) { var y = vh * .56 - r.top, ya = g.pts[0][1], yb = g.pts[g.pts.length - 1][1], j = Math.round(clamp((y - ya) / (yb - ya)) * (g.pts.length - 1)); return g.len[j] / g.total; }
      return clamp((vh * .8 - r.top) / Math.min(vh * .62, r.height * .9 + 40));
    }
    function marks() { stops.forEach(function (st, j) { var d = cur >= geo.nodeT[j] - .006; if (d && !st.classList.contains('done') && !reduce && seen) sfx('level'); st.classList.toggle('done', d); if (drawn >= geo.nodeT[j] - .01) st.classList.add('in'); }); }
    function frame(now) {
      raf = 0; var dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
      if (started && drawn < 1) drawn = Math.min(1, drawn + dt / 1.2);
      var target = Math.min(want(), drawn), d = target - cur, moving = Math.abs(d) > .0012;
      if (moving) {
        var prev = cur; cur += Math.sign(d) * Math.min(Math.abs(d), Math.max(.22, Math.abs(d) * 5) * dt);
        if (cur > prev) geo.coins.forEach(function (c) { if (c.t > prev && c.t <= cur) { sparks.push({ x: c.x, y: c.y, t0: now }); if (seen) sfx('coin'); } });
        if (prev <= .985 && cur > .985 && seen) sfx('fanfare');
      }
      place(moving ? Math.sign(d) : 0); draw(now); marks();
      if (moving || (started && drawn < 1) || sparks.length) go();
    }
    function go() { if (!geo) return; if (reduce) { cur = want(); place(0); draw(0); marks(); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    layout();
    stops.forEach(function (st, j) {   /* point at a level and Blue Cursor walks there */
      st.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse' || !geo) return; hoverT = geo.nodeT[j]; go(); });
      st.addEventListener('pointerleave', function () { if (hoverT == null) return; hoverT = null; go(); });
    });
    window.addEventListener('scroll', go, { passive: true });
    window.addEventListener('resize', function () { if (board.clientWidth !== lastW) layout(); go(); }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); go(); });
    /* a slow heartbeat while the map is on screen: the flag waves, coins turn, the pond shimmers */
    if (!reduce && 'IntersectionObserver' in window) { new IntersectionObserver(function (en) { seen = en[0].isIntersecting; }).observe(board); setInterval(function () { if (seen && !raf && geo) draw(performance.now()); }, 170); }
    go();
    return { arrive: function () { started = true; go(); }, state: function () { return { cur: cur, drawn: drawn, tall: geo && geo.tall, coins: geo ? geo.coins.length : 0 }; } };
  })();
  window.bcMap = worldMap;

  /* loading in: scanline reveals, typed labels, silhouettes that become monsters */
  function arrived(e, delay) {
    e.style.setProperty('--d', delay + 'ms'); e.classList.add('in');
    if (e.id === 'hiscore' && scoreboard) scoreboard.arrive(delay);
    if (e.classList.contains('boss')) {
      var mon = e.querySelector('.mon');
      setTimeout(function () { mon.dataset.variant = 'white'; }, delay + 520);
      setTimeout(function () { delete mon.dataset.variant; var f = document.createElement('span'); f.className = 'fresh'; f.setAttribute('aria-hidden', 'true'); f.textContent = 'new entry'; e.appendChild(f); setTimeout(function () { f.remove(); }, 1700); }, delay + 630);
    }
  }
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); if (map) map.classList.add('in'); }
  else {
    var io = new IntersectionObserver(function (entries) { var k = 0; entries.forEach(function (en) { if (!en.isIntersecting) return; var e = en.target; io.unobserve(e); if (e === map) { map.classList.add('in'); if (worldMap) worldMap.arrive(); return; } if (worldMap && e.classList.contains('stop')) return; arrived(e, Math.min(k++, 7) * 80); }); }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    els.forEach(function (e) { io.observe(e); }); if (map) io.observe(map);
  }

  /* ---------- New game: the project form ---------- */
  /* Where the form goes: a Formspree address (https://formspree.io/f/...) or any URL that accepts a JSON POST.
     Empty = nothing is sent; the visitor gets an email draft instead. If sending fails, the email draft is the fallback too. */
  var FORM_ENDPOINT = 'https://formspree.io/f/meakedlv';
  (function () {
    var dlg = $('newgame'); if (!dlg) return;
    var form = $('ng-form'), done = $('ng-done'), say = $('ng-say'), status = $('ng-status'), opener = null;
    var buff = !PX.sprite('cursor_buff').placeholder, lastField = null;
    var QUESTS = {
      'Onboarding flow': 'The first five minutes. My favourite level.',
      'Product UI': 'The screens people live in. On it.',
      'Design system': 'One system, every screen. Good call.',
      'Prototype': 'Clickable in days. We test before we build.',
      'Website': 'A front door that explains itself. Yes.',
      'Not sure yet': 'Fine. Finding out is the first quest.'
    };
    var COINS = {
      'Under $5k': 'Small and sharp. We pick one thing and nail it.',
      '$5k to $10k': 'Enough for one solid level.',
      '$10k to $25k': 'Now we can clear a whole world.',
      '$25k and up': 'A full campaign. Let me stretch first.',
      'Not sure yet': 'No problem. We size it together.'
    };
    function speak(t) { if (say.textContent === t) return; say.textContent = t; say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop'); }
    /* coins: one spinning coin per budget step */
    dlg.querySelectorAll('.coins').forEach(function (box) {
      for (var i = 0; i < +box.dataset.n; i++) { var c = document.createElement('canvas'); c.className = 'px'; c.dataset.sprite = 'coin'; c.dataset.anim = 'idle'; c.dataset.fps = '8'; c.dataset.scale = '2'; c.dataset.paused = '1'; c.setAttribute('aria-hidden', 'true'); box.appendChild(c); mount(c); }
    });
    function syncCoins() { dlg.querySelectorAll('.coinopt').forEach(function (o) { var on = o.querySelector('input').checked; o.querySelectorAll('canvas').forEach(function (c) { c.dataset.paused = on ? '0' : '1'; }); }); }
    form.addEventListener('change', function (e) {
      syncCoins();
      var f = e.target.closest('.ng-field'); if (f) clearBad(f);
      if (e.target.name === 'budget') { sfx('coin'); speak(COINS[e.target.value] || 'Noted.'); }
      if (e.target.name === 'needs') {
        sfx(e.target.checked ? 'select' : 'drop');
        if (e.target.checked) {   /* "Not sure yet" stands alone: picking it clears the rest, picking anything else clears it */
          var unsure = e.target.value === 'Not sure yet';
          form.querySelectorAll('input[name=needs]:checked').forEach(function (o) { if (o !== e.target && (unsure || o.value === 'Not sure yet')) o.checked = false; });
        }
        var picked = form.querySelectorAll('input[name=needs]:checked').length;
        if (!e.target.checked) speak(picked ? 'Dropped. Lighter backpack.' : 'Empty backpack. Pick at least one.');
        else if (picked >= 4) speak('That is a full campaign. I brought snacks.');
        else speak(QUESTS[e.target.value] || 'Added to the quest log.');
      }
    });
    form.addEventListener('focusout', function (e) {   /* a word when a text field is filled in */
      var t = e.target, v = (t.value || '').trim(); if (!v) return;
      if (t.id === 'ng-company') speak('Nice to meet you, ' + (v.length > 22 ? v.slice(0, 22) + '...' : v) + '.');
      else if (t.id === 'ng-email' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) speak('Got it. I only write when it matters.');
      else if (t.id === 'ng-boss' && v.length > 12) speak('I can already picture it. Bring it on.');
    });
    form.addEventListener('focusin', function (e) { var f = e.target.closest('.ng-field'), t = e.target; if (!f || !f.dataset.say || f.classList.contains('bad')) return; if ((t.type === 'checkbox' || t.type === 'radio') && f.querySelector('input:checked')) return; if (f === lastField) return; lastField = f; speak(f.dataset.say); });
    form.addEventListener('input', function (e) { var f = e.target.closest('.ng-field'); if (f) clearBad(f); });
    function clearStatus() { if (!form.querySelector('.ng-field.bad')) status.textContent = ''; }
    form.addEventListener('input', clearStatus); form.addEventListener('change', clearStatus);
    function clearBad(f) { f.classList.remove('bad'); var er = f.querySelector('.ng-err'); if (er) er.hidden = true; }
    function bad(f, input) { f.classList.remove('bad'); void f.offsetWidth; f.classList.add('bad'); var er = f.querySelector('.ng-err'); if (er) { er.hidden = false; if (input) input.setAttribute('aria-describedby', er.id); } }
    function open(from, bossText) {
      opener = from || null;
      if (!dlg.showModal) { location.hash = '#contact'; return; }
      form.hidden = false; done.hidden = true; status.textContent = '';
      var boss = $('ng-boss'); if (bossText) boss.value = bossText; else if (lastMine && !boss.value) boss.value = lastMine.charAt(0) + lastMine.slice(1).toLowerCase();
      lastField = form.querySelector('.ng-field'); speak(bossText ? 'I know that boss. Tell me who is fighting it.' : 'Player one! Tell me about the quest.');
      scene.hold = true; scene.kick(); sfx('open');
      dlg.showModal(); $('ng-company').focus();
    }
    openGame = open;
    function close() { if (dlg.open) dlg.close(); }
    dlg.addEventListener('close', function () { sfx('close'); scene.hold = false; scene.kick(); if (opener && opener.focus) opener.focus(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
    document.querySelectorAll('[data-newgame]').forEach(function (a) { a.addEventListener('click', function (e) { if (!dlg.showModal) return; e.preventDefault(); open(a); }); });

    function values() {
      var fd = new FormData(form);
      return { company: (fd.get('company') || '').trim(), email: (fd.get('email') || '').trim(), needs: fd.getAll('needs'), budget: fd.get('budget') || '', boss: (fd.get('boss') || '').trim() };
    }
    var sending = false;
    function saveFile(v) { return ['NEW GAME · Blue Cursor', 'Player:  ' + v.company, 'Email:   ' + v.email, 'Quests:  ' + v.needs.join(', '), 'Coins:   ' + v.budget, 'Boss:    ' + (v.boss || 'not described yet')].join('\n'); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = values(), fields = form.querySelectorAll('.ng-field'), first = null;
      if (!v.company) { bad(fields[0], $('ng-company')); first = first || $('ng-company'); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) { bad(fields[1], $('ng-email')); first = first || $('ng-email'); }
      if (!v.needs.length) { bad(fields[2]); first = first || fields[2].querySelector('input'); }
      if (!v.budget) { bad(fields[3]); first = first || fields[3].querySelector('input'); }
      if (first) { sfx('error'); speak('Almost. Check the red ones.'); status.textContent = 'Some answers are missing.'; first.focus(); return; }
      var text = saveFile(v);
      function finish(sent) {
        form.hidden = true; done.hidden = false; sfx('fanfare');
        $('ng-save').textContent = text;
        $('ng-done-title').textContent = sent ? 'Quest accepted.' : 'Quest ready.';
        $('ng-done-lede').textContent = sent ? 'We have your save file. We reply by email with a plan, a timeline and a price.' : FORM_ENDPOINT ? 'We could not send it from here. One step left: email this save file to us and we take it from there.' : 'One step left: send this save file to us and we take it from there.';
        $('ng-mail').hidden = sent; $('ng-addr').parentNode.hidden = sent;
        var byHand = !sent && !!FORM_ENDPOINT; $('ng-byhand').hidden = !byHand; $('ng-cheer').hidden = byHand;   /* could not send: Blue Cursor carries the letter himself */
        $('ng-mail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('New project: ' + v.company) + '&body=' + encodeURIComponent(text);
        var ch = $('ng-cheer'); if (buff) { ch.dataset.sprite = 'cursor_buff'; ch.dataset.anim = 'flex'; ch.width = 0; }
        $('ng-done-title').focus();
      }
      if (!FORM_ENDPOINT || !window.fetch) { finish(false); return; }
      if (form.elements._gotcha && form.elements._gotcha.value) { finish(true); return; }   /* a bot filled the hidden field: say thanks, send nothing */
      if (sending) return;
      var btn = form.querySelector('[type=submit]'), ctl = window.AbortController ? new AbortController() : null, timer = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
      sending = true; btn.disabled = true; status.textContent = 'Saving...';
      function settle(ok) { clearTimeout(timer); sending = false; btn.disabled = false; status.textContent = ''; finish(ok); }
      fetch(FORM_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, signal: ctl ? ctl.signal : undefined,
        /* "email" is what Formspree replies to, "_subject" is the subject of the mail that lands in the inbox */
        body: JSON.stringify({ company: v.company, email: v.email, quests: v.needs.join(', '), budget: v.budget, boss: v.boss || 'not described yet', _subject: 'New project: ' + v.company })
      }).then(function (r) { if (!r.ok) throw new Error(r.status); settle(true); })
        .catch(function () { settle(false); });
    });
    $('ng-copy').addEventListener('click', function () {
      var btn = this, text = $('ng-save').textContent;
      function ok() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy save file'; }, 1600); }
      function fallback() { var r = document.createRange(); r.selectNodeContents($('ng-save')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected. Press copy'; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    });
    $('ng-addr').textContent = EMAIL;
  })();

  /* ---------- case files: every high score opens as its own page ----------
     The pages are the <article class="case"> blocks in index.html. A link to #case-... swaps the main page for that article,
     Back (the link, the browser button or Esc) brings the main page back where it was left. */
  (function () {
    var all = document.querySelectorAll('.case'); if (!all.length) return;
    var cur = null, backY = null, home = document.title;
    function jump(y) { try { window.scrollTo({ left: 0, top: y, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } }   /* no smooth scrolling between pages */
    function wanted() { var m = /^#case-([\w-]+)$/.exec(location.hash); return m ? document.querySelector('.case[data-case="' + m[1] + '"]') : null; }
    function route(first) {
      var next = wanted(); if (next === cur) return;
      if (cur) cur.classList.remove('open');
      if (next) {
        if (!cur) backY = first ? null : window.scrollY;
        next.classList.add('open'); document.body.classList.add('casing'); document.title = next.dataset.title + ' · Blue Cursor';
        jump(0);
        var h = next.querySelector('.case-title'); if (h && !first) h.focus({ preventScroll: true });
        if (!first) sfx('open');
      } else {
        document.body.classList.remove('casing'); document.title = home;
        window.dispatchEvent(new Event('resize'));   /* the map lays itself out again now that it has a size */
        var t = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
        if (t && t.id === 'scores' && backY !== null) jump(backY);
        else if (t) jump(Math.max(0, t.getBoundingClientRect().top + window.scrollY));
        else jump(0);
        sfx('close');
      }
      cur = next;
    }
    window.addEventListener('hashchange', function () { route(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur && !document.querySelector('dialog[open]')) location.hash = '#scores'; });
    route(true);
  })();

  /* ---------- sound: off by default, one switch in the top bar (or the M key) ---------- */
  (function () {
    var btn = $('sound'), A = window.BCSfx; if (!btn) return;
    if (!A || !A.supported) { btn.hidden = true; return; }
    var icon = btn.querySelector('canvas'), word = btn.querySelector('b');
    function show(on) { btn.setAttribute('aria-pressed', on ? 'true' : 'false'); word.textContent = on ? 'on' : 'off'; icon.dataset.sprite = on ? 'snd_on' : 'snd_off'; paint(icon, 'idle', 0); }
    function flip() { show(A.set(!(A.isOn() || A.wanted()))); }
    A.onchange = show; show(A.wanted());   /* a returning visitor who left it on sees it on; audio starts at their first tap */
    btn.addEventListener('click', flip);
    document.addEventListener('keydown', function (e) { if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ''))) flip(); });
    /* small interface sounds: a blip when the mouse lands on something clickable, a tick when it is pressed */
    var HOT = 'a, button, .chip, .coinopt, .pin', lastHot = null;
    document.addEventListener('mouseover', function (e) { var t = e.target.closest ? e.target.closest(HOT) : null; if (t === lastHot) return; lastHot = t; if (t) sfx('hover'); });
    document.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('a, button') : null; if (!t || t === btn || t.matches('.arena, .minion, .throw button, [data-newgame], [data-close], .boss-cta')) return; sfx('tap'); });
  })();

  /* ---------- easter egg: the Konami code starts a boss rush ---------- */
  var code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], at = 0;
  function toast(msg) { var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3600); }
  document.addEventListener('keydown', function (e) {
    at = (e.key === code[at] || e.key.toLowerCase() === code[at]) ? at + 1 : (e.key === code[0] ? 1 : 0);
    if (at === code.length) { at = 0; window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); scene.rush(10); sfx('fanfare'); toast('Boss rush! Blue Cursor has this.'); }
  });
})();
