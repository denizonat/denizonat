/* Blue Cursor: page behaviour around the scene. */
(function () {
  'use strict';
  var PX = window.BCPixels, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var EMAIL = 'hello@bluecursor.agency'; /* PLACEHOLDER: replace with the real address (also in index.html) */

  /* ---------- boss fights: the real problems. Edit the copy here. ----------
     quote = how a founder says it, looks = how it shows up, fix = what we do, ask = what is prefilled in the form */
  var BOSSES = [
    { id: 'boss_funnel', name: 'The Leaky Funnel', quote: 'People sign up and never come back.',
      looks: 'Signups go up, active users do not, and nobody can say where people drop off.',
      fix: ['We map the first session, step by step.', 'We cut everything between signup and first value.', 'You get an onboarding flow, designed screen by screen.'],
      ask: 'People sign up but do not become active users.' },
    { id: 'boss_stare', name: 'The Blank Stare', quote: 'Nobody gets what we do.',
      looks: 'Visitors read the page, nod and leave. Every demo starts with ten minutes of explaining.',
      fix: ['We find the one sentence that lands.', 'We redesign the first screen around it.', 'Your website and your product tell the same story.'],
      ask: 'People do not understand what our product does.' },
    { id: 'boss_franken', name: 'The Frankenproduct', quote: 'Every screen looks like a different app.',
      looks: 'Three button styles, five greys, and each new feature adds one more. The product grew faster than its design.',
      fix: ['We audit what exists and keep what works.', 'We build one system: tokens, components, rules.', 'Designers and developers ship the same thing.'],
      ask: 'Our product looks inconsistent from screen to screen.' },
    { id: 'boss_bottleneck', name: 'The Design Bottleneck', quote: 'Developers are waiting on designs.',
      looks: 'The founder designs at midnight. Tickets sit in "needs design". Releases slip for reasons nobody planned.',
      fix: ['A designer inside your team, not beside it.', 'Weekly rounds with real screens.', 'Specs developers can build from without a meeting.'],
      ask: 'Design is slowing our team down.' },
    { id: 'boss_pile', name: 'The Feature Pile', quote: 'We kept adding. Now nobody can find anything.',
      looks: 'There is a "More" menu inside the "More" menu. New users feel lost and old users build workarounds.',
      fix: ['We look at what people actually use.', 'We rebuild navigation around their jobs.', 'We cut or hide the rest, with reasons.'],
      ask: 'Our product has become too complicated to use.' },
    { id: 'boss_demo', name: 'The Demo Day Dragon', quote: 'The demo is in two weeks and it looks unfinished.',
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
  function tick(now) { animated.forEach(function (a) { if (a.c.dataset.paused === '1') return; var n = PX.frames(a.c.dataset.sprite, a.c.dataset.anim || a.anim).length, i = Math.floor(now / 1000 * a.fps) % n; if (i !== a.i) { a.i = i; paint(a.c, a.c.dataset.anim || a.anim, i); } else if (a.v !== a.c.dataset.variant) { a.v = a.c.dataset.variant; paint(a.c, a.c.dataset.anim || a.anim, i); } }); requestAnimationFrame(tick); }

  /* ---------- boss cards ---------- */
  var small = matchMedia('(max-width: 700px)').matches, POW = ['POW!', 'BAM!', 'WHAM!', 'BONK!', 'ZAP!'];
  var bossWrap = $('bosses'), hasBuff = !PX.sprite('cursor_buff').placeholder;
  BOSSES.forEach(function (b) {
    var card = document.createElement('article'); card.className = 'boss reveal'; card.dataset.hp = '3';
    card.innerHTML =
      '<button class="arena" type="button" aria-label="Send Blue Cursor at ' + b.name + '">' +
        '<span class="hp" aria-hidden="true"><b>' + b.name + '</b><span><i></i></span></span>' +
        '<canvas class="px champ" data-sprite="cursor" data-anim="idle" data-fps="2" data-scale="2" aria-hidden="true"></canvas>' +
        '<canvas class="px mon" data-sprite="' + b.id + '" data-anim="move" data-fps="6" data-scale="' + (small ? 2 : 3) + '" aria-hidden="true"></canvas>' +
        '<span class="stamp" aria-hidden="true">Handled</span><span class="prompt" aria-hidden="true">Click to fight</span>' +
      '</button>' +
      '<div class="boss-body"><h3>' + b.quote + '</h3><p class="looks">' + b.looks + '</p>' +
        '<p class="how">How we beat it</p><ul class="fix">' + b.fix.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
        '<button class="boss-cta" type="button">This is our problem</button></div>';
    var arena = card.querySelector('.arena'), mon = card.querySelector('.mon'), champ = card.querySelector('.champ'), ticks = card.querySelectorAll('.fix li');
    if (!reduce) mon.dataset.variant = 'ink';   /* an unknown silhouette until it scrolls into view */
    function strike(sprite, anim, fps) { champ.dataset.sprite = sprite; champ.dataset.anim = anim; champ.dataset.fps = fps; champ.width = 0; }
    function win() {
      card.classList.add('beaten'); bump();
      if (!reduce) { var r = mon.getBoundingClientRect(); PX.fling(b.id, r.left + r.width / 2, r.top + r.height / 2, +mon.dataset.scale, .85); }
      strike(hasBuff ? 'cursor_buff' : 'cursor', hasBuff ? 'flex' : 'cheer', 6);
      ticks.forEach(function (li, i) { setTimeout(function () { li.classList.add('on'); }, reduce ? 0 : 350 + i * 220); });
      setTimeout(function () { strike('cursor', 'idle', 2); }, 1700);
      if (!reduce) setTimeout(function () { card.classList.remove('beaten', 'busy'); card.classList.add('back'); card.dataset.hp = '3'; mon.dataset.anim = 'move'; }, 5200);
    }
    arena.addEventListener('click', function () {
      if (card.classList.contains('busy')) return; card.classList.add('busy'); card.classList.remove('back');
      if (reduce) { card.dataset.hp = '0'; win(); return; }
      var n = 0;
      (function hit() {
        n++; mon.dataset.anim = 'hit'; card.dataset.hp = String(3 - n);
        if (n % 2 && hasBuff) strike('cursor_buff', 'punch', 12); else strike('cursor', 'kick', 12);
        champ.style.transform = 'translateX(' + (small ? 20 : 46) + 'px)';
        arena.classList.remove('shake'); void arena.offsetWidth; arena.classList.add('shake');
        var w = document.createElement('span'); w.className = 'pow'; w.setAttribute('aria-hidden', 'true'); w.textContent = POW[(n + b.id.length) % POW.length]; w.style.left = (24 + n * 6) + '%'; w.style.top = (26 + (n % 2) * 12) + '%'; arena.appendChild(w); setTimeout(function () { w.remove(); }, 520);
        setTimeout(function () { champ.style.transform = ''; strike('cursor', 'idle', 2); if (n < 3) { mon.dataset.anim = 'move'; setTimeout(hit, 170); } else win(); }, 330);
      })();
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
      tell(); if (el.classList.contains('kicked')) return; el.classList.add('kicked'); bump();
      if (!reduce) { var r = mon.getBoundingClientRect(); PX.fling(b.id, r.left + r.width / 2, r.top + r.height / 2, 2, .8); }
      setTimeout(function () { el.classList.remove('kicked'); mon.dataset.anim = 'move'; }, reduce ? 1800 : 2600);
    });
    beasts.appendChild(el);
  });
  beasts.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; noteFor = null; minionNote.innerHTML = noteHome; });

  document.querySelectorAll('canvas[data-sprite]').forEach(mount);
  if (!reduce) requestAnimationFrame(tick);

  /* ---------- the scene ---------- */
  var note = $('throw-note'), score = $('score'), footScore = $('foot-score'), start = $('start'), total = 0, lastMine = null;
  var hudFixed = $('hud-fixed');
  function bump() { total++; footScore.textContent = total; hudFixed.textContent = ('000' + total).slice(-4); }
  var scene = new window.BCScene($('scene'), {
    hud: false,
    onUlt: function () { var c = document.querySelector('.console'); if (!c || reduce) return; c.classList.remove('ult'); void c.offsetWidth; c.classList.add('ult'); note.innerHTML = '<b>ULTIMATE.</b> Select all. Delete.'; },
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
    if (hand) css += 'a,button,.arena,.minion,.chip,.coinopt,.chip input,.coinopt input,.stop .pin,[role=button]{cursor:url(' + hand + ') 10 0,pointer}';
    if (arrow) css += 'input[type=text],input[type=email],textarea{cursor:text}';
    if (css) { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }
  }

  /* ---------- top bar, reveals, the walker on the map ---------- */
  var bar = $('bar'), walker = $('walker'), map = $('map'), stops = document.querySelectorAll('.stop'), walkTo = null;
  function onScroll() {
    bar.classList.toggle('scrolled', window.scrollY > 16);
    if (!walker || !map) return;
    var r = map.getBoundingClientRect(), vh = innerHeight, p = Math.max(0, Math.min(1, (vh * .85 - r.top) / (vh * .6)));
    var max = r.width - walker.offsetWidth, x = walkTo != null ? Math.min(max, walkTo) : p * max;
    walker.style.transform = 'translateX(' + Math.round(x / 4) * 4 + 'px)';
    stops.forEach(function (s, i) { s.classList.toggle('active', walkTo != null ? Math.abs(s.offsetLeft - walkTo) < 8 : p >= (i + .5) / 3.4); });
  }
  if (walker && !reduce) walker.style.transition = 'transform .4s steps(10)';
  stops.forEach(function (s) {   /* point at a level and Blue Cursor walks there */
    s.addEventListener('pointerenter', function () { walkTo = s.offsetLeft; onScroll(); });
    s.addEventListener('pointerleave', function () { walkTo = null; onScroll(); });
  });
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll, { passive: true }); onScroll();

  /* loading in: scanline reveals, typed labels, silhouettes that become monsters */
  function arrived(e, delay) {
    e.style.setProperty('--d', delay + 'ms'); e.classList.add('in');
    if (e.classList.contains('boss')) {
      var mon = e.querySelector('.mon');
      setTimeout(function () { mon.dataset.variant = 'white'; }, delay + 520);
      setTimeout(function () { delete mon.dataset.variant; var f = document.createElement('span'); f.className = 'fresh'; f.setAttribute('aria-hidden', 'true'); f.textContent = 'new entry'; e.appendChild(f); setTimeout(function () { f.remove(); }, 1700); }, delay + 630);
    }
  }
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); if (map) map.classList.add('in'); }
  else {
    var io = new IntersectionObserver(function (entries) { var k = 0; entries.forEach(function (en) { if (!en.isIntersecting) return; var e = en.target; io.unobserve(e); if (e === map) { map.classList.add('in'); return; } arrived(e, Math.min(k++, 7) * 80); }); }, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
    els.forEach(function (e) { io.observe(e); }); if (map) io.observe(map);
  }

  /* ---------- New game: the project form ---------- */
  var FORM_ENDPOINT = '';   /* optional: a URL that accepts a JSON POST (Formspree, your own API). Empty = build an email instead. */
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
      if (e.target.name === 'budget') speak(COINS[e.target.value] || 'Noted.');
      if (e.target.name === 'needs') {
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
      scene.hold = true; scene.kick();
      dlg.showModal(); $('ng-company').focus();
    }
    openGame = open;
    function close() { if (dlg.open) dlg.close(); }
    dlg.addEventListener('close', function () { scene.hold = false; scene.kick(); if (opener && opener.focus) opener.focus(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
    document.querySelectorAll('[data-newgame]').forEach(function (a) { a.addEventListener('click', function (e) { if (!dlg.showModal) return; e.preventDefault(); open(a); }); });

    function values() {
      var fd = new FormData(form);
      return { company: (fd.get('company') || '').trim(), email: (fd.get('email') || '').trim(), needs: fd.getAll('needs'), budget: fd.get('budget') || '', boss: (fd.get('boss') || '').trim() };
    }
    function saveFile(v) { return ['NEW GAME · Blue Cursor', 'Player:  ' + v.company, 'Email:   ' + v.email, 'Quests:  ' + v.needs.join(', '), 'Coins:   ' + v.budget, 'Boss:    ' + (v.boss || 'not described yet')].join('\n'); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = values(), fields = form.querySelectorAll('.ng-field'), first = null;
      if (!v.company) { bad(fields[0], $('ng-company')); first = first || $('ng-company'); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) { bad(fields[1], $('ng-email')); first = first || $('ng-email'); }
      if (!v.needs.length) { bad(fields[2]); first = first || fields[2].querySelector('input'); }
      if (!v.budget) { bad(fields[3]); first = first || fields[3].querySelector('input'); }
      if (first) { speak('Almost. Check the red ones.'); status.textContent = 'Some answers are missing.'; first.focus(); return; }
      var text = saveFile(v);
      function finish(sent) {
        form.hidden = true; done.hidden = false;
        $('ng-save').textContent = text;
        $('ng-done-title').textContent = sent ? 'Quest accepted.' : 'Quest ready.';
        $('ng-done-lede').textContent = sent ? 'We have your save file. We reply by email with a plan, a timeline and a price.' : 'One step left: send this save file to us and we take it from there.';
        $('ng-mail').hidden = sent; $('ng-addr').parentNode.hidden = sent;
        $('ng-mail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('New project: ' + v.company) + '&body=' + encodeURIComponent(text);
        var ch = $('ng-cheer'); if (buff) { ch.dataset.sprite = 'cursor_buff'; ch.dataset.anim = 'flex'; ch.width = 0; }
        $('ng-done-title').focus();
      }
      if (FORM_ENDPOINT) {
        status.textContent = 'Saving...';
        fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(v) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); finish(true); })
          .catch(function () { status.textContent = 'Could not send it from here. Use email instead.'; finish(false); });
      } else finish(false);
    });
    $('ng-copy').addEventListener('click', function () {
      var btn = this, text = $('ng-save').textContent;
      function ok() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy save file'; }, 1600); }
      function fallback() { var r = document.createRange(); r.selectNodeContents($('ng-save')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected. Press copy'; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
    });
    $('ng-addr').textContent = EMAIL;
  })();

  /* ---------- easter egg: the Konami code starts a boss rush ---------- */
  var code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], at = 0;
  function toast(msg) { var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3600); }
  document.addEventListener('keydown', function (e) {
    at = (e.key === code[at] || e.key.toLowerCase() === code[at]) ? at + 1 : (e.key === code[0] ? 1 : 0);
    if (at === code.length) { at = 0; window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); scene.rush(10); toast('Boss rush! Blue Cursor has this.'); }
  });
})();
