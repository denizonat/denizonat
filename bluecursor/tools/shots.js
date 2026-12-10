#!/usr/bin/env node
/* Draws the SAMPLE pictures for the case studies as pixel SVGs into img/cases/.
   They stand in for real screenshots and photos: when you have those, drop them into img/cases/ and point the
   <img src> in index.html at them (any format works; the frames crop to their shape).
   Usage: node tools/shots.js
   Everything is drawn on a coarse grid (one cell = one "pixel") with the site's palette, sprites and pixel fonts. */
const fs = require('fs'), path = require('path');
global.window = {};
require('../js/sprites.js');
const PAL = window.BC_PAL, SPR = window.BC_SPRITES, FONTS = window.BC_FONTS;
const outDir = path.join(__dirname, '..', 'img', 'cases');

function col(c) { return c && c[0] === '#' ? c : PAL[c]; }

function Pic(w, h, bg, dots) { this.w = w; this.h = h; this.bg = col(bg); this.dots = dots ? col(dots) : null; this.c = new Array(w * h).fill(null); this.seed = w * 31 + h; }
const P = Pic.prototype;
P.r = function (x, y, w, h, c) {
  c = col(c); x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
  for (let j = Math.max(0, y); j < Math.min(this.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) this.c[j * this.w + i] = c;
  return this;
};
/* a box with a 1-cell line */
P.box = function (x, y, w, h, fill, line) { this.r(x, y, w, h, line || 'k'); if (fill) this.r(x + 1, y + 1, w - 2, h - 2, fill); return this; };
/* a box with a hard drop shadow, the way the site draws cards */
P.card = function (x, y, w, h, fill, sh, shc) { if (sh !== 0) this.r(x + (sh || 2), y + (sh || 2), w, h, shc || 'k'); return this.box(x, y, w, h, fill || 'w'); };
P.rnd = function () { this.seed = (this.seed * 1103515245 + 12345) & 0x7fffffff; return this.seed / 0x7fffffff; };
/* n lines of "text" as bars of uneven length */
P.lines = function (x, y, w, n, c, gap, h) { for (let i = 0; i < n; i++) this.r(x, y + i * (gap || 3), Math.round(w * (i === n - 1 ? .45 + this.rnd() * .3 : .78 + this.rnd() * .22)), h || 1, c || 'G'); return this; };
P.textW = function (s, font, scale) { const f = FONTS[font || 'small']; let w = 0; for (const ch of s) { const g = f.glyphs[ch]; w += (g ? g[0].length + f.gap : f.space + f.gap); } return (w - f.gap) * (scale || 1); };
P.txt = function (s, x, y, c, font, scale) {
  font = font || 'small'; scale = scale || 1; const f = FONTS[font]; if (font === 'small') s = s.toUpperCase(); let cx = x;
  for (const ch of s) {
    const g = f.glyphs[ch]; if (!g) { cx += (f.space + f.gap) * scale; continue; }
    g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') this.r(cx + i * scale, y + j * scale, scale, scale, c || 'k'); });
    cx += (g[0].length + f.gap) * scale;
  }
  return cx - x - f.gap * scale;
};
P.ctxt = function (s, cx, y, c, font, scale) { if ((font || 'small') === 'small') s = s.toUpperCase(); return this.txt(s, Math.round(cx - this.textW(s, font, scale) / 2), y, c, font, scale); };
P.spr = function (name, x, y, o) {
  o = o || {}; const s = SPR[name], sc = o.scale || 1, fr = s.frames[o.anim || Object.keys(s.frames)[0]][o.frame || 0];
  fr.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[o.flip ? row.length - 1 - i : i]; if (ch !== '.' && ch !== ' ' && PAL[ch]) this.r(x + i * sc, y + j * sc, sc, sc, PAL[ch]); } });
  return this;
};
P.tag = function (s, x, y, bg, fg) { const w = this.textW(s.toUpperCase()) + 6; this.r(x, y, w, 9, bg || 'k'); this.txt(s, x + 3, y + 2, fg || 'w'); return w; };
P.btn = function (x, y, w, h, bg, label, fg) { this.r(x, y, w, h, bg || 'b'); if (label) this.ctxt(label, x + w / 2, y + Math.floor((h - 5) / 2), fg || 'w'); return this; };
P.input = function (x, y, w, h, line) { return this.box(x, y, w, h || 8, 'w', line || 'G'); };
P.dashH = function (x, y, w, c) { for (let i = 0; i < w; i += 4) this.r(x + i, y, Math.min(2, w - i), 1, c || 'b'); return this; };
P.dashV = function (x, y, h, c) { for (let i = 0; i < h; i += 4) this.r(x, y + i, 1, Math.min(2, h - i), c || 'b'); return this; };
/* a window with a title bar; returns the inner area */
P.win = function (x, y, w, h, title, sh) {
  this.card(x, y, w, h, 'w', sh === undefined ? 3 : sh); this.r(x + 1, y + 1, w - 2, 7, 'e'); this.r(x + 1, y + 8, w - 2, 1, 'k');
  this.r(x + 3, y + 3, 3, 3, 'r').r(x + 8, y + 3, 3, 3, 'y').r(x + 13, y + 3, 3, 3, 'n');
  if (title) this.txt(title, x + 20, y + 2, 'K');
  return { x: x + 1, y: y + 9, w: w - 2, h: h - 10 };
};
/* a phone; returns the screen area */
P.phone = function (x, y, w, h, shc) {
  if (shc) { this.r(x + 4, y + 3, w - 2, h, shc); this.r(x + 3, y + 4, w, h - 2, shc); }
  this.r(x + 1, y, w - 2, h, 'k'); this.r(x, y + 1, w, h - 2, 'k');
  this.r(x + 2, y + 5, w - 4, h - 9, 'w'); this.r(x + Math.round(w / 2) - 4, y + 2, 8, 1, 'K');
  return { x: x + 2, y: y + 5, w: w - 4, h: h - 9 };
};
P.key = function (label, x, y) { this.spr('keycap', x, y); this.ctxt(label, x + 14, y + 2, 'K'); return this; };
P.pips = function (x, y, n, on, w) { for (let i = 0; i < n; i++) this.r(x + i * ((w || 8) + 2), y, w || 8, 2, i < on ? 'b' : 'G'); return this; };
P.svg = function () {
  const W = this.w, H = this.h, used = new Uint8Array(W * H), paths = {};
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = this.c[y * W + x]; if (!c || used[y * W + x]) continue;
    let w = 1; while (x + w < W && this.c[y * W + x + w] === c && !used[y * W + x + w]) w++;
    let h = 1; grow: while (y + h < H) { for (let i = 0; i < w; i++) if (this.c[(y + h) * W + x + i] !== c || used[(y + h) * W + x + i]) break grow; h++; }
    for (let j = 0; j < h; j++) used.fill(1, (y + j) * W + x, (y + j) * W + x + w);
    (paths[c] = paths[c] || []).push('M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z');
  }
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" shape-rendering="crispEdges">';
  if (this.dots) s += '<defs><pattern id="d" width="8" height="8" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="1" height="1" fill="' + this.dots + '"/></pattern></defs>';
  if (this.bg) s += '<rect width="' + W + '" height="' + H + '" fill="' + this.bg + '"/>';
  if (this.dots) s += '<rect width="' + W + '" height="' + H + '" fill="url(#d)"/>';
  Object.keys(paths).forEach(c => { s += '<path fill="' + c + '" d="' + paths[c].join('') + '"/>'; });
  return s + '</svg>\n';
};

