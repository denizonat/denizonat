/* World map decor: small top-down-ish props scattered around the winding road in the "Three levels" section. */
(function (root) {
  var S = root.BC_SPRITES = root.BC_SPRITES || {};
  S.map_tree = { w: 14, h: 18, frames: { idle: [[
    '....kkkkkk....',
    '..kkmmnnnnkk..',
    '.kmmmnnnnnnnk.',
    '.kmmnnnnnnnnk.',
    'kmmnnnnnnnnnNk',
    'kmnnnnnnnnnnNk',
    'knnnnnnnnnnNNk',
    'knnnnnnnnnnNNk',
    'knnnnnnnnnNNNk',
    '.knnnnnnnNNNk.',
    '.kNnnnnNNNNNk.',
    '..kkNNNNNNkk..',
    '....kkttkk....',
    '.....kttk.....',
    '.....kttk.....',
    '.....ktTk.....',
    '.....ktTk.....',
    '.....kkkk.....'
  ]] } };
  S.map_pine = { w: 12, h: 18, frames: { idle: [[
    '.....kk.....',
    '....knnk....',
    '....knnk....',
    '...kmnnNk...',
    '...kmnnNk...',
    '..kmnnnnNk..',
    '..kkmnnNkk..',
    '..kmnnnnNk..',
    '.kmnnnnnnNk.',
    '.kkmnnnnNkk.',
    '.kmnnnnnnNk.',
    'kmnnnnnnnnNk',
    'kkkNNNNNNkkk',
    '....kttk....',
    '....kttk....',
    '....ktTk....',
    '....ktTk....',
    '....kkkk....'
  ]] } };
  S.map_bush = { w: 12, h: 7, frames: { idle: [[
    '...kkk.kkk..',
    '..kmmnknnnk.',
    '.kmmnnnnnnNk',
    'kmnnnnnnnnNk',
    'knnnnnnnnNNk',
    'kNnnnnNNNNNk',
    '.kkkkkkkkkk.'
  ]] } };
  S.map_rock = { w: 9, h: 6, frames: { idle: [[
    '..kkkk...',
    '.kwGGGkk.',
    'kwGGGGggk',
    'kGGGGgggk',
    'kGGgggggk',
    '.kkkkkkk.'
  ]] } };
  S.map_tuft = { w: 5, h: 3, frames: { idle: [[
    'n...n',
    'Nn.nN',
    '.NNN.'
  ]] } };
  S.map_flower = { w: 5, h: 6, frames: { idle: [[
    '.kkk.',
    'kyyyk',
    'kyoyk',
    '.kkk.',
    '..N..',
    '.NN..'
  ]] } };
  S.map_pond = { w: 24, h: 10, frames: { idle: [
    [
    '......kkkkkkkkkkkk......',
    '...kkkaaaaaaaaaaaakkk...',
    '..kaaaawwwaaaaaaaaaaak..',
    '.kaaaaaaaaaaaaaawwaaaak.',
    'kaaaaaaaaaaaaaaaaaaaaaak',
    'kaaaawwaaaaaaaaaaaaaaaak',
    '.kaaaaaaaaaaawwwaaaaaak.',
    '..kAaaaaaaaaaaaaaaaaAk..',
    '...kkkAAAAAAAAAAAAkkk...',
    '......kkkkkkkkkkkk......'
    ],
    [
    '......kkkkkkkkkkkk......',
    '...kkkaaaaaaaaaaaakkk...',
    '..kaaaaawwwaaaaaaaaaak..',
    '.kaaaaaaaaaaaaaaawwaaak.',
    'kaaaaaaaaaaaaaaaaaaaaaak',
    'kaaaaawwaaaaaaaaaaaaaaak',
    '.kaaaaaaaaaaaawwwaaaaak.',
    '..kAaaaaaaaaaaaaaaaaAk..',
    '...kkkAAAAAAAAAAAAkkk...',
    '......kkkkkkkkkkkk......'
    ]
  ] } };
})(typeof window !== 'undefined' ? window : globalThis);
