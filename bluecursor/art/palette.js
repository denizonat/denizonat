/* Blue Cursor 16-bit palette. One character = one colour. '.' is transparent.
   Light-mode world: cream paper, ink outlines, blue is reserved for Blue Cursor (and things it has fixed). */
(function (root) {
  root.BC_PAL = {
    k: '#16151f', K: '#4a4740', g: '#8f8a7f', G: '#c9c4b8', e: '#e9e5dd', p: '#f3f1ec', w: '#ffffff',
    b: '#2a5bff', B: '#1736b0', l: '#7ea0ff', L: '#cfdcff',
    r: '#e8455a', R: '#a8203a', q: '#ff9aa6',
    o: '#ff8a2a', O: '#c9560f', y: '#ffd23f', Y: '#fff0a8',
    n: '#3fc27a', N: '#1f7a4d', m: '#a8f0c0',
    v: '#8a5cf0', V: '#4a2a9a', u: '#cdb8ff',
    s: '#f0b48a', S: '#c9825a', h: '#ffd9b8',
    t: '#8a5a3c', T: '#5a3a26', c: '#d9a066',
    a: '#2ec4c9', A: '#17808a',
    x: '#ff3fb4', X: '#b6f23a'
  };
  root.BC_SPRITES = root.BC_SPRITES || {};
})(typeof window !== 'undefined' ? window : globalThis);
