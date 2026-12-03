/* ChoiceLabs — the quick sports game on step 3 ("What could happen").
   First-person: the ball sits in front of you and the hoop, the goal or the goalposts are ahead.
   The ball starts a little to the left or right, and it goes where it is aimed, so a shot can go in
   or miss:
     touch      swipe from the ball toward the target (the swipe's direction is where it goes, and
                a very short swipe falls short)
     mouse      drag the ball toward the target and let go
     trackpad   a two-finger swipe over the picture
     tap, click, the "Or tap here" button, Enter or Space
                an aim mark starts sliding across the target; the second press shoots where it is
     arrow keys move the aim mark by hand
   In soccer a goalie slides along the line: aim away from them. A miss costs nothing: the outcome
   is always shown afterwards, and it never depends on which choice was picked. Hitting the gold
   target (the star, or a top corner in soccer) is "Perfect".

   What makes it feel like a game: the view pushes in behind the ball as it flies; gold targets to
   aim for; a hot streak for perfect ones in a row (the ball catches fire); new balls that unlock
   with trophies; a scoreboard, a crowd and camera flashes; sounds made in the browser (with a mute
   button that is remembered on the device).

   CRGame.html(opts)   the game's markup            CRGame.mount(el, opts)  makes it playable
   CRGame.reward(o)    the reward strip shown above the outcome afterwards
   CRGame.stats(g)     the trophy case on the student's own page, with the balls they can choose
   Turn the game off with sportsGame: false in js/config.js. */
