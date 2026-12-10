#!/usr/bin/env node
/* Build a single-file version of the site (CSS, JS and pictures inlined). Usage: node tools/single.js <out.html> [--fragment]
   --fragment writes only title + font links + style + body content (for embedding in a host page). */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = process.argv[2], fragment = process.argv.includes('--fragment');
if (!out) { console.error('usage: single.js <out.html> [--fragment]'); process.exit(2); }
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/site.css'), 'utf8');
html = html.replace('<link rel="stylesheet" href="css/site.css">', () => '<style>\n' + css + '</style>');
html = html.replace(/<script src="(js\/[^"]+)"><\/script>/g, (m, f) => '<script>\n' + fs.readFileSync(path.join(root, f), 'utf8').replace(/<\/script/g, '<\\/script') + '</script>');
const MIME = { svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' };
html = html.replace(/src="(img\/[^"]+\.(\w+))"/g, (m, f, ext) => MIME[ext] ? 'src="data:' + MIME[ext] + ';base64,' + fs.readFileSync(path.join(root, f)).toString('base64') + '"' : m);
if (fragment) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/)[1], body = html.match(/<body>([\s\S]*?)<\/body>/)[1];
  const title = head.match(/<title>.*?<\/title>/)[0], links = (head.match(/<link rel="(?:preconnect|stylesheet)"[^>]*>/g) || []).join('\n'), style = head.match(/<style>[\s\S]*?<\/style>/)[0];
  html = title + '\n' + links + '\n' + style + '\n' + body.trim() + '\n';
}
fs.writeFileSync(out, html); console.log(out, (html.length / 1024).toFixed(0) + ' KB');
