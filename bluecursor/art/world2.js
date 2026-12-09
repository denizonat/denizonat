/* WORLD 2: level atmosphere props (sky and far scenery) plus two gameplay props and their effects.
   A) Sky and far scenery (sun, sun_low, moon, bird, skyline_far, hills_far, rocket_far, balloon_far, confetti*):
      quiet and pale, no ink outlines. skyline_far and hills_far tile horizontally every 64 px; bottom row = ground.
   B) Gameplay props (bin, keycap, rewind, fist_pow): full colour, 1 px ink outline.
      "bin" meta.mouth = [x, y] centre of the opening in frame 2 (lid wide open).
      "keycap" meta.label = one writable flat area [x, y, w, h] per frame (frame 0 up, frame 1 pressed).
   No blue keys (b, B, l, L) in this file. */
(function (root) {
  var S = root.BC_SPRITES = root.BC_SPRITES || {};

  /* SUN: y disc, Y highlight top left, o rim lower right, rays alternate. */
  S.sun = {
    w: 18, h: 18,
    fps: { idle: 2 },
    frames: {
      idle: [
        [ /* idle 0 */
          '........yy........',
          '........yy........',
          '..................',
          '...y...yyyy...y...',
          '.....yYYYyyyy.....',
          '....yYYyyyyyyy....',
          '....yYyyyyyyyy....',
          '...yYyyyyyyyyyy...',
          'yy.yyyyyyyyyyyo.yy',
          'yy.yyyyyyyyyyyo.yy',
          '...yyyyyyyyyyyo...',
          '....yyyyyyyyyo....',
          '....yyyyyyyyoo....',
          '.....yyyyyyoo.....',
          '...y...yyoo...y...',
          '..................',
          '........yy........',
          '........yy........'
        ],
        [ /* idle 1 */
          '..................',
          '........yy........',
          '..y............y..',
          '...y...yyyy...y...',
          '.....yYYYyyyy.....',
          '....yYYyyyyyyy....',
          '....yYyyyyyyyy....',
          '...yYyyyyyyyyyy...',
          '.y.yyyyyyyyyyyo.y.',
          '.y.yyyyyyyyyyyo.y.',
          '...yyyyyyyyyyyo...',
          '....yyyyyyyyyo....',
          '....yyyyyyyyoo....',
          '.....yyyyyyoo.....',
          '...y...yyoo...y...',
          '..y............y..',
          '........yy........',
          '..................'
        ]
      ]
    }
  };

  /* SUN_LOW: upper half of a setting sun, sunset stripes cut through the lower part. */
  S.sun_low = {
    w: 26, h: 13,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.........oooooooo.........',
          '.......oooooooooooo.......',
          '.....oooooooooooooooo.....',
          '....oooooooooooooooooo....',
          '...oooooooyyyyyyooooooo...',
          '..ooooooyyyyyyyyyyoooooo..',
          '..........................',
          '.oooooyyyyyyyyyyyyyyooooo.',
          '.oooooyyyyyyyyyyyyyyooooo.',
          '..........................',
          'oooooyyyyyyyyyyyyyyyyooooo',
          '..........................',
          'oooooyyyyyyyyyyyyyyyyooooo'
        ]
      ]
    }
  };

  /* MOON: full moon, two craters, G outline (no ink). */
  S.moon = {
    w: 14, h: 14,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '....GGGGGG....',
          '...GwwwwwwG...',
          '..GwwwwwwwwG..',
          '.GwwGGwwwwweG.',
          '.GwGeewwwwwwG.',
          'GwwGeewwwwwweG',
          'GwwwwwwwwwwweG',
          'GwwwwwwwGGwweG',
          'GwwwwwwGeeweeG',
          '.GwwwwwwwweeG.',
          '.GwwwwwwweeeG.',
          '..GewwwweeeG..',
          '...GeeeeeeG...',
          '....GGGGGG....'
        ]
      ]
    }
  };

  /* BIRD: tiny far-away bird, wings up / wings down. */
  S.bird = {
    w: 9, h: 6,
    fps: { idle: 5 },
    frames: {
      idle: [
        [ /* idle 0 */
          'K.......K',
          '.K.....K.',
          '..KK.KK..',
          '....K....',
          '.........',
          '.........'
        ],
        [ /* idle 1 */
          '.........',
          '.........',
          '..KK.KK..',
          '.K..K..K.',
          'K.......K',
          '.........'
        ]
      ]
    }
  };

  /* SKYLINE_FAR: pale city of app windows. Bottom row = ground line (full G row, tiles every 64 px). */
  S.skyline_far = {
    w: 64, h: 30,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '................................................................',
          '......................................GGGGGGG...................',
          '.....................................GeeeeeeeG..................',
          '.....................................GeeeeeeeG..................',
          '.....................................GepepepeG..................',
          '.....................................GepepepeG..................',
          '..........GGGGGGGGGGG................GeeeeeeeG..................',
          '.........GeeeeeeeeeeeG...............GeeeeeeeG..................',
          '.........GeGeGeGeeeeeG...............GepepepeG..................',
          '.........GeeeeeeeeeeeG...............GepepepeG.........GGGGGGG..',
          '.........GGGGGGGGGGGGG...............GeeeeeeeG........GeeeeeeeG.',
          '.........GpppppppppppG...............GeeeeeeeG........GeeeeeeeG.',
          '.........GpppppppppppG......GGGGGGGGGGepepepeG........GepepepeG.',
          '.........GpeeeeeeeeepG.....GpppppppppGepepepeG........GepepepeG.',
          '.........GpppppppppppG.....GpppppppppGeeeeeeeG........GeeeeeeeG.',
          '.........GpppppppppppG.....GpeeeeepppGeeeeeeeG........GeeeeeeeG.',
          '..GGGGGGGGpeeeeeeppppG.....GpppppppppGepepepeG........GepepepeG.',
          '.GeeeeeeeGpppppppppppG.....GpppppppppGepepepeGGGGGGGGGGepepepeG.',
          '.GeeeeeeeGpppppppppppG.....GpeeeeeeepGeeeeeeeGeeeeeeeeGeeeeeeeG.',
          '.GepepepeGpeeeeeeeeepG.....GpppppppppGeeeeeeeGeGeGeGeeGeeeeeeeG.',
          '.GepepepeGpppppppppppGGGGGGGpppppppppGepepepeGeeeeeeeeGepepepeG.',
          '.GeeeeeeeGpppppppppppGeeeeeGpeeeeepppGepepepeGGGGGGGGGGepepepeG.',
          '.GeeeeeeeGpeeeeeeppppGeeeeeGpppppppppGeeeeeeeGppppppppGeeeeeeeG.',
          '.GepepepeGpppppppppppGeeeeeGpppppppppGeeeeeeeGppppppppGeeeeeeeG.',
          '.GepepepeGpppppppppppGeeeeeGpeeeeeeepGepepepeGpeeeeeepGepepepeG.',
          '.GeeeeeeeGpeeeeeeeeepGeeeeeGpppppppppGepepepeGppppppppGepepepeG.',
          '.GeeeeeeeGpppppppppppGeeeeeGpppppppppGeeeeeeeGppppppppGeeeeeeeG.',
          '.GeeeeeeeGpppppppppppGeeeeeGpppppppppGeeeeeeeGppppppppGeeeeeeeG.',
          '.GeeeeeeeGpppppppppppGeeeeeGpppppppppGeeeeeeeGppppppppGeeeeeeeG.',
          'GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG'
        ]
      ]
    }
  };

  /* HILLS_FAR: two soft hills, tiles every 64 px (both edges 3 px high). Bottom row = ground. */
  S.hills_far = {
    w: 64, h: 18,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '................................................................',
          '................................................................',
          '................................................................',
          '................................................................',
          '...............GGGGGGGGGGG......................................',
          '...........GGGGpppeeeeeeeeGGGG..................................',
          '........GGGeeppeeeeeeeeeeeeeeeGGG...............................',
          '......GGpppeeeeeeeeeeeeeeeeeeeeeeGG.............................',
          '....GGeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGG...........................',
          '..GGeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGG......GGGGGGGGG..........',
          '.GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeG.GGGGeeeeeeeeeGGGG......',
          'GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGGGpppeeeeeeeeeeeeeeGGG..G',
          'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGGeepeeeeeeeeeeeeeeeeeeeeGGe',
          'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGeeeeeeeeeeeeeeeeeeeeeeeeeeeG',
          'GGeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGGeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
          'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
          'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
          'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'
        ]
      ]
    }
  };

  /* ROCKET_FAR: pale rocket on a launch tower; frame 1 adds a flame flicker at the base. */
  S.rocket_far = {
    w: 16, h: 34,
    fps: { idle: 4 },
    frames: {
      idle: [
        [ /* idle 0 */
          '..G.............',
          '..G.............',
          'GGGGG...........',
          'G...G...........',
          'G...G.....qq....',
          'G...G....qqqq...',
          'GGGGG....qqqq...',
          'G...G...qqqqqq..',
          'G...G...qqqqqq..',
          'G...G...GwwweG..',
          'GGGGGGGGGwwweG..',
          'G...G...GwwweG..',
          'G...G...GwGGeG..',
          'G...G...GwGGeG..',
          'GGGGG...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'GGGGGGGGGwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'GGGGG...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'G...G..qGwwweGq.',
          'GGGGG..qGwwweGq.',
          'G...G.qqGwwweGqq',
          'G...G.qqGGGGGGqq',
          'G...G.qq.GGGG.qq',
          'GGGGG.qq......qq',
          'G...G.qq......qq',
          'GGGGGGGGGGGGGGGG',
          'GeeeeeeeeeeeeeeG'
        ],
        [ /* idle 1 */
          '..G.............',
          '..G.............',
          'GGGGG...........',
          'G...G...........',
          'G...G.....qq....',
          'G...G....qqqq...',
          'GGGGG....qqqq...',
          'G...G...qqqqqq..',
          'G...G...qqqqqq..',
          'G...G...GwwweG..',
          'GGGGGGGGGwwweG..',
          'G...G...GwwweG..',
          'G...G...GwGGeG..',
          'G...G...GwGGeG..',
          'GGGGG...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'GGGGGGGGGwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'GGGGG...GwwweG..',
          'G...G...GwwweG..',
          'G...G...GwwweG..',
          'G...G..qGwwweGq.',
          'GGGGG..qGwwweGq.',
          'G...G.qqGwwweGqq',
          'G...G.qqGGGGGGqq',
          'G...G.qq.GGGG.qq',
          'GGGGG.qq.oyyo.qq',
          'G...G.qq..oo..qq',
          'GGGGGGGGGGGGGGGG',
          'GeeeeeeeeeeeeeeG'
        ]
      ]
    }
  };

  /* BALLOON_FAR: pale striped hot-air balloon, tiny basket. */
  S.balloon_far = {
    w: 12, h: 18,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '...qqqqqq...',
          '..qqwqqwqq..',
          '.qqwwqqwwqq.',
          'qqwwwqqwwwqq',
          'qqwwwqqwwwqq',
          'qqwwwqqwwwqq',
          'qqwwwqqwwwqq',
          'qqwwwqqwwwqq',
          '.qqwwqqwwqq.',
          '.qqwwqqwwqq.',
          '..qqwqqwqq..',
          '...qwqqwq...',
          '....qqqq....',
          '....G..G....',
          '....cccc....',
          '....cccc....',
          '....cccc....',
          '............'
        ]
      ]
    }
  };

  /* CONFETTI: one tumbling piece, 4 rotation steps (y, r and n versions). */
  S.confetti = {
    w: 5, h: 5,
    fps: { idle: 8 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.....',
          '.....',
          'yyyyy',
          'yyyyy',
          '.....'
        ],
        [ /* idle 1 */
          '....y',
          '...yy',
          '..yy.',
          '.yy..',
          'yy...'
        ],
        [ /* idle 2 */
          '..yy.',
          '..yy.',
          '..yy.',
          '..yy.',
          '..yy.'
        ],
        [ /* idle 3 */
          'y....',
          'yy...',
          '.yy..',
          '..yy.',
          '...yy'
        ]
      ]
    }
  };

  S.confetti_r = {
    w: 5, h: 5,
    fps: { idle: 8 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.....',
          '.....',
          'rrrrr',
          'rrrrr',
          '.....'
        ],
        [ /* idle 1 */
          '....r',
          '...rr',
          '..rr.',
          '.rr..',
          'rr...'
        ],
        [ /* idle 2 */
          '..rr.',
          '..rr.',
          '..rr.',
          '..rr.',
          '..rr.'
        ],
        [ /* idle 3 */
          'r....',
          'rr...',
          '.rr..',
          '..rr.',
          '...rr'
        ]
      ]
    }
  };

  S.confetti_n = {
    w: 5, h: 5,
    fps: { idle: 8 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.....',
          '.....',
          'nnnnn',
          'nnnnn',
          '.....'
        ],
        [ /* idle 1 */
          '....n',
          '...nn',
          '..nn.',
          '.nn..',
          'nn...'
        ],
        [ /* idle 2 */
          '..nn.',
          '..nn.',
          '..nn.',
          '..nn.',
          '..nn.'
        ],
        [ /* idle 3 */
          'n....',
          'nn...',
          '.nn..',
          '..nn.',
          '...nn'
        ]
      ]
    }
  };

  /* BIN: desktop trash can. Frame 0 lid closed, 1 lid tilted, 2 lid wide open. meta.mouth = centre of the opening (frame 2). */
  S.bin = {
    w: 22, h: 26,
    fps: { idle: 8 },
    meta: { mouth: [11, 10] },
    frames: {
      idle: [
        [ /* idle 0 */
          '......................',
          '......................',
          '......................',
          '.........kkkk.........',
          '........kweeGk........',
          '..kkkkkkkkkkkkkkkkkk..',
          '.kwwwwwwwwwwwwwwwwwek.',
          '.keeeeeeeeeeeeeeeeGGk.',
          '.kkkkkkkkkkkkkkkkkkkk.',
          '...kggggggggggggggk...',
          '...kweeeeeeeeeeeGgk...',
          '...kweeeeeeeeeeeGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweeeeeeeeeeeGgk...',
          '...kGGGGGGGGGGGGGgk...',
          '....kkkkkkkkkkkkkk....'
        ],
        [ /* idle 1 */
          '......................',
          '......................',
          '......................',
          '......................',
          '......kkkkkkkkkk......',
          '...kkkeeeeeeeeeekkk...',
          '.kkGGGGGGGGGGGGGGGgkk.',
          '..kkkGGGGGGGGGGggkkk..',
          '.....kkkkkkkkkkkk.....',
          '...kkggggggggggggkk...',
          '...kwkkkkkkkkkkkkgk...',
          '...kwwekkkkkkkkGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweeeeeeeeeeeGgk...',
          '...kGGGGGGGGGGGGGgk...',
          '....kkkkkkkkkkkkkk....'
        ],
        [ /* idle 2 */
          '.......kkkkkkkk.......',
          '....kkkwwwwwwwwkkk....',
          '..kkwwweeeeeeeeeeekk..',
          '.kwweeeeeeeeeeeeeeeek.',
          '.kweeeeeeeeeeeeeeeeGk.',
          '.kweeeeeeeeeeeeeeeGGk.',
          '..kkeeeeeeeeeeeeGGkk..',
          '....kkkeeeeeGGGkkk....',
          '.....kkkkkkkkkkkk.....',
          '...kkggggggggggggkk...',
          '...kwkkkkkkkkkkkkgk...',
          '...kwwekkkkkkkkGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweGeeGeeGeeGGgk...',
          '...kweeeeeeeeeeeGgk...',
          '...kGGGGGGGGGGGGGgk...',
          '....kkkkkkkkkkkkkk....'
        ]
      ]
    }
  };

  /* KEYCAP: wide key. Frame 0 up, frame 1 pressed. meta.label = writable flat area [x, y, w, h] per frame. */
  S.keycap = {
    w: 30, h: 12,
    fps: { idle: 8 },
    meta: { label: [[2, 1, 25, 7], [2, 2, 25, 7]] },
    frames: {
      idle: [
        [ /* idle 0 */
          '.kkkkkkkkkkkkkkkkkkkkkkkkkkkk.',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kGGGGGGGGGGGGGGGGGGGGGGGGGGGgk',
          'kGGGGGGGGGGGGGGGGGGGGGGGGGGGgk',
          'kggggggggggggggggggggggggggggk',
          '.kkkkkkkkkkkkkkkkkkkkkkkkkkkk.'
        ],
        [ /* idle 1 */
          '..............................',
          '.kkkkkkkkkkkkkkkkkkkkkkkkkkkk.',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kewwwwwwwwwwwwwwwwwwwwwwwwwGgk',
          'kGGGGGGGGGGGGGGGGGGGGGGGGGGGgk',
          'kggggggggggggggggggggggggggggk',
          '.kkkkkkkkkkkkkkkkkkkkkkkkkkkk.'
        ]
      ]
    }
  };

  /* REWIND: "<<" in ink with a white inside; frame 1 is shifted 1 px left. */
  S.rewind = {
    w: 13, h: 9,
    fps: { idle: 8 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.....k.....k.',
          '....kwk...kwk',
          '...kwk...kwk.',
          '..kwk...kwk..',
          '.kwk...kwk...',
          '..kwk...kwk..',
          '...kwk...kwk.',
          '....kwk...kwk',
          '.....k.....k.'
        ],
        [ /* idle 1 */
          '....k.....k..',
          '...kwk...kwk.',
          '..kwk...kwk..',
          '.kwk...kwk...',
          'kwk...kwk....',
          '.kwk...kwk...',
          '..kwk...kwk..',
          '...kwk...kwk.',
          '....k.....k..'
        ]
      ]
    }
  };

  /* FIST_POW: comic punch burst, grows over 3 frames, the last one breaks into pieces. */
  S.fist_pow = {
    w: 26, h: 26,
    fps: { idle: 12 },
    frames: {
      idle: [
        [ /* idle 0 */
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........k..kk...........',
          '.........kokkyyk..........',
          '.........kyykyykk.........',
          '........kkyywwyyyk........',
          '.......kyyywwwwykk........',
          '........kywwwwwwyyk.......',
          '........kywwwwwwyyk.......',
          '.......kyyywwwwykk........',
          '........kkyywwyyyk........',
          '.........kyyyyykk.........',
          '..........kkkyk...........',
          '.............k............',
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........................',
          '..........................'
        ],
        [ /* idle 1 */
          '..........................',
          '..........................',
          '..............kk..........',
          '........k....kook.........',
          '.......kokk..kook.........',
          '.......koyykkyyyk.........',
          '.......kyyyyyyyyk.kk......',
          '.......kyyyyyyyykkyyk.....',
          '.....kkkyyyywwyyyyyyk.....',
          '....kyyyyywwwwwwyyyk......',
          '....kyyyywwwwwwwwyyk......',
          '.....kyyywwwwwwwwyyykk....',
          '......kywwwwwwwwwwyyyykk..',
          '.....kyywwwwwwwwwwyyyyook.',
          '....kyyyywwwwwwwwyyyykkk..',
          '..kkoyyyywwwwwwwwyykk.....',
          '.koooyyyyywwwwwwyyyk......',
          '..kkkkkkyyyywwyyyyyk......',
          '.......kyyyyyyyyyyyyk.....',
          '.......kyyykyyyykkkk......',
          '.......kokk.kyyyk.........',
          '........k...kyok..........',
          '.............kok..........',
          '.............kok..........',
          '..............k...........',
          '..........................'
        ],
        [ /* idle 2 */
          '..........................',
          '..............kk..........',
          '.......kk....kook.........',
          '......kook...kyok.........',
          '......koyyk.kyyyk.........',
          '......kyyyk..kkyk.........',
          '.......kyk.....k..kk......',
          '........k........kyok.....',
          '....kkkk........kyyok.....',
          '...kooyyk........kyk......',
          '....koyyk........kyk......',
          '.....kyyk.........k..kk...',
          '......kk............kyyk..',
          '....kk..............kyyok.',
          '...kyyk.............kykk..',
          '..koyyk..........kk..k....',
          '.kooyyk.........kyyk......',
          '..kkkk..kk.....kyyyk......',
          '.......kyyk.....kyook.....',
          '.......kyyyk.....kkk......',
          '.......kook..kkk..........',
          '........kk..kyyyk.........',
          '............kyyk..........',
          '.............kok..........',
          '..............k...........',
          '..........................'
        ]
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
