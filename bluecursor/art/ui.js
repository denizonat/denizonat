/* Small interface icons: the speaker in the top bar. */
(function (root) {
  var S = root.BC_SPRITES = root.BC_SPRITES || {};
  S.snd_off = { w: 13, h: 9, frames: { idle: [[
    '.....k.......',
    '....kk.......',
    'kkkkwk.r...r.',
    'kwwwwk..r.r..',
    'kwwwwk...r...',
    'kwwwwk..r.r..',
    'kkkkwk.r...r.',
    '....kk.......',
    '.....k.......'
  ]] } };
  S.snd_on = { w: 13, h: 9, frames: { idle: [
    [
    '.....k...b...',
    '....kk....b..',
    'kkkkwk.b...b.',
    'kwwwwk..b..b.',
    'kwwwwk..b..b.',
    'kwwwwk..b..b.',
    'kkkkwk.b...b.',
    '....kk....b..',
    '.....k...b...'
    ],
    [
    '.....k.......',
    '....kk.......',
    'kkkkwk.b.....',
    'kwwwwk..b....',
    'kwwwwk..b....',
    'kwwwwk..b....',
    'kkkkwk.b.....',
    '....kk.......',
    '.....k.......'
    ]
  ] } };
})(typeof window !== 'undefined' ? window : globalThis);
