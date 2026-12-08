/* ChoiceLabs — QR codes for class codes, drawn as SVG. No other files needed.
   CRQR.svg(text, { label }) returns an <svg> of a QR code (byte mode, error correction level M,
   versions 1–10: up to 213 characters). Follows the QR Code standard (ISO/IEC 18004). */
(function () {
  'use strict';
  /* level M: codewords in a version, error-correction blocks, and error-correction codewords per block */
  var TOTAL = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
  var BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  var ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

  function utf8(s) {
    var out = [], b = unescape(encodeURIComponent(s));
    for (var i = 0; i < b.length; i++) out.push(b.charCodeAt(i));
    return out;
  }
  /* Reed–Solomon over GF(256) with the QR polynomial 0x11D */
  function mul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; }
    return z & 0xFF;
  }
  function divisor(deg) {
    var r = [], root = 1, i, j;
    for (i = 0; i < deg - 1; i++) r.push(0);
    r.push(1);
    for (i = 0; i < deg; i++) {
      for (j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      root = mul(root, 2);
    }
    return r;
  }
  function remainder(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ r.shift(); r.push(0);
      div.forEach(function (c, i) { r[i] ^= mul(c, f); });
    });
    return r;
  }

  function encode(text) {
    var bytes = utf8(text), ver, cap = 0, i;
    for (ver = 1; ver <= 10; ver++) {
      cap = TOTAL[ver] - BLOCKS[ver] * ECC[ver];
      if (4 + (ver < 10 ? 8 : 16) + bytes.length * 8 <= cap * 8) break;
    }
    if (ver > 10) throw new Error('Too long for a QR code here');
    /* the data: byte mode, the length, the bytes, a terminator, then padding */
    var bits = [];
    function put(v, n) { for (var k = n - 1; k >= 0; k--) bits.push((v >>> k) & 1); }
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16);
    bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    var data = [];
    for (i = 0; i < bits.length; i += 8) { var v = 0; for (var k = 0; k < 8; k++) v = (v << 1) | bits[i + k]; data.push(v); }
    for (i = 0; data.length < cap; i++) data.push(i % 2 ? 0x11 : 0xEC);
    /* split into blocks, add error correction to each, then interleave */
    var nb = BLOCKS[ver], el = ECC[ver], raw = TOTAL[ver], nShort = nb - raw % nb, shortLen = Math.floor(raw / nb), div = divisor(el), blocks = [], at = 0;
    for (i = 0; i < nb; i++) {
      var dat = data.slice(at, at + shortLen - el + (i < nShort ? 0 : 1));
      at += dat.length;
      var ec = remainder(dat, div);
      if (i < nShort) dat.push(0);
      blocks.push(dat.concat(ec));
    }
    var words = [];
    for (i = 0; i < blocks[0].length; i++) blocks.forEach(function (b, j) { if (i !== shortLen - el || j >= nShort) words.push(b[i]); });
    return { ver: ver, words: words };
  }

  function matrix(text) {
    var e = encode(text), ver = e.ver, size = ver * 4 + 17, m = [], fn = [], x, y, i;
    for (y = 0; y < size; y++) { m.push([]); fn.push([]); for (x = 0; x < size; x++) { m[y].push(false); fn[y].push(false); } }
    function set(x, y, dark) { m[y][x] = !!dark; fn[y][x] = true; }
    /* timing lines, finder patterns, alignment patterns */
    for (i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var d = Math.max(Math.abs(dx), Math.abs(dy)), xx = c[0] + dx, yy = c[1] + dy;
        if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4);
      }
    });
    var al = ALIGN[ver], last = al.length - 1;
    al.forEach(function (a, ai) {
      al.forEach(function (b, bi) {
        if ((ai === 0 && bi === 0) || (ai === 0 && bi === last) || (ai === last && bi === 0)) return;
        for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(a + dx, b + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      });
    });
    function formatBits(mask) {
      var d = (0 << 3) | mask, r = d; /* level M is 00 */
      for (var k = 0; k < 10; k++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412, g = function (n) { return (b >>> n) & 1; };
      for (k = 0; k <= 5; k++) set(8, k, g(k));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (k = 9; k < 15; k++) set(14 - k, 8, g(k));
      for (k = 0; k < 8; k++) set(size - 1 - k, 8, g(k));
      for (k = 8; k < 15; k++) set(8, size - 15 + k, g(k));
      set(8, size - 8, 1);
    }
    formatBits(0);
    if (ver >= 7) {
      var r = ver;
      for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (ver << 12) | r;
      for (i = 0; i < 18; i++) { var bit = (vb >>> i) & 1, a = size - 11 + i % 3, b = Math.floor(i / 3); set(a, b, bit); set(b, a, bit); }
    }
    /* the codewords, two columns at a time, zigzagging up and down from the bottom right */
    var words = e.words, n = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var j = 0; j < 2; j++) {
          x = right - j;
          y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert;
          if (!fn[y][x] && n < words.length * 8) { m[y][x] = ((words[n >>> 3] >>> (7 - (n & 7))) & 1) === 1; n++; }
        }
      }
    }
    /* try each mask and keep the one that is easiest to scan */
    var MASKS = [
      function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; },
      function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }
    ];
    function apply(k) { for (var yy = 0; yy < size; yy++) for (var xx = 0; xx < size; xx++) if (!fn[yy][xx] && MASKS[k](xx, yy)) m[yy][xx] = !m[yy][xx]; }
    function penalty() {
      var p = 0, dark = 0, yy, xx, line, run, k;
      for (var pass = 0; pass < 2; pass++) {
        for (yy = 0; yy < size; yy++) {
          line = '';
          for (xx = 0; xx < size; xx++) line += (pass ? m[xx][yy] : m[yy][xx]) ? '1' : '0';
          run = 1;
          for (k = 1; k <= size; k++) {
            if (k < size && line[k] === line[k - 1]) run++;
            else { if (run >= 5) p += run - 2; run = 1; }
          }
          var s = '0000' + line + '0000', at = -1;
          while ((at = s.indexOf('1011101', at + 1)) >= 0) {
            if (s.substr(at - 4, 4) === '0000' || s.substr(at + 7, 4) === '0000') p += 40;
          }
        }
      }
      for (yy = 0; yy < size - 1; yy++) for (xx = 0; xx < size - 1; xx++) {
        var c = m[yy][xx];
        if (c === m[yy][xx + 1] && c === m[yy + 1][xx] && c === m[yy + 1][xx + 1]) p += 3;
      }
      for (yy = 0; yy < size; yy++) for (xx = 0; xx < size; xx++) if (m[yy][xx]) dark++;
      return p + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    }
    var best = 0, bestP = Infinity;
    for (i = 0; i < 8; i++) {
      apply(i); formatBits(i);
      var pp = penalty();
      if (pp < bestP) { best = i; bestP = pp; }
      apply(i);
    }
    apply(best); formatBits(best);
    return m;
  }

  /* dark squares as one path, with a 4-module quiet zone, on a white background so phones can read it in dark mode too */
  function svg(text, o) {
    o = o || {};
    var m = matrix(text), size = m.length, q = 4, full = size + q * 2, d = '';
    for (var y = 0; y < size; y++) for (var x = 0; x < size; x++) if (m[y][x]) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
    return '<svg class="qr" viewBox="0 0 ' + full + ' ' + full + '" role="img" aria-label="' + String(o.label || 'QR code').replace(/[&<>"]/g, '') + '" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + full + '" height="' + full + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  window.CRQR = { svg: svg, matrix: matrix, encode: encode };
})();