(function (global) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var SPORTS = ['basketball', 'soccer', 'football'];
  /* cheer: [perfect, the usual one, a lucky bounce]; miss: what is said when it does not go in */
  var INFO = {
    basketball: { name: 'Basketball', go: 'Shoot!', verb: 'shoot', target: 'hoop', tip: 'Aim at the hoop. Hit the gold star for a perfect swish.', alt: 'A basketball in front of you, and a hoop ahead', cheer: ['Swish!', 'Off the glass and in!', 'It rattles in!'], miss: { wide: 'So close! Off the rim.', far: 'Good try! Just wide.', short: 'So close! Just short.' } },
    soccer: { name: 'Soccer', go: 'Kick!', verb: 'kick', target: 'goal', tip: 'Aim away from the goalie. A top corner is perfect.', alt: 'A soccer ball in front of you, and a goal with a goalie ahead', cheer: ['Top corner!', 'Goal!', 'Off the post and in!'], miss: { wide: 'So close! Just wide.', saved: 'Saved! So close.' } },
    football: { name: 'Football', go: 'Throw!', verb: 'throw', target: 'posts', tip: 'Aim between the posts. Hit the gold star for a perfect one.', alt: 'A football in front of you, and the goalposts ahead', cheer: ['Right down the middle!', 'It’s good!', 'Off the upright and in!'], miss: { wide: 'So close! Just wide.', short: 'So close! Just short.' } }
  };
  /* the balls: Classic to start, and one more for each step up in trophies */
  var SKINS = [
    { id: 'classic', name: 'Classic', need: 0 },
    { id: 'ice', name: 'Ice', need: 1, a: '#e2f9ff', b: '#2f9be0', ink: '#0b3a66', trail: '#9fe4ff' },
    { id: 'flame', name: 'Flame', need: 2, a: '#ffe08a', b: '#ff4d2e', ink: '#7a1408', trail: '#ffb14a' },
    { id: 'gold', name: 'Gold', need: 3, a: '#fff6c2', b: '#f0a516', ink: '#7a4a00', trail: '#ffe27a' },
    { id: 'galaxy', name: 'Galaxy', need: 5, a: '#dcc8ff', b: '#3b1d9e', ink: '#170a4a', trail: '#c7a6ff' },
    { id: 'rainbow', name: 'Rainbow', need: 8, ink: '#3b1d6e', trail: '#ffffff' }
  ];
  var CLASSIC = {
    basketball: { a: '#ffb163', b: '#e8601c', ink: '#7a2e0c' },
    soccer: { a: '#ffffff', b: '#d5daf0', ink: '#1c2242' },
    football: { a: '#c98a55', b: '#8a4f25', ink: '#ffffff' }
  };
  function skinOf(id) { return SKINS.filter(function (s) { return s.id === id; })[0] || SKINS[0]; }
  function trophiesOf(shots) { return Math.floor((shots || 0) / 5); }
  /* the ball a student is using: the one they picked if they have earned it, otherwise Classic */
  function skinFor(g) { var s = skinOf(g && g.skin); return s.need <= trophiesOf(g && g.shots) ? s.id : 'classic'; }
  var W = 400, H = 300;
  var START = { x: 200, y: 246 };   /* where the ball waits */
  var R0 = 32;                      /* its size there */
  var ART_R = { basketball: 17, soccer: 13, football: 17 };
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeIn(t) { return t * t; }
  function easeOut(t) { return 1 - (1 - t) * (1 - t); }
  /* a mouse or trackpad rather than a finger */
  function finePointer() { try { return !!(global.matchMedia && global.matchMedia('(hover: hover) and (pointer: fine)').matches); } catch (e) { return false; } }
  var PRAISE = ['Perfect shot!', 'Nice shot!', 'You made it!'];
  function leadText(sport) { return (finePointer() ? 'Drag the ball toward the ' : 'Swipe the ball toward the ') + INFO[sport].target; }
  function bubbleText(sport) { return (finePointer() ? 'Drag to the ' : 'Swipe to the ') + INFO[sport || 'basketball'].target + '!'; }
  /* aiming: where a swipe points is where the ball goes. NORM turns picture units off the middle into
     "aim" (0 = dead centre); DEPTH is how far up the picture the target sits from the ball; SIGHT is the
     aim mark for people who tap, click or use the keyboard; a swipe weaker than SOFT falls short. */
  var NORM = { basketball: 85, soccer: 84, football: 49 };
  var DEPTH = { basketball: 150, soccer: 124, football: 170 };
  var SIGHT = { basketball: { y: 96, amp: 100, power: 0.75 }, soccer: { y: 122, amp: 112, power: 0.6 }, football: { y: 78, amp: 78, power: 0.75 } };
  var SOFT = 0.4;

  /* ───────── sound: a few short effects made with the Web Audio API (no files) ───────── */
  var AC = null, noiseBuf = null, soundOn = true;
  try { soundOn = global.localStorage.getItem('choiceLab.gameSound') !== 'off'; } catch (e) { /* no storage */ }
  function ctx() {
    if (!soundOn) return null;
    var C = global.AudioContext || global.webkitAudioContext;
    if (!C) return null;
    try { if (!AC) AC = new C(); if (AC.state === 'suspended') AC.resume(); } catch (e) { return null; }
    return AC;
  }
  function beep(f0, f1, dur, vol, type, when) {
    var a = ctx(); if (!a) return;
    try {
      var t = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { /* sound is a bonus */ }
  }
  function hiss(dur, vol, freq, q, when, type, f1) {
    var a = ctx(); if (!a) return;
    try {
      if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      var t = a.currentTime + (when || 0), s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = noiseBuf; s.loop = true; f.type = type || 'bandpass'; f.frequency.setValueAtTime(freq, t);
      if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      f.Q.value = q || 1;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.06, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(a.destination); s.start(t); s.stop(t + dur + 0.05);
    } catch (e) { /* sound is a bonus */ }
  }
  var SFX = {
    pick: function () { beep(520, 780, 0.07, 0.1, 'triangle'); },
    bounce: function () { beep(140, 70, 0.07, 0.16); },
    launch: function (sport) {
      if (sport === 'soccer') { beep(150, 55, 0.14, 0.4); hiss(0.08, 0.2, 1800, 0.8); } else hiss(0.26, 0.17, 500, 0.9, 0, 'bandpass', 2400);
      hiss(0.7, 0.05, 700, 0.6, 0.1, 'bandpass', 1500);   /* the crowd holds its breath */
    },
    board: function () { beep(190, 120, 0.09, 0.3, 'square'); },
    rim: function () { beep(640, 540, 0.13, 0.14, 'triangle'); },
    miss: function () { beep(330, 196, 0.34, 0.11, 'triangle', 0.05); hiss(0.9, 0.07, 520, 0.5, 0.05, 'lowpass'); },
    score: function (sport, perfect, hot) {
      if (sport === 'basketball') hiss(0.3, 0.22, 3200, 0.7, 0, 'highpass');
      else if (sport === 'soccer') hiss(0.32, 0.2, 900, 0.6, 0, 'lowpass');
      else hiss(0.2, 0.16, 1500, 1.2);
      hiss(1.4, perfect ? 0.17 : 0.13, 1100, 0.5, 0.05);
      [523, 659, 784].forEach(function (f, i) { beep(f, 0, 0.24, 0.12, 'triangle', 0.08 + i * 0.09); });
      if (perfect) beep(1047, 0, 0.45, 0.12, 'triangle', 0.38);
      if (perfect && hot > 1) beep(1319, 0, 0.5, 0.1, 'triangle', 0.5);
    }
  };
  function soundIcon(on) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>' +
      (on ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
        : '<path d="M16 9.500l5 5M21 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>') + '</svg>';
  }

  /* ───────── drawings ───────── */
  /* the ball's colours for a sport and a skin, as a gradient with the id `gid` */
  function ballPaint(sport, skin, gid) {
    var s = skinOf(skin), c = s.id === 'classic' ? CLASSIC[sport] : s;
    if (s.id === 'rainbow') {
      return { ink: sport === 'football' ? '#ffffff' : s.ink, def: '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5e7e"/><stop offset=".22" stop-color="#ffb14a"/><stop offset=".42" stop-color="#ffe27a"/><stop offset=".6" stop-color="#7dffb0"/><stop offset=".8" stop-color="#5cc8ff"/><stop offset="1" stop-color="#a98bff"/></linearGradient>' };
    }
    return { ink: sport === 'football' ? '#ffffff' : c.ink, def: '<radialGradient id="' + gid + '" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="' + c.a + '"/><stop offset="1" stop-color="' + c.b + '"/></radialGradient>' };
  }
  function ballArt(sport, gid, ink) {
    if (sport === 'basketball') {
      return '<circle r="17" fill="url(#' + gid + ')"/><path d="M-17 0H17M0-17V17M-12.200-11.800Q-3 0-12.200 11.800M12.200-11.800Q3 0 12.200 11.800" fill="none" stroke="' + ink + '" stroke-width="1.300" stroke-linecap="round"/>' +
        '<ellipse cx="-6" cy="-8" rx="5" ry="3" fill="#fff" opacity=".28" transform="rotate(-35 -6 -8)"/>';
    }
    if (sport === 'soccer') {
      var patches = '';
      for (var i = 0; i < 5; i++) patches += '<g transform="rotate(' + (i * 72) + ')"><path d="M0-13L4-9.200 0-6.600-4-9.200Z" fill="' + ink + '"/><path d="M0-6.600V-5.400" stroke="' + ink + '" stroke-width="1.200"/></g>';
      return '<circle r="13" fill="url(#' + gid + ')"/><path d="M0-5.400L5.100-1.700 3.200 4.400H-3.200L-5.100-1.700Z" fill="' + ink + '"/>' + patches + '<circle r="13" fill="none" stroke="#c7cde8" stroke-width=".8" opacity=".7"/>';
    }
    return '<path d="M-17 0C-11-10 11-10 17 0C11 10-11 10-17 0Z" fill="url(#' + gid + ')"/>' +
      '<path d="M-11.500-5.200Q-10 0-11.500 5.200M11.500-5.200Q10 0 11.500 5.200" fill="none" stroke="' + ink + '" stroke-width="1.600" stroke-linecap="round" opacity=".9"/>' +
      '<path d="M-6-2.200H6M-4.200-4.400V0M-1.400-4.600V.2M1.400-4.600V.2M4.200-4.400V0" fill="none" stroke="' + ink + '" stroke-width="1.300" stroke-linecap="round"/>';
  }
  function icon(sport, skin) {
    var gid = 'sgI_' + sport + '_' + skinOf(skin).id, p = ballPaint(sport, skin, gid);
    return '<svg class="sg-ico" viewBox="-20 -20 40 40" width="22" height="22" aria-hidden="true" focusable="false"><defs>' + p.def + '</defs>' + ballArt(sport, gid, p.ink) + '</svg>';
  }
  /* the crowd: three rows of heads that get smaller toward the back, and a few camera flashes */
  function crowd(y) {
    var out = '', flashes = '', seed = 11;
    for (var row = 0; row < 3; row++) {
      var n = 34 + row * 6, r = 5.4 - row * 1.1;
      for (var i = 0; i < n; i++) {
        seed = (seed * 9301 + 49297) % 233280;
        var j = seed / 233280, cx = ((i + (row % 2) * 0.5) * (W / n) + 3).toFixed(1), cy = (y - row * 9 + j * 2.4).toFixed(1);
        out += '<circle class="sg-fan f' + ((i + row) % 4) + '" cx="' + cx + '" cy="' + cy + '" r="' + (r + j * 1.2).toFixed(1) + '" fill="#cfd3ff" opacity="' + (0.13 + j * 0.13 - row * 0.02).toFixed(2) + '"/>';
        if (i % 9 === 4) flashes += '<circle class="sg-flash f' + ((i + row) % 3) + '" cx="' + cx + '" cy="' + (y - row * 9 - 2).toFixed(1) + '" r="2.4" fill="#fff" opacity="0"/>';
      }
    }
    return '<g class="sg-crowd" aria-hidden="true">' + out + '</g><g aria-hidden="true">' + flashes + '</g>';
  }
  function defs(sport, skin) {
    return '<defs>' +
      '<linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232a66"/><stop offset=".6" stop-color="#151b48"/><stop offset="1" stop-color="#0d1233"/></linearGradient>' +
      '<radialGradient id="sgSpot" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#a99bff" stop-opacity=".55"/><stop offset=".6" stop-color="#8f7bff" stop-opacity=".12"/><stop offset="1" stop-color="#8f7bff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="sgGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient>' +
      ballPaint(sport, skin, 'sgBallG').def +
      '<linearGradient id="sgWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98447"/><stop offset="1" stop-color="#e7ad6a"/></linearGradient>' +
      '<linearGradient id="sgGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8f4c"/><stop offset="1" stop-color="#45c873"/></linearGradient>' +
      '<linearGradient id="sgTurf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17703f"/><stop offset="1" stop-color="#32a865"/></linearGradient>' +
      '<linearGradient id="sgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb52e"/></linearGradient>' +
    '</defs>';
  }
  var STAR_D = 'M0-9l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L0 4.800l-5.400 2.900 1.100-6.100-4.500-4.200 6.100-.8z';
  var FLAME_D = 'M0-8c.9 3.400 4.200 4.700 4.200 8.800A4.200 4.200 0 0 1-4.200.9c0-1.500.7-2.500 1.500-3.300.3 1.200.9 1.800 1.500 2.100C-1.700-2.600-1.300-5.500 0-8Z';
  /* what to aim for: a gold star (or, in soccer, a ring in each top corner). Hitting it is "Perfect". */
  function targetArt(sport) {
    var star = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + (15 * s) + '" fill="url(#sgGlow)"/><path d="' + STAR_D + '" transform="scale(' + s + ')" fill="url(#sgGold)" stroke="#7a4a00" stroke-width="1"/></g>'; };
    var ring = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="15" fill="url(#sgGlow)"/><circle r="11" fill="#ff5b5b"/><circle r="7.400" fill="#fff"/><circle r="3.800" fill="#ff5b5b"/></g>'; };
    return '<g id="sgTarget" class="sg-target" aria-hidden="true">' + (sport === 'basketball' ? star(200, 81, 0.95) : sport === 'soccer' ? ring(136, 94) + ring(264, 94) : star(200, 72, 1.25)) + '</g>';
  }
  function boardArt(count, hot) {
    return '<g id="sgBoard" transform="translate(10 12)" aria-hidden="true"><rect width="74" height="34" rx="9" fill="#0b0f2b" stroke="#6d5cf0" stroke-width="1.500" opacity=".94"/>' +
      '<text x="9" y="14" class="sg-board-l">MADE</text><text id="sgCount" x="66" y="27" text-anchor="end" class="sg-board-n">' + (count || 0) + '</text>' +
      '<text id="sgPlus" x="37" y="54" text-anchor="middle" class="sg-board-p" opacity="0">+1</text>' +
      '<g id="sgHot" class="sg-hot"' + (hot > 0 ? '' : ' opacity="0"') + ' transform="translate(80 0)"><rect width="44" height="34" rx="9" fill="#2a1206" stroke="#ff9a3d" stroke-width="1.500" opacity=".94"/><path d="' + FLAME_D + '" transform="translate(13 18) scale(1.150)" fill="#ff9a3d"/><text id="sgHotN" x="36" y="24" text-anchor="end" class="sg-board-h">' + (hot || 0) + '</text></g></g>';
  }
  /* the view from where you stand. Everything before the ball is behind it; `front` is drawn over it. */
  function scene(sport, o) {
    o = o || {};
    var back, front, i, lines = '', paint = ballPaint(sport, o.skin, 'sgBallG');
    if (sport === 'basketball') {
      for (i = -5; i <= 5; i++) if (i) lines += 'M' + (200 + i * 14) + ' 172L' + (200 + i * 62) + ' 300';
      back = crowd(162) +
        '<path d="M0 172H400V300H0Z" fill="url(#sgWood)"/><path d="' + lines + '" stroke="#8d5524" stroke-width="1" opacity=".3"/>' +
        '<path d="M152 172L92 300H308L248 172Z" fill="#b5642a" opacity=".5"/><path d="M152 172L92 300M248 172L308 300M0 172H400" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>' +
        '<path d="M118 244Q200 208 282 244" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>' +
        '<rect x="194" y="100" width="12" height="74" fill="#8f97bd"/><rect x="186" y="170" width="28" height="6" rx="3" fill="#6f779c"/>' +
        '<g id="sgGlass"><rect x="146" y="36" width="108" height="70" rx="6" fill="#f5f6ff" stroke="#c4caec" stroke-width="2.500"/><rect x="181" y="67" width="38" height="29" fill="none" stroke="#ff7a3d" stroke-width="2.600"/></g>' +
        targetArt(sport) +
        '<path d="M174 104A26 7 0 0 1 226 104" fill="none" stroke="#c9481a" stroke-width="4.500" stroke-linecap="round"/>';
      front = '<g id="sgNet"><path d="M175 105L187 136M184 109L192 138M194 111L197 139M206 111L203 139M216 109L208 138M225 105L213 136M178 116Q200 124 222 116M182 127Q200 133 218 127M187 136Q200 141 213 136" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" opacity=".92"/></g>' +
        '<path d="M174 104A26 7 0 0 0 226 104" fill="none" stroke="#ff6b2c" stroke-width="4.500" stroke-linecap="round"/>';
    } else if (sport === 'soccer') {
      var net = '', x, y;
      for (i = 0; i < 9; i++) lines += '<path d="M' + (200 + (i - 4.5) * 8) + ' 166H' + (200 + (i - 3.5) * 8) + 'L' + (200 + (i - 3.5) * 110) + ' 300H' + (200 + (i - 4.5) * 110) + 'Z" fill="#fff" opacity="' + (i % 2 ? 0.07 : 0) + '"/>';
      for (x = 122; x <= 278; x += 12) net += 'M' + x + ' 82V160';
      for (y = 82; y <= 160; y += 11) net += 'M122 ' + y + 'H278';
      back = crowd(152) +
        '<rect x="0" y="154" width="400" height="13" fill="#0b0f2b"/><rect x="18" y="156" width="70" height="9" rx="2" fill="#916fff" opacity=".8"/><rect x="118" y="156" width="52" height="9" rx="2" fill="#35c7d6" opacity=".8"/><rect x="232" y="156" width="52" height="9" rx="2" fill="#ffd23f" opacity=".8"/><rect x="314" y="156" width="70" height="9" rx="2" fill="#ff6b9d" opacity=".8"/>' +
        '<path d="M0 166H400V300H0Z" fill="url(#sgGrass)"/>' + lines +
        '<path d="M0 166H400M134 172L60 300M266 172L340 300M134 172H266M172 172L150 204H250L228 172" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>' +
        '<g id="sgNet"><path d="M108 68L122 82V160L108 170ZM292 68L278 82V160L292 170ZM108 68H292L278 82H122Z" fill="#0b1030" opacity=".32"/><rect x="122" y="82" width="156" height="78" fill="#0b1030" opacity=".22"/>' +
          '<path d="' + net + 'M108 68L122 82M292 68L278 82M108 170L122 160M292 170L278 160M115 75V165M285 75V165" fill="none" stroke="#fff" stroke-width="1" opacity=".42"/></g>' +
        '<g id="sgKeeper" transform="translate(200 160)"><ellipse cx="0" cy="1" rx="15" ry="3.5" fill="#000" opacity=".25"/><path d="M-6 0V-20M6 0V-20" stroke="#1c2242" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="-11" y="-45" width="22" height="27" rx="7" fill="#ffd23f" stroke="#b07a00" stroke-width="1.2"/><path d="M-10-40L-22-56M10-40L22-56" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="-23" cy="-58" r="5" fill="#fff"/><circle cx="23" cy="-58" r="5" fill="#fff"/><circle cx="0" cy="-52" r="7.5" fill="#e9b98a"/><path d="M-7.5-54a7.5 7.5 0 0 1 15 0Z" fill="#3a2a1c"/></g>' +
        targetArt(sport);
      front = '<path d="M108 170V68H292V170" fill="none" stroke="#fff" stroke-width="6.500" stroke-linejoin="round" stroke-linecap="round"/><path d="M108 170V68H292V170" fill="none" stroke="#c4caec" stroke-width="1.200" stroke-linejoin="round" opacity=".7"/>';
    } else {
      [178, 190, 208, 236, 280].forEach(function (yy, k) { lines += '<path d="M0 ' + yy + 'H400" stroke="#fff" stroke-width="' + (1.4 + k * 0.5) + '" opacity=".4"/>'; });
      back = crowd(156) +
        '<path d="M0 168H400V300H0Z" fill="url(#sgTurf)"/><path d="M0 168H400V178H0Z" fill="#6d5cf0" opacity=".55"/>' + lines +
        '<path d="M96 178L20 300M304 178L380 300" fill="none" stroke="#fff" stroke-width="2" opacity=".4"/>' + targetArt(sport);
      /* the goalposts stand in front of where the ball flies: it passes between the uprights, behind them */
      front = '<g id="sgPosts"><path d="M200 172V128" stroke="#e59a16" stroke-width="6" stroke-linecap="round"/><path d="M146 128H254M146 128V26M254 128V26" fill="none" stroke="url(#sgGold)" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M146 26l11 4-11 5M254 26l11 4-11 5" fill="#ff6b6b"/></g><ellipse cx="200" cy="174" rx="12" ry="3" fill="#000" opacity=".25"/>';
    }
    return '<svg class="sg-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(INFO[sport].alt) + '">' + defs(sport, o.skin) +
      '<rect width="' + W + '" height="' + H + '" fill="url(#sgSky)"/>' +
      '<ellipse cx="200" cy="0" rx="230" ry="190" fill="url(#sgSpot)"/>' +
      /* arena lights */
      '<g aria-hidden="true"><path d="M92 0L10 172H190L140 0ZM260 0L210 172H390L308 0Z" fill="#fff" opacity=".04"/>' +
        '<rect x="88" y="-2" width="56" height="7" rx="3.500" fill="#f1eeff" opacity=".9"/><rect x="256" y="-2" width="56" height="7" rx="3.500" fill="#f1eeff" opacity=".9"/>' +
        '<ellipse cx="116" cy="6" rx="46" ry="9" fill="#cfc6ff" opacity=".28"/><ellipse cx="284" cy="6" rx="46" ry="9" fill="#cfc6ff" opacity=".28"/></g>' +
      back +
      '<ellipse id="sgShadow" cx="' + START.x + '" cy="' + (START.y + R0 + 4) + '" rx="' + (R0 * 0.9) + '" ry="7" fill="#000" opacity=".3"/>' +
      (sport === 'football' ? front : '') +
      '<g id="sgSight" aria-hidden="true" opacity="0" transform="translate(200 ' + SIGHT[sport].y + ')"><circle r="14" fill="rgba(255,91,91,.22)" stroke="#fff" stroke-width="3"/><path d="M-21 0H-9M9 0H21M0-21V-9M0 9V21" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle r="3.4" fill="#ff5b5b" stroke="#fff" stroke-width="1"/></g>' +
      '<g id="sgAim" aria-hidden="true"></g><g id="sgTrail" aria-hidden="true"></g>' +
      '<g id="sgChevs" class="sg-chevs" aria-hidden="true"><path class="sg-chev c1" d="M186 198l14-11 14 11"/><path class="sg-chev c2" d="M186 184l14-11 14 11"/><path class="sg-chev c3" d="M186 170l14-11 14 11"/></g>' +
      '<g id="sgBall" transform="translate(' + START.x + ' ' + START.y + ') scale(' + (R0 / ART_R[sport]).toFixed(3) + ')' + (sport === 'football' ? ' rotate(-90)' : '') + '">' + ballArt(sport, 'sgBallG', paint.ink) + '</g>' +
      (sport === 'football' ? '' : front) + '<g id="sgFx" aria-hidden="true"></g>' + boardArt(o.count, o.hot) + '</svg>';
  }

  /* ───────── markup ───────── */
  function html(o) {
    o = o || {};
    var sp = SPORTS.indexOf(o.sport) >= 0 ? o.sport : 'basketball', I = INFO[sp], skin = skinOf(o.skin).id;
    return '<section class="sg" id="sportsGame" data-sport="' + sp + '" data-count="' + (Number(o.count) || 0) + '" data-hot="' + (Number(o.hot) || 0) + '" data-skin="' + skin + '" aria-label="A quick game before you see what could happen">' +
      '<div class="sg-top"><p class="sg-lead"><strong data-sg="lead">' + leadText(sp) + '</strong> to see what could happen.</p>' +
        '<div class="sg-tools"><div class="sg-sports" role="group" aria-label="Choose your sport">' + SPORTS.map(function (k) {
          return '<button type="button" class="sg-sport' + (k === sp ? ' is-on' : '') + '" data-sg-sport="' + k + '" aria-pressed="' + (k === sp) + '" aria-label="' + INFO[k].name + '" title="' + INFO[k].name + '">' + icon(k, skin) + '</button>';
        }).join('') + '</div>' +
        '<button type="button" class="sg-sound" data-sg="sound" aria-pressed="' + soundOn + '" aria-label="Game sounds" title="Game sounds">' + soundIcon(soundOn) + '</button></div></div>' +
      '<div class="sg-stage" data-sg="stage" tabindex="0" role="button" aria-label="Take your shot. Swipe toward the target, or press Enter to aim and Enter again to shoot. The arrow keys move the aim.">' + scene(sp, { count: o.count, hot: o.hot, skin: skin }) + '<span class="sg-tap" data-sg="bubble" aria-hidden="true">' + bubbleText(sp) + '</span></div>' +
      '<p class="sg-hint"><strong>Aim first.</strong> <span data-sg="tip">' + I.tip + '</span></p>' +
      '<div class="sg-actions"><button type="button" class="btn ghost sg-go" data-sg="go"><span data-sg="goicon">' + icon(sp, skin) + '</span><span>Or tap here: <b data-sg="golabel">Aim</b></span></button></div>' +
      '<p class="sg-status" role="status" aria-live="polite"></p>' +
    '</section>';
  }
  var TROPHY = '<svg class="sg-trophy" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 3h10v4a5 5 0 0 1-10 0V3Zm-4 2h4v2a3 3 0 0 1-3 3H3V5Zm14 0h4v5h-1a3 3 0 0 1-3-3V5Zm-7 8h4v4h3v3H7v-3h3v-4Z" fill="currentColor"/></svg>';
  var FLAME = '<svg class="sg-flame" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2c1 4 5 5.500 5 10.500A5 5 0 0 1 7 13c0-1.800.8-3 1.800-4 .3 1.500 1 2.200 1.700 2.500C10 8.500 10.500 5 12 2Z" fill="currentColor"/></svg>';
  var STAR = '<svg class="sg-star" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z" fill="currentColor"/></svg>';
  function pipsHtml(lit, fresh) {
    var dots = '';
    for (var i = 0; i < 5; i++) dots += '<i class="' + (i < lit ? 'is-on' : '') + (i === lit - 1 && fresh ? ' is-new' : '') + '"></i>';
    return '<span class="sg-pips" role="img" aria-label="' + lit + ' of 5 toward a trophy">' + dots + '</span>';
  }
  /* the strip above the outcome: what they just did, five dots toward a trophy, perfect ones in a row, and a day streak */
  function reward(o) {
    o = o || {};
    var missed = o.made === false, praise = PRAISE[o.kind] || (o.perfect ? PRAISE[0] : PRAISE[1]);
    var shots = o.shots || 0, pips = shots % 5, full = !missed && shots > 0 && pips === 0, lit = o.sample ? 3 : full ? 5 : pips, trophies = trophiesOf(shots), bits = '';
    var won = full && !o.sample ? SKINS.filter(function (s) { return s.need === trophies; })[0] : null;
    if (full && o.fresh) for (var i = 0; i < 14; i++) bits += '<i style="--a:' + (i * 26) + 'deg;--d:' + (38 + (i % 4) * 14) + 'px;--c:' + ['#ffd23f', '#916fff', '#35c7d6', '#ff6b9d', '#7dffb0'][i % 5] + '"></i>';
    var title = missed ? '<strong>' + esc(o.cheer) + '</strong> Good try! ' + (o.sample ? 'A miss costs nothing: the outcome still shows.' : 'You still get to see what could happen.')
      : o.sample ? '<strong>' + praise + '</strong> ' + esc(o.cheer) + ' Students collect one for every shot they make.'
      : full ? '<strong>Trophy earned!</strong> ' + esc(o.cheer) + ' That’s <b>' + shots + '</b> made.'
      : '<strong>' + praise + '</strong> ' + esc(o.cheer) + ' That’s <b>' + shots + '</b> made so far.';
    var sub = o.sample ? 'Five make a trophy, trophies unlock new balls, and practicing on back-to-back days builds a streak.'
      : (won ? 'New ball unlocked: <b>' + won.name + '</b>. Pick it on your practice page.' : full ? 'You have ' + trophies + (trophies === 1 ? ' trophy' : ' trophies') : (5 - pips) + ' more for ' + (trophies ? 'your next' : 'a') + ' trophy') +
        (trophies && !full ? '<span class="sg-chip">' + TROPHY + ' × ' + trophies + '</span>' : '') +
        (o.hot > 1 ? '<span class="sg-chip hot">' + FLAME + o.hot + ' perfect in a row</span>' : o.perfect ? '<span class="sg-chip star">' + STAR + 'Perfect</span>' : '') +
        (o.streak > 1 ? '<span class="sg-chip">' + o.streak + '-day streak</span>' : '');
    return '<section class="sg-reward' + (o.fresh ? ' is-fresh' : '') + (missed ? ' is-miss' : '') + (full && !o.sample ? ' is-trophy' : '') + '" aria-label="' + (missed ? 'Your shot' : 'Your reward') + '">' +
      '<span class="sg-reward-ball" aria-hidden="true">' + (full && !o.sample ? TROPHY : icon(SPORTS.indexOf(o.sport) >= 0 ? o.sport : 'basketball', o.skin)) + (bits ? '<span class="sg-burst">' + bits + '</span>' : '') + '</span>' +
      '<div class="sg-reward-main"><p class="sg-reward-title">' + title + '</p>' +
        '<p class="sg-reward-sub">' + pipsHtml(lit, o.fresh) + '<span>' + sub + '</span></p></div></section>';
  }
  /* the trophy case on the student's own page: their numbers, and the balls they can choose (data-act="ball-skin") */
  function stats(g) {
    if (!g || !g.shots) return '';
    var trophies = trophiesOf(g.shots), pips = g.shots % 5, cur = skinFor(g), sport = SPORTS.indexOf(g.sport) >= 0 ? g.sport : SPORTS[(g.shots - 1) % SPORTS.length];
    var next = SKINS.filter(function (s) { return s.need > trophies; })[0];
    return '<section class="sg-case" aria-label="Your game so far"><div class="sg-case-top"><span class="sg-reward-ball" aria-hidden="true">' + icon(sport, cur) + '</span>' +
      '<div class="sg-case-main"><p class="sg-case-nums"><span><strong>' + g.shots + '</strong> made</span><span>' + TROPHY + '<strong>' + trophies + '</strong> ' + (trophies === 1 ? 'trophy' : 'trophies') + '</span>' +
        (g.perfect ? '<span>' + STAR + '<strong>' + g.perfect + '</strong> perfect</span>' : '') +
        (g.bestHot > 1 ? '<span class="hot">' + FLAME + '<strong>' + g.bestHot + '</strong> in a row</span>' : '') +
        (g.streak > 1 ? '<span><strong>' + g.streak + '-day</strong> streak</span>' : '') + '</p>' +
      '<p class="sg-reward-sub">' + pipsHtml(pips, false) + '<span>' + (5 - pips) + ' more for your next trophy' + (next ? ', and ' + (next.need - trophies === 1 ? 'the ' + next.name + ' ball' : 'a new ball at ' + next.need + ' trophies') : '') + '.</span></p></div></div>' +
      '<div class="sg-skins" role="group" aria-label="Choose your ball">' + SKINS.map(function (s) {
        var open = trophies >= s.need;
        return '<button type="button" class="sg-skin' + (s.id === cur ? ' is-on' : '') + (open ? '' : ' is-locked') + '"' + (open ? ' data-act="ball-skin" data-skin="' + s.id + '" aria-pressed="' + (s.id === cur) + '"' : ' disabled') +
          ' aria-label="' + s.name + ' ball' + (open ? '' : ', unlocks at ' + s.need + (s.need === 1 ? ' trophy' : ' trophies')) + '" title="' + s.name + (open ? '' : ' · ' + s.need + (s.need === 1 ? ' trophy' : ' trophies')) + '">' +
          icon(sport, s.id) + (open ? '' : '<span class="sg-skin-need">' + TROPHY + s.need + '</span>') + '</button>';
      }).join('') + '</div></section>';
  }

  /* ───────── the flight ─────────
     aim: -1 (hard left) … 1 (hard right), power: 0 … 1, from the swipe.
     plan() decides what kind of make it is (0 perfect, 1 the usual one, 2 a lucky bounce) and returns the legs.
     Each leg: { ms, at(t) → { x, y, s (size, 1 = in front of you), spin | tilt, fade }, fx(t), sfx }.
     arc(): a throw away from you, rising h above the straight line and shrinking with distance. */
  function arc(p0, p1, s0, s1, h, t) {
    return { x: mix(p0.x, p1.x, t), y: mix(p0.y, p1.y, t) - 4 * h * t * (1 - t), s: mix(s0, s1, easeOut(t)) };
  }
  function plan(sport, aim, power, from, set, keeperAt) {
    var kind, legs = [], sign = aim < 0 ? -1 : 1, s0 = from.s || 1, a = Math.abs(aim), lean = clamp(aim, -1, 1);
    if (sport === 'basketball') {
      var S = 0.375, rim = { x: 200, y: 96 }, under = { x: 200, y: 142 }, floor = { x: 200 + lean * 10, y: 178 };
      if (power < SOFT) {
        /* too soft: it comes down in front of the hoop */
        var drop = { x: 200 + clamp(aim, -1.4, 1.4) * 36, y: 150 }, land = { x: drop.x, y: 192 };
        legs.push({ ms: 620, at: function (t) { var p = arc(from, drop, s0, 0.5, 64, t); p.spin = -t * 380; return p; } });
        legs.push({ ms: 200, at: function (t) { return { x: drop.x, y: mix(drop.y, land.y, easeIn(t)), s: mix(0.5, 0.54, t), spin: -380 - t * 60 }; } });
        legs.push({ ms: 420, sfx: 'bounce', at: function (t) { return { x: land.x + sign * 8 * t, y: land.y - 22 * Math.sin(t * Math.PI), s: 0.54, spin: -440 - t * 120 }; } });
        return { kind: 3, miss: 'short', legs: legs, at: { x: drop.x, y: 150 } };
      }
      kind = a < 0.2 ? 0 : a < 0.5 ? 1 : a < 0.66 ? 2 : 3;
      if (kind === 3 && a < 1) {
        /* off the outside of the rim and away */
        var out = { x: 200 + sign * 31, y: 100 }, away = { x: 200 + sign * 54, y: 70 }, gone = { x: 200 + sign * 94, y: 184 };
        legs.push({ ms: 760, at: function (t) { var p = arc(from, out, s0, S, 112, t); p.spin = -t * 520; return p; } });
        legs.push({ ms: 280, sfx: 'rim', at: function (t) { return { x: mix(out.x, away.x, t), y: mix(out.y, away.y, easeOut(t)), s: S, spin: -520 + t * 300 * sign }; }, fx: function (t) { set.net(1 + Math.sin(t * Math.PI * 4) * (1 - t) * 0.05, 1); } });
        legs.push({ ms: 400, at: function (t) { return { x: mix(away.x, gone.x, t), y: mix(away.y, gone.y, easeIn(t)), s: mix(S, 0.44, t), spin: -220 + t * 200 * sign }; }, fx: function () { set.net(1, 1); } });
        legs.push({ ms: 340, sfx: 'bounce', at: function (t) { return { x: gone.x + sign * 10 * t, y: gone.y - 20 * Math.sin(t * Math.PI), s: 0.44, spin: t * 160 * sign }; } });
        return { kind: 3, miss: 'wide', legs: legs, at: { x: out.x, y: 100 } };
      }
      if (kind === 3) {
        /* nowhere near: it sails past the backboard */
        var past = { x: 200 + sign * clamp(a * 85, 96, 172), y: 104 }, lands = { x: past.x + sign * 8, y: 184 };
        legs.push({ ms: 760, at: function (t) { var p = arc(from, past, s0, S, 112, t); p.spin = -t * 520; return p; } });
        legs.push({ ms: 360, at: function (t) { return { x: mix(past.x, lands.x, t), y: mix(past.y, lands.y, easeIn(t)), s: mix(S, 0.42, t), spin: -520 - t * 80 }; } });
        legs.push({ ms: 340, sfx: 'bounce', at: function (t) { return { x: lands.x + sign * 8 * t, y: lands.y - 20 * Math.sin(t * Math.PI), s: 0.42, spin: -600 - t * 100 }; } });
        return { kind: 3, miss: 'far', legs: legs, at: { x: clamp(past.x, 70, 330), y: 108 } };
      }
      if (kind === 0) legs.push({ ms: 800, at: function (t) { var p = arc(from, rim, s0, S, 120, t); p.spin = -t * 520; return p; } });
      else if (kind === 1) {
        var glass = { x: 200 + aim * 30, y: 74 };
        legs.push({ ms: 740, at: function (t) { var p = arc(from, glass, s0, S * 0.96, 104, t); p.spin = -t * 520; return p; } });
        legs.push({ ms: 190, sfx: 'board', at: function (t) { var e = easeIn(t); return { x: mix(glass.x, rim.x, e), y: mix(glass.y, rim.y, e) - 10 * Math.sin(t * Math.PI), s: S, spin: -520 + t * 120 }; }, fx: function (t) { set.glass(Math.sin(t * Math.PI * 4) * (1 - t) * 1.6); } });
      } else {
        var edge = { x: 200 + sign * 22, y: 100 }, pop = { x: 200 + sign * 6, y: 62 };
        legs.push({ ms: 760, at: function (t) { var p = arc(from, edge, s0, S, 112, t); p.spin = -t * 520; return p; } });
        legs.push({ ms: 300, sfx: 'rim', at: function (t) { return { x: mix(edge.x, pop.x, t), y: mix(edge.y, pop.y, easeOut(t)), s: S, spin: -520 + t * 260 }; }, fx: function (t) { set.net(1 + Math.sin(t * Math.PI * 4) * (1 - t) * 0.05, 1); } });
        legs.push({ ms: 200, at: function (t) { return { x: mix(pop.x, rim.x, t), y: mix(pop.y, rim.y, easeIn(t)), s: S, spin: -260 }; } });
      }
      legs.push({ ms: 240, sfx: 'score', at: function (t) { return { x: rim.x, y: mix(rim.y, under.y, easeIn(t)), s: S, spin: -300 - t * 80 }; }, fx: function (t) { set.glass(0); set.net(1 + Math.sin(t * Math.PI) * 0.07, 1 + Math.sin(t * Math.PI) * 0.3); } });
      legs.push({ ms: 190, at: function (t) { return { x: mix(under.x, floor.x, t), y: mix(under.y, floor.y, easeIn(t)), s: mix(S, 0.41, t), spin: -380 - t * 60 }; }, fx: function () { set.net(1, 1); } });
      legs.push({ ms: 360, sfx: 'bounce', at: function (t) { return { x: floor.x + lean * 6 * t, y: floor.y - 26 * Math.sin(t * Math.PI) + 8 * t, s: mix(0.41, 0.46, t), spin: -440 - t * 120 }; } });
      return { kind: kind, legs: legs, at: { x: 200, y: 104 } };
    }
    if (sport === 'soccer') {
      var G = 0.3, tx = 200 + clamp(aim, -0.93, 0.93) * 82, ty = mix(150, 86, power), rest, ms1 = mix(700, 560, power);
      if (a > 1.12) {
        /* wide of the post */
        var wx = 200 + sign * clamp(a * 84, 106, 178), wide = { x: wx, y: mix(150, 100, power) }, off = { x: wx + sign * 8, y: 152 };
        legs.push({ ms: ms1, at: function (t) { var p = arc(from, wide, s0, G, 22 + power * 30, t); p.spin = t * 720 * sign; return p; } });
        legs.push({ ms: 320, at: function (t) { return { x: mix(wide.x, off.x, t), y: mix(wide.y, off.y, easeIn(t)), s: mix(G, 0.25, t), spin: sign * (720 + t * 120), fade: 1 - t * 0.45 }; } });
        return { kind: 3, miss: 'wide', legs: legs, at: { x: clamp(wx, 70, 330), y: 122 } };
      }
      kind = a > 0.93 ? 2 : (power > 0.55 && a > 0.55) ? 0 : 1;
      if (kind === 2) {
        var post = { x: 200 + sign * 92, y: mix(140, 100, power) }, inn = { x: 200 + sign * 52, y: 152 };
        legs.push({ ms: 640, at: function (t) { var p = arc(from, post, s0, G, 26 + power * 26, t); p.x += Math.sin(t * Math.PI) * sign * 14; p.spin = t * 760 * sign; return p; } });
        legs.push({ ms: 320, sfx: 'rim', at: function (t) { return { x: mix(post.x, inn.x, easeOut(t)), y: mix(post.y, inn.y, easeIn(t)), s: G * 0.94, spin: sign * (760 - t * 300) }; }, fx: function (t) { set.net(1 + Math.sin(t * Math.PI) * 0.03, 1, 200, 120); } });
        legs.push({ ms: 160, sfx: 'score', at: function () { return { x: inn.x, y: inn.y, s: G * 0.94, spin: sign * 460 }; }, fx: function () { set.net(1, 1, 200, 120); } });
        return { kind: kind, legs: legs, at: { x: 200 + sign * 60, y: 120 } };
      }
      if (kind === 0) { tx = 200 + sign * 64; ty = 94; }   /* a perfect one lands on the corner target, over the goalie's reach */
      else {
        var kx = keeperAt ? keeperAt(ms1) : null;
        if (kx != null && Math.abs(tx - kx) < 25 && ty > 100) {
          /* straight at the goalie: saved, and the ball comes back out */
          var back = { x: tx + (tx < kx ? -28 : 28), y: 190 };
          legs.push({ ms: ms1, at: function (t) { var p = arc(from, { x: tx, y: ty }, s0, G, 22 + power * 30, t); p.spin = t * 720 * sign; return p; } });
          legs.push({ ms: 380, sfx: 'board', at: function (t) { return { x: mix(tx, back.x, easeOut(t)), y: mix(ty, back.y, easeIn(t)) - 16 * Math.sin(t * Math.PI), s: mix(G, 0.46, t), spin: 720 - t * 420 }; }, fx: function (t) { set.keeper(-7 * Math.sin(t * Math.PI)); } });
          legs.push({ ms: 220, sfx: 'bounce', at: function (t) { return { x: back.x, y: back.y - 7 * Math.sin(t * Math.PI), s: 0.46, spin: 300 }; }, fx: function () { set.keeper(0); } });
          return { kind: 3, miss: 'saved', legs: legs, at: { x: tx, y: ty } };
        }
      }
      rest = { x: tx + sign * 3, y: 156 };
      legs.push({ ms: ms1, at: function (t) { var p = arc(from, { x: tx, y: ty }, s0, G, 22 + power * 30, t); p.x += Math.sin(t * Math.PI) * lean * 16; p.spin = t * 720 * (sign || 1); return p; } });
      legs.push({ ms: 340, sfx: 'score', at: function (t) { return { x: mix(tx, rest.x, t), y: mix(ty, rest.y, easeIn(t)), s: G * 0.92, spin: 720 + t * 120 }; },
        fx: function (t) { set.net(1 + Math.sin(t * Math.PI) * 0.05, 1 + Math.sin(t * Math.PI) * 0.06, tx, ty); } });
      legs.push({ ms: 120, at: function () { return { x: rest.x, y: rest.y, s: G * 0.92, spin: 840 }; }, fx: function () { set.net(1, 1, tx, ty); } });
      return { kind: kind, legs: legs, at: { x: tx, y: ty } };
    }
    var F = 0.3, gx, through, far;
    if (power < SOFT) {
      /* too soft: it drops before the posts */
      var fall = { x: 200 + clamp(aim, -1.4, 1.4) * 34, y: 150 };
      legs.push({ ms: 640, at: function (t) { var p = arc(from, fall, s0, 0.4, 70, t); p.tilt = -90 + lean * 10 + Math.sin(t * 22) * 9; return p; } });
      legs.push({ ms: 340, sfx: 'bounce', at: function (t) { return { x: fall.x + sign * 10 * t, y: mix(fall.y, 174, easeIn(t)) - 10 * Math.sin(t * Math.PI), s: mix(0.4, 0.36, t), tilt: -90 + t * sign * 150 }; } });
      return { kind: 3, miss: 'short', legs: legs, at: { x: fall.x, y: 150 } };
    }
    kind = a > 1.18 ? 3 : a > 0.9 ? 2 : a < 0.28 ? 0 : 1;
    gx = kind === 0 ? 200 : kind === 3 ? 200 + sign * clamp(a * 49, 66, 172) : 200 + clamp(aim, -0.9, 0.9) * 46; through = { x: gx, y: kind === 0 ? 72 : 76 }; far = { x: gx + lean * 10, y: 98 };
    var wob = kind === 0 ? 0 : 7;
    if (kind === 2) {
      var up = { x: 200 + sign * 54, y: 70 }, inside = { x: 200 + sign * 30, y: 84 };
      legs.push({ ms: 760, at: function (t) { var p = arc(from, up, s0, F, 96, t); p.tilt = -90 + lean * 16 + Math.sin(t * 26) * wob; return p; } });
      legs.push({ ms: 280, sfx: 'rim', at: function (t) { return { x: mix(up.x, inside.x, easeOut(t)), y: mix(up.y, inside.y, t), s: mix(F, 0.24, t), tilt: -90 + t * sign * -200 }; }, fx: function (t) { set.posts(Math.sin(t * Math.PI * 5) * (1 - t) * 1.8); } });
      legs.push({ ms: 300, sfx: 'score', at: function (t) { return { x: inside.x, y: mix(inside.y, 104, t), s: mix(0.24, 0.18, t), tilt: -90 - sign * 200 - t * sign * 160, fade: 1 - easeIn(t) }; }, fx: function () { set.posts(0); } });
      return { kind: kind, legs: legs, at: { x: 200, y: 80 } };
    }
    /* through the uprights, or (kind 3) past the outside of one */
    legs.push({ ms: 760, at: function (t) { var p = arc(from, through, s0, F, 100, t); p.tilt = -90 + lean * 16 + Math.sin(t * 26) * wob; return p; } });
    legs.push({ ms: 380, sfx: kind === 3 ? '' : 'score', at: function (t) { return { x: mix(through.x, far.x, t), y: mix(through.y, far.y, easeIn(t)), s: mix(F, 0.19, t), tilt: -90 + lean * 16 + Math.sin(t * 12) * wob, fade: 1 - easeIn(t) }; } });
    return { kind: kind, miss: kind === 3 ? 'wide' : '', legs: legs, at: { x: clamp(gx, 70, 330), y: 78 } };
  }

  function mount(root, opts) {
    opts = opts || {};
    var sport = root.getAttribute('data-sport'), count = Number(root.getAttribute('data-count')) || 0, hot = Number(root.getAttribute('data-hot')) || 0, skin = skinOf(root.getAttribute('data-skin')).id;
    var state = 'ready', raf = 0, idle = 0, timers = [], dead = false, drag = null, ballAt = { x: START.x, y: START.y, s: 1 }, trail = [], wheel = { n: 0, x: 0, y: 0, t: 0 };
    /* where the ball starts (a little left or right, so the shot has to be aimed), the aim mark, and the goalie */
    var base = { x: START.x, y: START.y }, sight = null, keeper = { stop: null, dy: 0 }, born = Date.now();
    if (SPORTS.indexOf(sport) < 0) sport = 'basketball';
    var stage = root.querySelector('[data-sg="stage"]'), goBtn = root.querySelector('[data-sg="go"]'), status = root.querySelector('.sg-status'), bubble = root.querySelector('[data-sg="bubble"]');
    var reduced = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function alive() { return !dead && document.body.contains(root); }
    function later(fn, ms) { var id = setTimeout(function () { if (alive()) fn(); }, ms); timers.push(id); return id; }
    function el(id) { return root.querySelector('#' + id); }
    var set = {
      ball: function (p) {
        var b = el('sgBall'), sh = el('sgShadow');
        if (!b) return;
        var s = p.s == null ? 1 : p.s, k = (R0 / ART_R[sport]) * s, rot = p.tilt != null ? p.tilt : (p.spin || 0) + (sport === 'football' ? -90 : 0), fade = p.fade == null ? 1 : Math.max(0, p.fade);
        ballAt = { x: p.x, y: p.y, s: s };
        b.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') scale(' + k.toFixed(3) + ') rotate(' + rot.toFixed(1) + ')');
        b.setAttribute('opacity', fade.toFixed(2));
        if (sh) {
          /* the shadow stays on the ground under the ball: it runs up the floor and shrinks as the ball goes away */
          var far = clamp((1 - s) / 0.7, 0, 1), gy = mix(START.y + R0 + 4, 176, far);
          sh.setAttribute('cx', p.x.toFixed(1)); sh.setAttribute('cy', gy.toFixed(1));
          sh.setAttribute('rx', (R0 * 0.9 * s).toFixed(1)); sh.setAttribute('ry', (7 * s).toFixed(1));
          sh.setAttribute('opacity', (0.3 * fade * clamp(1 - (gy - p.y - R0 * s) / 260, 0.25, 1)).toFixed(2));
        }
      },
      net: function (sx, sy, ox, oy) {
        var n = el('sgNet'); if (!n) return;
        ox = ox == null ? 200 : ox; oy = oy == null ? 104 : oy;
        n.setAttribute('transform', 'translate(' + ox + ' ' + oy + ') scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(' + (-ox) + ' ' + (-oy) + ')');
      },
      glass: function (dx) { var n = el('sgGlass'); if (n) n.setAttribute('transform', 'translate(' + (dx || 0).toFixed(2) + ' 0)'); },
      posts: function (dx) { var n = el('sgPosts'); if (n) n.setAttribute('transform', 'translate(' + (dx || 0).toFixed(2) + ' 0)'); },
      keeper: function (dy) { keeper.dy = dy || 0; paintKeeper(); },
      aim: function (pts) {
        var a = el('sgAim'); if (!a) return;
        a.innerHTML = (pts || []).map(function (p, i) { return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (7 - i * 0.9).toFixed(1) + '" fill="#fff" stroke="#1c2242" stroke-width="1.5" opacity="' + (0.98 - i * 0.1).toFixed(2) + '"/>'; }).join('');
      },
      /* the camera: z = how far it has pushed in (1 = the whole picture), toward (cx, cy) */
      cam: function (z, cx, cy) {
        var svg = stage.querySelector('svg'); if (!svg) return;
        var w = W / z, h = H / z, x = clamp(cx - w / 2, 0, W - w), y = clamp(cy - h / 2, 0, H - h);
        svg.setAttribute('viewBox', x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + w.toFixed(1) + ' ' + h.toFixed(1));
      }
    };
    /* the goalie slides along the line by the clock, so where they will be when the ball arrives is known */
    function keeperX(at) { return reduced ? 200 : 200 + 50 * Math.sin((at - born) / 2400 * Math.PI * 2); }
    function keeperNow() { return keeper.stop != null ? keeper.stop : keeperX(Date.now()); }
    function paintKeeper() { var k = el('sgKeeper'); if (k) k.setAttribute('transform', 'translate(' + keeperNow().toFixed(1) + ' ' + (160 + keeper.dy).toFixed(1) + ')'); }
    /* the aim mark: it slides across the target by itself, or stays where the arrow keys put it */
    function sightAim() {
      if (!sight) return 0;
      if (!sight.auto) return sight.aim;
      return Math.cos((Date.now() - sight.t0) / (reduced ? 3200 : 1500) * Math.PI * 2) * SIGHT[sport].amp / NORM[sport];
    }
    function paintSight() {
      var g = el('sgSight'); if (!g) return;
      var on = !!sight && state === 'ready';
      g.setAttribute('opacity', on ? 1 : 0);
      if (on) g.setAttribute('transform', 'translate(' + (200 + sightAim() * NORM[sport]).toFixed(1) + ' ' + SIGHT[sport].y + ')');
    }
    function tick() {
      if (!alive()) return;
      if (state !== 'scored') { paintKeeper(); paintSight(); }
      idle = global.requestAnimationFrame(tick);
    }
    /* put the ball, the arrows that point from it to the target, and the hint bubble where this shot starts */
    function layout() {
      set.ball({ x: base.x, y: base.y, s: 1 });
      var ch = el('sgChevs');
      if (ch) ch.setAttribute('transform', 'translate(' + (base.x - 200).toFixed(1) + ' 0) rotate(' + (Math.atan2(200 - base.x, DEPTH[sport]) * 180 / Math.PI).toFixed(1) + ' 200 246)');
      if (bubble) {
        var left = base.x > 200;
        bubble.classList.toggle('is-left', left);
        bubble.style.left = left ? 'auto' : ((base.x + 40) / 4).toFixed(1) + '%';
        bubble.style.right = left ? ((400 - base.x + 40) / 4).toFixed(1) + '%' : 'auto';
      }
      paintKeeper(); paintSight();
    }
    function paintTrail(p, color) {
      var t = el('sgTrail'); if (!t) return;
      trail.unshift({ x: p.x, y: p.y, s: p.s == null ? 1 : p.s });
      if (trail.length > 9) trail.pop();
      var out = '';
      for (var i = 1; i < trail.length; i++) out += '<circle cx="' + trail[i].x.toFixed(1) + '" cy="' + trail[i].y.toFixed(1) + '" r="' + (R0 * trail[i].s * (0.82 - i * 0.07)).toFixed(1) + '" fill="' + color + '" opacity="' + (0.3 - i * 0.03).toFixed(3) + '"/>';
      t.innerHTML = out;
    }
    function clearTrail() { trail = []; var t = el('sgTrail'); if (t) t.innerHTML = ''; }
    /* run the legs one after another */
    function run(legs, done) {
      var i = 0, t0 = 0;
      function frame(now) {
        if (!alive()) return;
        if (!t0) { t0 = now; if (legs[i].start) legs[i].start(); }
        var leg = legs[i], t = Math.min(1, (now - t0) / leg.ms), p = leg.at(t);
        set.ball(p); if (leg.fx) leg.fx(t); if (leg.each) leg.each(t, p);
        if (t >= 1) { i++; t0 = 0; if (i >= legs.length) { done(); return; } }
        raf = global.requestAnimationFrame(frame);
      }
      raf = global.requestAnimationFrame(frame);
    }
    function burst(cx, cy, gold) {
      var fx = el('sgFx'); if (!fx || reduced) return;
      var colors = gold ? ['#ffd23f', '#ffe27a', '#ffffff', '#ffb52e', '#ffd23f', '#fff3c4'] : ['#916fff', '#35c7d6', '#ffd23f', '#ff6b9d', '#7dffb0', '#ffffff'], bits = [], rings = [], i, n;
      for (i = 0; i < (gold ? 54 : 36); i++) {
        n = document.createElementNS(NS, i % 3 ? 'rect' : 'circle');
        var a = Math.random() * Math.PI * 2, v = 70 + Math.random() * (gold ? 210 : 170);
        if (i % 3) { n.setAttribute('width', 6); n.setAttribute('height', 3.4); n.setAttribute('rx', 1); } else n.setAttribute('r', 2.8);
        n.setAttribute('fill', colors[i % colors.length]);
        fx.appendChild(n);
        bits.push({ n: n, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 110, r: Math.random() * 360, vr: (Math.random() - 0.5) * 900 });
      }
      /* rings that open out from where it went in */
      for (i = 0; i < (gold ? 3 : 2); i++) {
        n = document.createElementNS(NS, 'circle');
        n.setAttribute('cx', cx); n.setAttribute('cy', cy); n.setAttribute('fill', 'none'); n.setAttribute('stroke', gold ? '#ffe27a' : '#ffffff'); n.setAttribute('stroke-width', 3);
        fx.appendChild(n); rings.push(n);
      }
      var t0 = 0;
      function tick(now) {
        if (!alive()) return;
        if (!t0) t0 = now;
        var t = (now - t0) / 1000;
        bits.forEach(function (b) {
          b.n.setAttribute('transform', 'translate(' + (cx + b.vx * t).toFixed(1) + ' ' + (cy + b.vy * t + 230 * t * t).toFixed(1) + ') rotate(' + (b.r + b.vr * t).toFixed(0) + ')');
          b.n.setAttribute('opacity', Math.max(0, 1 - t / 1.3).toFixed(2));
        });
        rings.forEach(function (r, k) {
          var u = clamp((t - k * 0.12) / 0.7, 0, 1);
          r.setAttribute('r', (6 + easeOut(u) * (46 + k * 14)).toFixed(1)); r.setAttribute('opacity', (u > 0 ? 0.9 * (1 - u) : 0).toFixed(2));
        });
        if (t < 1.3) global.requestAnimationFrame(tick); else bits.concat(rings.map(function (r) { return { n: r }; })).forEach(function (b) { if (b.n.parentNode) b.n.parentNode.removeChild(b.n); });
      }
      global.requestAnimationFrame(tick);
    }
    function cheer(words, gold, miss) {
      var fx = el('sgFx'); if (!fx) return;
      var t = document.createElementNS(NS, 'text');
      t.setAttribute('class', 'sg-cheer' + (gold ? ' is-gold' : '') + (miss ? ' is-miss' : '') + (words.length > 16 ? ' is-long' : '')); t.setAttribute('x', 200); t.setAttribute('y', 226); t.setAttribute('text-anchor', 'middle');
      t.textContent = words;
      fx.appendChild(t);
    }
    /* after it goes in: the view eases back out to the whole picture */
    function settle(from) {
      if (reduced) { set.cam(1, 200, 150); return; }
      var t0 = 0;
      function step(now) {
        if (!alive()) return;
        if (!t0) t0 = now;
        var t = Math.min(1, (now - t0 - 260) / 620), e = t <= 0 ? 0 : easeOut(t);
        set.cam(mix(from.z, 1, e), mix(from.x, 200, e), mix(from.y, 150, e));
        if (t < 1) raf = global.requestAnimationFrame(step);
      }
      raf = global.requestAnimationFrame(step);
    }
    function score(kind, at, cam) {
      if (state === 'scored') return;
      state = 'scored';
      var perfect = kind === 0, words = INFO[sport].cheer[kind], nowHot = perfect ? hot + 1 : 0;
      root.classList.remove('is-flying'); root.classList.remove('is-sight'); root.classList.add('is-scored');
      if (keeper.stop == null) keeper.stop = keeperNow();
      paintSight();
      if (perfect) { root.classList.add('is-perfect'); var tg = el('sgTarget'); if (tg) tg.setAttribute('opacity', 0); }
      cheer(words + (nowHot > 1 ? '  ×' + nowHot : ''), perfect); burst(at.x, at.y, perfect);
      var c = el('sgCount'), plus = el('sgPlus'), hg = el('sgHot'), hn = el('sgHotN');
      if (c) { c.textContent = count + 1; c.setAttribute('class', 'sg-board-n is-up'); }
      if (plus) plus.setAttribute('class', 'sg-board-p is-up');
      if (hg) { hg.setAttribute('opacity', nowHot > 0 ? 1 : 0); if (nowHot > 0) hg.setAttribute('class', 'sg-hot is-up'); }
      if (hn) hn.textContent = nowHot;
      if (status) status.textContent = words + (nowHot > 1 ? ' That’s ' + nowHot + ' perfect in a row.' : '') + ' Here’s what could happen.';
      try { if (global.navigator.vibrate) global.navigator.vibrate(perfect ? [18, 40, 28] : 22); } catch (e) { /* no haptics */ }
      settle(cam || { z: 1, x: 200, y: 150 });
      later(function () { if (opts.onDone) opts.onDone({ sport: sport, made: true, kind: kind, perfect: perfect, cheer: words }); }, reduced ? 700 : 1600);
    }
    /* it did not go in: a kind word, no penalty, and the outcome is shown all the same */
    function missed(p, cam) {
      if (state === 'scored') return;
      state = 'scored';
      var words = INFO[sport].miss[p.miss] || 'So close!';
      root.classList.remove('is-flying'); root.classList.remove('is-sight'); root.classList.add('is-missed');
      if (keeper.stop == null) keeper.stop = keeperNow();
      paintSight();
      cheer(words, false, true);
      var hg = el('sgHot'); if (hg) hg.setAttribute('opacity', 0);
      if (status) status.textContent = words + ' Good try. Here’s what could happen.';
      settle(cam || { z: 1, x: 200, y: 150 });
      later(function () { if (opts.onDone) opts.onDone({ sport: sport, made: false, kind: 3, miss: p.miss, perfect: false, cheer: words }); }, reduced ? 700 : 1500);
    }
    function ended(p, cam) { if (p.kind === 3) { SFX.miss(); missed(p, cam); } else score(p.kind, p.at, cam); }
    /* send the ball: aim 0 = dead centre of the target (see NORM), power 0…1 */
    function shoot(aim, power) {
      if (state !== 'ready' || !alive()) return;
      state = 'flying';
      global.cancelAnimationFrame(raf);
      root.classList.add('is-flying'); root.classList.remove('is-nudge');
      set.aim(null);
      goBtn.disabled = true;
      Array.prototype.forEach.call(root.querySelectorAll('[data-sg-sport]'), function (b) { b.disabled = true; });
      ctx();
      root.classList.remove('is-sight');
      var arrive = null, p = plan(sport, clamp(aim, -3, 3), clamp(power, 0, 1), { x: ballAt.x, y: ballAt.y, s: 1 }, set, function (ms) { arrive = { x: keeperX(Date.now() + ms), ms: ms }; return arrive.x; });
      var legs = p.legs, last = legs[legs.length - 1];
      /* the goalie is where the plan said they would be when the ball gets there, and stays */
      if (arrive) { if (reduced) keeper.stop = arrive.x; else later(function () { keeper.stop = arrive.x; paintKeeper(); }, arrive.ms); }
      paintSight();
      var perfect = p.kind === 0, color = perfect ? '#ffd76a' : hot > 1 ? '#ff9a3d' : (skinOf(skin).trail || '#ffffff');
      var cam = { z: 1.3, x: p.at.x, y: p.at.y + 34 };
      var finish = function () { legs.forEach(function (l) { if (l.fx) l.fx(1); }); set.ball(last.at(1)); clearTrail(); };
      if (reduced) { finish(); if (p.kind !== 3) SFX.score(sport, perfect, perfect ? hot + 1 : 0); ended(p, null); return; }
      legs.forEach(function (leg, i) {
        leg.start = function () { if (i === 0) SFX.launch(sport); if (leg.sfx === 'score') SFX.score(sport, perfect, perfect ? hot + 1 : 0); else if (leg.sfx && SFX[leg.sfx]) SFX[leg.sfx](); if (i === 1) clearTrail(); };
      });
      /* while the ball is on its way the view follows it in, and it leaves a trail */
      legs[0].each = function (t, pos) { var e = easeOut(t); set.cam(mix(1, cam.z, e), mix(200, cam.x, e), mix(150, cam.y, e)); paintTrail(pos, color); };
      run(legs, function () { if (p.kind === 3) clearTrail(); ended(p, cam); });
      /* if the page was in the background and no frames ran, still finish, with the ball where it ends up */
      later(function () {
        if (state !== 'flying') return;
        global.cancelAnimationFrame(raf);
        finish(); if (p.kind !== 3) SFX.score(sport, perfect, perfect ? hot + 1 : 0); ended(p, null);
      }, 3600);
    }
    /* ── the swipe (a finger, a mouse drag, a pen) ── */
    function unit() { return W / (stage.clientWidth || W); }
    function reading(dx, dy, ms) {
      /* dx, dy in picture units (up is negative). The swipe is a line from where the ball starts: where that
         line crosses the target's height is where the ball lands. Its length (and a little, its speed) is the power. */
      var up = Math.max(1, -dy), land = base.x + dx / up * DEPTH[sport];
      var power = clamp(up / 150 + Math.min(0.2, up / Math.max(60, ms) * 0.3), 0.2, 1);
      return { aim: clamp((land - 200) / NORM[sport], -3, 3), power: power, land: land };
    }
    function preview(r) {
      /* dots from the ball toward where this swipe would send it; they stop halfway while the swipe is too short */
      var to = { x: clamp(r.land, 14, 386), y: sport === 'soccer' ? mix(150, 86, r.power) : SIGHT[sport].y }, reach = r.power < SOFT ? 0.5 : 1, pts = [];
      for (var i = 1; i <= 4; i++) { var t = i / 4.6 * reach; pts.push({ x: mix(base.x, to.x, t), y: mix(base.y - 26, to.y, t) - 4 * 30 * t * (1 - t) }); }
      set.aim(pts);
    }
    /* the aim mark, for a tap, a click, the button or the keyboard: the first press starts it, the second shoots */
    function startSight(auto) {
      sight = { t0: Date.now(), auto: auto, aim: (base.x - 200) / NORM[sport] };
      root.classList.add('is-sight'); root.classList.remove('is-nudge');
      if (bubble) bubble.textContent = (finePointer() ? 'Click again to ' : 'Tap again to ') + INFO[sport].verb + '!';
      var gl = root.querySelector('[data-sg="golabel"]'); if (gl) gl.textContent = INFO[sport].go;
      if (status) status.textContent = 'Aiming. Press again when the mark is on the ' + INFO[sport].target + '.';
      ctx(); SFX.pick(); paintSight();
    }
    function tap() {
      if (state !== 'ready') return;
      if (!sight) { startSight(true); return; }
      shoot(sightAim(), SIGHT[sport].power);
    }
    function home(ms) {
      /* a swipe that did not go up: the ball slides back and the hint shows again */
      var from = { x: ballAt.x, y: ballAt.y };
      if (reduced || !ms) { set.ball({ x: base.x, y: base.y, s: 1 }); return; }
      run([{ ms: ms, at: function (t) { var e = easeOut(t); return { x: mix(from.x, base.x, e), y: mix(from.y, base.y, e), s: 1 }; } }], function () {});
    }
    function down(id, x, y, t) {
      if (state !== 'ready') return false;
      global.cancelAnimationFrame(raf);
      drag = { id: id, x: x, y: y, t: t || Date.now(), moved: 0 };
      root.classList.add('is-drag'); root.classList.remove('is-nudge');
      ctx();
      return true;
    }
    function move(id, x, y) {
      if (!drag || id !== drag.id || state !== 'ready') return false;
      var k = unit(), dx = (x - drag.x) * k, dy = (y - drag.y) * k;
      drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
      if (sight && drag.moved >= 8) { sight = null; root.classList.remove('is-sight'); paintSight(); if (bubble) bubble.textContent = bubbleText(sport); var gl = root.querySelector('[data-sg="golabel"]'); if (gl) gl.textContent = 'Aim'; }
      /* the ball comes along with the finger a little, so the swipe is felt before it is let go */
      set.ball({ x: base.x + clamp(dx * 0.4, -46, 46), y: base.y + clamp(dy * 0.4, -52, 12), s: 1, spin: dx * 0.6 });
      if (dy < -10) preview(reading(dx, dy, 400)); else set.aim(null);
      return true;
    }
    function up(id, x, y, t, cancelled) {
      if (!drag || id !== drag.id) return;
      var k = unit(), dx = (x - drag.x) * k, dy = (y - drag.y) * k, ms = ((t || Date.now()) - drag.t) || 200, moved = drag.moved;
      drag = null;
      root.classList.remove('is-drag');
      if (state !== 'ready') return;
      if (!cancelled && dy < -14) { var r = reading(dx, dy, ms); shoot(r.aim, r.power); return; }
      if (!cancelled && moved < 8) { set.ball({ x: base.x, y: base.y, s: 1 }); tap(); return; }   /* a plain tap or click */
      set.aim(null); home(180);
    }
    if (global.PointerEvent) {
      stage.addEventListener('pointerdown', function (e) {
        if (e.button != null && e.button > 0) return;
        if (down(e.pointerId, e.clientX, e.clientY, e.timeStamp)) { try { stage.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ } }
      });
      stage.addEventListener('pointermove', function (e) { if (move(e.pointerId, e.clientX, e.clientY)) e.preventDefault(); });
      stage.addEventListener('pointerup', function (e) { up(e.pointerId, e.clientX, e.clientY, e.timeStamp, false); });
      stage.addEventListener('pointercancel', function (e) { up(e.pointerId, e.clientX, e.clientY, e.timeStamp, true); });
    } else {
      /* browsers from before pointer events: fingers and the mouse, each in their own way */
      var touchOf = function (e, id) { var l = e.changedTouches || []; for (var i = 0; i < l.length; i++) if (id == null || l[i].identifier === id) return l[i]; return null; };
      stage.addEventListener('touchstart', function (e) { var t = touchOf(e); if (t && down('t' + t.identifier, t.clientX, t.clientY, e.timeStamp)) e.preventDefault(); }, { passive: false });
      stage.addEventListener('touchmove', function (e) { var t = drag && touchOf(e, Number(String(drag.id).slice(1))); if (t && move(drag.id, t.clientX, t.clientY)) e.preventDefault(); }, { passive: false });
      stage.addEventListener('touchend', function (e) { var t = drag && touchOf(e, Number(String(drag.id).slice(1))); if (t) { up(drag.id, t.clientX, t.clientY, e.timeStamp, false); e.preventDefault(); } }, { passive: false });
      stage.addEventListener('touchcancel', function (e) { var t = drag && touchOf(e, Number(String(drag.id).slice(1))); if (t) up(drag.id, t.clientX, t.clientY, e.timeStamp, true); });
      stage.addEventListener('mousedown', function (e) { if (e.button === 0 && down('m', e.clientX, e.clientY, e.timeStamp)) e.preventDefault(); });
      document.addEventListener('mousemove', function (e) { if (alive()) move('m', e.clientX, e.clientY); });
      document.addEventListener('mouseup', function (e) { if (alive()) up('m', e.clientX, e.clientY, e.timeStamp, false); });
    }
    /* a two-finger swipe on a trackpad, or the mouse wheel, over the picture */
    stage.addEventListener('wheel', function (e) {
      if (state !== 'ready') return;
      e.preventDefault();
      var now = Date.now();
      if (now - wheel.t > 400) { wheel.n = 0; wheel.x = 0; wheel.y = 0; }
      wheel.t = now; wheel.n += Math.abs(e.deltaY) + Math.abs(e.deltaX); wheel.x += e.deltaX; wheel.y += Math.abs(e.deltaY);
      if (wheel.n < 50) return;
      /* a mouse wheel has no sideways part to aim with, so it works like a tap; a two-finger swipe aims like a finger */
      if (Math.abs(wheel.x) < 4) { wheel.n = 0; tap(); return; }
      var wr = reading(-wheel.x, -Math.max(30, wheel.y), 200);
      shoot(wr.aim, clamp(0.5 + wheel.n / 500, 0.5, 0.95));
    }, { passive: false });
    /* the keyboard, while the picture has the focus */
    stage.addEventListener('keydown', function (e) {
      if (state !== 'ready') return;
      var k = e.key;
      if (k === 'Enter' || k === ' ' || k === 'Spacebar' || k === 'ArrowUp') { e.preventDefault(); tap(); }
      else if (k === 'ArrowLeft' || k === 'ArrowRight') {
        /* the arrow keys take over the aim mark and move it a step at a time */
        e.preventDefault();
        var cur = sight ? sightAim() : (base.x - 200) / NORM[sport];
        if (!sight) startSight(false);
        sight.auto = false; sight.aim = clamp(cur + (k === 'ArrowLeft' ? -0.12 : 0.12), -1.7, 1.7);
        paintSight();
      }
    });
    /* nobody has taken the shot after a few seconds: point at the easy way */
    later(function () {
      if (state !== 'ready' || drag) return;
      root.classList.add('is-nudge');
      if (bubble && !sight) bubble.textContent = finePointer() ? 'Or click the ball!' : 'Or tap the ball!';
    }, 6000);
    function pick(sp) {
      if (state !== 'ready' || SPORTS.indexOf(sp) < 0 || sp === sport) return;
      sport = sp; root.setAttribute('data-sport', sp);
      var tmp = document.createElement('div'), old = stage.querySelector('svg');
      tmp.innerHTML = scene(sp, { count: count, hot: hot, skin: skin });
      stage.replaceChild(tmp.firstChild, old);
      sight = null; root.classList.remove('is-sight');
      layout();
      if (bubble) bubble.textContent = bubbleText(sp);
      Array.prototype.forEach.call(root.querySelectorAll('[data-sg-sport]'), function (b) {
        var on = b.getAttribute('data-sg-sport') === sp; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      root.querySelector('[data-sg="golabel"]').textContent = 'Aim';
      root.querySelector('[data-sg="goicon"]').innerHTML = icon(sp, skin);
      root.querySelector('[data-sg="lead"]').textContent = leadText(sp);
      root.querySelector('[data-sg="tip"]').textContent = INFO[sp].tip;
      SFX.pick();
      if (opts.onSport) opts.onSport(sp);
    }
    function sound(btn) {
      soundOn = !soundOn;
      try { global.localStorage.setItem('choiceLab.gameSound', soundOn ? 'on' : 'off'); } catch (e) { /* this visit only */ }
      btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); btn.innerHTML = soundIcon(soundOn);
      if (soundOn) SFX.pick();
    }
    root.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var b = e.target.closest('[data-sg-sport]');
      if (b) { pick(b.getAttribute('data-sg-sport')); return; }
      b = e.target.closest('[data-sg="sound"]');
      if (b) { sound(b); return; }
      /* the button, for anyone who would rather not swipe: one press to aim, one to shoot */
      if (e.target.closest('[data-sg="go"]')) tap();
    });
    /* this shot starts straight ahead one time in five, otherwise a little to the left or the right */
    base.x = START.x + (opts.offset != null ? opts.offset : Math.random() < 0.2 ? 0 : (Math.random() < 0.5 ? -1 : 1) * Math.round(30 + Math.random() * 46));
    layout();
    idle = global.requestAnimationFrame(tick);
    return { destroy: function () { dead = true; drag = null; global.cancelAnimationFrame(raf); global.cancelAnimationFrame(idle); timers.forEach(clearTimeout); } };
  }

  global.CRGame = { sports: SPORTS, info: INFO, skins: SKINS, skinFor: skinFor, html: html, mount: mount, reward: reward, stats: stats, icon: icon };
})(window);
