/* Blue Cursor: sound effects. Off until the visitor turns them on.
   Nothing is downloaded: every sound is a few square, triangle and noise blips made with the Web Audio API, the way a 16-bit console would.
   Use: BCSfx.play('kick'). Add or tune sounds in SOUNDS below (frequencies in Hz, times in seconds). */
(function (root) {
  'use strict';
  var ctx = null, master = null, hiss = null, on = false, last = {}, KEY = 'bc-sound';

  function boot() {
    if (ctx) return true;
    var AC = root.AudioContext || root.webkitAudioContext; if (!AC) return false;
    try { ctx = new AC(); } catch (e) { ctx = null; return false; }
    master = ctx.createGain(); master.gain.value = .2; master.connect(ctx.destination);
    var n = Math.floor(ctx.sampleRate * .6), d, i; hiss = ctx.createBuffer(1, n, ctx.sampleRate); d = hiss.getChannelData(0);
    for (i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  /* one voice: a waveform that slides from f0 to f1 */
  function tone(type, f0, f1, dur, vol, at) {
    var t = ctx.currentTime + (at || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .03);
  }
  /* a burst of filtered noise: thumps, puffs, whooshes */
  function noise(dur, vol, f0, f1, at) {
    var t = ctx.currentTime + (at || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = hiss; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(60, f1 || f0 * .25), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .03);
  }
  /* a run of notes, one after the other */
  function notes(type, list, step, len, vol, at) { list.forEach(function (f, i) { tone(type, f, f, len, vol, (at || 0) + i * step); }); }

  var SOUNDS = {
    /* interface */
    hover:   function () { tone('square', 880, 880, .03, .12); },
    tap:     function () { tone('square', 520, 780, .06, .3); },
    on:      function () { notes('square', [523, 659, 784, 1047], .07, .1, .4); },
    open:    function () { notes('square', [392, 523, 659], .05, .08, .35); },
    close:   function () { notes('square', [659, 523, 392], .05, .08, .3); },
    select:  function () { tone('square', 660, 990, .07, .35); },
    drop:    function () { tone('square', 500, 330, .07, .3); },
    error:   function () { tone('square', 150, 150, .11, .45); tone('square', 120, 120, .14, .45, .13); },
    coin:    function () { tone('square', 988, 988, .07, .4); tone('square', 1319, 1319, .2, .4, .07); },
    level:   function () { notes('square', [659, 784, 1047], .08, .12, .4); },
    fanfare: function () { notes('square', [523, 523, 523, 659, 784, 1047], .09, .13, .42); notes('triangle', [262, 262, 262, 330, 392, 523], .09, .13, .5); },
    /* Blue Cursor at work */
    kick:    function () { noise(.09, .9, 1800, 300); tone('triangle', 240, 70, .13, .9); },
    punch:   function () { noise(.13, 1, 1100, 160); tone('square', 170, 46, .16, .55); },
    whoosh:  function () { noise(.28, .35, 500, 3200); },
    click:   function () { tone('square', 1250, 1250, .028, .32); tone('square', 1700, 1700, .035, .28, .035); },
    plug:    function () { tone('square', 700, 1050, .05, .34); tone('triangle', 1400, 1400, .09, .4, .05); },
    key:     function () { noise(.03, .5, 2600, 900); tone('square', 420, 380, .04, .26); },
    undo:    function () { notes('triangle', [880, 740, 622, 523, 440], .035, .05, .55); },
    marquee: function () { notes('square', [740, 880, 1109], .03, .04, .26); },
    'delete':function () { tone('square', 330, 70, .16, .4); noise(.14, .5, 1400, 200, .02); },
    shrink:  function () { tone('square', 500, 1500, .16, .3); },
    grab:    function () { tone('square', 300, 520, .06, .3); },
    trash:   function () { noise(.16, .8, 900, 140); tone('triangle', 160, 60, .16, .7); },
    pop:     function () { tone('square', 620, 1240, .07, .3); },
    five:    function () { noise(.05, .7, 2400, 700); tone('square', 784, 1175, .09, .34, .03); },
    'throw': function () { tone('square', 280, 920, .14, .3); },
    charge:  function () { tone('sawtooth', 110, 660, .5, .3); notes('square', [220, 277, 330, 440, 554, 660], .08, .07, .22); },
    beam:    function () { noise(.5, .7, 5200, 500); tone('sawtooth', 1760, 140, .55, .4); notes('square', [1047, 1319, 1568, 2093, 1568, 2093], .06, .07, .3); },
    win:     function () { notes('square', [523, 659, 784, 1047], .07, .12, .42); tone('triangle', 131, 131, .3, .5); }
  };

  function play(name) {
    if (!on || !ctx || !SOUNDS[name]) return;
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    var now = ctx.currentTime; if (last[name] != null && now - last[name] < (name === 'hover' ? .06 : .035)) return;   /* no machine-gunning */
    last[name] = now;
    try { SOUNDS[name](); } catch (e) {}
  }
  function set(v, quiet) {
    on = !!v && boot();
    if (on && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    try { root.localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
    if (on && !quiet) play('on');
    return on;
  }
  /* a returning visitor who left sound on: browsers only let audio start after a tap or a key, so wait for one */
  var wanted = false; try { wanted = root.localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (wanted) {
    var wake = function () { root.removeEventListener('pointerdown', wake, true); root.removeEventListener('keydown', wake, true); if (wanted && !on) { set(true, true); if (api.onchange) api.onchange(on); } };
    root.addEventListener('pointerdown', wake, true); root.addEventListener('keydown', wake, true);
  }
  var api = { play: play, set: function (v) { wanted = !!v; return set(v); }, isOn: function () { return on; }, wanted: function () { return wanted; }, supported: !!(root.AudioContext || root.webkitAudioContext), names: Object.keys(SOUNDS), onchange: null };
  root.BCSfx = api;
})(window);
