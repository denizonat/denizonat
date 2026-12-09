/* Blue Cursor: the walking scene.
   A tiny side-scroller that plays itself. YOU keeps walking. BLUE CURSOR deals with whatever comes.
   Art lives in js/sprites.js (built from art/*.js). Everything is drawn on a low-resolution canvas and scaled up with crisp pixels. */
(function (root) {
  'use strict';
  var PAL = root.BC_PAL || {}, SPR = root.BC_SPRITES || (root.BC_SPRITES = {}), FONTS = root.BC_FONTS || (root.BC_FONTS = {});

  /* ---------- copy used inside the scene (edit freely) ---------- */
  var ENEMIES = {
    bad_ux:        { tag: 'BAD UX',          move: 'kick' },
    ugly_ui:       { tag: 'UGLY UI',         move: 'click' },
    scary_spacing: { tag: 'SCARY SPACING',   move: 'select' },
    popup:         { tag: 'POP-UP',          move: 'click' },
    cookie_banner: { tag: 'COOKIE BANNER',   move: 'kick' },
    lorem_ipsum:   { tag: 'LOREM IPSUM',     move: 'select' },
    loading:       { tag: 'STILL LOADING',   move: 'kick', fpsMove: 12 },
    error_404:     { tag: '404',             move: 'click' },
    logo_bigger:   { tag: 'LOGO BIGGER!',    move: 'shrink' },
    scope_creep:   { tag: 'SCOPE CREEP',     move: 'kick' },
    deadline:      { tag: 'DEADLINE',        move: 'kick', speed: 24, fpsMove: 10 },
    dark_pattern:  { tag: 'DARK PATTERN',    move: 'select' },
    gremlin:       { tag: 'A PROBLEM',       move: 'kick' }
  };
  var DECK = ['bad_ux', 'ugly_ui', 'scary_spacing', 'popup', 'cookie_banner', 'lorem_ipsum', 'loading', 'error_404', 'logo_bigger', 'scope_creep', 'deadline', 'dark_pattern'];
  var KEYWORDS = [[/UX|FLOW|CONFUS|CHURN|DROP|FUNNEL|ONBOARD/, 'bad_ux'], [/UI|UGLY|COLOU?R|FONT|LOOK/, 'ugly_ui'], [/SPAC|PADDING|MARGIN|ALIGN|LAYOUT|GAP/, 'scary_spacing'], [/POP|MODAL|BANNER AD/, 'popup'], [/COOKIE|GDPR|CONSENT/, 'cookie_banner'], [/LOREM|COPY|TEXT|CONTENT/, 'lorem_ipsum'], [/LOAD|SLOW|SPEED|PERF/, 'loading'], [/404|BUG|ERROR|BROKEN/, 'error_404'], [/LOGO|BRAND/, 'logo_bigger'], [/SCOPE|FEATURE|CREEP/, 'scope_creep'], [/DEADLINE|LATE|TIME|LAUNCH|ASAP/, 'deadline'], [/DARK|TRICK|SPAM/, 'dark_pattern']];
  var QUIPS = ['got it.', 'on it.', 'mine.', 'next.', 'handled.', 'easy.', 'fixed.', 'not today.', 'sorted.', 'you keep going.', 'all good.', 'bye.', 'done.', 'i\'ve got you.'];
  var YOU_LINES = ['nice day.', 'what a walk.', 'so peaceful.', 'did you hear that?', 'smooth road.', 'love this path.', 'la la la.', 'good coffee.', 'making progress.', 'was that a bird?', 'easy launch.', 'no blockers!'];
  var IMPACT = ['POW!', 'BONK!', 'ZAP!', 'BYE!', 'YEET!', 'WHAM!', 'NOPE!', 'OOF!'];
  var SIGNS = ['IDEA', 'MVP', 'BETA', 'LAUNCH', 'V2', 'SCALE'];

  /* ---------- tiny built-in font, used until art/font.js is loaded ---------- */
  var MINI = { h: 5, space: 2, gap: 1, glyphs: {} };
  (function () {
    var g = { A: '.#.|#.#|###|#.#|#.#', B: '##.|#.#|##.|#.#|##.', C: '.##|#..|#..|#..|.##', D: '##.|#.#|#.#|#.#|##.', E: '###|#..|##.|#..|###', F: '###|#..|##.|#..|#..', G: '.##|#..|#.#|#.#|.##', H: '#.#|#.#|###|#.#|#.#', I: '#|#|#|#|#', J: '..#|..#|..#|#.#|.#.', K: '#.#|#.#|##.|#.#|#.#', L: '#..|#..|#..|#..|###', M: '#...#|##.##|#.#.#|#...#|#...#', N: '#..#|##.#|#.##|#..#|#..#', O: '.#.|#.#|#.#|#.#|.#.', P: '##.|#.#|##.|#..|#..', Q: '.#.|#.#|#.#|.#.|..#', R: '##.|#.#|##.|#.#|#.#', S: '.##|#..|.#.|..#|##.', T: '###|.#.|.#.|.#.|.#.', U: '#.#|#.#|#.#|#.#|###', V: '#.#|#.#|#.#|#.#|.#.', W: '#...#|#...#|#.#.#|##.##|#...#', X: '#.#|#.#|.#.|#.#|#.#', Y: '#.#|#.#|.#.|.#.|.#.', Z: '###|..#|.#.|#..|###',
      0: '###|#.#|#.#|#.#|###', 1: '.#|##|.#|.#|.#', 2: '##.|..#|.#.|#..|###', 3: '##.|..#|.#.|..#|##.', 4: '#.#|#.#|###|..#|..#', 5: '###|#..|##.|..#|##.', 6: '.##|#..|###|#.#|###', 7: '###|..#|.#.|.#.|.#.', 8: '###|#.#|###|#.#|###', 9: '###|#.#|###|..#|##.',
      '.': '.|.|.|.|#', ',': '.|.|.|#|#', '!': '#|#|#|.|#', '?': '##.|..#|.#.|...|.#.', "'": '#|#|.|.|.', '-': '...|...|###|...|...', '+': '...|.#.|###|.#.|...', ':': '.|#|.|#|.', '/': '..#|..#|.#.|#..|#..', '%': '#.#|..#|.#.|#..|#.#' };
    Object.keys(g).forEach(function (k) { MINI.glyphs[k] = g[k].split('|'); });
  })();
  function font(name) { return FONTS[name] || (name === 'big' ? FONTS.small : null) || MINI; }

  /* ---------- sprite helpers ---------- */
  var cache = {};
  function placeholder(name) {
    var h = 0, i; for (i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997;
    var keys = ['r', 'o', 'v', 'n', 'x', 'y'], c = keys[h % keys.length], w = 22, hh = 26, rows = [];
    for (var y = 0; y < hh; y++) { var r = ''; for (var x = 0; x < w; x++) r += (y === 0 || y === hh - 1 || x === 0 || x === w - 1) ? 'k' : ((y === 8 && (x === 6 || x === 12)) ? 'k' : c); rows.push(r); }
    return { w: w, h: hh, frames: { move: [rows] }, placeholder: true };
  }
  function sprite(name) { return SPR[name] || (SPR[name] = placeholder(name)); }
  /* where a sprite stands: ax = the x inside the frame that sits on the character's position, hw = half body width, top = first non-empty row */
  function box(name) {
    var s = sprite(name); if (s._box) return s._box;
    var anim = s.frames.move || s.frames.walk || s.frames.idle || s.frames[Object.keys(s.frames)[0]], l = s.w, r = 0, t = s.h, f, y, x;
    for (f = 0; f < anim.length; f++) for (y = 0; y < s.h; y++) for (x = 0; x < s.w; x++) if (anim[f][y].charAt(x) !== '.') { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; }
    if (l > r) { l = 0; r = s.w - 1; t = 0; }
    var ax = (s.meta && s.meta.ground) ? s.meta.ground[0] : (l + r + 1) / 2;
    return (s._box = { ax: ax, hw: (r - l + 1) / 2, top: t, left: l, right: r, tall: s.h - t });
  }
  function frames(name, anim) { var s = sprite(name); return s.frames[anim] || s.frames.move || s.frames.walk || s.frames.idle || s.frames[Object.keys(s.frames)[0]]; }
  function frameCanvas(name, anim, i, variant) {
    var key = name + '|' + anim + '|' + i + '|' + (variant || ''), c = cache[key];
    if (c) return c;
    var s = sprite(name), fr = frames(name, anim), rows = fr[i % fr.length];
    c = document.createElement('canvas'); c.width = s.w; c.height = s.h;
    var x = c.getContext('2d'), y, px;
    for (y = 0; y < rows.length; y++) for (px = 0; px < rows[y].length; px++) { var ch = rows[y][px]; if (ch !== '.' && PAL[ch]) { x.fillStyle = variant === 'white' ? '#ffffff' : variant === 'blue' ? '#7ea0ff' : PAL[ch]; x.fillRect(px, y, 1, 1); } }
    if (variant === 'flip' || (variant && variant.charAt(0) === 'r')) {
      var src = frameCanvas(name, anim, i, ''), turns = variant === 'flip' ? 0 : +variant.charAt(1);
      var d = document.createElement('canvas'); d.width = turns % 2 ? s.h : s.w; d.height = turns % 2 ? s.w : s.h;
      var dx = d.getContext('2d'); dx.translate(d.width / 2, d.height / 2);
      if (variant === 'flip') dx.scale(-1, 1); else dx.rotate(turns * Math.PI / 2);
      dx.drawImage(src, -s.w / 2, -s.h / 2); c = d;
    }
    cache[key] = c; return c;
  }
  var textCache = {};
  function textWidth(f, str) { var w = 0, i, g; for (i = 0; i < str.length; i++) { g = f.glyphs[str.charAt(i)]; w += (g ? g[0].length : (f.space || 3)) + (f.gap == null ? 1 : f.gap); } return Math.max(0, w - (f.gap == null ? 1 : f.gap)); }
  function textCanvas(fname, str, color) {
    var key = fname + '|' + str + '|' + color, c = textCache[key]; if (c) return c;
    var f = font(fname), w = Math.max(1, textWidth(f, str)), x0 = 0, i, y, px;
    c = document.createElement('canvas'); c.width = w; c.height = f.h; var x = c.getContext('2d'); x.fillStyle = color;
    for (i = 0; i < str.length; i++) { var g = f.glyphs[str.charAt(i)]; if (g) { for (y = 0; y < g.length; y++) for (px = 0; px < g[y].length; px++) if (g[y].charAt(px) === '#') x.fillRect(x0 + px, y, 1, 1); x0 += g[0].length; } else x0 += (f.space || 3); x0 += (f.gap == null ? 1 : f.gap); }
    textCache[key] = c; return c;
  }
  function clean(fname, str) { var f = font(fname), out = '', i, ch; for (i = 0; i < str.length; i++) { ch = str.charAt(i); if (ch === ' ' || f.glyphs[ch]) out += ch; else if (f.glyphs[ch.toUpperCase()]) out += ch.toUpperCase(); else if (f.glyphs[ch.toLowerCase()]) out += ch.toLowerCase(); } return out.replace(/\s+/g, ' ').trim(); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- flyers: a kicked monster leaves the scene and crosses the whole window ---------- */
  var flyers = [], flyRaf = null, flyLast = 0;
  function stamp(name, anim, i, scale) {
    var s = sprite(name), c = document.createElement('canvas'); c.width = s.w; c.height = s.h; c.setAttribute('aria-hidden', 'true');
    c.getContext('2d').drawImage(frameCanvas(name, anim, i, ''), 0, 0);
    c.style.cssText = 'position:fixed;left:0;top:0;z-index:45;pointer-events:none;image-rendering:pixelated;image-rendering:crisp-edges;will-change:transform;width:' + s.w * scale + 'px;height:' + s.h * scale + 'px';
    document.body.appendChild(c); return c;
  }
  function flyStep(now) {
    var dt = Math.max(0, Math.min(.05, (now - flyLast) / 1000)), W = root.innerWidth, H = root.innerHeight; flyLast = now;
    var born = [];
    flyers = flyers.filter(function (f) {
      f.t += dt;
      if (f.twinkle) { if (f.t > .7) { f.el.remove(); return false; } f.el.style.opacity = Math.floor(f.t * 12) % 2 ? .35 : 1; return true; }
      f.x += f.vx * dt; f.y += f.vy * dt; f.vy += f.g * dt;
      var out = f.x - f.w > W || f.y - f.h > H || f.x + f.w < 0;
      if (out) {
        f.el.remove();
        var star = sprite('star_far'); if (!star.placeholder) { var sc = Math.max(2, Math.round(f.scale * .75)), e = stamp('star_far', 'idle', 0, sc), sx = Math.max(6, Math.min(W - star.w * sc - 6, f.x - star.w * sc / 2)), sy = Math.max(6, Math.min(H - star.h * sc - 6, f.y - star.h * sc / 2)); e.style.transform = 'translate(' + Math.round(sx) + 'px,' + Math.round(sy) + 'px)'; born.push({ twinkle: true, el: e, t: 0 }); }
        return false;
      }
      f.el.style.transform = 'translate(' + Math.round(f.x - f.w / 2) + 'px,' + Math.round(f.y - f.h / 2) + 'px) rotate(' + (Math.floor(f.t / .08) % 4) * 90 + 'deg)';
      return true;
    }).concat(born);
    flyRaf = flyers.length ? requestAnimationFrame(flyStep) : null;
  }
  /* fling(sprite, x, y, scale): x, y are the monster's centre in window coordinates */
  function fling(name, x, y, scale, power) {
    var s = sprite(name), W = root.innerWidth, H = root.innerHeight, k = power || 1, hit = s.frames.hit ? 'hit' : Object.keys(s.frames)[0];
    var g = 2.1 * H, top = H * (.1 + Math.random() * .16), rise = Math.max(H * .22, y - top);   /* the arc peaks near the top of the window */
    var el = stamp(name, hit, 0, scale); el.style.transform = 'translate(' + Math.round(x - s.w * scale / 2) + 'px,' + Math.round(y - s.h * scale / 2) + 'px)';
    flyers.push({ el: el, x: x, y: y, w: s.w * scale, h: s.h * scale, scale: scale, t: 0, vx: Math.max(420, W * (.5 + Math.random() * .22)) * k, vy: -Math.sqrt(2 * g * rise), g: g });
    if (!flyRaf) { flyLast = performance.now(); flyRaf = requestAnimationFrame(flyStep); }
  }

  /* ---------- the scene ---------- */
  function Scene(el, opts) {
    var self = this; opts = opts || {};
    this.el = el; this.opts = opts;
    this.canvas = document.createElement('canvas'); this.canvas.setAttribute('aria-hidden', 'true');
    el.appendChild(this.canvas); this.ctx = this.canvas.getContext('2d');
    this.reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.fixed = 0; this.scroll = 0; this.time = 0; this.shake = 0;
    this.enemies = []; this.fx = []; this.words = []; this.bubbles = []; this.queue = []; this.bag = [];
    this.spawnIn = .5; this.youTalk = 7; this.signIndex = 0;
    this.bc = { x: 0, state: 'escort', t: 0, target: null, done: false };
    this.you = { sip: 0, nextSip: 7 };
    this.resize();
    root.addEventListener('resize', function () { self.resize(); });
    if ('ResizeObserver' in root) new ResizeObserver(function () { self.resize(); }).observe(el);
    this.canvas.addEventListener('pointerdown', function (e) { self.pointer(e); });
    this.canvas.addEventListener('pointermove', function (e) { var p = self.toLocal(e); self.canvas.style.cursor = self.enemyAt(p.x, p.y) ? 'pointer' : ''; });
    this.visible = true; this.running = false;
    if ('IntersectionObserver' in root) new IntersectionObserver(function (en) { self.visible = en[0].isIntersecting; self.kick(); }, { threshold: .05 }).observe(el);
    document.addEventListener('visibilitychange', function () { self.kick(); });
    this.kick();
  }
  var P = Scene.prototype;
  P.resize = function () {
    var r = this.el.getBoundingClientRect(), cssW = Math.max(200, r.width), cssH = Math.max(120, r.height);
    if (cssW === this.cssW && cssH === this.cssH) return; this.cssW = cssW; this.cssH = cssH;
    var s = Math.max(2, Math.min(Math.floor(cssH / 80), Math.max(2, Math.round(cssW / 300))));
    this.scale = s; this.W = Math.ceil(cssW / s); this.H = Math.floor(cssH / s);
    this.canvas.width = this.W; this.canvas.height = this.H;
    this.canvas.style.width = (this.W * s) + 'px'; this.canvas.style.height = (this.H * s) + 'px';
    this.ctx.imageSmoothingEnabled = false;
    this.ground = this.H - 16;
    var narrow = this.W < 260;
    this.youX = Math.round(narrow ? Math.max(20, this.W * .15) : this.W * .2);
    this.homeX = this.youX + (narrow ? 26 : 30);
    if (this.bc.state === 'escort') this.bc.x = this.homeX;
    if (this.reduce || !this.running) this.draw();
  };
  P.kick = function () {
    var self = this, should = this.visible && !document.hidden && !this.reduce;
    if (should && !this.running) { this.running = true; this.last = performance.now(); requestAnimationFrame(function loop(now) { if (!self.running) return; var dt = Math.max(0, Math.min(.05, (now - self.last) / 1000)); self.last = now; self.update(dt); self.draw(); requestAnimationFrame(loop); }); }
    else if (!should) { this.running = false; if (this.reduce) this.draw(); }
  };
  P.toLocal = function (e) { var r = this.canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / this.scale, y: (e.clientY - r.top) / this.scale }; };
  P.enemyAt = function (x, y) {
    for (var i = this.enemies.length - 1; i >= 0; i--) { var e = this.enemies[i], b = box(e.sprite); if (e.state !== 'walk' && e.state !== 'wait') continue; if (Math.abs(x - e.x) < b.hw + 5 && y > this.ground - b.tall - 14 && y < this.ground + 4) return e; }
    return null;
  };
  P.pointer = function (e) {
    var p = this.toLocal(e), en = this.enemyAt(p.x, p.y);
    if (en) { en.priority = true; this.fx.push({ sprite: 'ring', anim: 'idle', x: p.x, y: p.y, t: 0, fps: 14, center: true }); }
    else this.spawn();
    if (this.opts.onPoke) this.opts.onPoke();
  };

  /* public: throw a problem into the scene. label is optional. */
  P.throwProblem = function (label) {
    var txt = clean('small', String(label || '').toUpperCase()).slice(0, 18), type = 'gremlin', i;
    for (i = 0; i < KEYWORDS.length; i++) if (KEYWORDS[i][0].test(txt)) { type = KEYWORDS[i][1]; break; }
    if (!txt) { type = this.nextType(); }
    this.queue.push({ type: type, label: txt || null, mine: true });
    if (this.reduce) { this.fixed++; this.draw(); if (this.opts.onFix) this.opts.onFix(this.fixed, { label: txt || ENEMIES[type].tag, mine: true }); }
    this.spawnIn = Math.min(this.spawnIn, .15);
    return txt || ENEMIES[type].tag;
  };
  P.rush = function (n) { for (var i = 0; i < (n || 8); i++) this.queue.push({ type: this.nextType() }); this.spawnIn = 0; this.rushing = (n || 8); };
  P.nextType = function () { if (!this.bag.length) this.bag = shuffle(DECK); return this.bag.pop(); };
  P.spawn = function (q) {
    q = q || this.queue.shift() || { type: this.nextType() };
    var def = ENEMIES[q.type] || ENEMIES.gremlin, s = sprite(q.type);
    var lastX = this.count ? this.W + s.w : Math.round(this.W * .72); this.enemies.forEach(function (e) { if (e.state === 'walk' || e.state === 'wait') lastX = Math.max(lastX, e.x + 44); });
    this.enemies.push({ id: (this.count = (this.count || 0) + 1), type: q.type, sprite: q.type, def: def, label: q.label || def.tag, mine: !!q.mine, x: lastX, alt: 0, state: 'walk', t: Math.random(), speed: def.speed || (14 + Math.random() * 10), move: def.move === 'kick' && q.type === 'gremlin' ? pick(['kick', 'click', 'select']) : def.move, vx: 0, vy: 0, rot: 0, scale: 1 });
  };

  P.say = function (who, str) { this.bubbles = [{ who: who, str: str, life: 2.2 }]; };
  P.resolve = function (e) {
    this.fixed++;
    if (Math.random() < .45 || e.mine) this.say('bc', pick(QUIPS));
    this.words.push({ str: '+1', x: this.bc.x + 6, y: this.ground - sprite('cursor').h - 22, vy: -14, life: .9, color: PAL.b || '#2a5bff', font: 'small' });
    if (this.fixed % 10 === 0) { this.bc.cheer = .9; this.say('you', 'smooth road.'); this.fx.push({ sprite: 'heart', anim: 'idle', x: this.youX + 14, y: this.ground - 50, t: 0, fps: 4, center: true, loops: 3, vy: -7 }); }
    if (this.opts.onFix) this.opts.onFix(this.fixed, e);
  };

  P.update = function (dt) {
    var self = this, V = 24, bc = this.bc, e, cb = box('cursor'), meta = sprite('cursor').meta || {};
    var REACH = { kick: (meta.foot ? meta.foot[0] - cb.ax : 20) - 1, click: (meta.clickTip ? meta.clickTip[0] - cb.ax : 24) - 2, select: 22, shrink: 22 };
    function contact(en) { return (REACH[en.move] || 20) + box(en.sprite).hw; }
    function alive(en) { return en.state === 'walk' || en.state === 'wait'; }
    this.time += dt; this.scroll += V * dt; this.shake = Math.max(0, this.shake - dt);
    /* spawning */
    this.spawnIn -= dt;
    var n = this.enemies.filter(alive).length;
    if (this.spawnIn <= 0 && n < (this.rushing ? 9 : 3)) { this.spawn(); if (this.rushing) this.rushing--; this.spawnIn = this.queue.length ? .5 : (this.W < 260 ? 2.8 : 2.2) + Math.random() * 1.6; }
    /* YOU: walks, sips, whistles, says things. Never helps. */
    var you = this.you;
    you.nextSip -= dt; if (you.nextSip <= 0 && you.whistle <= 0) { you.sip = 1.2; you.nextSip = 10 + Math.random() * 8; } you.sip = Math.max(0, you.sip - dt);
    you.nextWhistle = (you.nextWhistle == null ? 14 : you.nextWhistle) - dt; you.whistle = Math.max(0, (you.whistle || 0) - dt);
    if (you.nextWhistle <= 0 && you.sip <= 0) { you.whistle = 2.4; you.nextWhistle = 16 + Math.random() * 10; you.noteIn = 0; }
    if (you.whistle > 0) { you.noteIn -= dt; if (you.noteIn <= 0) { you.noteIn = .55; var ym = (sprite('you').meta || {}).mouth || [13, 13], yb = box('you'); this.fx.push({ sprite: 'note', anim: 'idle', x: this.youX - yb.ax + ym[0] + 5, y: this.ground - sprite('you').h + ym[1] - 4, t: 0, fps: 4, center: true, loops: 3, vy: -9, vx: 5 }); } }
    this.youTalk -= dt; if (this.youTalk <= 0 && you.whistle <= 0 && you.sip <= 0) { this.say('you', pick(YOU_LINES)); this.youTalk = 9 + Math.random() * 7; }
    /* BLUE CURSOR */
    bc.t += dt; bc.cheer = Math.max(0, (bc.cheer || 0) - (bc.state === 'return' ? dt : 0));
    var live = this.enemies.filter(alive).sort(function (a, b) { return (b.priority ? 1 : 0) - (a.priority ? 1 : 0) || a.x - b.x; });
    if (bc.state === 'escort' || bc.state === 'return') {
      var want = live[0];
      if (want && (want.priority || want.x - bc.x < Math.max(84, this.W * .32))) { bc.state = 'dash'; bc.target = want; bc.t = 0; }
      else if (bc.state === 'return') { bc.x -= V * dt; if (bc.x <= this.homeX) { bc.x = this.homeX; bc.state = 'escort'; } }   /* stands still on the road until YOU catches up */
      else bc.x += (this.homeX - bc.x) * Math.min(1, dt * 6);
    }
    if (bc.state === 'dash') {
      e = bc.target;
      if (!e || !alive(e)) { bc.state = 'return'; }
      else {
        var maxX = e.priority ? this.W * .74 : this.homeX + Math.min(60, this.W * .18);
        if (e.x - bc.x > contact(e)) bc.x = Math.min(maxX, bc.x + (e.priority ? 150 : 64) * dt);
        if (e.x - bc.x <= contact(e) + .5) { e.state = 'held'; e.t = 0; bc.state = e.move; bc.t = 0; bc.done = false; bc.x = e.x - contact(e); }
      }
    } else if (bc.state === 'kick') {
      e = bc.target; bc.x -= V * dt; e.x -= V * dt;
      if (!bc.done && bc.t >= .09) { bc.done = true; this.launch(e); this.shake = .14; this.fx.push({ sprite: 'pow', anim: 'idle', x: bc.x + REACH.kick + 2, y: this.ground - 13, t: 0, fps: 12, center: true }); this.words.push({ str: pick(IMPACT), x: Math.min(this.W - 24, e.x + 14), y: this.ground - box(e.sprite).tall - 30, vy: -20, life: .8, color: PAL.k, font: 'small', pop: true }); this.resolve(e); }
      if (bc.t >= .46) bc.state = 'return';
    } else if (bc.state === 'click') {
      e = bc.target; bc.x -= V * dt; if (e.state === 'held' || e.state === 'hit') e.x -= V * dt;
      if (!bc.done && bc.t >= .12) { bc.done = true; e.state = 'hit'; e.t = 0; this.fx.push({ sprite: 'ring', anim: 'idle', x: bc.x + REACH.click + 2, y: this.ground - (meta.clickTip ? sprite('cursor').h - meta.clickTip[1] : 20), t: 0, fps: 14, center: true }); this.words.push({ str: 'CLICK', x: Math.min(this.W - 14, e.x + 10), y: this.ground - box(e.sprite).tall - 24, vy: -18, life: .7, color: PAL.b, font: 'small' }); }
      if (bc.t >= .56) bc.state = 'return';
    } else if (bc.state === 'select' || bc.state === 'shrink') {
      e = bc.target; bc.x -= V * dt; if (e.state !== 'gone') e.x -= V * dt;
      if (!bc.done && bc.t >= .1) { bc.done = true; e.state = bc.state === 'shrink' ? 'shrinking' : 'selected'; e.t = 0; }
      if (bc.t >= 1.05) bc.state = 'return';
    }
    /* enemies */
    this.enemies.forEach(function (en) {
      en.t += dt;
      if (alive(en)) {
        var nx = en.x - (V + en.speed) * dt, minX = bc.x + contact(en) - .5;
        self.enemies.forEach(function (o) { if (o !== en && o.x < en.x && o.state !== 'fly' && o.state !== 'gone') minX = Math.max(minX, o.x + box(o.sprite).hw + box(en.sprite).hw + 6); });
        if (nx < minX) { en.state = 'wait'; en.x = Math.max(minX, en.x - V * dt); } else { en.state = 'walk'; en.x = nx; }
      } else if (en.state === 'fly') {
        en.x += en.vx * dt; en.alt += en.vy * dt; en.vy -= 120 * dt; en.rot = Math.floor(en.t / .07) % 4;
        if (en.x > self.W + 30 || self.ground - en.alt < -40) { en.state = 'gone'; self.fx.push({ sprite: 'star_far', anim: 'idle', x: Math.min(self.W - 8, en.x), y: Math.max(6, self.ground - en.alt), t: 0, fps: 6, center: true, loops: 2 }); }
      } else if (en.state === 'hit') {
        if (en.t > .4) { en.state = 'gone'; self.poof(en); self.resolve(en); }
      } else if (en.state === 'selected') {
        if (en.t > .78) { en.state = 'gone'; self.poof(en, true); self.resolve(en); }
      } else if (en.state === 'shrinking') {
        if (en.t > .42) en.scale = Math.max(.18, 1 - (en.t - .42) / .34 * .82);
        if (en.t > .86) { en.state = 'gone'; self.poof(en, true); self.words.push({ str: 'LOGO: FINE.', x: en.x, y: self.ground - 24, vy: -16, life: 1.2, color: PAL.K, font: 'small' }); self.resolve(en); }
      }
    });
    this.enemies = this.enemies.filter(function (en) { return en.state !== 'gone'; });
    this.fx.forEach(function (f) { f.t += dt; if (f.vy) f.y += f.vy * dt; if (f.vx) f.x += f.vx * dt; else f.x -= 0; });
    this.fx = this.fx.filter(function (f) { var c = frames(f.sprite, f.anim).length * (f.loops || 1); return f.t * f.fps < c; });
    this.words.forEach(function (w) { w.life -= dt; w.y += w.vy * dt; w.vy *= .94; });
    this.words = this.words.filter(function (w) { return w.life > 0; });
    this.bubbles.forEach(function (b) { b.life -= dt; });
    this.bubbles = this.bubbles.filter(function (b) { return b.life > 0; });
  };
  /* a kicked monster leaves the canvas and flies across the window */
  P.launch = function (e) {
    var r = this.canvas.getBoundingClientRect(), b = box(e.sprite);
    if (this.opts.flyers === false || !r.width) { e.state = 'fly'; e.vx = 150 + Math.random() * 60; e.vy = 150 + Math.random() * 50; e.t = 0; return; }
    e.state = 'gone';
    fling(e.sprite, r.left + e.x * this.scale, r.top + (this.ground - b.tall / 2) * this.scale, this.scale);
  };
  P.poof = function (e, sparkle) {
    var y = this.ground - box(e.sprite).tall * (e.scale || 1) / 2;
    this.fx.push({ sprite: 'dust', anim: 'idle', x: e.x, y: this.ground - e.alt - 6, t: 0, fps: 12, center: true });
    this.fx.push({ sprite: 'check', anim: 'idle', x: e.x, y: y, t: 0, fps: 5, center: true, loops: 2 });
    if (sparkle) { this.fx.push({ sprite: 'sparkle', anim: 'idle', x: e.x - 8, y: y - 6, t: 0, fps: 12, center: true }); this.fx.push({ sprite: 'sparkle', anim: 'idle', x: e.x + 9, y: y + 4, t: -.08, fps: 12, center: true }); }
  };

  /* ---------- drawing ---------- */
  P.blit = function (name, anim, i, x, y, variant) { this.ctx.drawImage(frameCanvas(name, anim, i, variant), Math.round(x), Math.round(y)); };
  P.text = function (fname, str, x, y, color, align) { var c = textCanvas(fname, str, color); this.ctx.drawImage(c, Math.round(align === 'center' ? x - c.width / 2 : align === 'right' ? x - c.width : x), Math.round(y)); return c.width; };
  P.tag = function (str, cx, y, bg, fg, border) {
    var c = textCanvas('small', str, fg), w = c.width + 6, h = c.height + 4, x = Math.round(cx - w / 2), k = this.ctx; y = Math.round(y);
    x = Math.max(1, Math.min(this.W - w - 1, x));
    if (border) { k.fillStyle = border; k.fillRect(x + 1, y - 1, w - 2, h + 2); k.fillRect(x - 1, y + 1, w + 2, h - 2); k.fillRect(x, y, w, h); }
    k.fillStyle = bg; k.fillRect(x + 1, y, w - 2, h); k.fillRect(x, y + 1, w, h - 2);
    k.drawImage(c, x + 3, y + 2);
  };
  P.bubble = function (str, cx, y) {
    var f = FONTS.big ? 'big' : 'small', s = FONTS.big ? str : str.toUpperCase(), c = textCanvas(f, clean(f, s), PAL.k || '#16151f'), w = c.width + 8, h = c.height + 6, k = this.ctx;
    var x = Math.round(Math.max(2, Math.min(this.W - w - 2, cx - w / 2))); y = Math.round(y - h);
    k.fillStyle = PAL.k || '#16151f'; k.fillRect(x + 1, y - 1, w - 2, h + 2); k.fillRect(x - 1, y + 1, w + 2, h - 2); k.fillRect(x, y, w, h);
    k.fillStyle = '#ffffff'; k.fillRect(x + 1, y, w - 2, h); k.fillRect(x, y + 1, w, h - 2);
    var tx = Math.round(Math.max(x + 4, Math.min(x + w - 7, cx - 1)));
    k.fillStyle = PAL.k || '#16151f'; k.fillRect(tx - 1, y + h, 5, 1); k.fillRect(tx, y + h + 1, 3, 1); k.fillRect(tx + 1, y + h + 2, 1, 1);
    k.fillStyle = '#ffffff'; k.fillRect(tx, y + h - 1, 3, 2); k.fillRect(tx + 1, y + h + 1, 1, 1);
    k.drawImage(c, x + 4, y + 3);
  };
  P.shadow = function (cx, w, alt) { var k = this.ctx, ww = Math.max(6, Math.round(w * .7 - (alt || 0) * .2)); k.fillStyle = 'rgba(22,21,31,.13)'; k.fillRect(Math.round(cx - ww / 2), this.ground + 1, ww, 1); k.fillRect(Math.round(cx - ww / 2) + 2, this.ground + 2, ww - 4, 1); };
  P.layer = function (items, par, period) {
    var off = this.scroll * par, i;
    for (i = 0; i < items.length; i++) { var it = items[i], s = sprite(it.s), x = ((it.x - off) % period + period) % period - 70; if (x < this.W + 4) this.blit(it.s, 'idle', 0, x, it.y != null ? it.y : this.ground - s.h - (it.up || 0)); }
  };
  var CLOUDS = [{ s: 'cloud_a', x: 40, y: 8 }, { s: 'cloud_b', x: 190, y: 20 }, { s: 'cloud_c', x: 330, y: 6 }, { s: 'cloud_b', x: 520, y: 14 }, { s: 'cloud_a', x: 660, y: 24 }];
  var FAR = [{ s: 'window_far', x: 30 }, { s: 'tree_far', x: 130 }, { s: 'artboard_far', x: 210 }, { s: 'chart_far', x: 330 }, { s: 'tree_far', x: 420 }, { s: 'window_far', x: 520 }, { s: 'artboard_far', x: 640 }, { s: 'tree_far', x: 720 }, { s: 'chart_far', x: 790 }];
  P.draw = function () {
    var k = this.ctx, W = this.W, H = this.H, g = this.ground, self = this, i, x, t = this.time;
    k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, W, H);
    if (this.shake > 0) k.translate(Math.round(Math.sin(t * 90) * 1.5), Math.round(Math.cos(t * 70)));
    /* far scenery */
    var cy = Math.max(0, H - 112);
    for (i = 0; i < CLOUDS.length; i++) { var c = CLOUDS[i]; x = ((c.x - this.scroll * .12) % 780 + 780) % 780 - 70; if (x < W + 4) this.blit(c.s, 'idle', 0, x, cy * .5 + c.y); }
    k.globalAlpha = .5; this.layer(FAR, .4, 880); k.globalAlpha = 1;
    /* milestone signs travel with the ground */
    var period = 620, first = Math.floor((this.scroll - 80) / period);
    for (i = first; i <= first + 2; i++) { if (i < 0) continue; x = i * period + 300 - this.scroll; var sg = sprite('sign'); if (x > -60 && x < W + 10) { this.blit('sign', 'idle', 0, x, g - sg.h); var b = (sg.meta && sg.meta.board) || [3, 3, sg.w - 6, 9]; this.text('small', SIGNS[i % SIGNS.length], x + b[0] + b[2] / 2, g - sg.h + b[1] + Math.max(0, Math.floor((b[3] - 5) / 2)), PAL.K || '#4a4740', 'center'); } }
    /* ground */
    var gs = sprite('ground'), gx = -Math.floor(this.scroll % gs.w);
    if (gs.placeholder) { k.fillStyle = PAL.k || '#16151f'; k.fillRect(0, g, W, 1); k.fillStyle = PAL.G || '#c9c4b8'; for (x = gx; x < W; x += 8) k.fillRect(x, g + 3, 1, 2); }
    else for (x = gx; x < W; x += gs.w) this.blit('ground', 'idle', 0, x, g);
    var late = [];
    /* YOU */
    var ys = sprite('you'), yb = box('you'), you = this.you, yAnim = this.reduce ? 'walk' : (you.sip > 0 ? 'sip' : you.whistle > 0 ? 'whistle' : 'walk'), yf = frames('you', yAnim);
    var yi = yAnim === 'sip' ? Math.min(yf.length - 1, Math.floor((1.2 - you.sip) / 1.2 * yf.length)) : yAnim === 'whistle' ? Math.floor(t * 4) % yf.length : Math.floor(t * 8) % yf.length;
    this.shadow(this.youX, yb.hw * 2, 0); this.blit('you', yAnim, yi, this.youX - yb.ax, g - ys.h);
    /* enemies */
    this.enemies.forEach(function (e) {
      var s = sprite(e.sprite), b = box(e.sprite), anim = (e.state === 'hit' || e.state === 'fly') ? 'hit' : 'move', fr = frames(e.sprite, anim);
      var fi = e.state === 'fly' ? 0 : anim === 'hit' ? (e.t > .12 ? 1 : 0) % fr.length : Math.floor(e.t * (e.def.fpsMove || 7)) % fr.length;
      var top = g - s.h, left = e.x - b.ax, bodyTop = g - b.tall;
      if (e.state !== 'fly') self.shadow(e.x, b.hw * 2, 0);
      if (e.state === 'fly') { var rc = frameCanvas(e.sprite, anim, fi, e.rot ? 'r' + e.rot : ''); k.drawImage(rc, Math.round(e.x - rc.width / 2), Math.round(g - e.alt - b.tall / 2 - rc.height / 2)); return; }
      if (e.state === 'shrinking' && e.scale < 1) { var w2 = Math.max(2, Math.round(s.w * e.scale)), h2 = Math.max(2, Math.round(s.h * e.scale)); k.drawImage(frameCanvas(e.sprite, 'hit', 0, ''), Math.round(e.x - w2 / 2), g - h2, w2, h2); }
      else if (e.state === 'selected' && e.t > .52 && Math.floor(e.t * 20) % 2) { /* blinking out */ }
      else if (e.state === 'hit' && e.t < .07) self.blit(e.sprite, anim, fi, left, top, 'white');
      else if (e.state === 'shrinking' || (e.state === 'selected' && e.t > .3)) self.blit(e.sprite, 'hit', 0, left, top);
      else self.blit(e.sprite, anim, fi, left, top);
      if (e.state === 'selected' || e.state === 'shrinking') {
        var p = Math.min(1, e.t / .3), fw = Math.round(b.hw * 2) + 6, fh = b.tall + 5, bw = Math.round(fw * p), bh = Math.round(fh * p), bx = Math.round(e.x - b.hw - 3), by = bodyTop - 3;
        if (e.state === 'shrinking' && e.scale < 1) { bw = Math.round(b.hw * 2 * e.scale) + 6; bh = Math.round(b.tall * e.scale) + 5; bx = Math.round(e.x - bw / 2); by = g - bh + 2; }
        k.fillStyle = 'rgba(42,91,255,.16)'; k.fillRect(bx, by, bw, bh); k.fillStyle = PAL.b || '#2a5bff';
        var m = Math.floor(t * 12) % 4, q;
        for (q = 0; q < bw; q++) if ((q + m) % 4 < 2) { k.fillRect(bx + q, by, 1, 1); k.fillRect(bx + bw - 1 - q, by + bh - 1, 1, 1); }
        for (q = 0; q < bh; q++) if ((q + m) % 4 < 2) { k.fillRect(bx + bw - 1, by + q, 1, 1); k.fillRect(bx, by + bh - 1 - q, 1, 1); }
        [[bx - 1, by - 1], [bx + bw - 2, by - 1], [bx - 1, by + bh - 2], [bx + bw - 2, by + bh - 2]].forEach(function (h) { k.fillStyle = PAL.b || '#2a5bff'; k.fillRect(h[0], h[1], 3, 3); k.fillStyle = '#ffffff'; k.fillRect(h[0] + 1, h[1] + 1, 1, 1); });
        if (e.state === 'selected' && e.t > .36) late.push(function () { var dk = sprite('delkey'), dy = by - dk.h - 14, down = e.t > .5; self.blit('delkey', 'idle', down ? 1 : 0, e.x - dk.w / 2 + 8, dy); self.text('small', 'DEL', e.x + 8, dy + (down ? 4 : 2), PAL.k || '#16151f', 'center'); });
      }
      if (e.state === 'walk' || e.state === 'wait' || e.state === 'held') late.push(function () {
        var near = e.x - self.bc.x < 78, ty = near ? Math.min(bodyTop - 11, g - box('cursor').tall - 23) : bodyTop - 11 - (e.id % 2 ? 0 : 10);
        self.tag(e.label, near ? Math.max(e.x, self.bc.x + 30) : e.x, ty, '#ffffff', e.mine ? (PAL.R || '#a8203a') : (PAL.k || '#16151f'), e.mine ? (PAL.r || '#e8455a') : (PAL.k || '#16151f'));
      });
    });
    /* BLUE CURSOR */
    var bc = this.bc, cs = sprite('cursor'), cb = box('cursor'), anim = 'walk', fi = Math.floor(t * 6), cf;
    if (bc.state === 'dash') fi = Math.floor(t * 14);
    else if (bc.state === 'return' && bc.cheer > 0) { anim = 'cheer'; fi = Math.floor(t * 6); }
    else if (bc.state === 'return') { anim = 'idle'; fi = Math.floor(t * 2); }
    else if (bc.state === 'kick') { anim = 'kick'; fi = bc.t < .09 ? 0 : bc.t < .26 ? 1 : bc.t < .36 ? 2 : 3; }
    else if (bc.state === 'click') { anim = 'click'; fi = bc.t < .12 ? 0 : bc.t < .36 ? 1 : 2; }
    else if (bc.state === 'select' || bc.state === 'shrink') { anim = 'select'; fi = Math.floor(bc.t * 4); }
    if (this.reduce) { anim = 'idle'; fi = 0; }
    cf = frames('cursor', anim); this.shadow(bc.x, 20, 0); this.blit('cursor', anim, fi % cf.length, bc.x - cb.ax, g - cs.h);
    /* effects and words */
    this.fx.forEach(function (f) { if (f.t < 0) return; var s = sprite(f.sprite); if (s.placeholder) return; var fr = frames(f.sprite, f.anim), n = Math.floor(f.t * f.fps) % fr.length; self.blit(f.sprite, f.anim, n, f.x - (f.center ? s.w / 2 : 0), f.y - (f.center ? s.h / 2 : 0)); });
    this.words.forEach(function (w) { if (w.pop) { var c = textCanvas(w.font, w.str, w.color), sc = w.life > .62 ? 2 : 1; k.drawImage(c, Math.round(w.x - c.width * sc / 2), Math.round(w.y), c.width * sc, c.height * sc); } else self.text(w.font, w.str, w.x, w.y, w.color, 'center'); });
    /* name tags */
    var youTop = g - yb.tall - 11, bcTop = g - cb.tall - 12, bcTagX = Math.max(bc.x + 2, this.youX + 38);
    this.tag('YOU', this.youX, youTop, PAL.k || '#16151f', '#ffffff');
    this.tag('BLUE CURSOR', bcTagX, bcTop, PAL.b || '#2a5bff', '#ffffff');
    late.forEach(function (fn) { fn(); });
    this.bubbles.forEach(function (b) { if (b.life > 2.1) return; if (b.who === 'you') self.bubble(b.str, self.youX + 2, youTop - 5); else self.bubble(b.str, bcTagX, bcTop - 5); });
    /* HUD */
    k.setTransform(1, 0, 0, 1, 0, 0);
    if (this.opts.hud !== false) {
      var n = ('000' + this.fixed).slice(-4), hy = g + 9, lw = this.text('small', W < 230 ? 'FIXED' : 'PROBLEMS FIXED', 5, hy, PAL.g || '#8f8a7f');
      this.text('small', n, 5 + lw + 4, hy, PAL.b || '#2a5bff');
      var rw = this.text('small', '0', W - 5, hy, PAL.k || '#16151f', 'right'); this.text('small', 'YOUR EFFORT', W - 5 - rw - 4, hy, PAL.g || '#8f8a7f', 'right');
    }
  };

  root.BCScene = Scene;
  root.BCPixels = { fling: fling, frameCanvas: frameCanvas, sprite: sprite, frames: frames, textCanvas: textCanvas, ENEMIES: ENEMIES, DECK: DECK };
})(window);