const WIDE = [240, 135], PAIR = [160, 120];
const pics = {};
function pic(name, size, bg, dots, draw) { const p = new Pic(size[0], size[1], bg, dots); draw(p); pics[name] = p; }

/* ============ 1. Fintech app: onboarding flow ============ */
function stepScreen(p, s, step) {
  p.pips(s.x + 4, s.y + 5, 3, step, 9);
  p.txt('STEP ' + step + '/3', s.x + 4, s.y + 11, 'g');
  if (step < 3) {
    p.r(s.x + 4, s.y + 22, s.w - 12, 3, 'k').r(s.x + 4, s.y + 27, s.w - 20, 3, 'k');
    p.lines(s.x + 4, s.y + 35, s.w - 10, 2, 'G');
    p.input(s.x + 4, s.y + 45, s.w - 8, 10, step === 1 ? 'b' : 'G'); p.r(s.x + 7, s.y + 49, step === 1 ? 14 : 20, 2, 'K');
    if (step === 2) { p.input(s.x + 4, s.y + 58, s.w - 8, 10); p.r(s.x + 7, s.y + 62, 12, 2, 'G'); }
    p.btn(s.x + 4, s.y + s.h - 15, s.w - 8, 11, 'b', 'NEXT');
  } else {
    p.spr('check', s.x + Math.round(s.w / 2) - 12, s.y + 24, { scale: 2 });
    p.ctxt('ALL SET', s.x + s.w / 2, s.y + 54, 'k');
    p.lines(s.x + 8, s.y + 63, s.w - 16, 2, 'G');
    p.btn(s.x + 4, s.y + s.h - 15, s.w - 8, 11, 'k', 'OPEN APP');
  }
}
pic('fintech-cover', WIDE, 'L', 'l', p => {
  [[34, 24, 1], [97, 14, 2], [160, 24, 3]].forEach(a => stepScreen(p, p.phone(a[0], a[1], 46, 100, 'b'), a[2]));
  p.dashH(82, 74, 14, 'B'); p.dashH(145, 74, 14, 'B');
  p.spr('cursor_px', 128, 96, { scale: 2 });
  p.spr('sparkle', 212, 30).spr('sparkle', 22, 96).spr('coin', 214, 100).spr('coin', 20, 34);
});
pic('fintech-before', PAIR, 'e', 'G', p => {
  const s = p.phone(18, 6, 66, 110, 'G');
  p.r(s.x + 4, s.y + 4, 30, 3, 'k');
  for (let i = 0; i < 11; i++) { const y = s.y + 11 + i * 8; p.r(s.x + 4, y, 10 + (i * 7) % 12, 1, 'g'); p.r(s.x + 16 + (i * 7) % 12, y, 1, 1, 'r'); p.input(s.x + 4, y + 2, s.w - 12, 5); }
  p.r(s.x + s.w - 4, s.y + 2, 2, s.h - 4, 'e').r(s.x + s.w - 4, s.y + 4, 2, 16, 'g');
  p.tag('Before', 6, 6, 'r');
  p.spr('boss_funnel', 100, 58);
  p.txt('12 FIELDS', 98, 30, 'r'); p.txt('0 REASONS', 98, 38, 'r'); p.r(90, 33, 6, 1, 'r');
});
pic('fintech-after', PAIR, 'L', 'l', p => {
  stepScreen(p, p.phone(18, 6, 66, 110, 'b'), 1);
  p.r(34, 104, 30, 1, 'b');
  p.tag('After', 6, 6, 'b');
  p.spr('cursor', 100, 66, { anim: 'cheer' });
  p.spr('sparkle', 96, 52).spr('sparkle', 146, 60).spr('sparkle', 140, 30);
  p.txt('1 QUESTION', 98, 30, 'B'); p.txt('AT A TIME', 98, 38, 'B'); p.r(90, 33, 6, 1, 'B');
});
pic('fintech-detail', WIDE, 'w', 'e', p => {
  p.txt('Who is still here after each step', 16, 12, 'k');
  p.r(16, 24, 5, 5, 'q'); p.txt('BEFORE', 24, 24, 'K'); p.r(60, 24, 5, 5, 'b'); p.txt('AFTER', 68, 24, 'K');
  const base = 110, steps = ['SIGN UP', 'DETAILS', 'VERIFY', 'DONE'], bef = [100, 62, 41, 30], aft = [100, 86, 76, 68];
  p.r(14, base, 150, 1, 'k');
  steps.forEach((t, i) => { const x = 20 + i * 37; p.r(x, base - bef[i] * .7, 13, bef[i] * .7, 'q'); p.r(x + 15, base - aft[i] * .7, 13, aft[i] * .7, 'b'); p.ctxt(t, x + 14, base + 5, 'K'); });
  p.txt('30', 132, base - 30, 'r'); p.txt('68', 146, base - 57, 'B');
  p.card(170, 34, 60, 62, 'b', 3);
  p.ctxt('+38%', 200, 46, 'w', 'big', 2); p.ctxt('FINISH', 201, 72, 'w'); p.ctxt('SETUP', 201, 80, 'w');
  p.spr('coin', 196, 104).spr('coin', 208, 104).spr('coin', 184, 104);
});

