/* Classes that students join with a class code, and the sample class for trying the teacher view.

   A class code is 5 letters and numbers, so it never looks like a student's own access code (6):
   the sign-in page knows from the length whether to ask for a first name or a PIN. Codes live in
   the class_codes table, one per class, made the first time a teacher shows them. */
'use strict';
const crypto = require('crypto');
const A = require('./auth');

const CODE_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newClassCode() { let c = ''; for (let i = 0; i < 5; i++) c += CODE_ABC[crypto.randomInt(CODE_ABC.length)]; return c; }
const CLASS_CODE = /^[A-Z0-9]{5}$/;

/* the two free sample practices (D.featured in js/data.js): a new class or child starts with these */
const STARTERS = ['joke', 'newschool'];
const LEVELS = ['early', 'upper', 'middle', 'high', 'adult'];

/* the next free student id in a workspace (s1, s2 …), kept in doc.nextId */
function nextSid(doc) {
  let n = Number(doc.nextId) || 1;
  (doc.students || []).forEach(s => { const m = /^s(\d+)$/.exec(s.id); if (m && Number(m[1]) >= n) n = Number(m[1]) + 1; });
  doc.nextId = n + 1;
  return 's' + n;
}
/* the level new students in a class start at: the class's own setting, else the most common level in it */
function classLevel(doc, g) {
  if (LEVELS.indexOf(g.level) >= 0) return g.level;
  const n = {};
  (g.students || []).forEach(sid => { const s = doc.students.find(x => x.id === sid); if (s && s.level) n[s.level] = (n[s.level] || 0) + 1; });
  return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || 'middle';
}
/* put a student in a class, with everything assigned to the class */
function enroll(doc, g, sid) {
  if (g.students.indexOf(sid) < 0) g.students.push(sid);
  const list = doc.assigned[sid] || (doc.assigned[sid] = []);
  const add = (id, opt) => { if (!list.some(a => a.id === id)) list.push(Object.assign({ id, by: 'teacher', g: g.id, assignedAt: new Date().toISOString() }, opt ? { opt: true } : {})); };
  (g.assigned || []).forEach(id => add(id, false));
  (g.optional || []).forEach(id => add(id, true));
}
/* a students row (access code and scrambled PIN) for each new student */
async function addRows(q, accountId, sids) {
  const codes = {};
  for (const sid of sids) {
    const pinHash = await A.hash(A.newPin());
    for (let i = 0; i < 20 && !codes[sid]; i++) {
      const c = A.newCode();
      const r = await q('insert into students (account_id, sid, code, pin_hash) values ($1, $2, $3, $4) on conflict do nothing returning code', [accountId, sid, c, pinHash]);
      if (r.length) codes[sid] = c;
    }
    if (!codes[sid]) throw new Error('Could not make an access code.');
  }
  return codes;
}
/* the class code for one of an account's classes, made the first time it is asked for */
async function codeFor(q, accountId, gid) {
  const have = (await q('select code from class_codes where account_id = $1 and gid = $2', [accountId, gid]))[0];
  if (have) return have.code;
  for (let i = 0; i < 30; i++) {
    const c = newClassCode();
    if ((await q('select 1 from demo_classes where code = $1', [c])).length) continue; /* taken by a class in the demo */
    const r = await q('insert into class_codes (code, account_id, gid) values ($1, $2, $3) on conflict do nothing returning code', [c, accountId, gid]);
    if (r.length) return c;
    const again = (await q('select code from class_codes where account_id = $1 and gid = $2', [accountId, gid]))[0];
    if (again) return again.code;
  }
  throw new Error('Could not make a class code.');
}
/* a first name as a student types it: letters, spaces, hyphens and apostrophes, capitalized */
function cleanName(v) {
  const s = String(v || '').normalize('NFC').replace(/[^\p{L}\p{M} '’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 30);
  return s.replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
}

/* ───────── the sample class (an admin-only tool, off unless SAMPLE_STUDENTS lists the account) ───────── */
const FIRST = ['Ava', 'Mateo', 'Zoe', 'Elijah', 'Amara', 'Kenji', 'Lucía', 'Owen', 'Priya', 'Malik', 'Nora', 'Diego', 'Hana', 'Theo', 'Imani',
  'Leo', 'Sofia', 'Jamal', 'Mei', 'Caleb', 'Aisha', 'Finn', 'Rosa', 'Arjun', 'Lily', 'Kwame', 'Elena', 'Samir', 'Grace', 'Noah', 'Yara', 'Isaac'];
const LAST = ['Adams', 'Bello', 'Chen', 'Diaz', 'Evans', 'Fofana', 'Garcia', 'Hughes', 'Ito', 'Jones', 'Kim', 'Lopez', 'Mensah', 'Nguyen', 'Okafor',
  'Patel', 'Quinn', 'Reyes', 'Silva', 'Tanaka', 'Usman', 'Vargas', 'Walsh', 'Xu', 'Young', 'Zamora'];
const NOTES = [
  'I picked this because it felt like the kindest thing to do, and next time I would speak up sooner.',
  'At first I wanted to stay quiet, but I think saying something would help more and I would feel better after.',
  'I chose this because I have been in a spot like this before and walking away worked for me.',
  'Next time I will take a breath first so I do not say something I regret to my friend.',
  'I think asking a grown-up was right because it was too big for me to fix by myself.'
];
function pick(list) { return list[crypto.randomInt(list.length)]; }
/* adds n sample students to class g, with a spread of first choices, reflections and times on what the
   class has assigned; returns the new ids and their progress */
function sampleStudents(doc, g, n, scenario) {
  const used = new Set(doc.students.map(s => s.name)), sids = [], progress = {}, level = classLevel(doc, g);
  if (!(g.assigned || []).length) g.assigned = STARTERS.slice();
  const ids = g.assigned.filter(id => scenario(id));
  for (let i = 0; i < n; i++) {
    let name = '';
    for (let t = 0; t < 50 && (!name || used.has(name)); t++) name = pick(FIRST) + ' ' + pick(LAST);
    used.add(name);
    const sid = nextSid(doc), daysIn = 3 + crypto.randomInt(20);
    doc.students.push({ id: sid, name, level, avatar: crypto.randomInt(12), joined: new Date(Date.now() - daysIn * 86400000).toISOString(), sample: true });
    enroll(doc, g, sid);
    const p = {}, keen = crypto.randomInt(100);
    ids.forEach((id, k) => {
      const sc = scenario(id), roll = crypto.randomInt(100);
      if (roll > keen + 25) return;                       /* not started */
      const at = d => new Date(Date.now() - d * 86400000 - crypto.randomInt(8) * 3600000).toISOString();
      const kinds = sc.choices.map(c => c.kind), want = roll < 55 ? 'strong' : roll < 80 ? 'mixed' : 'risky';
      const first = sc.choices[Math.max(0, kinds.indexOf(want))].id, strong = sc.choices[Math.max(0, kinds.indexOf('strong'))].id;
      if (roll > keen + 10) { p[id] = { tries: [{ c: first, at: at(1) }], open: true }; return; }   /* started, not finished */
      const secs = 150 + crypto.randomInt(360), tries = [{ c: first, at: at(daysIn - k - 1 > 0 ? daysIn - k - 1 : 1), secs }];
      if (first !== strong && crypto.randomInt(3) === 0) tries.push({ c: strong, at: tries[0].at, secs: 90 + crypto.randomInt(120) });
      if (crypto.randomInt(2) === 0) tries[tries.length - 1].note = pick(NOTES);
      p[id] = { tries, value: pick(['Kindness', 'Courage', 'Being fair', 'Staying calm', 'Fitting in', 'Staying safe']), took: secs };
    });
    progress[sid] = p;
    sids.push(sid);
  }
  return { sids, progress };
}
function sampleAllowed(email) {
  const v = (process.env.SAMPLE_STUDENTS || '').toLowerCase().split(/[\s,;]+/).filter(Boolean);
  return !!email && v.indexOf(String(email).toLowerCase()) >= 0;
}

module.exports = { CLASS_CODE, STARTERS, LEVELS, newClassCode, nextSid, classLevel, enroll, addRows, codeFor, cleanName, sampleStudents, sampleAllowed };
