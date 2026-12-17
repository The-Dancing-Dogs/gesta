// Gesta sound: effects synthesised with Web Audio (no files), optional looping music from episode data. ON by default (music starts at the first tap), the header button turns it off, the choice is kept in localStorage.
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.Sound = (function () {
  var on = true, ctx = null;
  on = true;
  try { if (localStorage.getItem('gesta.sound') === '0') on = false; } catch (e) { on = true; }
  // [frequency Hz, start s, length s, wave]; all quiet and soft (sine/triangle, short attack and decay).
  var FX = {
    select: [[660, 0, 0.07, 'sine']],
    move: [[300, 0, 0.07, 'triangle'], [380, 0.06, 0.08, 'triangle']],
    hit: [[170, 0, 0.14, 'triangle'], [130, 0.05, 0.14, 'sine']],
    beaten: [[330, 0, 0.12, 'sine'], [247, 0.11, 0.12, 'sine'], [196, 0.22, 0.2, 'sine']],
    right: [[523, 0, 0.1, 'sine'], [659, 0.09, 0.16, 'sine']],
    wrong: [[260, 0, 0.14, 'triangle'], [220, 0.12, 0.2, 'triangle']],
    won: [[523, 0, 0.12, 'sine'], [659, 0.11, 0.12, 'sine'], [784, 0.22, 0.12, 'sine'], [1047, 0.33, 0.3, 'sine']]
  };
  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (C) { try { ctx = new C(); } catch (e) { ctx = null; } } }
    if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  function play(name) {
    if (!on || !FX[name]) return;
    var c = ac(); if (!c) return;
    var t0 = c.currentTime + 0.01;
    FX[name].forEach(function (n) {
      var o = c.createOscillator(), g = c.createGain();
      o.type = n[3]; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t0 + n[1]);
      g.gain.linearRampToValueAtTime(0.09, t0 + n[1] + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2]);
      o.connect(g); g.connect(c.destination);
      o.start(t0 + n[1]); o.stop(t0 + n[1] + n[2] + 0.02);
    });
  }
  // Music: ep.music = { reading: file, battle: file }. Missing field or file: silent. Loops, quiet (MUSIC_VOL), cross-fades in about a second.
  // Volume goes through a Web Audio gain node when possible (iPad Safari ignores audio.volume), else through audio.volume.
  var MUSIC_VOL = 0.15, FADE_MS = 900, cur = null, curSrc = null;
  function setLevel(t, v) { t.level = v; var x = v * MUSIC_VOL; if (t.gain) t.gain.gain.value = x; else { try { t.audio.volume = x; } catch (e) {} } }
  function fade(t, to, done) {
    if (t.timer) clearInterval(t.timer);
    var from = t.level, t0 = Date.now();
    t.timer = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / FADE_MS);
      setLevel(t, from + (to - from) * k);
      if (k >= 1) { clearInterval(t.timer); t.timer = null; if (done) done(); }
    }, 50);
  }
  function drop(t) { // fade out, then stop and release
    fade(t, 0, function () { try { t.audio.pause(); } catch (e) {} try { if (t.node) t.node.disconnect(); if (t.gain) t.gain.disconnect(); } catch (e) {} });
  }
  function tryPlay() {
    if (!cur) return;
    try { var p = cur.audio.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} // blocked before the first tap: retried on the next gesture
  }
  function music(ep, mode) {
    var src = (on && ep && ep.music && ep.music[mode]) || null;
    if (src === curSrc && cur) { if (src && cur.audio.paused && !(typeof document !== 'undefined' && document.hidden)) tryPlay(); return; }
    if (cur) { drop(cur); cur = null; }
    curSrc = src;
    if (!src) return;
    try {
      var t = { audio: new Audio(src), level: 0, gain: null, node: null, timer: null };
      t.audio.loop = true; t.audio.preload = 'auto';
      var c = ac();
      if (c && c.createMediaElementSource && c.createGain) { try { t.node = c.createMediaElementSource(t.audio); t.gain = c.createGain(); t.node.connect(t.gain); t.gain.connect(c.destination); } catch (e) { t.node = t.gain = null; } }
      setLevel(t, 0);
      t.audio.addEventListener('error', function () { if (cur === t) { cur = null; curSrc = null; } });
      cur = t;
      if (!(typeof document !== 'undefined' && document.hidden)) tryPlay();
      fade(t, 1);
    } catch (e) { cur = null; }
  }
  function stopMusic() { if (cur) { var t = cur; cur = null; curSrc = null; if (t.timer) clearInterval(t.timer); try { t.audio.pause(); } catch (e) {} } }
  function toggle() {
    on = !on;
    try { localStorage.setItem('gesta.sound', on ? '1' : '0'); } catch (e) {}
    if (on) { ac(); play('select'); } else stopMusic();
    return on;
  }
  function resume() { if (on) { ac(); if (cur && cur.audio.paused && !(typeof document !== 'undefined' && document.hidden)) tryPlay(); } }
  // First tap, click or key unlocks audio (browsers block it before); music that was refused is retried.
  if (typeof document !== 'undefined') {
    ['pointerdown', 'click', 'touchend', 'keydown'].forEach(function (ev) { document.addEventListener(ev, resume, true); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (cur) { try { cur.audio.pause(); } catch (e) {} } } else resume();
    });
  }
  return { isOn: function () { return on; }, play: play, music: music, toggle: toggle, resume: resume };
})();