/* ============ 2. B2B dashboard: design system ============ */
pic('system-cover', WIDE, 'Y', 'y', p => {
  const w = p.win(18, 8, 204, 118, 'COMPONENTS');
  const x = w.x + 8; let y = w.y + 7;
  p.txt('BUTTONS', x, y, 'g'); y += 8;
  p.btn(x, y, 36, 11, 'b', 'SAVE'); p.btn(x + 40, y, 36, 11, 'k', 'SHIP'); p.box(x + 80, y, 40, 11, 'w'); p.ctxt('CANCEL', x + 100, y + 3, 'k'); p.btn(x + 124, y, 40, 11, 'r', 'DELETE');
  y += 18; p.txt('INPUTS', x, y, 'g'); y += 8;
  p.input(x, y, 56, 10); p.r(x + 3, y + 4, 22, 2, 'G'); p.input(x + 60, y, 56, 10, 'b'); p.r(x + 63, y + 4, 30, 2, 'K'); p.r(x + 95, y + 2, 1, 6, 'b');
  p.r(x + 124, y + 1, 16, 8, 'b').r(x + 133, y + 2, 6, 6, 'w'); p.r(x + 146, y + 1, 16, 8, 'G').r(x + 147, y + 2, 6, 6, 'w');
  p.box(x + 170, y + 1, 8, 8, 'b'); p.r(x + 172, y + 5, 2, 2, 'w').r(x + 174, y + 3, 2, 2, 'w');
  y += 18; p.txt('COLOR', x, y, 'g'); y += 8;
  ['k', 'K', 'g', 'G', 'b', 'l', 'r', 'y', 'n'].forEach((c, i) => p.box(x + i * 15, y, 12, 12, c));
  p.txt('BADGES', x + 144, y - 8, 'g'); p.tag('Live', x + 144, y + 1, 'n', 'k'); p.tag('Beta', x + 168, y + 1, 'y', 'k');
  y += 19; p.txt('TABLE', x, y, 'g'); y += 8;
  p.box(x, y, 186, 17, 'w', 'G'); p.r(x + 1, y + 1, 184, 5, 'e');
  [0, 1].forEach(i => { p.r(x + 4, y + 8 + i * 5, 30, 1, 'K'); p.r(x + 60, y + 8 + i * 5, 44, 1, 'G'); p.r(x + 130, y + 8 + i * 5, 20, 1, 'G'); p.r(x + 172, y + 7 + i * 5, 8, 3, i ? 'y' : 'n'); });
  p.spr('cursor_px', x + 66, w.y + 64, { scale: 2 });
});
pic('system-before', PAIR, 'e', 'G', p => {
  let w = p.win(6, 18, 72, 50, '', 2); p.r(w.x, w.y, w.w, 8, 'o'); p.lines(w.x + 4, w.y + 13, 40, 3, 'G'); p.btn(w.x + 4, w.y + 26, 26, 9, 'r', 'OK');
  w = p.win(34, 42, 72, 50, '', 2); p.r(w.x, w.y, 16, w.h, 'v'); p.lines(w.x + 20, w.y + 5, 40, 3, 'G'); p.btn(w.x + 20, w.y + 18, 30, 9, 'n', 'SAVE', 'k'); p.r(w.x + 20, w.y + 31, 44, 1, 'k').r(w.x + 20, w.y + 35, 44, 1, 'k');
  w = p.win(12, 74, 72, 42, '', 2); p.r(w.x, w.y, w.w, 6, 'a'); p.r(w.x + 4, w.y + 10, 60, 4, 'Y').r(w.x + 4, w.y + 15, 60, 4, 'L').r(w.x + 4, w.y + 20, 60, 4, 'Y'); p.btn(w.x + 38, w.y + 26, 28, 6, 'x');
  p.tag('Before', 6, 6, 'r');
  p.spr('boss_franken', 102, 60);
  p.txt('9 BUTTONS', 104, 26, 'r'); p.txt('14 BLUES', 104, 34, 'r');
});
pic('system-after', PAIR, 'Y', 'y', p => {
  const w = p.win(8, 20, 144, 92, 'DASHBOARD');
  p.r(w.x, w.y, 26, w.h, 'e'); p.r(w.x + 26, w.y, 1, w.h, 'k');
  for (let i = 0; i < 6; i++) { p.r(w.x + 3, w.y + 5 + i * 9, 4, 4, i ? 'G' : 'b'); p.r(w.x + 9, w.y + 6 + i * 9, 13, 2, i ? 'G' : 'k'); }
  const x = w.x + 32, y = w.y + 5;
  p.r(x, y, 34, 3, 'k'); p.btn(x + 82, y - 1, 28, 8, 'b', 'NEW');
  [['128', 'b'], ['64%', 'k'], ['9', 'k']].forEach((a, i) => { p.box(x + i * 38, y + 12, 34, 21, 'w', 'G'); p.r(x + i * 38 + 4, y + 16, 14, 1, 'g'); p.txt(a[0], x + i * 38 + 4, y + 20, a[1], 'big'); });
  p.box(x, y + 38, 72, 36, 'w', 'G'); [14, 22, 17, 26, 20, 29, 24].forEach((h, i) => p.r(x + 5 + i * 9, y + 70 - h, 6, h, i === 5 ? 'b' : 'l'));
  p.box(x + 76, y + 38, 34, 36, 'w', 'G'); for (let i = 0; i < 5; i++) { p.r(x + 80, y + 43 + i * 6, 16, 1, 'K'); p.r(x + 100, y + 42 + i * 6, 6, 3, i % 2 ? 'n' : 'b'); }
  p.tag('After', 6, 6, 'b'); p.spr('sparkle', 148, 8).spr('sparkle', 136, 12);
});
pic('system-detail', WIDE, 'w', 'e', p => {
  p.txt('COLOR', 16, 12, 'g');
  [['k', 'INK'], ['b', 'BLUE'], ['r', 'ALERT'], ['y', 'COIN'], ['n', 'GO'], ['e', 'PAPER']].forEach((a, i) => { p.card(16 + i * 30, 22, 22, 22, a[0], 2); p.txt(a[1], 16 + i * 30, 49, 'K'); });
  p.txt('SPACE', 16, 66, 'g');
  let x = 16; [[2, '4'], [4, '8'], [6, '12'], [8, '16'], [12, '24'], [16, '32']].forEach(a => { p.r(x, 96 - a[0], a[0], a[0], 'b'); p.txt(a[1], x, 100, 'K'); x += a[0] + 12; });
  p.r(16, 97, x - 28, 1, 'G');
  p.txt('TYPE', 128, 66, 'g');
  p.txt('Aa', 128, 76, 'k', 'big', 3); p.txt('Aa', 170, 86, 'k', 'big', 2); p.txt('Aa', 198, 95, 'k', 'big', 1);
  p.txt('DISPLAY', 128, 110, 'K'); p.txt('TITLE', 170, 110, 'K'); p.txt('BODY', 198, 110, 'K');
  p.txt('CORNERS', 200, 12, 'g'); p.box(200, 22, 22, 22, 'w'); p.txt('NONE', 200, 49, 'K');
  p.txt('ONE SOURCE. EVERY SCREEN.', 16, 120, 'b');
});

