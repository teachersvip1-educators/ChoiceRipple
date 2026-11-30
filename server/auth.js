/* Passwords, PINs, sessions and simple rate limits. Uses only Node's own crypto. */
'use strict';
const crypto = require('crypto');

/* scrypt hashes, stored as scrypt$N$r$p$salt$hash */
const N = 16384, R = 8, P = 1, LEN = 32;
function hash(secret) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16);
    crypto.scrypt(String(secret), salt, LEN, { N, r: R, p: P }, (err, key) => {
      if (err) reject(err); else resolve(['scrypt', N, R, P, salt.toString('base64'), key.toString('base64')].join('$'));
    });
  });
}
function verify(secret, stored) {
  return new Promise(resolve => {
    const p = String(stored || '').split('$');
    if (p.length !== 6 || p[0] !== 'scrypt') return resolve(false);
    const want = Buffer.from(p[5], 'base64');
    crypto.scrypt(String(secret), Buffer.from(p[4], 'base64'), want.length, { N: Number(p[1]), r: Number(p[2]), p: Number(p[3]) }, (err, key) => {
      resolve(!err && key.length === want.length && crypto.timingSafeEqual(key, want));
    });
  });
}
/* a hash to compare against when there is no account, so a missing account takes as long as a wrong password */
let dummy = null;
async function dummyVerify(secret) { if (!dummy) dummy = await hash('not-a-real-password'); await verify(secret, dummy); return false; }

const CODE_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; /* no 0/O or 1/I/L, so a code is easy to read out and type */
function newCode() { let c = ''; for (let i = 0; i < 6; i++) c += CODE_ABC[crypto.randomInt(CODE_ABC.length)]; return c; }
function newPin() { return String(crypto.randomInt(10000)).padStart(4, '0'); }
function newPassword() { return crypto.randomBytes(9).toString('base64url'); }

/* sessions: the browser keeps a random token in a cookie; the database keeps only its SHA-256 */
const COOKIE = 'cl_session';
function newToken() { return crypto.randomBytes(32).toString('base64url'); }
function tokenHash(t) { return crypto.createHash('sha256').update(String(t)).digest('hex'); }
function readCookie(req, name) {
  const h = req.headers.cookie || '';
  for (const part of h.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return '';
}
function setCookie(req, res, value, maxAgeSec) {
  const bits = [COOKIE + '=' + encodeURIComponent(value), 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=' + maxAgeSec];
  if (req.secure) bits.push('Secure');
  res.setHeader('Set-Cookie', bits.join('; '));
}

/* how many tries an address gets in a time window (kept in memory; resets when the server restarts) */
function limiter(max, windowMs) {
  const hits = new Map();
  setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.reset < now) hits.delete(k); }, windowMs).unref();
  return function allowed(key) {
    const now = Date.now();
    let h = hits.get(key);
    if (!h || h.reset < now) { h = { n: 0, reset: now + windowMs }; hits.set(key, h); }
    h.n++;
    return h.n <= max;
  };
}

module.exports = { hash, verify, dummyVerify, newCode, newPin, newPassword, COOKIE, newToken, tokenHash, readCookie, setCookie, limiter };
