#!/usr/bin/env node
/* Preview a pixel font. Usage: node tools/fontsheet.js <out.png> <art/font.js> <FONT_NAME> "LINE ONE" "LINE TWO" ... [--scale 6]
   Font format: root.BC_FONTS[name] = { h, space, gap, glyphs: { 'A': ['.##.', '#..#', ...h rows] } } with '#' = ink. Glyph widths may vary. */
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const a = process.argv.slice(2); let scale = 6; const si = a.indexOf('--scale'); if (si >= 0) { scale = +a[si + 1]; a.splice(si, 2); }
const [out, file, name, ...lines] = a;
require(path.resolve(file)); const F = globalThis.BC_FONTS[name];
if (!F) { console.error('no font ' + name); process.exit(2); }
let errors = 0;
for (const [ch, g] of Object.entries(F.glyphs)) { if (g.length !== F.h) { console.log(`ERROR glyph "${ch}": ${g.length} rows, expected ${F.h}`); errors++; } const w = g[0].length; g.forEach((r, i) => { if (r.length !== w) { console.log(`ERROR glyph "${ch}" row ${i}: width ${r.length} vs ${w}`); errors++; } }); }
const render = text => { const rows = Array.from({ length: F.h }, () => ''); for (const ch of text) { const g = F.glyphs[ch] || (ch === ' ' ? null : F.glyphs['?']); if (ch !== ' ' && !F.glyphs[ch]) console.log(`MISSING glyph "${ch}"`); for (let y = 0; y < F.h; y++) rows[y] += (g ? g[y].replace(/#/g, 'k') : '.'.repeat(F.space || 3)) + '.'.repeat(F.gap == null ? 1 : F.gap); } return rows; };
const frames = {}; let w = 8; const rendered = lines.map(render); rendered.forEach(r => { w = Math.max(w, r[0].length); });
rendered.forEach((r, i) => { frames['line' + i] = [r.map(row => row.padEnd(w, '.'))]; });
const tmp = path.join(os.tmpdir(), 'bcfont-' + process.pid + '.js');
fs.writeFileSync(tmp, `globalThis.BC_SPRITES = { text: ${JSON.stringify({ w, h: F.h, frames })} };`);
const r = cp.spawnSync('node', [path.join(__dirname, 'sheet.js'), out, tmp, '--scale', String(scale)], { stdio: 'inherit' }); fs.unlinkSync(tmp);
console.log(errors ? errors + ' FONT ERRORS' : 'FONT OK'); process.exit(errors || r.status ? 1 : 0);