/* ============ 3. Health startup: prototype ============ */
function miniScreen(p, x, y, kind) {
  const s = p.phone(x, y, 28, 52, 'N');
  p.r(s.x + 3, s.y + 3, 12, 2, 'k');
  if (kind === 0) { p.spr('heart', s.x + 8, s.y + 10); p.lines(s.x + 3, s.y + 22, 18, 2, 'G'); p.btn(s.x + 3, s.y + 34, 18, 6, 'b'); }
  if (kind === 1) { for (let i = 0; i < 3; i++) { p.box(s.x + 3, s.y + 8 + i * 9, 18, 7, i === 1 ? 'L' : 'w', 'G'); p.r(s.x + 5, s.y + 11 + i * 9, 9, 1, 'K'); } p.btn(s.x + 3, s.y + 36, 18, 5, 'b'); }
  if (kind === 2) { p.box(s.x + 3, s.y + 8, 18, 14, 'Y', 'G'); p.lines(s.x + 3, s.y + 26, 18, 3, 'G'); }
  if (kind === 3) { for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) p.r(s.x + 3 + i * 5, s.y + 9 + j * 5, 3, 3, i === 2 && j === 1 ? 'b' : 'e'); p.lines(s.x + 3, s.y + 27, 18, 2, 'G'); p.btn(s.x + 3, s.y + 35, 18, 6, 'b'); }
  if (kind === 4) { p.spr('check', s.x + 6, s.y + 12); p.lines(s.x + 4, s.y + 28, 16, 2, 'G'); }
}
pic('health-cover', WIDE, 'm', 'n', p => {
  p.dashH(46, 68, 18, 'B'); p.dashV(64, 40, 58, 'B'); p.dashH(64, 40, 12, 'B'); p.dashH(64, 97, 12, 'B');
  p.dashH(104, 40, 14, 'B'); p.dashH(104, 97, 14, 'B'); p.dashV(118, 40, 58, 'B'); p.dashH(118, 68, 12, 'B'); p.dashH(158, 68, 22, 'B');
  miniScreen(p, 18, 42, 0); miniScreen(p, 76, 14, 1); miniScreen(p, 76, 71, 2); miniScreen(p, 130, 42, 3); miniScreen(p, 180, 42, 4);
  p.spr('pointer_hand', 142, 78, { scale: 2 });
  p.tag('Click', 162, 100, 'k');
  p.spr('sparkle', 214, 28).spr('sparkle', 222, 104).spr('heart', 18, 18).spr('sparkle', 40, 112);
});
pic('health-before', PAIR, 'e', 'G', p => {
  const w = p.win(6, 20, 96, 80, 'PITCH FINAL V7');
  p.r(w.x, w.y, 18, w.h, 'e'); p.r(w.x + 18, w.y, 1, w.h, 'k');
  for (let i = 0; i < 5; i++) p.box(w.x + 3, w.y + 4 + i * 13, 12, 9, 'w', i === 0 ? 'b' : 'G');
  p.txt('Our', w.x + 26, w.y + 10, 'k', 'big'); p.txt('vision', w.x + 26, w.y + 21, 'k', 'big');
  for (let i = 0; i < 4; i++) { p.r(w.x + 26, w.y + 38 + i * 7, 2, 2, 'k'); p.r(w.x + 31, w.y + 38 + i * 7, 30 + (i * 11) % 14, 1, 'G'); }
  p.tag('Before', 6, 6, 'r');
  p.spr('boss_demo', 102, 60);
  p.txt('9 DAYS LEFT', 110, 26, 'r'); p.txt('0 SCREENS', 110, 34, 'r');
});
pic('health-after', PAIR, 'm', 'n', p => {
  const s = p.phone(26, 5, 66, 111, 'N');
  p.txt('HI ANNA', s.x + 5, s.y + 6, 'k'); p.r(s.x + 5, s.y + 14, 28, 1, 'G');
  p.box(s.x + 4, s.y + 21, s.w - 8, 24, 'Y', 'k'); p.spr('heart', s.x + 8, s.y + 25, { scale: 2 }); p.txt('72', s.x + 32, s.y + 25, 'k', 'big'); p.r(s.x + 32, s.y + 38, 18, 1, 'K');
  p.box(s.x + 4, s.y + 49, s.w - 8, 26, 'L', 'k'); p.r(s.x + 8, s.y + 53, 26, 2, 'k'); p.r(s.x + 8, s.y + 58, 34, 1, 'K'); p.btn(s.x + 8, s.y + 63, 30, 9, 'b', 'BOOK');
  for (let i = 0; i < 2; i++) { p.r(s.x + 5, s.y + 80 + i * 6, 4, 4, 'e'); p.r(s.x + 12, s.y + 81 + i * 6, 30, 1, 'G'); }
  p.r(s.x, s.y + s.h - 9, s.w, 1, 'k'); for (let i = 0; i < 4; i++) p.r(s.x + 8 + i * 13, s.y + s.h - 6, 5, 4, i ? 'G' : 'b');
  p.spr('pointer_hand', s.x + 32, s.y + 68, { scale: 2 });
  p.tag('After', 104, 6, 'b'); p.spr('sparkle', 146, 24).spr('sparkle', 12, 70).spr('sparkle', 138, 96);
  p.txt('14 SCREENS', 104, 44, 'N'); p.txt('ALL OF THEM', 104, 52, 'N'); p.txt('CLICK', 104, 60, 'N');
});
pic('health-detail', WIDE, 'w', 'e', p => {
  p.txt('The nine days', 12, 10, 'k');
  for (let i = 0; i < 9; i++) { const c = i === 0 ? 'y' : i < 7 ? 'b' : 'n', x = 12 + i * 24; p.card(x, 22, 21, 21, c, 2); p.ctxt(String(i + 1), x + 11, 28, i === 0 ? 'k' : 'w', 'big'); }
  p.r(12, 50, 21, 1, 'k'); p.txt('TALK', 12, 54, 'K');
  p.r(36, 50, 141, 1, 'k'); p.txt('DESIGN + TEST EVERY EVENING', 36, 54, 'K');
  p.r(180, 50, 45, 1, 'k'); p.txt('REHEARSE', 180, 54, 'K');
  p.txt('What four patients told us', 12, 72, 'k');
  [['I TAP', 'HERE?'], ['TOO', 'LONG'], ['LOVE', 'THIS'], ['WHERE', 'IS HELP']].forEach((n, i) => { const x = 12 + i * 42; p.card(x, 84, 36, 30, i === 2 ? 'm' : 'Y', 2); p.txt(n[0], x + 4, 90, 'k'); p.txt(n[1], x + 4, 98, 'k'); p.r(x + 4, 107, 18, 1, 'K'); });
  p.spr('check', 190, 86, { scale: 2 }); p.txt('FIXED', 190, 114, 'N');
});

