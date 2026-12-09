#!/usr/bin/env node
/* Render a contact sheet PNG for one or more sprite files and validate them.
   Usage: node tools/sheet.js <out.png> <art/file.js> [more files...] [--scale 6] [--only name1,name2] [--bg p]
   Each animation is one row: frames left to right. Checks frame sizes and palette keys. */
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const args = process.argv.slice(2);
const opt = { scale: 6, only: null, bg: 'p' };
const files = [];
let out = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--scale') opt.scale = +args[++i];
  else if (args[i] === '--only') opt.only = args[++i].split(',');
  else if (args[i] === '--bg') opt.bg = args[++i];
  else if (!out) out = args[i]; else files.push(args[i]);
}
if (!out || !files.length) { console.error('usage: sheet.js <out.png> <sprite.js...> [--scale n] [--only a,b]'); process.exit(2); }
require(path.resolve(__dirname, '../art/palette.js'));
const PAL = globalThis.BC_PAL;
for (const f of files) { delete require.cache[path.resolve(f)]; require(path.resolve(f)); }
const S = globalThis.BC_SPRITES;
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
let errors = 0; const rows = [];
for (const name of Object.keys(S)) {
  if (opt.only && !opt.only.includes(name)) continue;
  const sp = S[name];
  if (!sp || !sp.w || !sp.h || !sp.frames) { console.log(`ERROR ${name}: needs w, h, frames`); errors++; continue; }
  for (const anim of Object.keys(sp.frames)) {
    const frames = sp.frames[anim];
    frames.forEach((fr, fi) => {
      if (fr.length !== sp.h) { console.log(`ERROR ${name}.${anim}[${fi}]: ${fr.length} rows, expected ${sp.h}`); errors++; }
      fr.forEach((row, ri) => {
        if (row.length !== sp.w) { console.log(`ERROR ${name}.${anim}[${fi}] row ${ri}: ${row.length} chars, expected ${sp.w}`); errors++; }
        for (const ch of row) if (ch !== '.' && !PAL[ch]) { console.log(`ERROR ${name}.${anim}[${fi}] row ${ri}: unknown palette key "${ch}"`); errors++; }
      });
    });
    rows.push({ name, anim, sp, frames });
  }
}
const sc = opt.scale, pad = 4, gap = 3;
const W = Math.max(...rows.map(r => r.frames.length * (r.sp.w + gap) + pad * 2), 16) * sc;
const H = (rows.reduce((n, r) => n + r.sp.h + gap, 0) + pad * 2) * sc;
const bg = hex(PAL[opt.bg] || '#f3f1ec');
const buf = Buffer.alloc(W * H * 3);
for (let i = 0; i < W * H; i++) { buf[i * 3] = bg[0]; buf[i * 3 + 1] = bg[1]; buf[i * 3 + 2] = bg[2]; }
const put = (x, y, c) => { for (let dy = 0; dy < sc; dy++) for (let dx = 0; dx < sc; dx++) { const px = x * sc + dx, py = y * sc + dy; if (px < W && py < H) { const o = (py * W + px) * 3; buf[o] = c[0]; buf[o + 1] = c[1]; buf[o + 2] = c[2]; } } };
let y0 = pad;
for (const r of rows) {
  // ground line under each row
  for (let x = pad; x < r.frames.length * (r.sp.w + gap) + pad; x++) put(x, y0 + r.sp.h, [201, 196, 184]);
  r.frames.forEach((fr, fi) => {
    const x0 = pad + fi * (r.sp.w + gap);
    fr.forEach((row, ry) => { for (let rx = 0; rx < row.length && rx < r.sp.w; rx++) { const ch = row[rx]; if (ch !== '.' && PAL[ch]) put(x0 + rx, y0 + ry, hex(PAL[ch])); } });
  });
  console.log(`row y=${y0 * sc}px: ${r.name}.${r.anim} (${r.frames.length} frames, ${r.sp.w}x${r.sp.h})`);
  y0 += r.sp.h + gap;
}
// PNG encode
const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const cr = Buffer.alloc(4); cr.writeUInt32BE(crc(td)); return Buffer.concat([len, td, cr]); };
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) { raw[y * (W * 3 + 1)] = 0; buf.copy(raw, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3); }
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log(`${errors ? errors + ' ERRORS' : 'OK'} -> ${out} (${W}x${H}, scale ${sc})`);
process.exit(errors ? 1 : 0);
