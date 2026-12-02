/* ChoiceLabs — the quick sports action on step 3 ("What could happen").
   Before the outcome of a choice is shown, the student takes one shot, kick or throw.
   Every try scores: the game is the reveal, not a test, and it never depends on which
   choice was picked. Stopping the moving dot near the middle only changes the cheer.
   CRGame.html(opts)   the game's markup            CRGame.mount(el, opts)  makes it playable
   CRGame.reward(o)    the small reward strip shown above the outcome afterwards
   Turn the game off with sportsGame: false in js/config.js. */
(function (global) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var SPORTS = ['basketball', 'soccer', 'football'];
  var INFO = {
    basketball: { name: 'Basketball', go: 'Shoot!', lead: 'Take your shot', alt: 'A basketball on a court, and a hoop to shoot at', cheer: ['Swish!', 'Off the glass and in!'] },
    soccer: { name: 'Soccer', go: 'Kick!', lead: 'Take your kick', alt: 'A soccer ball on the grass, and a goal to kick at', cheer: ['Top corner!', 'Goal!'] },
    football: { name: 'Football', go: 'Throw!', lead: 'Make your throw', alt: 'A football on the field, and a ring to throw it through', cheer: ['Perfect spiral!', 'Right through!'] }
  };
  var W = 400, H = 230;
  /* where the ball starts, where the floor is, and the ball's size, for each sport */
  var GEO = {
    basketball: { x: 64, y: 168, floor: 205, r: 17 },
    soccer: { x: 60, y: 187, floor: 203, r: 13 },
    football: { x: 60, y: 170, floor: 206, r: 14 }
  };
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ───────── drawings ───────── */
  function ballArt(sport) {
    if (sport === 'basketball') {
      return '<circle r="17" fill="url(#sgOrange)"/><path d="M-17 0H17M0-17V17M-12.2-11.8Q-3 0-12.2 11.8M12.2-11.8Q3 0 12.2 11.8" fill="none" stroke="#7a2e0c" stroke-width="1.5" stroke-linecap="round"/>' +
        '<ellipse cx="-6" cy="-8" rx="5" ry="3" fill="#fff" opacity=".28" transform="rotate(-35 -6 -8)"/>';
    }
    if (sport === 'soccer') {
      var patches = '';
      for (var i = 0; i < 5; i++) patches += '<g transform="rotate(' + (i * 72) + ')"><path d="M0-13L4-9.2 0-6.6-4-9.2Z" fill="#1c2242"/><path d="M0-6.6V-5.4" stroke="#1c2242" stroke-width="1.2"/></g>';
      return '<circle r="13" fill="url(#sgWhite)"/><path d="M0-5.4L5.1-1.7 3.2 4.4H-3.2L-5.1-1.7Z" fill="#1c2242"/>' + patches + '<circle r="13" fill="none" stroke="#c7cde8" stroke-width=".8"/>';
    }
    return '<path d="M-17 0C-11-10 11-10 17 0C11 10-11 10-17 0Z" fill="url(#sgBrown)"/>' +
      '<path d="M-11.5-5.2Q-10 0-11.5 5.2M11.5-5.2Q10 0 11.5 5.2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>' +
      '<path d="M-6-2.2H6M-4.2-4.4V0M-1.4-4.6V.2M1.4-4.6V.2M4.2-4.4V0" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>';
  }
  function icon(sport) {
    return '<svg class="sg-ico" viewBox="-20 -20 40 40" width="22" height="22" aria-hidden="true" focusable="false">' +
      '<defs><radialGradient id="sgI' + sport + '" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="' + (sport === 'basketball' ? '#ffb163' : sport === 'soccer' ? '#ffffff' : '#c98a55') + '"/><stop offset="1" stop-color="' + (sport === 'basketball' ? '#e8601c' : sport === 'soccer' ? '#d5daf0' : '#8a4f25') + '"/></radialGradient></defs>' +
      ballArt(sport).replace(/url\(#sg(Orange|White|Brown)\)/g, 'url(#sgI' + sport + ')') + '</svg>';
  }
  function crowd(y, tint) {
    var out = '', seed = 7;
    for (var i = 0; i < 46; i++) {
      seed = (seed * 9301 + 49297) % 233280;
      var j = seed / 233280;
      out += '<circle cx="' + (4 + i * 8.8).toFixed(1) + '" cy="' + (y + (i % 3) * 5 + j * 3).toFixed(1) + '" r="' + (3.6 + j * 1.6).toFixed(1) + '" fill="' + tint + '" opacity="' + (0.1 + j * 0.12).toFixed(2) + '"/>';
    }
    return '<g aria-hidden="true">' + out + '</g>';
  }
  function defs() {
    return '<defs>' +
      '<linearGradient id="sgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232a66"/><stop offset=".7" stop-color="#141a45"/><stop offset="1" stop-color="#0d1233"/></linearGradient>' +
      '<radialGradient id="sgSpot" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#a99bff" stop-opacity=".5"/><stop offset=".6" stop-color="#8f7bff" stop-opacity=".12"/><stop offset="1" stop-color="#8f7bff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="sgOrange" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffb163"/><stop offset="1" stop-color="#e8601c"/></radialGradient>' +
      '<radialGradient id="sgWhite" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5daf0"/></radialGradient>' +
      '<radialGradient id="sgBrown" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#c98a55"/><stop offset="1" stop-color="#8a4f25"/></radialGradient>' +
      '<linearGradient id="sgWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a561"/><stop offset="1" stop-color="#b9763a"/></linearGradient>' +
      '<linearGradient id="sgGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fbf6c"/><stop offset="1" stop-color="#1f8f4c"/></linearGradient>' +
      '<linearGradient id="sgTurf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9d5d"/><stop offset="1" stop-color="#17703f"/></linearGradient>' +
      '<linearGradient id="sgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb52e"/></linearGradient>' +
    '</defs>';
  }
  function ballGroup(sport) {
    var g = GEO[sport];
    return '<ellipse id="sgShadow" cx="' + g.x + '" cy="' + g.floor + '" rx="' + (g.r * 0.95) + '" ry="4.2" fill="#000" opacity=".3"/>' +
      '<g id="sgTrail" aria-hidden="true"></g>' +
      '<circle class="sg-pulse" cx="' + g.x + '" cy="' + g.y + '" r="' + (g.r + 5) + '" fill="none" stroke="#fff" stroke-width="2"/>' +
      '<g id="sgBall" transform="translate(' + g.x + ' ' + g.y + ')"><g class="sg-bob">' + ballArt(sport) + '</g></g>';
  }
  function scene(sport) {
    var back, front, spotX;
    if (sport === 'basketball') {
      spotX = 304;
      back = crowd(150, '#cfd3ff') +
        '<path d="M0 184H400V230H0Z" fill="url(#sgWood)"/><path d="M0 184H400" stroke="#ffe2b0" stroke-width="2" opacity=".7"/>' +
        '<path d="M0 198H400M0 214H400" stroke="#8d5524" stroke-width="1" opacity=".35"/>' +
        '<path d="M210 230Q250 188 400 190" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>' +
        '<rect x="357" y="60" width="7" height="126" rx="3" fill="#aab2d5"/><rect x="337" y="72" width="24" height="5" rx="2" fill="#aab2d5"/>' +
        '<rect x="330" y="44" width="9" height="66" rx="3" fill="#f5f6ff" stroke="#c4caec" stroke-width="1"/><rect x="331.6" y="78" width="5.8" height="22" fill="none" stroke="#ff7a3d" stroke-width="1.2"/>' +
        '<path d="M280 104A24 6 0 0 1 328 104" fill="none" stroke="#d9521c" stroke-width="4" stroke-linecap="round"/><path d="M328 104H331" stroke="#d9521c" stroke-width="4"/>';
      front = '<g id="sgNet"><path d="M281 105L291 140M291 108L296.5 141M304 110V142M317 108L311.5 141M327 105L317 140M284.5 117Q304 123 323.5 117M288 129Q304 134 320 129M291 140Q304 144 317 140" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/></g>' +
        '<path d="M280 104A24 6 0 0 0 328 104" fill="none" stroke="#ff6b2c" stroke-width="4" stroke-linecap="round"/>';
    } else if (sport === 'soccer') {
      spotX = 338;
      var stripes = '', net = '';
      for (var i = 0; i < 5; i++) stripes += '<path d="M' + (i * 80 + 20) + ' 178H' + (i * 80 + 60) + 'L' + (i * 80 + 70) + ' 230H' + (i * 80 + 10) + 'Z" fill="#fff" opacity=".07"/>';
      for (var x = 303; x < 384; x += 11) net += 'M' + x + ' 80V186';
      for (var y = 92; y < 186; y += 12) net += 'M294 ' + y + 'H382';
      back = crowd(146, '#cfd3ff') + '<path d="M0 178H400V230H0Z" fill="url(#sgGrass)"/>' + stripes +
        '<path d="M0 178H400" stroke="#d7ffe4" stroke-width="2" opacity=".65"/>' +
        '<g id="sgNet"><rect x="292" y="78" width="92" height="108" fill="#0b1030" opacity=".28"/><path d="' + net + '" fill="none" stroke="#fff" stroke-width="1" opacity=".42"/></g>';
      front = '<path d="M292 188V78H384V188" fill="none" stroke="#fff" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M292 188V78H384V188" fill="none" stroke="#c4caec" stroke-width="1" stroke-linejoin="round" opacity=".7"/>';
    } else {
      spotX = 318;
      var yards = '';
      for (var k = 0; k < 6; k++) yards += '<path d="M' + (30 + k * 68) + ' 182L' + (10 + k * 76) + ' 230" stroke="#fff" stroke-width="2" opacity=".22"/>';
      back = crowd(148, '#cfd3ff') + '<path d="M0 182H400V230H0Z" fill="url(#sgTurf)"/>' + yards + '<path d="M0 182H400" stroke="#d7ffe4" stroke-width="2" opacity=".6"/>' +
        '<g id="sgRingBack"><path d="M318 0V63" stroke="#cfd3ff" stroke-width="2"/><path d="M318 63A16 35 0 0 1 318 133" fill="none" stroke="#e59a16" stroke-width="7" stroke-linecap="round"/></g>';
      front = '<g id="sgRingFront"><path d="M318 63A16 35 0 0 0 318 133" fill="none" stroke="url(#sgGold)" stroke-width="7" stroke-linecap="round"/><path d="M304.5 80L307 84M302.3 98H306M304.5 116L307 112" stroke="#d9521c" stroke-width="3" stroke-linecap="round"/></g>';
    }
    return '<svg class="sg-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(INFO[sport].alt) + '">' + defs() +
      '<rect width="' + W + '" height="' + H + '" fill="url(#sgSky)"/>' +
      '<ellipse cx="' + spotX + '" cy="0" rx="190" ry="170" fill="url(#sgSpot)"/><ellipse cx="70" cy="0" rx="120" ry="150" fill="url(#sgSpot)" opacity=".5"/>' +
      /* arena lights: two lamps and the beams they throw on the ball and on the target */
      '<g aria-hidden="true"><path d="M46 0L-24 200H170L98 0Z" fill="#fff" opacity=".04"/><path d="M' + (spotX - 26) + ' 0L' + (spotX - 104) + ' 200H' + (spotX + 78) + 'L' + (spotX + 26) + ' 0Z" fill="#fff" opacity=".05"/>' +
        '<rect x="44" y="-2" width="56" height="7" rx="3.5" fill="#f1eeff" opacity=".9"/><rect x="' + (spotX - 28) + '" y="-2" width="56" height="7" rx="3.5" fill="#f1eeff" opacity=".9"/>' +
        '<ellipse cx="72" cy="6" rx="46" ry="9" fill="#cfc6ff" opacity=".28"/><ellipse cx="' + spotX + '" cy="6" rx="46" ry="9" fill="#cfc6ff" opacity=".28"/></g>' +
      back + ballGroup(sport) + front + '<g id="sgFx" aria-hidden="true"></g></svg>';
  }

  /* ───────── markup ───────── */
  function html(o) {
    o = o || {};
    var sp = SPORTS.indexOf(o.sport) >= 0 ? o.sport : 'basketball', I = INFO[sp];
    return '<section class="sg" id="sportsGame" data-sport="' + sp + '" aria-label="A quick game before you see what could happen">' +
      '<div class="sg-top"><p class="sg-lead"><strong data-sg="lead">' + I.lead + '</strong> to see what could happen.</p>' +
        '<div class="sg-sports" role="group" aria-label="Choose your sport">' + SPORTS.map(function (k) {
          return '<button type="button" class="sg-sport' + (k === sp ? ' is-on' : '') + '" data-sg-sport="' + k + '" aria-pressed="' + (k === sp) + '" aria-label="' + INFO[k].name + '" title="' + INFO[k].name + '">' + icon(k) + '</button>';
        }).join('') + '</div></div>' +
      '<div class="sg-stage" data-sg="stage">' + scene(sp) + (o.avatar ? '<span class="sg-you" aria-hidden="true">' + o.avatar + '</span>' : '') + '<span class="sg-tap" aria-hidden="true">Tap!</span></div>' +
      '<div class="sg-meter" aria-hidden="true"><i></i><b class="sg-dot"></b></div>' +
      '<p class="sg-hint">Every try scores. Stop the dot in the middle for a perfect one.</p>' +
      '<div class="sg-actions"><button type="button" class="btn primary big sg-go" data-sg="go"><span data-sg="goicon">' + icon(sp) + '</span><span data-sg="golabel">' + I.go + '</span></button></div>' +
      '<p class="sg-status" role="status" aria-live="polite"></p>' +
    '</section>';
  }
  /* the strip above the outcome: what they just did, five dots toward a trophy, and a day streak */
  function reward(o) {
    o = o || {};
    var shots = o.shots || 0, pips = shots % 5, full = shots > 0 && pips === 0, lit = full ? 5 : pips, trophies = Math.floor(shots / 5), dots = '';
    if (o.sample) lit = 3;
    for (var i = 0; i < 5; i++) dots += '<i class="' + (i < lit ? 'is-on' : '') + (i === lit - 1 && o.fresh ? ' is-new' : '') + '"></i>';
    var trophy = '<svg class="sg-trophy" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 3h10v4a5 5 0 0 1-10 0V3Zm-4 2h4v2a3 3 0 0 1-3 3H3V5Zm14 0h4v5h-1a3 3 0 0 1-3-3V5Zm-7 8h4v4h3v3H7v-3h3v-4Z" fill="currentColor"/></svg>';
    var flame = '<svg class="sg-flame" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 2c1 4 5 5.500 5 10.500A5 5 0 0 1 7 13c0-1.800.8-3 1.800-4 .3 1.500 1 2.200 1.700 2.500C10 8.500 10.500 5 12 2Z" fill="currentColor"/></svg>';
    var title = o.sample ? '<strong>' + esc(o.cheer) + '</strong> Students collect one for every scenario.'
      : '<strong>' + esc(o.cheer) + '</strong> That’s <b>' + shots + '</b> made so far.';
    var sub = o.sample ? 'Five make a trophy, and practicing on back-to-back days builds a streak.'
      : (full ? 'Trophy earned!' : (5 - pips) + ' more for ' + (trophies ? 'your next' : 'a') + ' trophy') +
        (trophies ? '<span class="sg-chip">' + trophy + ' × ' + trophies + '</span>' : '') +
        (o.streak > 1 ? '<span class="sg-chip hot">' + flame + o.streak + '-day streak</span>' : '');
    return '<section class="sg-reward' + (o.fresh ? ' is-fresh' : '') + '" aria-label="Your reward">' +
      '<span class="sg-reward-ball" aria-hidden="true">' + icon(SPORTS.indexOf(o.sport) >= 0 ? o.sport : 'basketball') + '</span>' +
      '<div class="sg-reward-main"><p class="sg-reward-title">' + title + '</p>' +
        '<p class="sg-reward-sub"><span class="sg-pips" role="img" aria-label="' + lit + ' of 5 toward a trophy">' + dots + '</span><span>' + sub + '</span></p></div></section>';
  }

  /* ───────── play ───────── */
  function bez(p0, c, p1, t) {
    var u = 1 - t;
    return { x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x, y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
      a: Math.atan2(2 * u * (c.y - p0.y) + 2 * t * (p1.y - c.y), 2 * u * (c.x - p0.x) + 2 * t * (p1.x - c.x)) * 180 / Math.PI };
  }
  function line(p0, p1, t) { return { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t, a: Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI }; }
  function easeIn(t) { return t * t; }
  function easeOut(t) { return 1 - (1 - t) * (1 - t); }
  /* the flight for each sport: a list of legs, each { ms, at(t) → {x, y, a}, fx(t) } */
  function flight(sport, perfect, set) {
    var g = GEO[sport], s = { x: g.x, y: g.y };
    if (sport === 'basketball') {
      var rim = { x: 304, y: 98 }, drop = { x: 304, y: 150 }, rest = { x: 300, y: 188 };
      var netFx = function (t) { set.net(1 + Math.sin(t * Math.PI) * 0.05, 1 + Math.sin(t * Math.PI) * 0.24); };
      var legs = perfect
        ? [{ ms: 860, at: function (t) { var p = bez(s, { x: 172, y: -52 }, rim, t); p.spin = -t * 620; return p; } }]
        : [{ ms: 800, at: function (t) { var p = bez(s, { x: 180, y: -62 }, { x: 313, y: 76 }, t); p.spin = -t * 620; return p; } },
          { ms: 190, at: function (t) { var p = bez({ x: 313, y: 76 }, { x: 300, y: 78 }, rim, easeIn(t)); p.spin = -620 + t * 120; return p; }, fx: function (t) { set.shake(Math.sin(t * Math.PI * 3) * (1 - t) * 1.6); } }];
      legs.push({ ms: 250, at: function (t) { var p = line(rim, drop, easeIn(t)); p.spin = -500 - t * 60; return p; }, fx: netFx });
      legs.push({ ms: 230, at: function (t) { var p = line(drop, rest, easeIn(t)); p.spin = -560; p.fade = 1 - t * 0.15; return p; }, fx: function () { set.net(1, 1); set.shake(0); } });
      return legs;
    }
    if (sport === 'soccer') {
      var hit = perfect ? { x: 366, y: 98 } : { x: 344, y: 150 }, land = perfect ? { x: 362, y: 174 } : { x: 350, y: 176 };
      return [
        { ms: perfect ? 780 : 700, at: function (t) { var p = bez(s, perfect ? { x: 196, y: 18 } : { x: 210, y: 96 }, hit, t); p.spin = t * 900; p.scale = 1 - t * 0.2; return p; } },
        { ms: 330, at: function (t) { var p = line(hit, land, easeIn(t)); p.spin = 900 + t * 120; p.scale = 0.8; return p; }, fx: function (t) { set.net(1 + Math.sin(t * Math.PI) * 0.045, 1 + Math.sin(t * Math.PI) * 0.02, 292, 132); } },
        { ms: 120, at: function () { return { x: land.x, y: land.y, spin: 1020, scale: 0.8 }; }, fx: function () { set.net(1, 1, 292, 132); } }
      ];
    }
    var mid = perfect ? { x: 318, y: 98 } : { x: 318, y: 117 }, out = perfect ? { x: 392, y: 122 } : { x: 390, y: 150 };
    var ctl = perfect ? { x: 178, y: 6 } : { x: 186, y: 34 };
    return [
      { ms: perfect ? 720 : 760, at: function (t) { var p = bez(s, ctl, mid, t); p.tilt = p.a + (perfect ? 0 : Math.sin(t * 22) * 9); return p; } },
      { ms: 300, at: function (t) { var p = line(mid, out, t); p.tilt = p.a + (perfect ? 0 : Math.sin(t * 9) * 7); p.fade = 1 - easeIn(t); return p; },
        fx: function (t) { set.swing(Math.sin(t * Math.PI * 2) * (perfect ? 4 : 11) * (1 - t * 0.5)); } },
      { ms: 260, at: function () { return { x: out.x, y: out.y, fade: 0 }; }, fx: function (t) { set.swing(Math.sin((1 + t) * Math.PI * 2) * (perfect ? 2 : 5) * (1 - t)); } }
    ];
  }

  function mount(root, opts) {
    opts = opts || {};
    var sport = root.getAttribute('data-sport'), state = 'ready', raf = 0, timers = [], dead = false;
    if (SPORTS.indexOf(sport) < 0) sport = 'basketball';
    var stage = root.querySelector('[data-sg="stage"]'), goBtn = root.querySelector('[data-sg="go"]');
    var status = root.querySelector('.sg-status'), dot = root.querySelector('.sg-dot'), meter = root.querySelector('.sg-meter');
    var reduced = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function alive() { return !dead && document.body.contains(root); }
    function later(fn, ms) { timers.push(setTimeout(function () { if (alive()) fn(); }, ms)); }
    function el(id) { return root.querySelector('#' + id); }
    var set = {
      ball: function (p) {
        var b = el('sgBall'), sh = el('sgShadow'), g = GEO[sport];
        if (!b) return;
        var rot = p.tilt != null ? p.tilt : (p.spin || 0), sc = p.scale == null ? 1 : p.scale;
        b.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + rot.toFixed(1) + ') scale(' + sc.toFixed(3) + ')');
        b.setAttribute('opacity', p.fade == null ? 1 : Math.max(0, p.fade).toFixed(2));
        if (sh) {
          var h = Math.max(0, Math.min(1, (g.floor - p.y) / g.floor));
          sh.setAttribute('cx', p.x.toFixed(1));
          sh.setAttribute('rx', (g.r * (0.95 - h * 0.6)).toFixed(1));
          sh.setAttribute('opacity', (0.3 * (1 - h * 0.8) * (p.fade == null ? 1 : Math.max(0, p.fade))).toFixed(2));
        }
      },
      net: function (sx, sy, ox, oy) {
        var n = el('sgNet'); if (!n) return;
        ox = ox == null ? 304 : ox; oy = oy == null ? 104 : oy;
        n.setAttribute('transform', 'translate(' + ox + ' ' + oy + ') scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(' + (-ox) + ' ' + (-oy) + ')');
      },
      shake: function (dx) { var n = el('sgNet'); if (n && dx) n.setAttribute('transform', 'translate(' + dx.toFixed(2) + ' 0)'); },
      swing: function (deg) {
        ['sgRingBack', 'sgRingFront'].forEach(function (id) { var r = el(id); if (r) r.setAttribute('transform', 'rotate(' + deg.toFixed(2) + ' 318 0)'); });
      }
    };
    var trail = [];
    function paintTrail(p) {
      var t = el('sgTrail'); if (!t) return;
      trail.unshift({ x: p.x, y: p.y });
      if (trail.length > 7) trail.pop();
      var out = '';
      for (var i = 1; i < trail.length; i++) out += '<circle cx="' + trail[i].x.toFixed(1) + '" cy="' + trail[i].y.toFixed(1) + '" r="' + (GEO[sport].r * (0.55 - i * 0.06)).toFixed(1) + '" fill="#fff" opacity="' + (0.2 - i * 0.027).toFixed(3) + '"/>';
      t.innerHTML = out;
    }
    function run(legs, done) {
      var i = 0, t0 = 0;
      function frame(now) {
        if (!alive()) return;
        if (!t0) t0 = now;
        var leg = legs[i], t = Math.min(1, (now - t0) / leg.ms), p = leg.at(t);
        set.ball(p); if (leg.fx) leg.fx(t);
        if (i === 0) paintTrail(p); else if (trail.length) { trail = []; var tr = el('sgTrail'); if (tr) tr.innerHTML = ''; }
        if (t >= 1) { i++; t0 = 0; if (i >= legs.length) { done(); return; } }
        raf = global.requestAnimationFrame(frame);
      }
      raf = global.requestAnimationFrame(frame);
    }
    function confetti(cx, cy) {
      var fx = el('sgFx'); if (!fx || reduced) return;
      var colors = ['#916fff', '#35c7d6', '#ffd23f', '#ff6b9d', '#7dffb0', '#ffffff'], bits = [];
      for (var i = 0; i < 34; i++) {
        var n = document.createElementNS(NS, i % 3 ? 'rect' : 'circle'), a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 150;
        if (i % 3) { n.setAttribute('width', 5); n.setAttribute('height', 3); n.setAttribute('rx', 1); } else n.setAttribute('r', 2.4);
        n.setAttribute('fill', colors[i % colors.length]);
        fx.appendChild(n);
        bits.push({ n: n, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: Math.random() * 360, vr: (Math.random() - 0.5) * 900 });
      }
      var t0 = 0;
      (function tick(now) {
        if (!alive()) return;
        if (!t0) t0 = now;
        var t = (now - t0) / 1000;
        bits.forEach(function (b) {
          b.n.setAttribute('transform', 'translate(' + (cx + b.vx * t).toFixed(1) + ' ' + (cy + b.vy * t + 210 * t * t).toFixed(1) + ') rotate(' + (b.r + b.vr * t).toFixed(0) + ')');
          b.n.setAttribute('opacity', Math.max(0, 1 - t / 1.15).toFixed(2));
        });
        if (t < 1.15) global.requestAnimationFrame(tick); else bits.forEach(function (b) { if (b.n.parentNode) b.n.parentNode.removeChild(b.n); });
      })(global.performance ? global.performance.now() : 0);
    }
    function cheer(words) {
      var fx = el('sgFx'); if (!fx) return;
      var t = document.createElementNS(NS, 'text');
      t.setAttribute('class', 'sg-cheer'); t.setAttribute('x', 200); t.setAttribute('y', 58); t.setAttribute('text-anchor', 'middle');
      t.textContent = words;
      fx.appendChild(t);
    }
    function accuracy() {
      if (reduced || !dot || !meter) return 1;
      var m = meter.getBoundingClientRect(), d = dot.getBoundingClientRect();
      if (!m.width) return 1;
      return 1 - Math.min(1, Math.abs((d.left + d.width / 2 - m.left) / m.width - 0.5) * 2);
    }
    function score(perfect) {
      if (state === 'scored') return;
      state = 'scored';
      root.classList.remove('is-flying'); root.classList.add('is-scored');
      var words = INFO[sport].cheer[perfect ? 0 : 1], at = sport === 'basketball' ? { x: 304, y: 108 } : sport === 'soccer' ? { x: 338, y: 120 } : { x: 318, y: 98 };
      cheer(words); confetti(at.x, at.y);
      if (status) status.textContent = words + ' Here’s what could happen.';
      later(function () { if (opts.onDone) opts.onDone({ sport: sport, perfect: perfect, cheer: words }); }, reduced ? 650 : 1250);
    }
    function shoot() {
      if (state !== 'ready' || !alive()) return;
      var perfect = accuracy() >= 0.68;
      state = 'flying';
      root.classList.add('is-flying');
      if (dot) dot.style.animationPlayState = 'paused';
      goBtn.disabled = true;
      Array.prototype.forEach.call(root.querySelectorAll('[data-sg-sport]'), function (b) { b.disabled = true; });
      if (reduced) {
        var legs = flight(sport, true, set), last = legs[legs.length - 1];
        legs.forEach(function (l) { if (l.fx) l.fx(1); });
        set.ball(last.at(1));
        score(true);
        return;
      }
      var path = flight(sport, perfect, set);
      run(path, function () { score(perfect); });
      /* if the page was in the background and no frames ran, still finish, with the ball where it ends up */
      later(function () {
        if (state !== 'flying') return;
        global.cancelAnimationFrame(raf);
        path.forEach(function (l) { if (l.fx) l.fx(1); });
        set.ball(path[path.length - 1].at(1));
        var tr = el('sgTrail'); if (tr) tr.innerHTML = '';
        score(perfect);
      }, 3200);
    }
    function pick(sp) {
      if (state !== 'ready' || SPORTS.indexOf(sp) < 0 || sp === sport) return;
      sport = sp; root.setAttribute('data-sport', sp);
      var tmp = document.createElement('div'), old = stage.querySelector('svg');
      tmp.innerHTML = scene(sp);
      stage.replaceChild(tmp.firstChild, old);
      Array.prototype.forEach.call(root.querySelectorAll('[data-sg-sport]'), function (b) {
        var on = b.getAttribute('data-sg-sport') === sp; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      root.querySelector('[data-sg="golabel"]').textContent = INFO[sp].go;
      root.querySelector('[data-sg="goicon"]').innerHTML = icon(sp);
      root.querySelector('[data-sg="lead"]').textContent = INFO[sp].lead;
      if (opts.onSport) opts.onSport(sp);
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-sg-sport]') : null;
      if (b) { pick(b.getAttribute('data-sg-sport')); return; }
      if (e.target.closest && (e.target.closest('[data-sg="go"]') || e.target.closest('[data-sg="stage"]'))) shoot();
    });
    return { destroy: function () { dead = true; global.cancelAnimationFrame(raf); timers.forEach(clearTimeout); } };
  }

  global.CRGame = { sports: SPORTS, info: INFO, html: html, mount: mount, reward: reward, icon: icon };
})(window);