/* ============ 4. Developer tool: product UI ============ */
pic('devtool-cover', WIDE, 'u', 'v', p => {
  const w = p.win(16, 12, 208, 110, 'WORKSPACE');
  p.r(w.x, w.y, 38, w.h, 'e'); p.r(w.x + 38, w.y, 1, w.h, 'k');
  for (let i = 0; i < 8; i++) { p.r(w.x + 5, w.y + 7 + i * 11, 5, 5, i ? 'G' : 'b'); p.r(w.x + 13, w.y + 9 + i * 11, 18, 2, i ? 'G' : 'k'); }
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) p.box(w.x + 46 + i * 53, w.y + 8 + j * 46, 48, 40, 'p', 'e');
  const x = 62, y = 36;
  p.card(x, y, 132, 68, 'w', 3);
  p.box(x + 5, y + 5, 122, 13, 'w', 'b'); p.txt('> EXPORT', x + 9, y + 9, 'k'); p.r(x + 46, y + 8, 1, 7, 'b');
  [['EXPORT AS CSV', 'L'], ['EXPORT AS PDF', 'w'], ['EXPORT SETTINGS', 'w'], ['SCHEDULE EXPORT', 'w']].forEach((a, i) => { p.r(x + 5, y + 22 + i * 11, 122, 10, a[1]); p.r(x + 9, y + 25 + i * 11, 4, 4, i ? 'G' : 'b'); p.txt(a[0], x + 17, y + 25 + i * 11, i ? 'K' : 'k'); });
  p.key('ENTER', x + 96, y + 21);
  p.spr('cursor_px', x + 70, y + 30, { scale: 2 });
  p.spr('sparkle', 8, 8).spr('sparkle', 228, 124);
});
pic('devtool-before', PAIR, 'e', 'G', p => {
  const w = p.win(6, 20, 96, 94, 'APP');
  p.r(w.x, w.y, 46, w.h, 'e'); p.r(w.x + 46, w.y, 1, w.h, 'k');
  const cs = ['K', 'G', 'G', 'b', 'G', 'o', 'G', 'G', 'v', 'G', 'G', 'n'];
  for (let i = 0; i < 24; i++) { const ind = (i * 5) % 3 === 0 ? 4 : 0, y = w.y + 3 + i * 3.4; p.r(w.x + 3 + ind, y, 2, 2, cs[i % 12]); p.r(w.x + 7 + ind, y, 14 + (i * 7) % 16, 2, cs[(i + 4) % 12] === 'G' ? 'g' : 'K'); if (i % 7 === 2) p.r(w.x + 38, y, 5, 2, 'r'); }
  p.r(w.x + 50, w.y + 4, 40, 7, 'Y').r(w.x + 50, w.y + 13, 40, 7, 'q');
  p.lines(w.x + 50, w.y + 26, 40, 5, 'G');
  p.tag('Before', 6, 6, 'r');
  p.spr('boss_pile', 102, 60);
  p.txt('24 ITEMS', 110, 26, 'r'); p.txt('7 IN USE', 110, 34, 'r');
});
pic('devtool-after', PAIR, 'u', 'v', p => {
  const w = p.win(8, 20, 144, 92, 'APP');
  p.r(w.x, w.y, 34, w.h, 'e'); p.r(w.x + 34, w.y, 1, w.h, 'k');
  for (let i = 0; i < 8; i++) { p.r(w.x + 4, w.y + 6 + i * 9, 5, 5, i ? 'G' : 'b'); p.r(w.x + 12, w.y + 8 + i * 9, 16, 2, i ? 'G' : 'k'); }
  const x = w.x + 41, y = w.y + 5;
  p.box(x, y, 94, 11, 'w', 'G'); p.txt('SEARCH', x + 4, y + 3, 'g'); p.key('CTRL K', x + 62, y - 1);
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { p.box(x + i * 49, y + 17 + j * 30, 45, 26, 'w', 'G'); p.r(x + i * 49 + 4, y + 21 + j * 30, 20, 2, 'k'); p.lines(x + i * 49 + 4, y + 27 + j * 30, 34, 3, 'G'); }
  p.tag('After', 6, 6, 'b'); p.spr('sparkle', 148, 8).spr('sparkle', 136, 12);
});
pic('devtool-detail', WIDE, 'w', 'e', p => {
  p.txt('Menu items by weekly use', 16, 12, 'k');
  const base = 108; p.r(14, base, 200, 1, 'k');
  for (let i = 0; i < 24; i++) { const h = Math.max(2, Math.round(74 * Math.pow(.84, i) * (i < 8 ? 1 : .55))); p.r(18 + i * 8, base - h, 6, h, i < 8 ? 'b' : 'G'); }
  p.dashV(82, 24, base - 24, 'r');
  p.txt('KEEP 8', 34, 28, 'B'); p.txt('MOVE 16 BEHIND SEARCH', 90, 28, 'K');
  p.txt('IN THE MENU', 18, base + 6, 'B'); p.txt('ONE KEY AWAY', 90, base + 6, 'K');
  p.key('CTRL K', 150, base + 3);
  p.card(190, 44, 40, 40, 'k', 3, 'b'); p.ctxt('-41%', 210, 52, 'y', 'big'); p.ctxt('TICKETS', 210, 68, 'w');
});

