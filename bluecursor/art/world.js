/* WORLD: background scenery, ground strip, props and effects for the hero scene.
   Background pieces (clouds, *_far) use only p, e, G, g, w so they stay pale on the cream paper.
   "ground" tiles horizontally every 32 px (ruler: short tick every 8 px, long tick at x = 0).
   "sign" meta.board = [x, y, w, h] is the writable cream area. "delkey" meta.label = one [x, y, w, h] per frame.
   Effects are centred in their frames; dust sits on the bottom row (ground line). */
(function (root) {
  var S = root.BC_SPRITES = root.BC_SPRITES || {};

  /* CLOUDS: white, e shading bottom/right, G outline (no ink). */
  S.cloud_a = {
    w: 40, h: 14,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '...............GGGGGGGGGGG..............',
          '..............GwwwwwwwwweeG.............',
          '.............GwwwwwwwwwwweeG............',
          '.............GwwwwwwwwwwweeG............',
          '......GGGGGGGeewwwwwwwwwweeG............',
          '.....GwwwwwwwwwewwwwwwwwwweeGGGGGG......',
          '....GwwwwwwwwwwwewwwwwwwwwwwwwwweeG.....',
          '....GwwwwwwwwwwwewwwwwwwwwwwwwwwweeG....',
          '....GwwwwwwwwwwwewwwwwwwwwwwwwwwweeG....',
          '..GGwwwwwwwwwwwwwwwwwwwwwwwwwwwwwweeGG..',
          '.GwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwweeG.',
          'GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeG',
          '.GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeG.',
          '..GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG..'
        ]
      ]
    }
  };

  S.cloud_b = {
    w: 28, h: 10,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '............GGGGGGGG........',
          '...........GwwwwwweeG.......',
          '..........GwwwwwwwweeG......',
          '.....GGGGGewwwwwwwweeG......',
          '....GwwwwwwewwwwwwweeG......',
          '...GwwwwwwwwewwwwwweeG......',
          '..GwwwwwwwwwewwwwwwweeGGGG..',
          '.GeeeeeeeeeeeeeeeeeeeeeeeeG.',
          '.GeeeeeeeeeeeeeeeeeeeeeeeeG.',
          '..GGGGGGGGGGGGGGGGGGGGGGGG..'
        ]
      ]
    }
  };

  S.cloud_c = {
    w: 52, h: 16,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '...........................GGGGGGGGG................',
          '...............GGGGGGGGGGGGwwwwwwweeG...............',
          '..............GwwwwwwwwwwwewwwwwwwweeG..............',
          '.............GwwwwwwwwwwwwwewwwwwwweeG..............',
          '.............GwwwwwwwwwwwwwewwwwwwweeG..............',
          '.............GwwwwwwwwwwwwwwwwwwwwwweeGGGGGGG.......',
          '......GGGGGGGewwwwwwwwwwwwwwwwwwwwwwwwwwwwweeG......',
          '.....GwwwwwwwwewwwwwwwwwwwwwwwwwwwwwwwwwwwwweeG.....',
          '....GwwwwwwwwwwewwwwwwwwwwwwwwwwwwwwwwwwwwwweeG.....',
          '....GwwwwwwwwwwewwwwwwwwwwwwwwwwwwwwwwwwwwwweeG.....',
          '....GwwwwwwwwwwewwwwwwwwwwwwwwwwwwwwwwwwwwwweeG.....',
          '..GGwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwweeGGG..',
          '.GwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwweeG.',
          'GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeG',
          '.GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeG.',
          '..GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG..'
        ]
      ]
    }
  };

  /* FAR SCENERY: pale wireframes. */
  S.window_far = {
    w: 44, h: 30,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG..',
          'GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeG.',
          'GeeggeeggeeggeeeewwwwwwwwwwwwwwwwwwwwwweeeGe',
          'GeeggeeggeeggeeeewwwwwwwwwwwwwwwwwwwwwweeeGe',
          'GeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeGe',
          'GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGe',
          'GpppppppppppppppppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppppppppppppppppGe',
          'GpppGGGGGGGGGGGGGGGGGpppppppppppppppppppppGe',
          'GpppGGeeeeeeeeeeeeeGGpppGGGGGGGGGGGGGGGpppGe',
          'GpppGeGeeeeeeeeeeeGeGpppGGGGGGGGGGGGGGGpppGe',
          'GpppGeeGeeeeeeeeeGeeGpppGGGGGGGGGGGGGGGpppGe',
          'GpppGeeeGeeeeeeeGeeeGpppppppppppppppppppppGe',
          'GpppGeeeeGeeeeeGeeeeGpppppppppppppppppppppGe',
          'GpppGeeeeeGeeeGeeeeeGpppeeeeeeeeeeeeeeepppGe',
          'GpppGeeeeeeGeGeeeeeeGpppeeeeeeeeeeeeeeepppGe',
          'GpppGeeeeeeeGeeeeeeeGpppppppppppppppppppppGe',
          'GpppGeeeeeeGeGeeeeeeGpppppppppppppppppppppGe',
          'GpppGeeeeeGeeeGeeeeeGpppeeeeeeeeeeepppppppGe',
          'GpppGeeeeGeeeeeGeeeeGpppeeeeeeeeeeepppppppGe',
          'GpppGeeeGeeeeeeeGeeeGpppppppppppppppppppppGe',
          'GpppGeeGeeeeeeeeeGeeGppppGGGGGGGGpppppppppGe',
          'GpppGeGeeeeeeeeeeeGeGpppGwwwwwwwwGppppppppGe',
          'GpppGGeeeeeeeeeeeeeGGpppGwwwwwwwwGppppppppGe',
          'GpppGGGGGGGGGGGGGGGGGppppGGGGGGGGpppppppppGe',
          'GpppppppppppppppppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppppppppppppppppGe',
          '.GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGee',
          '..eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee.'
        ]
      ]
    }
  };

  S.artboard_far = {
    w: 30, h: 40,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          'GGGGGGGGG.....................',
          'GGGGGGGGG.....................',
          '..............................',
          '...GGGGGGGGGGGGGGGGGGGGGGG....',
          '..GpppppppppppppppppppppppG...',
          '.GpppppppppGGGGGGGpppppppppG..',
          'GpppppppppppppppppppppppppppG.',
          'GpppppppppppppppppppppppppppGe',
          'GpppGGGGGGGGppppppppppeeepppGe',
          'GpppGGGGGGGGppppppppppeeepppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppGGGGGGGGGGGGGGGGGGGGGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGeeeeeeeeeeeeeeeeeeeGpppGe',
          'GpppGGGGGGGGGGGGGGGGGGGGGpppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppGGGGGGGGGGGGGGppppppppppGe',
          'GpppGGGGGGGGGGGGGGppppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppeeeeeeeeeeeeeeeeeeeeepppGe',
          'GpppeeeeeeeeeeeeeeeeeeeeepppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppeeeeeeeeeeeeeeeeppppppppGe',
          'GpppeeeeeeeeeeeeeeeeppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          'GpppppppppppppppppppppppppppGe',
          '.GppppppppGGGGGGGGGppppppppGee',
          '..GpppppppppppppppppppppppGee.',
          '...GGGGGGGGGGGGGGGGGGGGGGGee..',
          '....eeeeeeeeeeeeeeeeeeeeeee...'
        ]
      ]
    }
  };

  S.chart_far = {
    w: 36, h: 26,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '..G.................................',
          '..G.................................',
          '..G.................................',
          'GGG...........................GGGG..',
          '..G...........................GweG..',
          '..G...........................GweG..',
          '..G...........................GweG..',
          '..G...........................GweG..',
          'GGG.....................GGGG..GweG..',
          '..G.....................GweG..GweG..',
          '..G.....................GweG..GweG..',
          '..G.....................GweG..GweG..',
          '..G.........GGGG........GweG..GweG..',
          'GGG.........GweG........GweG..GweG..',
          '..G.........GweG........GweG..GweG..',
          '..G.........GweG..GGGG..GweG..GweG..',
          '..G.........GweG..GweG..GweG..GweG..',
          '..G...GGGG..GweG..GweG..GweG..GweG..',
          'GGG...GweG..GweG..GweG..GweG..GweG..',
          '..G...GweG..GweG..GweG..GweG..GweG..',
          '..G...GweG..GweG..GweG..GweG..GweG..',
          '..G...GweG..GweG..GweG..GweG..GweG..',
          '..G...GweG..GweG..GweG..GweG..GweG..',
          '..GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
          '....................................',
          '.......GG....GG....GG....GG....GG...'
        ]
      ]
    }
  };

  S.tree_far = {
    w: 20, h: 30,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          '......GGGGGGGG......',
          '.....GwwwwwwweG.....',
          '....GweeeeeeeeeG....',
          '....GweeeeeeeeeG....',
          '....GweeeeeeeeeG....',
          '....GweeeeeeeeeG....',
          '....GweeeeeeeeeG....',
          '....GweeeeeeeeeG....',
          '..GGGGGeeeeeeeeG....',
          '.GwwwweGeeeeeGGGGG..',
          'GweeeeeeGeeeGwwwweG.',
          'GweeeeeeGGGGweeeeeeG',
          'GweeeeeeGGGGweeeeeeG',
          'GweeeeeeGGGGweeeeeeG',
          'GeeeeeeeGGGGweeeeeeG',
          '.GeeeeeG.GGGeeeeeeeG',
          '..GGGGG..GG.GeeeeeG.',
          '....G....GG..GGGGG..',
          '....G....GG....G....',
          '....G....GG....G....',
          '....G....GG....G....',
          '....GGGGGGG....G....',
          '.........GG....G....',
          '.........GGGGGGG....',
          '.........GG.........',
          '.........GG.........',
          '.........GG.........',
          '.........GG.........',
          '.........GG.........',
          '........GGGG........'
        ]
      ]
    }
  };

  /* GROUND: tiles every 32 px. Row 0 is the ink ground line. */
  S.ground = {
    w: 32, h: 16,
    fps: { idle: 1 },
    frames: {
      idle: [
        [ /* idle 0 */
          'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
          'GGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGG',
          'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
          'KpppppppKpppppppKpppppppKppppppp',
          'KpppppppKpppppppKpppppppKppppppp',
          'Kppppppppppppppppppppppppppppppp',
          'Kpppppppppppppeepppppppppppppppp',
          'Kppppppppppppppppppppppppppeeppp',
          'pppppppppppppppppppppppppppppppp',
          'pppppeeppppppppppppppppppppppppp',
          'pppppppppppppppppppppppppppppppp',
          'pppppppppppppppppppppppppppppppp',
          'ppppppppppppppppppppeepppppppppp',
          'pppppppppppppppppppppppppppppppp',
          'ppppppppppppeepppppppppppppppppp',
          'pppppppppppppppppppppppppppppppp'
        ]
      ]
    }
  };

  /* SIGN: milestone signpost. meta.board = writable cream area. */
  S.sign = {
    w: 34, h: 30,
    fps: { idle: 1 },
    meta: { board: [2, 4, 30, 13] },
    frames: {
      idle: [
        [ /* idle 0 */
          '...............KKKK...............',
          '..............KcttTK..............',
          '.KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.',
          'KcccccccccccccccttcccccccccccccccK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcpppppppppppppppppppppppppppppptK',
          'KcttttttttttttttTTtttttttttttttttK',
          '.KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.',
          '..............KTTTTK..............',
          '..............KtTTTK..............',
          '..............KcttTK..............',
          '..............KcttTK..............',
          '..............KcttTK..............',
          '..............KctTTK..............',
          '..............KctTTK..............',
          '..............KcttTK..............',
          '..............KcTtTK..............',
          '..............KcTtTK..............',
          '..............KcttTK..............'
        ]
      ]
    }
  };

  /* FLAG: checkpoint flag, pole foot on the ground line. */
  S.flag = {
    w: 16, h: 30,
    fps: { wave: 6 },
    frames: {
      wave: [
        [ /* wave 0 */
          '.kkkk...........',
          'kYyyOk..........',
          'kyyyOk..........',
          'kyOOOk..........',
          '.kkkk..kkkk.....',
          '.kGgkkkyyyykk...',
          '.kGgkooooooookkk',
          '.kGgkooooooooook',
          '.kGgkooooooooOOk',
          '.kGgkooooooooOOk',
          '.kGgkooooooooOOk',
          '.kGgkooOOOOooOOk',
          '.kGgkOOkkkkOOOOk',
          '.kGgkkk....kkOOk',
          '.kGgk........kkk',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          'kkGgkk..........',
          'kGGggk..........',
          'kkkkkk..........'
        ],
        [ /* wave 1 */
          '.kkkk...........',
          'kYyyOk..........',
          'kyyyOk..........',
          'kyOOOk..........',
          '.kkkk......kkkk.',
          '.kGgkkk..kkyyyyk',
          '.kGgkookkooooook',
          '.kGgkooooooooook',
          '.kGgkooOOooooook',
          '.kGgkooOOooooook',
          '.kGgkooOOooooook',
          '.kGgkooOOooOOOOk',
          '.kGgkOOOOOOkkkkk',
          '.kGgkkkOOkk....k',
          '.kGgk..kk.......',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          'kkGgkk..........',
          'kGGggk..........',
          'kkkkkk..........'
        ],
        [ /* wave 2 */
          '.kkkk...........',
          'kYyyOk..........',
          'kyyyOk..........',
          'kyOOOk..........',
          '.kkkk.........kk',
          '.kGgkkkkk...kkyk',
          '.kGgkooookkkoook',
          '.kGgkooooooooook',
          '.kGgkooooOOOoook',
          '.kGgkooooOOOoook',
          '.kGgkooooOOOoook',
          '.kGgkooooOOOooOk',
          '.kGgkOOOOOOOOOkk',
          '.kGgkkkkkOOOkk..',
          '.kGgk....kkk....',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          '.kGgk...........',
          'kkGgkk..........',
          'kGGggk..........',
          'kkkkkk..........'
        ]
      ]
    }
  };

  /* EFFECTS (centred in their frames). */
  S.pow = {
    w: 24, h: 24,
    fps: { idle: 12 },
    frames: {
      idle: [
        [ /* idle 0 */
          '........................',
          '........................',
          '........................',
          '........................',
          '........................',
          '...........kk...........',
          '..........kyyk..........',
          '..........kyyk..........',
          '.........kywwyk.........',
          '........kywwwwyk........',
          '......kkywwwwwwykk......',
          '.....kyywwwwwwwwyyk.....',
          '.....kyywwwwwwwwyyk.....',
          '......kkywwwwwwykk......',
          '........kywwwwyk........',
          '.........kywwyk.........',
          '..........kyyk..........',
          '..........kyyk..........',
          '...........kk...........',
          '........................',
          '........................',
          '........................',
          '........................',
          '........................'
        ],
        [ /* idle 1 */
          '...........kk...........',
          '..........kook..........',
          '..........kook..........',
          '...kk....kooook....kk...',
          '...kokk..koyyok..kkok...',
          '....kookkoyyyyokkook....',
          '....koooyyyyyyyyoook....',
          '.....koyyyywwyyyyok.....',
          '.....kyyyywwwwyyyyk.....',
          '...kkoyyywwwwwwyyyokk...',
          '.kkooyyywwwwwwwwyyyookk.',
          'koooyyywwwwwwwwwwyyyoook',
          'koooyyywwwwwwwwwwyyyoook',
          '.kkooyyywwwwwwwwyyyookk.',
          '...kkoyyywwwwwwyyyokk...',
          '.....kyyyywwwwyyyyk.....',
          '.....koyyyywwyyyyok.....',
          '....koooyyyyyyyyoook....',
          '....kookkoyyyyokkook....',
          '...kokk..koyyok..kkok...',
          '...kk....kooook....kk...',
          '..........kook..........',
          '..........kook..........',
          '...........kk...........'
        ],
        [ /* idle 2 */
          '...........kk...........',
          '..........k..k..........',
          '..........k..k..........',
          '...kk....k....k....kk...',
          '...k................k...',
          '........................',
          '........................',
          '........................',
          '........................',
          '...k................k...',
          '.kk..................kk.',
          'k......................k',
          'k......................k',
          '.kk..................kk.',
          '...k................k...',
          '........................',
          '........................',
          '........................',
          '........................',
          '...k................k...',
          '...kk....k....k....kk...',
          '..........k..k..........',
          '..........k..k..........',
          '...........kk...........'
        ]
      ]
    }
  };

  S.dust = {
    w: 16, h: 12,
    fps: { idle: 10 },
    frames: {
      idle: [
        [ /* idle 0 */
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '........GGGG....',
          '.....GGGwweG....',
          '....GwwwwwweG...',
          '....GeeeeeeG....',
          '.....GGGGGGG....'
        ],
        [ /* idle 1 */
          '................',
          '................',
          '................',
          '........GGG.....',
          '.......GwweG....',
          '...GGGGwwwweG...',
          '..GwwwwwwwweG...',
          '.GwwwwwwwwwweGG.',
          '.GwwwwweeeewwweG',
          '.GewwweGGGGewweG',
          '..GeeeG....GeeeG',
          '...GGG......GGG.'
        ],
        [ /* idle 2 */
          '................',
          '.......GGG......',
          '......GwweG.....',
          '......GwweG.....',
          '......GeeeG.GGG.',
          '.GGG...GGG.GwweG',
          'GwweG......GwweG',
          'GwweG......GeeeG',
          'GeeeG.......GGG.',
          '.GGG............',
          '................',
          '................'
        ],
        [ /* idle 3 */
          '........G.......',
          '.......GeG......',
          '........G.....G.',
          '.G...........GeG',
          'GeG...........G.',
          '.G..............',
          '.....G..........',
          '....GeG.........',
          '.....G..........',
          '................',
          '................',
          '................'
        ]
      ]
    }
  };

  S.sparkle = {
    w: 9, h: 9,
    fps: { idle: 8 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.........',
          '.........',
          '.........',
          '....y....',
          '...ywy...',
          '....y....',
          '.........',
          '.........',
          '.........'
        ],
        [ /* idle 1 */
          '.........',
          '....y....',
          '....y....',
          '...yYy...',
          '.yyYwYyy.',
          '...yYy...',
          '....y....',
          '....y....',
          '.........'
        ],
        [ /* idle 2 */
          '....y....',
          '....y....',
          '....Y....',
          '...ywy...',
          'yyYwwwYyy',
          '...ywy...',
          '....Y....',
          '....y....',
          '....y....'
        ],
        [ /* idle 3 */
          '....y....',
          '....y....',
          '.........',
          '.........',
          'yy..Y..yy',
          '.........',
          '.........',
          '....y....',
          '....y....'
        ]
      ]
    }
  };

  S.ring = {
    w: 32, h: 32,
    fps: { idle: 12 },
    frames: {
      idle: [
        [ /* idle 0 */
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '..............bbbb..............',
          '.............b....b.............',
          '............b......b............',
          '............b......b............',
          '............b......b............',
          '............b......b............',
          '.............b....b.............',
          '..............bbbb..............',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................'
        ],
        [ /* idle 1 */
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '............bbbbbbbb............',
          '...........b........b...........',
          '..........b..........b..........',
          '.........b............b.........',
          '........b..............b........',
          '........b..............b........',
          '........b..............b........',
          '........b..............b........',
          '........b..............b........',
          '........b..............b........',
          '........b..............b........',
          '........b..............b........',
          '.........b............b.........',
          '..........b..........b..........',
          '...........b........b...........',
          '............bbbbbbbb............',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................'
        ],
        [ /* idle 2 */
          '................................',
          '................................',
          '................................',
          '................................',
          '............bbbbbbbb............',
          '..........bb........bb..........',
          '........bb............bb........',
          '.......b................b.......',
          '......b..................b......',
          '......b..................b......',
          '.....b....................b.....',
          '.....b....................b.....',
          '....b......................b....',
          '....b......................b....',
          '....b......................b....',
          '....b......................b....',
          '....b......................b....',
          '....b......................b....',
          '....b......................b....',
          '....b......................b....',
          '.....b....................b.....',
          '.....b....................b.....',
          '......b..................b......',
          '......b..................b......',
          '.......b................b.......',
          '........bb............bb........',
          '..........bb........bb..........',
          '............bbbbbbbb............',
          '................................',
          '................................',
          '................................',
          '................................'
        ],
        [ /* idle 3 */
          '..............bbbb..............',
          '.............b....b.............',
          '................................',
          '.......b................b.......',
          '.....bb..................bb.....',
          '....b......................b....',
          '....b......................b....',
          '...b........................b...',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '.b............................b.',
          'b..............................b',
          'b..............................b',
          'b..............................b',
          'b..............................b',
          '.b............................b.',
          '................................',
          '................................',
          '................................',
          '................................',
          '................................',
          '...b........................b...',
          '....b......................b....',
          '....b......................b....',
          '.....bb..................bb.....',
          '.......b................b.......',
          '................................',
          '.............b....b.............',
          '..............bbbb..............'
        ]
      ]
    }
  };

  S.check = {
    w: 12, h: 12,
    fps: { idle: 10 },
    frames: {
      idle: [
        [ /* idle 0 */
          '............',
          '............',
          '........kk..',
          '.......klbk.',
          '..k...klbk..',
          '.klk.klbk...',
          '.kbbklbk....',
          '..kbbBk.....',
          '...kBk......',
          '....k.......',
          '............',
          '............'
        ],
        [ /* idle 1 */
          '............',
          '.........kk.',
          '........klbk',
          '.......klbbk',
          '......klbBk.',
          '.kk..klbBk..',
          'klbkklbBk...',
          'kbbbbbBk....',
          '.kbbbBk.....',
          '..kBBk......',
          '...kk.......',
          '............'
        ]
      ]
    }
  };

  S.delkey = {
    w: 18, h: 12,
    fps: { idle: 8 },
    meta: { label: [[3, 2, 12, 5], [3, 4, 12, 5]] },
    frames: {
      idle: [
        [ /* idle 0 */
          '.kkkkkkkkkkkkkkkk.',
          'kwwwwwwwwwwwwwwwwk',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kweeeeeeeeeeeeeeek',
          'kggggggggggggggggk',
          'kGGGGGGGGGGGGGGGgk',
          'kGGGGGGGGGGGGGGGgk',
          '.kkkkkkkkkkkkkkkk.'
        ],
        [ /* idle 1 */
          '..................',
          '..................',
          '.kkkkkkkkkkkkkkkk.',
          'kwwwwwwwwwwwwwwwwk',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kwwwwwwwwwwwwwwwek',
          'kweeeeeeeeeeeeeeek',
          'kggggggggggggggggk',
          '.kkkkkkkkkkkkkkkk.'
        ]
      ]
    }
  };

  S.note = {
    w: 7, h: 9,
    fps: { idle: 4 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.......',
          '...KK..',
          '...KKK.',
          '...K.KK',
          '...K..K',
          '.KKK...',
          'KKKK...',
          'KKKK...',
          '.KK....'
        ],
        [ /* idle 1 */
          '...KK..',
          '...KKKK',
          '...K..K',
          '...K...',
          '.KKK...',
          'KKKK...',
          'KKKK...',
          '.KK....',
          '.......'
        ]
      ]
    }
  };

  S.heart = {
    w: 9, h: 8,
    fps: { idle: 4 },
    frames: {
      idle: [
        [ /* idle 0 */
          '.........',
          '..kk.kk..',
          '.kqrkrrk.',
          '.krrrrRk.',
          '..krrRk..',
          '...kRk...',
          '....k....',
          '.........'
        ],
        [ /* idle 1 */
          '.kk...kk.',
          'kqrk.krrk',
          'krrrkrrRk',
          'krrrrrrRk',
          '.krrrrRk.',
          '..krrRk..',
          '...kRk...',
          '....k....'
        ]
      ]
    }
  };

  S.star_far = {
    w: 7, h: 7,
    fps: { idle: 6 },
    frames: {
      idle: [
        [ /* idle 0 */
          '...y...',
          '...y...',
          '..yYy..',
          'yyYwYyy',
          '..yYy..',
          '...y...',
          '...y...'
        ],
        [ /* idle 1 */
          '.......',
          '.......',
          '...y...',
          '..ywy..',
          '...y...',
          '.......',
          '.......'
        ]
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
