/* npm test: starts the server with a throwaway in-memory database and walks through sign-up,
   saving, student sign-in with a code and PIN, lockouts and the scenarios. */
'use strict';
process.env.LOCAL_DB = 'memory';
process.env.PORT = process.env.TEST_PORT || '8799';
const assert = require('assert');
const { start, getDb } = require('./index');

const BASE = 'http://127.0.0.1:' + process.env.PORT;
function client() {
  let cookie = '';
  return async function call(method, url, body, headers) {
    const r = await fetch(BASE + url, {
      method,
      headers: Object.assign({ 'X-ChoiceLab': '1' }, body ? { 'content-type': 'application/json' } : {}, cookie ? { cookie } : {}, headers || {}),
      body: body ? JSON.stringify(body) : undefined
    });
    const sc = r.headers.get('set-cookie');
    if (sc) cookie = sc.split(';')[0];
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch (e) { /* not json */ }
    return { status: r.status, json, text };
  };
}
let passed = 0;
function ok(cond, what) { assert.ok(cond, what); passed++; console.log('  ok  ' + what); }

(async () => {
  const srv = await start();
  try {
    const parent = client(), kid = client(), other = client(), anon = client();

    let r = await anon('GET', '/api/me');
    ok(r.json.db === true && r.json.who === null, 'signed out: /api/me says there is a database and no one is signed in');
    r = await anon('GET', '/');
    ok(/content\.js/.test(r.text) && !/levels-1\.js/.test(r.text), 'index.html loads the scenarios from the database');
    r = await anon('GET', '/content.js');
    let n = 0, lv = 0;
    require('vm').runInNewContext(r.text, { CRData: { load: (list, w) => { n = list.length; lv = Object.keys(w).filter(id => w[id].upper && w[id].early).length; } } });
    ok(n === 48 && lv === 48, 'content.js has all 48 scenarios, each with K-2 and Grades 3-5 wording (' + n + ', ' + lv + ')');
    ok((await getDb().q('select count(*)::int as n from scenarios where active'))[0].n === 48, 'the scenarios table has 48 rows');
    r = await anon('GET', '/server/index.js');
    ok(r.status === 404, 'server code is not served');
    r = await anon('POST', '/api/login', { email: 'a@b.co', password: 'x' }, { 'X-ChoiceLab': '' });
    ok(r.status === 403, 'a change without the ChoiceLab header is refused');

    r = await parent('POST', '/api/signup', { name: 'Pat Parent', email: 'Pat@Example.test', password: 'short', role: 'parent' });
    ok(r.status === 400, 'a password under 8 characters is refused');
    r = await parent('POST', '/api/signup', { name: 'Pat Parent', email: 'Pat@Example.test', password: 'test-pass-123', role: 'parent' });
    ok(r.status === 200, 'sign-up works');
    r = await other('POST', '/api/signup', { name: 'Again', email: 'pat@example.test', password: 'test-pass-456', role: 'teacher' });
    ok(r.status === 409, 'the same email cannot sign up twice');
    r = await parent('GET', '/api/me');
    ok(r.json.who.type === 'adult' && r.json.who.email === 'pat@example.test', 'the parent is signed in');
    r = await parent('GET', '/api/state');
    ok(r.json.version === 1 && r.json.doc.students.length === 0, 'a new account starts with an empty workspace');

    const doc = r.json.doc;
    doc.students.push({ id: 's1', name: 'Kid One', level: 'early', voice: '', look: { skin: 'a' }, joined: new Date().toISOString(), pin: '1111', code: 'FAKE' });
    doc.family.push('s1'); doc.nextId = 2;
    doc.assigned.s1 = [{ id: 'joke', by: 'parent' }];
    r = await parent('PUT', '/api/state', { version: 1, doc, progress: {} });
    ok(r.status === 200 && r.json.version === 2, 'saving the workspace bumps the version');
    const code = r.json.codes.s1, pin = r.json.pins.s1;
    ok(/^[A-Z2-9]{6}$/.test(code) && code !== 'FAKE' && /^\d{4}$/.test(pin), 'the server gives the new student a code and PIN (' + code + ')');
    r = await parent('GET', '/api/state');
    ok(r.json.doc.students[0].code === code && !('pin' in r.json.doc.students[0]), 'the saved student keeps the code and never the PIN');
    r = await parent('PUT', '/api/state', { version: 1, doc, progress: {} });
    ok(r.status === 409 && r.json.version === 2, 'saving an old copy is refused and the current one comes back');

    const wrong = pin === '0000' ? '0001' : '0000';
    r = await kid('POST', '/api/student/login', { code: code.toLowerCase(), pin: wrong });
    ok(r.status === 401, 'a wrong PIN is refused');
    r = await kid('POST', '/api/student/login', { code: 'ZZZZZZ', pin });
    ok(r.status === 401 && /don’t match/.test(r.json.error), 'an unknown code gets the same message as a wrong PIN');
    r = await kid('POST', '/api/student/login', { code: code.toLowerCase(), pin });
    ok(r.status === 200, 'the student signs in with code and PIN');
    r = await kid('GET', '/api/state');
    ok(r.json.doc.students.length === 1 && r.json.doc.family.length === 0 && r.json.doc.assigned.s1.length === 1, 'the student sees only themselves and their assignments');
    r = await kid('PUT', '/api/state', { version: 2, doc, progress: {} });
    ok(r.status === 401, 'a student cannot save the adult workspace');
    const prog = { joke: { tries: [{ c: 'speak', at: new Date().toISOString(), note: 'I would speak up because it is kind and fair to everyone.' }], value: 'Courage' } };
    r = await kid('PUT', '/api/me', { progress: prog, name: 'Kiddo', look: { skin: 'b', glasses: 1 } });
    ok(r.status === 200, 'the student saves progress and their character');
    r = await parent('GET', '/api/state');
    ok(r.json.progress.s1.joke.value === 'Courage' && r.json.doc.students[0].name === 'Kiddo' && r.json.version === 3, 'the parent sees the student’s progress and new name');

    r = await parent('POST', '/api/students/s1/pin');
    const pin2 = r.json.pin;
    ok(/^\d{4}$/.test(pin2), 'the parent resets the PIN');
    r = await kid('GET', '/api/state');
    ok(r.status === 401, 'resetting the PIN signs the student out');
    const bad = ['0000', '1111', '2222', '3333', '4444', '5555', '6666'].filter(x => x !== pin2).slice(0, 5);
    for (const x of bad) await kid('POST', '/api/student/login', { code, pin: x });
    r = await kid('POST', '/api/student/login', { code, pin: pin2 });
    ok(r.status === 429, 'after five wrong PINs even the right one waits (the code is locked for a while)');

    r = await other('POST', '/api/signup', { name: 'Tess Teacher', email: 'tess@example.test', password: 'test-pass-789', role: 'teacher' });
    r = await other('GET', '/api/state');
    ok(r.json.doc.students.length === 0, 'another account cannot see the first account’s students');
    r = await other('POST', '/api/students/s1/pin');
    ok(r.status === 404, 'another account cannot reset that student’s PIN');

    doc.students = []; doc.family = []; doc.assigned = {};
    r = await parent('PUT', '/api/state', { version: 3, doc, progress: {} });
    ok(r.status === 200 && (await getDb().q('select count(*)::int as n from students'))[0].n === 0, 'removing a student removes their code, PIN and progress');

    r = await parent('POST', '/api/logout');
    r = await parent('GET', '/api/me');
    ok(r.json.who === null, 'log out works');
    for (let i = 0; i < 10; i++) await parent('POST', '/api/login', { email: 'pat@example.test', password: 'wrong-' + i });
    r = await parent('POST', '/api/login', { email: 'pat@example.test', password: 'test-pass-123' });
    ok(r.status === 429, 'ten wrong passwords lock the account for a while');
    r = await other('POST', '/api/logout');
    r = await other('POST', '/api/login', { email: 'TESS@example.test', password: 'test-pass-789' });
    ok(r.status === 200 && r.json.role === 'teacher', 'log in works, whatever the email’s capitals');

    console.log('\nAll ' + passed + ' checks passed.');
  } finally {
    srv.close();
    await getDb().close();
  }
})().catch(e => { console.error('\nFAILED:', e.message); process.exit(1); });