/* ============ little scenes for the 404 page and other "something is off" moments ============ */
function ground(p, y) { for (let x = 0; x < p.w; x += 32) p.spr('ground', x, y); }
function envelope(p, x, y) { p.card(x, y, 20, 14, 'w', 2); for (let i = 0; i < 9; i++) { p.r(x + 1 + i, y + 1 + i * .7, 1, 1, 'k'); p.r(x + 18 - i, y + 1 + i * .7, 1, 1, 'k'); } p.r(x + 8, y + 9, 4, 3, 'r'); }
/* 404: Blue Cursor has kicked the page off the screen, YOU sips coffee */
pic('../404', [200, 96], 'p', 'e', p => {
  p.spr('sun', 16, 8).spr('cloud_c', 44, 10).spr('cloud_b', 150, 30).spr('bird', 118, 14).spr('bird', 130, 20, { flip: true });
  for (let x = 0; x < 200; x += 64) p.spr('hills_far', x, 58);
  p.spr('tree_far', 6, 46).spr('tree_far', 176, 46);
  ground(p, 76);
  p.spr('you', 30, 40, { anim: 'sip' });
  p.spr('cursor', 62, 34, { anim: 'kick', frame: 1 });
  p.spr('dust', 50, 66).spr('pow', 104, 36);
  for (let i = 0; i < 4; i++) p.r(126 + i * 8, 34 - i * 5, 5, 1, 'G');
  p.spr('error_404', 158, -6, { anim: 'hit' });
  p.spr('sparkle', 150, 26).spr('sparkle', 190, 40);
  p.tag('Out you go', 58, 20, 'k'); p.r(76, 29, 3, 2, 'k');
});
/* the form could not send: Blue Cursor carries the letter himself */
pic('../by-hand', [160, 64], 'p', 'e', p => {
  p.spr('cloud_b', 14, 6).spr('cloud_a', 104, 10).spr('bird', 82, 8);
  ground(p, 46);
  for (let i = 0; i < 3; i++) p.r(22 + i * 9, 30 + (i % 2) * 6, 6, 1, 'G');
  p.spr('dust', 40, 36);
  p.spr('cursor', 58, 4, { anim: 'walk', frame: 1 });
  envelope(p, 100, 20);
  p.spr('heart', 126, 12).spr('sparkle', 134, 30);
});
/* no JavaScript: the controller is unplugged and Blue Cursor is asleep */
pic('../unplugged', [160, 64], 'p', 'e', p => {
  p.spr('moon', 14, 6).spr('star_far', 40, 12).spr('star_far', 132, 8).spr('star_far', 96, 16);
  ground(p, 46);
  p.spr('cursor', 26, 4, { anim: 'idle' });
  p.txt('z', 72, 14, 'l'); p.txt('Z', 78, 8, 'b'); p.txt('Z', 85, 1, 'b', 'big');
  p.spr('controller', 92, 22, { scale: 1 });
  [[120, 30], [124, 30], [128, 32], [130, 36], [130, 40]].forEach(a => p.r(a[0], a[1], 4, 2, 'k'));
  p.box(140, 34, 8, 8, 'G'); p.r(148, 36, 3, 1, 'k').r(148, 39, 3, 1, 'k');
  p.txt('?', 150, 22, 'r', 'big');
});

