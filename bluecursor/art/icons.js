/* BLUE CURSOR icon set: brand mark, cursors, service items, process steps, HUD bits and props.
   Light from the top left, 1 px ink outline (k). Blue (b, B, l, L) only on: logo, logo_big, cursor_px, item_ui button.
   "cursor_px" hotspot = (0, 0). "pointer_hand" hotspot = fingertip, about (5, 0). */
(function (root) {
  var S = root.BC_SPRITES = root.BC_SPRITES || {};

  /* LOGO: classic arrow pointer, tip up-left. */
  S.logo = {
    w: 16, h: 16,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '..k.............',
          '..kk............',
          '..kLk...........',
          '..kLbk..........',
          '..kLbbk.........',
          '..klbbbk........',
          '..klbbbbk.......',
          '..klbbbbBk......',
          '..klbbbbbBk.....',
          '..klbbbbbbBk....',
          '..kbbbbBkkkkk...',
          '..kbbkbbk.......',
          '..kbk.kbBk......',
          '..kk..kbBk......',
          '.......kbBk.....',
          '........kk......'
        ]
      ]
    }
  };

  S.logo_big = {
    w: 32, h: 32,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '................................',
          '.....k..........................',
          '.....kk.........................',
          '.....kLk........................',
          '.....kwbk.......................',
          '.....kwbbk......................',
          '.....kwbbBk.....................',
          '.....kLlbbBk....................',
          '.....kLlbbbBk...................',
          '.....kLlbbbbBk..................',
          '.....kLlbbbbbBk.................',
          '.....kLlbbbbbBBk................',
          '.....kLlbbbbbbBBk...............',
          '.....kLlbbbbbbbBBk..............',
          '.....kLlbbbbbbbbBBk.............',
          '.....kLlbbbbbbbbbBBk............',
          '.....kllbbbbbbbbbbBBk...........',
          '.....kllbbbbbbbbbbbBBk..........',
          '.....kllbbbbbbbbbbbbBBk.........',
          '.....klbbbbbbbbbbbbbBBBk........',
          '.....klbbbbbbbbbbBBBBBBBk.......',
          '.....klbbbbbbbbBBkkkkkkkkk......',
          '.....klbbbbbBkbbBBk.............',
          '.....klbbbbBkkbbBBk.............',
          '.....klbbbBk..kbbBBk............',
          '.....klbbBk...kbbBBk............',
          '.....klbBk.....kbbBBk...........',
          '.....klBk......kbbBBk...........',
          '.....klk........kbbBBk..........',
          '.....kk.........kBBBBk..........',
          '.................kkkk...........',
          '................................'
        ]
      ]
    }
  };

  /* CURSOR_PX: the real page cursor. Tip pixel is (0, 0). */
  S.cursor_px = {
    w: 12, h: 16,
    fps: { idle: 1 },
    meta: { hotspot: [0, 0] },
    frames: {
      idle: [
        [
          'k...........',
          'kk..........',
          'klk.........',
          'klbk........',
          'klbbk.......',
          'klbbbk......',
          'klbbbbk.....',
          'kbbbbbBk....',
          'kbbbbbbBk...',
          'kbbbbbbbBk..',
          'kbbbbBkkkkk.',
          'kbbkbbk.....',
          'kbk.kbBk....',
          'kk..kbBk....',
          '.....kbBk...',
          '......kk....'
        ]
      ]
    }
  };

  /* POINTER_HAND: white hand cursor, index finger up. */
  S.pointer_hand = {
    w: 16, h: 16,
    fps: { idle: 1 },
    meta: { hotspot: [5, 0] },
    frames: {
      idle: [
        [
          '.....kk.........',
          '....kwwk........',
          '....kwwk........',
          '....kwwk........',
          '....kwwkkk......',
          '....kwwkwwkkk...',
          '.kk.kwwkwwkwwkk.',
          'kwwkkwwkwwkwwkwk',
          'kwwwkwwwwwwwwwwk',
          '.kwwkwwwwwwwwwwk',
          '..kwwwwwwwwwwwwk',
          '..kwwwwwwwwwwwek',
          '...kwwwwwwwwwwek',
          '....kwwwwwwwwek.',
          '....kweeeeeeeek.',
          '.....kkkkkkkkk..'
        ]
      ]
    }
  };

  /* SERVICE ITEMS (24x24), RPG inventory style. */
  S.item_onboarding = {
    w: 24, h: 24,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '....kkkkkkkkkkkkkk......',
          '....kwwwwwwwwwwwek...k..',
          '....kwkkkkkkkkkkGk..kyk.',
          '....kwkhcccccctkGk.kyYyk',
          '....kwkhcttttctkGk..kyk.',
          '....kwkhctcctctkGk...k..',
          '....kwkhctcctctkGk......',
          '....kwkhcttttctkGk......',
          '....kwkhcccccctkGk......',
          '....kwkhcccccctkGk......',
          '....kwkhccccYytkGk......',
          '....kwkhccccyotkGk......',
          '....kwkhcccccctkGk......',
          '....kwkhcttttctkGk......',
          '....kwkhctcctctkGk......',
          '....kwkhctcctctkGk......',
          '....kwkhctcctctkGk......',
          '....kwkhcttttctkGk......',
          '....kwkhtttttttkGk......',
          '..kkkkkkkkkkkkkkkkkk....',
          '..krrrrrrrrrrrrrrrrk....',
          '.krrrwwrwwwrwwrwwrrrk...',
          'kRRRRRRRRRRRRRRRRRRRRk..',
          'kkkkkkkkkkkkkkkkkkkkkk..'
        ]
      ]
    }
  };

  S.item_ui = {
    w: 24, h: 24,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '........................',
          '........................',
          '.kkkkkkkkkkkkkkkkkkkkkk.',
          '.keeeeeeeeeeeeeeeeeeeek.',
          '.kGrrGyyGnnGGGGGGGGGGGk.',
          '.kGrRGyoGnNGGGGGGGGGGGk.',
          '.kGGGGGGGGGGGGGGGGGGGGk.',
          '.kkkkkkkkkkkkkkkkkkkkkk.',
          '.kwwwwwwwwwwwwwwwwwwwwk.',
          '.kwGGGGGGGwKKKKKKKKwwwk.',
          '.kwGeeeeeGwwwwwwwwwwwwk.',
          '.kwGeeGeeGwGGGGGGGGGGwk.',
          '.kwGeGGGeGwwwwwwwwwwwwk.',
          '.kwGGGGGGGwGGGGGGGwwwwk.',
          '.kwwwwwwwwwwwwwwwwwwwwk.',
          '.kwwwwwwwwwwwkkkkkkkwwk.',
          '.kwGGGGGwwwwklllllllkwk.',
          '.kwwwwwwwwwwkbbwwwbbkwk.',
          '.kwGGGGwwwwwkBBBBBBBkwk.',
          '.kwwwwwwwwwwwkkkkkkkwwk.',
          '.kwwwwwwwwwwwwwwwwwwwwk.',
          '.kkkkkkkkkkkkkkkkkkkkkk.',
          '........................',
          '........................'
        ]
      ]
    }
  };

  S.item_system = {
    w: 24, h: 24,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '........................',
          '.......kkkk.kkkk........',
          '.......kYyk.kYyk........',
          '......kkkkkkkkkkk.......',
          '......kYYYYYYYYyk.......',
          '......kYyyyyyyyok.......',
          '......kYyyyyyyyok.......',
          '......kYyyyyyyyok.......',
          '......kYyyyyyyyok.......',
          '...kkkkYyyyyyyyokkkk....',
          '...kqrkyooooooookmnk....',
          '.kkkkkkkkkkkkkkkkkkkkk..',
          '.kqqqqqqqqrkmmmmmmmmnk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.kqrrrrrrrRkmnnnnnnnNk..',
          '.krRRRRRRRRknNNNNNNNNk..',
          '.kkkkkkkkkkkkkkkkkkkkk..',
          '........................',
          '........................'
        ]
      ]
    }
  };

  S.item_prototype = {
    w: 24, h: 24,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '........................',
          '........................',
          '........................',
          '...................kkk..',
          '................kkkwwk..',
          '.............kkkwwwGek..',
          '..........kkkwwwwwGek...',
          '.......kkkwwwwwwwGeek...',
          '.....kkwwwwwwwwwGeeek...',
          '......kwwwwwwwwGeeek....',
          '.......kkwwwwwGeeeek....',
          '.........kkwwGeeeeek....',
          '...oo......kkeeeeek.....',
          '..oo........keeeeek.....',
          '.yy..........keeeek.....',
          '........oo...keeek......',
          '.......oo.....keek......',
          '......oo......keek......',
          '.....yy........kk.......',
          '....yy......oo..k.......',
          '...........oo...........',
          '..........yy............',
          '........................',
          '........................'
        ]
      ]
    }
  };

  /* PROCESS STEPS (24x24). */
  S.step_talk = {
    w: 24, h: 24,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '........................',
          '........................',
          '....kkkkkkkkkkkkkkkk....',
          '..kkwwwwwwwwwwwwwwwwkk..',
          '.kwwwwwwwwwwwwwwwwwwwwk.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwkkwwwkkwwwkkwwwek.',
          '.kwwwwkkwwwkkwwwkkwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '.kwwwwwwwwwwwwwwwwwwwek.',
          '..kkewwwweeeeeeeeeeekk..',
          '....kwwwwkkkkkkkkkkk....',
          '....kwwwk...............',
          '....kwwk................',
          '....kwk.................',
          '....kk..................',
          '........................',
          '........................',
          '........................'
        ]
      ]
    }
  };

  S.step_design = {
    w: 24, h: 24,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '....................kkk.',
          '...................kqqrk',
          '..................keqrrk',
          '.................kYeGrRk',
          '................kYyyGgk.',
          '...............kYyyyok..',
          '..............kYyyyok...',
          '.............kYyyyok....',
          '............kYyyyok.....',
          '...........kYyyyok......',
          '..........khhyyok.......',
          '..........khssok........',
          '..........kksSk.........',
          '.kkkkkkkkkkkkk..........',
          '.kwwwwwwwwk.............',
          '.kwwwwwwwwk.............',
          '.kwwwwwwwwk.............',
          '.kwwwwwwwwk.............',
          '.kwwwwwwwwk.............',
          '.kwwwwwwwwk.............',
          '.kwwwwwwwek.............',
          '.kweeeeeeek.............',
          '.kkkkkkkkkk.............',
          '........................'
        ]
      ]
    }
  };

  S.step_ship = {
    w: 24, h: 24,
    fps: { idle: 6 },
    frames: {
      idle: [
        [ /* idle 0: long flame */
          '........................',
          '...........kk...........',
          '..........kqrk..........',
          '.........kqrrRk.........',
          '.........kqrrRk.........',
          '........kqrrrrRk........',
          '........kwwwweGk........',
          '........kwwwweGk........',
          '........kwwkkeGk........',
          '........kwkwGkGk........',
          '........kwkGgkGk........',
          '.......kkwwkkeGkk.......',
          '......krkwwwweGkRk......',
          '.....kqrkrrrrrRkrRk.....',
          '....kqrrkwwwweGkrrRk....',
          '....krrrkwwwweGkrrRk....',
          '....krrkkkkkkkkkkrRk....',
          '....krk..keGGgk..kRk....',
          '....kk...kkkkkk...kk....',
          '.........OoyyoO.........',
          '.........OoyYoO.........',
          '..........OyyO..........',
          '..........OooO..........',
          '...........OO...........'
        ],
        [ /* idle 1: short flame */
          '........................',
          '...........kk...........',
          '..........kqrk..........',
          '.........kqrrRk.........',
          '.........kqrrRk.........',
          '........kqrrrrRk........',
          '........kwwwweGk........',
          '........kwwwweGk........',
          '........kwwkkeGk........',
          '........kwkwGkGk........',
          '........kwkGgkGk........',
          '.......kkwwkkeGkk.......',
          '......krkwwwweGkRk......',
          '.....kqrkrrrrrRkrRk.....',
          '....kqrrkwwwweGkrrRk....',
          '....krrrkwwwweGkrrRk....',
          '....krrkkkkkkkkkkrRk....',
          '....krk..keGGgk..kRk....',
          '....kk...kkkkkk...kk....',
          '.........OoyyoO.........',
          '..........OyYO..........',
          '..........OooO..........',
          '...........OO...........',
          '........................'
        ]
      ]
    }
  };

  /* HUD BITS. */
  S.heart_full = {
    w: 9, h: 8,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '.kk...kk.',
          'kwqk.krrk',
          'kqrrkrrRk',
          'krrrrrrRk',
          '.krrrrRk.',
          '..krrRk..',
          '...kRk...',
          '....k....'
        ]
      ]
    }
  };

  S.heart_empty = {
    w: 9, h: 8,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '.kk...kk.',
          'keek.keek',
          'keeekeeGk',
          'keeeeeeGk',
          '.keeeeGk.',
          '..keeGk..',
          '...kGk...',
          '....k....'
        ]
      ]
    }
  };

  S.coin = {
    w: 10, h: 10,
    fps: { idle: 8 },
    frames: {
      idle: [
        [ /* idle 0: face on */
          '...kkkk...',
          '.kkYYyykk.',
          '.kYyyyyok.',
          'kYyyoOyyok',
          'kYyyoOyyok',
          'kyyyoOyyok',
          'kyyyoOyyok',
          '.kyyyyook.',
          '.kkooookk.',
          '...kkkk...'
        ],
        [ /* idle 1: turning */
          '....kk....',
          '...kYyk...',
          '..kYyyok..',
          '..kYyOok..',
          '..kYyOok..',
          '..kyyOok..',
          '..kyyOok..',
          '..kyyook..',
          '...kook...',
          '....kk....'
        ],
        [ /* idle 2: edge on */
          '....kk....',
          '...kYok...',
          '...kYok...',
          '...kYok...',
          '...kyok...',
          '...kyok...',
          '...kyok...',
          '...kyok...',
          '...kook...',
          '....kk....'
        ],
        [ /* idle 3: turning back */
          '....kk....',
          '...kYyk...',
          '..kYyyok..',
          '..kYOyok..',
          '..kYOyok..',
          '..kyOyok..',
          '..kyOyok..',
          '..kyyook..',
          '...kook...',
          '....kk....'
        ]
      ]
    }
  };

  S.star = {
    w: 9, h: 9,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '....k....',
          '...kYk...',
          'kkkkykkkk',
          'kYyyyyyok',
          '.kyyyyok.',
          '..kyyok..',
          '.kyyyyok.',
          '.kyokyok.',
          '.kkk.kkk.'
        ]
      ]
    }
  };

  S.key_enter = {
    w: 22, h: 12,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '.kkkkkkkkkkkkkkkkkkkk.',
          'kwwwwwwwwwwwwwwwwwwwwk',
          'kwwwwwwwkwwwwwkkwwwwek',
          'kwwwwwwkkwwwwwkkwwwwek',
          'kwwwwwkkkkkkkkkkwwwwek',
          'kwwwwwkkkkkkkkkkwwwwek',
          'kwwwwwwkkwwwwwwwwwwwek',
          'kwwwwwwwkwwwwwwwwwwwek',
          'kweeeeeeeeeeeeeeeeeeek',
          'kggggggggggggggggggggk',
          'kGGGGGGGGGGGGGGGGGGGgk',
          '.kkkkkkkkkkkkkkkkkkkk.'
        ]
      ]
    }
  };

  S.arrow_right = {
    w: 9, h: 7,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '.....k...',
          '.....kk..',
          'kkkkkkkk.',
          'kkkkkkkkk',
          'kkkkkkkk.',
          '.....kk..',
          '.....k...'
        ]
      ]
    }
  };

  /* PROPS. */
  S.trophy = {
    w: 20, h: 22,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '....kkkkkkkkkkkk....',
          '....kYYYYYYYYyok....',
          '.kkkkyYYyyyyyookkkk.',
          'kyyykywYyyyyyookyyok',
          'kykkkywYyyOyyookkkok',
          'kyk.kyYYyOOyyook.kok',
          'kyk.kyYyyyOyyook.kok',
          'kyokkyYyyyOyyookkyok',
          '.kookyyyyOOOyookook.',
          '..kkkkyyyyyyookkkk..',
          '......kyyyyook......',
          '.......kkkkkk.......',
          '........kyok........',
          '........kyok........',
          '.......kyyook.......',
          '.....kkyyyyookk.....',
          '.....kYyyyyyyok.....',
          '...kkkkkkkkkkkkkk...',
          '...kgggggggggggKk...',
          '...kgKKKKKKKKKKKk...',
          '...kgKKKKKKKKKKKk...',
          '...kkkkkkkkkkkkkk...'
        ]
      ]
    }
  };

  S.cartridge = {
    w: 26, h: 22,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '..kkkkkkkkkkkkkkkkkkkkkk..',
          '.keeeeeeeeeeeeeeeeeeeeeek.',
          'keGkkkkkkkkkkkkkkkkkkkkGgk',
          'keGkrrrrrrrrrrrrrrrrrrkGgk',
          'keGkrwwwrwwrwwwwrwwrrrkGgk',
          'keGkrrrrrrrrrrrrrrrrrrkGgk',
          'keGkpppppppppppppppppekGgk',
          'keGkppyppppKKKKKKKKppekGgk',
          'keGkpyYypppppppppppppekGgk',
          'keGkppyppppKKKKKpppppekGgk',
          'keGkeeeeeeeeeeeeeeeeeekGgk',
          'keGkkkkkkkkkkkkkkkkkkkkGgk',
          'keGGGGGGGGGGGGGGGGGGGGGGgk',
          'kkkGGGGGGGggggggGGGGGGGkkk',
          '..kGGGGGGGGggggGGGGGGGGk..',
          'kkkGGGGGGGGGggGGGGGGGGGkkk',
          'keGGGGGGGGGGGGGGGGGGGGGGgk',
          '.kggggggggggggggggggggggk.',
          '..kkkkkkkkkkkkkkkkkkkkkk..',
          '....kNyyNyyNyyNyyNyyNk....',
          '....kNooNooNooNooNooNk....',
          '....kkkkkkkkkkkkkkkkkk....'
        ]
      ]
    }
  };

  S.controller = {
    w: 28, h: 18,
    fps: { idle: 1 },
    frames: {
      idle: [
        [
          '...kkkkkkkkkkkkkkkkkkkkkk...',
          '.kkwwwwwwwwwwwwwwwwwwwwwwkk.',
          'kwweeeeeeeeeeeeeeeeeeeeeeeGk',
          'kweeeeeeeeeeeeeeeeeekkeeeeGk',
          'kweeeeeeeeeeeeeeeeekuvkeeeGk',
          'kweeekkkeeeeeeeeeeekvVkeeeGk',
          'kweeekKkeeeeeeeeekkekkekkeGk',
          'keekkkKkkkeeeeeekmnkeekqrkGk',
          'keekKKKKKkeeeeeeknNkeekrRkGk',
          'keekkkKkkkeeeeeeekkekkekkeGk',
          'keeeekKkeeeKKeKKeeekYykeeeGk',
          'keeeekkkeeeeeeeeeeekyokeeeGk',
          'keeeeeeeeeeGGGGGGeeekkeeeeGk',
          'keeeeeeeeeekkkkkkeeeeeeeeeGk',
          'keeeeeeeeGk......keeeeeeeeGk',
          '.keeeeeGGk........keeeeeGGk.',
          '..kGGGGGk..........kGGGGGk..',
          '...kkkkk............kkkkk...'
        ]
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