/* ============ the fine print pages (privacy.html, terms.html): they run without JavaScript, so their art is pictures ============ */
function padlock(p, x, y) { p.r(x + 2, y, 8, 2, 'k').r(x + 2, y, 2, 7, 'k').r(x + 8, y, 2, 7, 'k'); p.box(x, y + 6, 12, 10, 'y'); p.r(x + 5, y + 9, 2, 4, 'k'); }
/* privacy: Blue Cursor guards your folder, the cookie banner does not get in */
pic('../privacy', [160, 64], 'p', 'e', p => {
  p.spr('cloud_b', 10, 5).spr('cloud_a', 58, 2).spr('star_far', 150, 22);
  ground(p, 46);
  p.r(15, 21, 12, 4, 'k').r(16, 22, 10, 3, 'l'); p.card(14, 24, 30, 22, 'l', 2, 'B'); p.r(15, 25, 28, 2, 'L');
  padlock(p, 23, 26);
  p.spr('cursor', 46, 4, { anim: 'idle' });
  p.dashV(100, 12, 34, 'b'); p.r(98, 10, 5, 2, 'b');
  p.spr('cookie_banner', 116, 10, { anim: 'hit', flip: true });
  p.tag('No cookies', 104, 0, 'k'); p.r(126, 9, 3, 2, 'k');
  p.txt('!', 110, 20, 'r', 'big');
  p.spr('sparkle', 6, 30);
});
/* terms: YOU and Blue Cursor agree on the rulebook */
pic('../terms', [160, 64], 'p', 'e', p => {
  p.spr('sun', 12, 5).spr('cloud_b', 118, 6).spr('bird', 96, 4);
  ground(p, 46);
  p.spr('you', 34, 10, { anim: 'sip' });
  p.card(68, 12, 26, 32, 'w', 2, 'b'); p.r(69, 13, 24, 4, 'b'); p.r(71, 14, 10, 2, 'w');
  p.lines(71, 20, 20, 3, 'G'); p.spr('check', 75, 29);
  p.spr('cursor', 98, 4, { anim: 'cheer', flip: true });
  p.spr('heart', 60, 4).spr('sparkle', 148, 24).spr('sparkle', 22, 26);
});
/* the logo as a picture, for pages that draw nothing with canvas */
pic('../logo', [16, 16], null, null, p => { p.spr('logo', 0, 0); });

fs.mkdirSync(outDir, { recursive: true });
let total = 0;
Object.keys(pics).forEach(n => { const s = pics[n].svg(); total += s.length; fs.writeFileSync(path.join(outDir, n + '.svg'), s); });
console.log(Object.keys(pics).length + ' pictures, ' + (total / 1024).toFixed(0) + ' KB in img/cases/');
