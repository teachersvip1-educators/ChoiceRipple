/* ChoiceLabs server: serves the app, keeps parent and teacher accounts, student sign-in with an
   access code and PIN, everyone's saved work, and the scenarios, in Postgres.

   Accounts: each parent or teacher account has one workspace (its students, classes and
   assignments) stored as a JSON document, and one row per student holding that student's
   access code, hashed PIN and progress. Students write only their own progress and character.

   Without a database (no DATABASE_URL on Railway) the server still serves the app, which then
   runs as the demo only. */
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const express = require('express');
const DB = require('./db');
const content = require('./content');
const A = require('./auth');
const billing = require('./billing');
const mail = require('./email');
const C = require('./classes');

const ROOT = path.resolve(__dirname, '..');
/* for trying it on your own computer: node server/index.js --port 8780 --memory */
const argv = process.argv.slice(2);
if (argv.indexOf('--memory') >= 0) process.env.LOCAL_DB = 'memory';
if (argv.indexOf('--port') >= 0) process.env.PORT = argv[argv.indexOf('--port') + 1];
const PORT = Number(process.env.PORT || 8080);
const ADULT_DAYS = 30, STUDENT_DAYS = 7;
const PIN_TRIES = 5, LOGIN_TRIES = 10, LOCK_MIN = 15;

let db = null;
let contentJs = null, contentAt = 0, contentTag = '', contentZip = {};

/* switches in js/config.js that the server follows too. requirePlan: accounts without a paid plan
   (or a free trial) can't add students or assign Labs. A Railway variable REQUIRE_PLAN=on or off
   overrides the file, so it can be changed without a new deploy. */
function readConfig() {
  try {
    const ctx = { window: {} };
    require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'config.js'), 'utf8'), ctx, { timeout: 1000 });
    return ctx.window.CRConfig || {};
  } catch (e) { console.warn('Could not read js/config.js:', e.message); return {}; }
}
const FILE_CFG = readConfig();
function planRequired() {
  /* while payments are switched off no one can get a plan, so no one is asked for one */
  if (!billing.switchedOn()) return false;
  const v = process.env.REQUIRE_PLAN || '';
  if (/^(on|true|1)$/i.test(v)) return true;
  if (/^(off|false|0)$/i.test(v)) return false;
  return !!FILE_CFG.requirePlan;
}

const app = express();
app.set('trust proxy', 1); /* Railway sits in front: trust its X-Forwarded-* so cookies are Secure on https */
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});
/* payments: Stripe's webhook needs the raw request, so billing's routes go in before express.json */
billing.useConfig(FILE_CFG);
billing.routes(app, express, () => db, req => who(req), (res, code, msg) => fail(res, code, msg));
app.use('/api', express.json({ limit: '3mb' }));
/* every change goes through fetch with this header, which another site cannot add without our permission */
app.use('/api', (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.get('X-ChoiceLab') !== '1') return res.status(403).json({ error: 'Missing request header.' });
  next();
});

const h = fn => (req, res, next) => fn(req, res, next).catch(next);
const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const bytes = o => Buffer.byteLength(JSON.stringify(o));
const SID = /^[A-Za-z0-9_-]{1,24}$/;
const fail = (res, code, msg) => res.status(code).json({ error: msg });
const needDb = (req, res, next) => (db ? next() : fail(res, 503, 'Accounts are not available on this server yet.'));

/* ───────── sessions ───────── */
async function who(req) {
  if (req._who !== undefined) return req._who;
  req._who = null;
  const t = A.readCookie(req, A.COOKIE);
  if (!t || !db) return null;
  const rows = await db.q(
    `select s.account_id, s.sid, a.name, a.email, a.role, a.plan, a.stripe_customer_id, a.billing_plan, a.billing_status, a.billing_renews_at, a.billing_cancel_at_end,
       a.stripe_subscription_id, a.trial_used
     from sessions s join accounts a on a.id = s.account_id where s.token_hash = $1 and s.expires_at > now()`, [A.tokenHash(t)]);
  if (!rows.length) return null;
  const r = rows[0];
  if (r.sid && !(await db.q('select 1 from students where account_id = $1 and sid = $2', [r.account_id, r.sid])).length) return null;
  req._who = { accountId: r.account_id, sid: r.sid || null, name: r.name, email: r.email, role: r.role, plan: r.plan, billing: billing.summary(r) };
  return req._who;
}
async function startSession(req, res, accountId, sid) {
  const t = A.newToken(), days = sid ? STUDENT_DAYS : ADULT_DAYS;
  await db.q(`insert into sessions (token_hash, account_id, sid, expires_at) values ($1, $2, $3, now() + ($4 || ' days')::interval)`, [A.tokenHash(t), accountId, sid || null, String(days)]);
  A.setCookie(req, res, t, days * 86400);
  db.q('delete from sessions where expires_at < now()').catch(() => {});
}
const adultOnly = h(async (req, res, next) => { const w = await who(req); if (!w || w.sid) return fail(res, 401, 'Please log in.'); next(); });
const studentOnly = h(async (req, res, next) => { const w = await who(req); if (!w || !w.sid) return fail(res, 401, 'Please sign in.'); next(); });

/* ───────── workspace documents ───────── */
function emptyDoc(name, role) {
  const d = { v: 1, nextId: 1, nextGroup: 1, family: [], students: [], groups: [], assigned: {}, teacher: { name: name, role: 'Teacher' } };
  /* a teacher starts with a class, ready for students to join with its code */
  if (role === 'teacher') { d.groups.push({ id: 'g1', name: 'My class', kind: 'Class', students: [], assigned: [], optional: [] }); d.nextGroup = 2; }
  return d;
}
/* what a saved workspace has to look like; returns a reason when it doesn't */
function badDoc(d) {
  if (!isObj(d)) return 'The saved data is not in the right shape.';
  if (!Array.isArray(d.students) || d.students.length > 600) return 'Too many students.';
  const seen = new Set();
  for (const s of d.students) {
    if (!isObj(s) || !SID.test(String(s.id)) || seen.has(s.id)) return 'A student is missing an id.';
    if (typeof s.name !== 'string' || !s.name.trim() || s.name.length > 80) return 'A student name is missing or too long.';
    seen.add(s.id);
  }
  if (!Array.isArray(d.family) || !Array.isArray(d.groups) || d.groups.length > 300) return 'The saved classes are not in the right shape.';
  if (!isObj(d.assigned) || !isObj(d.teacher)) return 'The saved data is not in the right shape.';
  if (bytes(d) > 2500000) return 'There is too much saved data in this account.';
  return null;
}
function cleanDoc(d) {
  const o = Object.assign({}, d);
  delete o.progress; delete o.active;
  o.students = d.students.map(s => { const c = Object.assign({}, s); delete c.pin; return c; });
  return o;
}
/* every assignment in a workspace, as text, so a save can be checked for new ones */
function assignKeys(d) {
  const k = new Set(), as = isObj(d && d.assigned) ? d.assigned : {};
  Object.keys(as).forEach(sid => (Array.isArray(as[sid]) ? as[sid] : []).forEach(a => { if (isObj(a)) k.add(sid + '|' + a.id + '|' + (a.opt ? 1 : 0)); }));
  (Array.isArray(d && d.groups) ? d.groups : []).forEach(g => {
    if (isObj(g)) ['assigned', 'optional'].forEach(f => (Array.isArray(g[f]) ? g[f] : []).forEach(id => k.add(g.id + '|' + f + '|' + id)));
  });
  return k;
}
function addsAssignments(before, after) { const old = assignKeys(before); for (const x of assignKeys(after)) if (!old.has(x)) return true; return false; }
function badProgress(p) { return !isObj(p) ? 'Progress is not in the right shape.' : bytes(p) > 400000 ? 'Too much progress for one student.' : null; }
function badLook(l) {
  if (!isObj(l) || Object.keys(l).length > 20) return true;
  return Object.keys(l).some(k => !(k === 'tc2' || /^[a-z]{1,12}$/i.test(k)) || !((typeof l[k] === 'string' && l[k].length <= 40) || typeof l[k] === 'number'));
}

async function fullState(q, accountId) {
  const w = (await q('select doc, version from workspaces where account_id = $1', [accountId]))[0];
  const progress = {};
  (await q('select sid, progress from students where account_id = $1', [accountId])).forEach(r => { progress[r.sid] = r.progress; });
  return { version: w.version, doc: w.doc, progress };
}
/* a student sees their own profile, assignments and progress, and the name their teacher goes by */
async function studentState(q, accountId, sid) {
  const w = (await q('select doc from workspaces where account_id = $1', [accountId]))[0];
  const me = w.doc.students.find(s => s.id === sid);
  const row = (await q('select progress from students where account_id = $1 and sid = $2', [accountId, sid]))[0];
  return {
    version: 0,
    doc: { v: 1, nextId: 1, nextGroup: 1, family: [], groups: [], students: me ? [me] : [], assigned: { [sid]: (w.doc.assigned || {})[sid] || [] }, teacher: w.doc.teacher || { name: '', role: 'Teacher' } },
    progress: { [sid]: row ? row.progress : {} }
  };
}

/* ───────── API ───────── */
const loginLimit = A.limiter(30, LOCK_MIN * 60000);
const signupLimit = A.limiter(10, 60 * 60000);
const pinLimit = A.limiter(120, LOCK_MIN * 60000); /* a whole classroom can share one address */
const enquiryLimit = A.limiter(5, 60 * 60000);
const forgotLimit = A.limiter(10, 60 * 60000);
const joinLimit = A.limiter(120, LOCK_MIN * 60000); /* a whole class joins from one address */
const resetLimit = A.limiter(30, LOCK_MIN * 60000);
const RESET_MIN = 60;

app.get('/api/health', (req, res) => res.json({ ok: true, db: !!db }));

app.get('/api/me', h(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const w = await who(req), pay = db ? billing.available() : [];
  const planRequiredNow = !!db && planRequired();
  if (!w) return res.json({ db: !!db, pay, trialDays: pay.length ? billing.trialDays() : 0, planRequired: planRequiredNow, mail: !!db && mail.on(), who: null });
  if (w.sid) {
    const st = await studentState(db.q, w.accountId, w.sid);
    const me = st.doc.students[0] || {};
    return res.json({ db: true, pay: [], who: { type: 'student', sid: w.sid, name: me.name || '' } });
  }
  res.json({ db: true, pay, planRequired: planRequiredNow, mail: mail.on(), who: { type: 'adult', name: w.name, email: w.email, role: w.role, paid: w.billing.paid, billing: w.billing, sample: C.sampleAllowed(w.email) } });
}));

app.post('/api/signup', needDb, h(async (req, res) => {
  if (!signupLimit(req.ip)) return fail(res, 429, 'Too many new accounts from here. Try again in an hour.');
  const name = str(req.body.name, 60), email = str(req.body.email, 200).toLowerCase(), pw = typeof req.body.password === 'string' ? req.body.password : '';
  const role = req.body.role === 'teacher' ? 'teacher' : 'parent';
  if (!name) return fail(res, 400, 'Please type your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 400, 'Please type a valid email address.');
  if (pw.length < 8 || pw.length > 200) return fail(res, 400, 'Your password needs at least 8 characters.');
  const hashed = await A.hash(pw);
  const id = await db.tx(async q => {
    const r = await q('insert into accounts (email, name, role, password_hash, last_login_at) values ($1, $2, $3, $4, now()) on conflict (email) do nothing returning id', [email, name, role, hashed]);
    if (!r.length) return null;
    await q('insert into workspaces (account_id, doc) values ($1, $2::jsonb)', [r[0].id, JSON.stringify(emptyDoc(name, role))]);
    if (role === 'teacher') await C.codeFor(q, r[0].id, 'g1');
    return r[0].id;
  });
  if (!id) return fail(res, 409, 'There is already an account with that email. Log in instead.');
  await startSession(req, res, id, null);
  res.json(Object.assign({ ok: true, role }, role === 'teacher' ? { gid: 'g1' } : {}));
}));

app.post('/api/login', needDb, h(async (req, res) => {
  if (!loginLimit(req.ip)) return fail(res, 429, 'Too many tries. Wait ' + LOCK_MIN + ' minutes, then try again.');
  const email = str(req.body.email, 200).toLowerCase(), pw = typeof req.body.password === 'string' ? req.body.password : '';
  const a = (await db.q('select id, role, password_hash, locked_until > now() as locked from accounts where email = $1', [email]))[0];
  if (!a) { await A.dummyVerify(pw); return fail(res, 401, 'That email and password don’t match.'); }
  if (a.locked) return fail(res, 429, 'Too many tries for this account. Wait ' + LOCK_MIN + ' minutes, then try again.');
  if (!(await A.verify(pw, a.password_hash))) {
    await db.q(`update accounts set failed_logins = case when failed_logins + 1 >= $2 then 0 else failed_logins + 1 end,
      locked_until = case when failed_logins + 1 >= $2 then now() + ($3 || ' minutes')::interval else locked_until end where id = $1`, [a.id, LOGIN_TRIES, String(LOCK_MIN)]);
    return fail(res, 401, 'That email and password don’t match.');
  }
  await db.q('update accounts set failed_logins = 0, locked_until = null, last_login_at = now() where id = $1', [a.id]);
  await startSession(req, res, a.id, null);
  res.json({ ok: true, role: a.role });
}));

app.post('/api/student/login', needDb, h(async (req, res) => {
  if (!pinLimit(req.ip)) return fail(res, 429, 'Too many tries from this device. Wait ' + LOCK_MIN + ' minutes, or ask your parent or teacher.');
  const code = str(req.body.code, 12).toUpperCase().replace(/[^A-Z0-9]/g, ''), pin = str(req.body.pin, 8);
  const nope = 'That code and PIN don’t match. Check them and try again, or ask your parent or teacher.';
  const s = code ? (await db.q('select account_id, sid, pin_hash, locked_until > now() as locked from students where code = $1', [code]))[0] : null;
  if (!s) { await A.dummyVerify(pin); return fail(res, 401, nope); }
  if (s.locked) return fail(res, 429, 'Too many tries for this code. Wait ' + LOCK_MIN + ' minutes, or ask your parent or teacher for a new PIN.');
  if (!/^\d{4}$/.test(pin) || !(await A.verify(pin, s.pin_hash))) {
    await db.q(`update students set failed_pins = case when failed_pins + 1 >= $3 then 0 else failed_pins + 1 end,
      locked_until = case when failed_pins + 1 >= $3 then now() + ($4 || ' minutes')::interval else locked_until end
      where account_id = $1 and sid = $2`, [s.account_id, s.sid, PIN_TRIES, String(LOCK_MIN)]);
    return fail(res, 401, nope);
  }
  await db.q('update students set failed_pins = 0, locked_until = null where account_id = $1 and sid = $2', [s.account_id, s.sid]);
  await startSession(req, res, s.account_id, s.sid);
  res.json({ ok: true });
}));

app.post('/api/logout', h(async (req, res) => {
  const t = A.readCookie(req, A.COOKIE);
  if (t && db) await db.q('delete from sessions where token_hash = $1', [A.tokenHash(t)]);
  A.setCookie(req, res, '', 0);
  res.json({ ok: true });
}));

app.get('/api/state', needDb, h(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const w = await who(req);
  if (!w) return fail(res, 401, 'Please log in.');
  res.json(w.sid ? await studentState(db.q, w.accountId, w.sid) : await fullState(db.q, w.accountId));
}));

// Claim a saved reflection atomically, including when two devices start at once.
app.post('/api/runner/start', needDb, h(async (req,res)=>{
  const w=await who(req);
  if(!w)return fail(res,401,'Please sign in.');
  const {id,finishedAt,sid}=req.body || {};
  if(typeof sid!=='string' || (w.sid && sid!==w.sid))return fail(res,403,'Choose your own practice.');
  if(typeof id!=='string' || id.startsWith('_') || typeof finishedAt!=='string')return fail(res,400,'Finish your reflection first.');
  const token=str(req.body.token,80);
  const rows=await db.q(`update students set progress=jsonb_set(jsonb_set(
      jsonb_set(progress,'{_runner}',coalesce(progress->'_runner','{}'::jsonb)),'{_runner,pass}','null'::jsonb),
      '{_runner,checkpoint}',jsonb_build_object('id',$3::text,'token',$5::text)),
    updated_at=now() where account_id=$1 and sid=$2 and (
      progress->'_runner'->>'pass'=$3 or (
        progress->'_runner'->>'pass' is null and progress->'_runner'->'checkpoint' is null
        and coalesce(progress->'_runner'->'recent'->0->>'at','')<$4
        and not exists(select 1 from jsonb_each(progress) entry where entry.value->>'finishedAt'>$4)
      ))
    and progress->'_runner'->>'review' is null
    and progress->($3::text)->>'finishedAt'=$4
    and length(trim(progress->($3::text)->'tries'->-1->>'note'))>0 returning sid`,
    [w.accountId,sid,id,finishedAt,token]);
  if(!rows.length)return fail(res,409,'This run is no longer available. Return to practice.');
  res.json({ok:true});
}));

// Only anonymous totals from the student's own classes or family leave the server.
app.get('/api/practice-board', needDb, studentOnly, h(async (req, res) => {
  res.setHeader('Cache-Control','no-store');
  const {accountId,sid}=req._who;
  const [{doc}]=await db.q('select doc from workspaces where account_id=$1',[accountId]);
  const peers=new Set([doc.family || [],...(doc.groups || []).map(g=>g.students || [])]
    .filter(ids=>ids.includes(sid)).flat());
  peers.delete(sid);
  if(!peers.size)return res.json({scores:[]});
  const rows=await db.q(`select sid, (select count(*) from jsonb_each(progress) as x(k,v)
    where left(k,1)<>'_' and jsonb_typeof(v->'tries')='array'
    and exists(select 1 from jsonb_array_elements(case when jsonb_typeof(v->'tries')='array'
      then v->'tries' else '[]'::jsonb end) attempt where length(trim(attempt->>'note'))>0)
    ) as score from students where account_id=$1 and sid=any($2::text[])`,[accountId,[...peers]]);
  res.json({scores:rows.map(r=>Number(r.score)).sort((a,b)=>b-a)});
}));

/* an adult saves their workspace (when doc is sent) and any students' progress that changed on this device */
app.put('/api/state', needDb, adultOnly, h(async (req, res) => {
  const w = req._who, body = req.body || {};
  const doc = body.doc == null ? null : body.doc;
  if (doc) { const why = badDoc(doc); if (why) return fail(res, 400, why); }
  const prog = isObj(body.progress) ? body.progress : {};
  for (const sid of Object.keys(prog)) { const why = badProgress(prog[sid]); if (why) return fail(res, 400, why); }
  const out = await db.tx(async q => {
    const cur = (await q('select doc, version from workspaces where account_id = $1 for update', [w.accountId]))[0];
    if (doc && Number(body.version) !== cur.version) return { conflict: true };
    const codes = {}, pins = {};
    let version = cur.version, saved = cur.doc;
    if (doc) {
      saved = cleanDoc(doc);
      const have = {};
      (await q('select sid, code from students where account_id = $1', [w.accountId])).forEach(r => { have[r.sid] = r.code; });
      /* a School Plan covers 25 or 50 students: no new ones past that */
      const limit = w.billing.limit, adding = saved.students.filter(s => !have[s.id]).length;
      if (limit && adding && saved.students.length > limit) return { limit };
      /* the requirePlan switch: without a plan, no new students and no new assignments (removing is fine) */
      if (planRequired() && !w.billing.paid && (adding || addsAssignments(cur.doc, saved))) return { plan: adding ? 'students' : 'assign' };
      for (const st of saved.students) {
        if (have[st.id]) { st.code = have[st.id]; continue; }
        /* a new student: give them an access code no one else has, and a PIN */
        const pin = A.newPin(), pinHash = await A.hash(pin);
        let code = null;
        for (let i = 0; i < 20 && !code; i++) {
          const c = A.newCode();
          const r = await q('insert into students (account_id, sid, code, pin_hash) values ($1, $2, $3, $4) on conflict do nothing returning code', [w.accountId, st.id, c, pinHash]);
          if (r.length) code = c;
        }
        if (!code) throw new Error('Could not make an access code.');
        st.code = codes[st.id] = code; pins[st.id] = pin;
      }
      /* a class that was deleted takes its class code with it */
      const gids = saved.groups.map(g => g && g.id).filter(Boolean);
      await q('delete from class_codes where account_id = $1 and not (gid = any($2::text[]))', [w.accountId, gids]);
      const keep = saved.students.map(s => s.id), gone = Object.keys(have).filter(sid => keep.indexOf(sid) < 0);
      if (gone.length) {
        await q('delete from sessions where account_id = $1 and sid = any($2::text[])', [w.accountId, gone]);
        await q('delete from students where account_id = $1 and sid = any($2::text[])', [w.accountId, gone]);
      }
      version = cur.version + 1;
      await q('update workspaces set doc = $2::jsonb, version = $3, updated_at = now() where account_id = $1', [w.accountId, JSON.stringify(saved), version]);
    }
    const ids = saved.students.map(s => s.id);
    for (const sid of Object.keys(prog)) {
      if (ids.indexOf(sid) < 0) continue;
      await q('update students set progress = $3::jsonb, updated_at = now() where account_id = $1 and sid = $2', [w.accountId, sid, JSON.stringify(prog[sid])]);
    }
    return { version, codes, pins };
  });
  if (out.conflict) return res.status(409).json(Object.assign({ error: 'Changed on another device.' }, await fullState(db.q, w.accountId)));
  if (out.plan) {
    return res.status(403).json(Object.assign({ error: (out.plan === 'students' ? 'Adding students' : 'Assigning Labs') + ' needs a plan. Start your free trial or choose a plan under Pricing.', plan: true }, await fullState(db.q, w.accountId)));
  }
  if (out.limit) {
    return res.status(403).json(Object.assign({ error: 'Your School Plan covers up to ' + out.limit + ' students, so that student wasn’t added.' +
      (out.limit < 50 ? ' The 50-student plan is under Pricing → Manage billing.' : ' For more students, contact ChoiceLabs.'), limit: out.limit }, await fullState(db.q, w.accountId)));
  }
  res.json(out);
}));

/* a signed-in student saves their own progress, name and character */
app.put('/api/me', needDb, studentOnly, h(async (req, res) => {
  const w = req._who, body = req.body || {};
  if (body.progress != null) { const why = badProgress(body.progress); if (why) return fail(res, 400, why); }
  const name = body.name == null ? null : str(body.name, 40);
  if (name === '') return fail(res, 400, 'Please type your name.');
  if (body.look != null && badLook(body.look)) return fail(res, 400, 'That character can’t be saved.');
  await db.tx(async q => {
    if (body.progress != null) await q('update students set progress = $3::jsonb, updated_at = now() where account_id = $1 and sid = $2', [w.accountId, w.sid, JSON.stringify(body.progress)]);
    if (name != null || body.look != null) {
      const cur = (await q('select doc, version from workspaces where account_id = $1 for update', [w.accountId]))[0];
      const me = cur.doc.students.find(s => s.id === w.sid);
      if (me && ((name != null && me.name !== name) || (body.look != null && JSON.stringify(me.look) !== JSON.stringify(body.look)))) {
        if (name != null) me.name = name;
        if (body.look != null) me.look = body.look;
        await q('update workspaces set doc = $2::jsonb, version = version + 1, updated_at = now() where account_id = $1', [w.accountId, JSON.stringify(cur.doc)]);
      }
    }
  });
  res.json({ ok: true });
}));

/* "Forgot your password?": email a one-time link. The answer is the same whether or not the
   account exists, and the email goes out after answering, so no one can test which emails have accounts. */
app.post('/api/password/forgot', needDb, h(async (req, res) => {
  if (!mail.on()) return fail(res, 503, 'Password reset by email isn’t set up yet. Contact ChoiceLabs and we’ll reset it.');
  if (!forgotLimit(req.ip)) return fail(res, 429, 'Too many tries from here. Try again in an hour.');
  const email = str((req.body || {}).email, 200).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 400, 'Please type a valid email address.');
  res.json({ ok: true });
  try {
    const a = (await db.q('select id, name, email from accounts where email = $1', [email]))[0];
    if (!a) return;
    /* at most 3 links an hour for one account */
    if ((await db.q("select count(*)::int as n from password_resets where account_id = $1 and created_at > now() - interval '1 hour'", [a.id]))[0].n >= 3) return;
    const t = A.newToken();
    await db.q(`insert into password_resets (token_hash, account_id, expires_at) values ($1, $2, now() + ($3 || ' minutes')::interval)`, [A.tokenHash(t), a.id, String(RESET_MIN)]);
    await mail.resetLink(a.email, String(a.name || '').split(/\s+/)[0], billing.siteUrl(req) + '/#/reset/' + t);
  } catch (e) { console.error('Password reset email:', e.message); }
}));

/* the link from that email: a new password, then signed in; every other sign-in ends */
app.post('/api/password/reset', needDb, h(async (req, res) => {
  if (!resetLimit(req.ip)) return fail(res, 429, 'Too many tries. Wait ' + LOCK_MIN + ' minutes, then try again.');
  const t = str((req.body || {}).token, 100), pw = typeof (req.body || {}).password === 'string' ? req.body.password : '';
  if (pw.length < 8 || pw.length > 200) return fail(res, 400, 'Your password needs at least 8 characters.');
  const hashed = await A.hash(pw);
  const a = await db.tx(async q => {
    const r = (await q(`update password_resets set used_at = now() where token_hash = $1 and used_at is null and expires_at > now()
      returning account_id`, [A.tokenHash(t)]))[0];
    if (!r) return null;
    const acct = (await q('update accounts set password_hash = $2, failed_logins = 0, locked_until = null, last_login_at = now() where id = $1 returning id, name, email, role', [r.account_id, hashed]))[0];
    await q('delete from password_resets where account_id = $1 and used_at is null', [r.account_id]);
    await q('delete from sessions where account_id = $1 and sid is null', [r.account_id]);
    return acct;
  });
  if (!a) return fail(res, 400, 'This link has expired or was already used. Ask for a new one.');
  await startSession(req, res, a.id, null);
  res.json({ ok: true, role: a.role });
  mail.passwordChanged(a.email, String(a.name || '').split(/\s+/)[0]).catch(() => {});
}));

/* a School Plan enquiry from the Pricing page; read them with: npm run admin -- enquiries */
app.post('/api/enquiries', needDb, h(async (req, res) => {
  const b = req.body || {};
  if (str(b.website, 200)) return res.json({ ok: true }); /* filled in by a robot: say thanks, keep nothing */
  if (!enquiryLimit(req.ip)) return fail(res, 429, 'Too many enquiries from here. Try again in an hour.');
  const name = str(b.name, 80), email = str(b.email, 200).toLowerCase(), school = str(b.school, 120);
  if (!name) return fail(res, 400, 'Please type your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 400, 'Please type a valid email address.');
  if (!school) return fail(res, 400, 'Please type the name of your school or organization.');
  const w = await who(req);
  const row = (await db.q('insert into enquiries (name, email, school, role, students, message, account_id) values ($1, $2, $3, $4, $5, $6, $7) returning *',
    [name, email, school, str(b.role, 60), str(b.students, 40), str(b.message, 2000), w && !w.sid ? w.accountId : null]))[0];
  /* email you the enquiry and thank the school; neither holds up the answer */
  Promise.all([mail.enquiryAlert(row), mail.enquiryThanks(row)]).catch(() => {});
  console.log('New School Plan enquiry (' + str(b.students, 40) + ' students). See it with: npm run admin -- enquiries');
  res.json({ ok: true });
}));

/* an adult gives a student a new PIN; the old one and any open sign-ins stop working */
app.post('/api/students/:sid/pin', needDb, adultOnly, h(async (req, res) => {
  const w = req._who, sid = String(req.params.sid);
  const pin = A.newPin(), pinHash = await A.hash(pin);
  const r = await db.q('update students set pin_hash = $3, failed_pins = 0, locked_until = null where account_id = $1 and sid = $2 returning sid', [w.accountId, sid, pinHash]);
  if (!r.length) return fail(res, 404, 'Still saving this student. Try again in a moment.');
  await db.q('delete from sessions where account_id = $1 and sid = $2', [w.accountId, sid]);
  res.json({ pin });
}));

/* ───────── classes students join with a code ───────── */
/* a teacher's class code (made the first time it is shown) */
app.post('/api/classes/:gid/code', needDb, adultOnly, h(async (req, res) => {
  const w = req._who, gid = String(req.params.gid);
  const doc = (await db.q('select doc from workspaces where account_id = $1', [w.accountId]))[0].doc;
  if (!(doc.groups || []).some(g => g && g.id === gid)) return fail(res, 404, 'Still saving this class. Try again in a moment.');
  res.json({ code: await C.codeFor(db.q, w.accountId, gid) });
}));

/* a student joins a class: its code and their first name. No email, no PIN: they are signed in on
   this device, and their teacher sees them on the class page. */
app.post('/api/join', needDb, h(async (req, res) => {
  if (!joinLimit(req.ip)) return fail(res, 429, 'Too many tries from this device. Wait ' + LOCK_MIN + ' minutes, or ask your teacher.');
  const code = str((req.body || {}).code, 12).toUpperCase().replace(/[^A-Z0-9]/g, ''), name = C.cleanName((req.body || {}).name);
  const nope = 'That class code doesn’t work. Check it with your teacher and try again.';
  if (!C.CLASS_CODE.test(code)) return fail(res, 400, nope);
  if (!/\p{L}/u.test(name)) return fail(res, 400, 'Please type your first name.');
  const cc = (await db.q('select account_id, gid from class_codes where code = $1', [code]))[0];
  if (!cc) return demoJoin(req, res, code, name, nope);
  const acct = (await db.q('select * from accounts where id = $1', [cc.account_id]))[0];
  const bill = billing.summary(acct);
  if (planRequired() && !bill.paid) return fail(res, 403, 'This class isn’t open yet. Ask your teacher.');
  const out = await db.tx(async q => {
    const cur = (await q('select doc, version from workspaces where account_id = $1 for update', [cc.account_id]))[0];
    const doc = cur.doc, g = (doc.groups || []).find(x => x && x.id === cc.gid);
    if (!g) return { gone: true };
    g.students = g.students || []; doc.assigned = doc.assigned || {};
    const inClass = g.students.map(sid => doc.students.find(s => s.id === sid)).filter(Boolean);
    if (inClass.some(s => s.name.trim().toLowerCase() === name.toLowerCase())) return { taken: true };
    if (bill.limit && doc.students.length >= bill.limit) return { full: true };
    if (doc.students.length >= 600) return { full: true };
    const sid = C.nextSid(doc);
    doc.students.push({ id: sid, name, level: C.classLevel(doc, g), avatar: doc.students.length % 12, joined: new Date().toISOString(), joinedWithCode: true });
    C.enroll(doc, g, sid);
    const codes = await C.addRows(q, cc.account_id, [sid]);
    doc.students[doc.students.length - 1].code = codes[sid];
    await q('update workspaces set doc = $2::jsonb, version = $3, updated_at = now() where account_id = $1', [cc.account_id, JSON.stringify(doc), cur.version + 1]);
    return { sid, className: g.name };
  });
  if (out.gone) return fail(res, 404, nope);
  if (out.taken) return res.status(409).json({ error: 'Someone in this class already joined as ' + name + '. If that’s you, ask your teacher for your access code and PIN. If it’s someone else, add the first letter of your last name, like “' + name + ' ' + 'R.”', taken: true });
  if (out.full) return fail(res, 403, 'This class is full. Ask your teacher.');
  await startSession(req, res, cc.account_id, out.sid);
  res.json({ ok: true, className: out.className });
}));

/* ───────── demo classes ─────────
   A class in the demo lives in the teacher's browser. So that its code works on students' own devices
   too, the server keeps a small copy: the class's name, level and practices, and the students who
   joined with their progress. Only the browser that made it (it holds a secret token) can read it,
   and each student's device holds its own key. Removed 30 days after it was last used. */
const demoLimit = A.limiter(60, LOCK_MIN * 60000);
const DEMO_STUDENTS = 60;
const practiceIds = v => (Array.isArray(v) ? v : []).filter(x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(x)).slice(0, 100);
function demoSettings(b) {
  b = isObj(b) ? b : {};
  return { name: str(b.name, 60) || 'My class', level: C.LEVELS.indexOf(b.level) >= 0 ? b.level : 'middle', assigned: practiceIds(b.assigned), optional: practiceIds(b.optional), family: b.family === true };
}
const demoView = d => ({ name: d.name, level: d.level, assigned: d.assigned || [], optional: d.optional || [], family: !!d.family });
const demoCode = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);

/* the demo teacher's browser asks for a code for one of its classes (the code it already shows, if free) */
app.post('/api/demo/classes', needDb, h(async (req, res) => {
  if (!demoLimit(req.ip)) return fail(res, 429, 'Too many new classes from this device. Wait ' + LOCK_MIN + ' minutes.');
  const b = req.body || {}, token = A.newToken(), want = demoCode(b.want);
  db.q("delete from demo_classes where updated_at < now() - interval '30 days'").catch(() => {});
  for (let i = 0; i < 30; i++) {
    const c = i === 0 && C.CLASS_CODE.test(want) ? want : C.newClassCode();
    if ((await db.q('select 1 from class_codes where code = $1', [c])).length) continue;
    const r = await db.q('insert into demo_classes (code, token_hash, data) values ($1, $2, $3::jsonb) on conflict do nothing returning code',
      [c, A.tokenHash(token), JSON.stringify(Object.assign(demoSettings(b), { students: [], next: 1 }))]);
    if (r.length) return res.json({ code: c, token });
  }
  fail(res, 500, 'Could not make a class code.');
}));
// Only the demo device that made a family invitation can revoke it.
app.post('/api/demo/classes/:code/remove-family', needDb, h(async (req,res)=>{
  await db.q("delete from demo_classes where code=$1 and token_hash=$2 and data->>'family'='true'",
    [demoCode(req.params.code),A.tokenHash(str(req.body?.token,200))]);
  res.json({ok:true});
}));
/* the demo teacher's class page, every few seconds: sends the class's settings, gets back who joined and their progress */
app.post('/api/demo/classes/:code/sync', needDb, h(async (req, res) => {
  const code = demoCode(req.params.code), b = req.body || {};
  const row = (await db.q('select token_hash, data from demo_classes where code = $1', [code]))[0];
  if (!row || row.token_hash !== A.tokenHash(str(b.token, 200))) return fail(res, 404, 'This demo class has ended.');
  await db.q('update demo_classes set data = data || $2::jsonb, updated_at = now() where code = $1', [code, JSON.stringify(demoSettings(b))]);
  res.json({ students: (row.data.students || []).map(s => ({ id: s.id, name: s.name, joined: s.joined, progress: s.progress || {} })) });
}));
/* a student joins a demo class: their device keeps the practice, and sends it back with its key */
async function demoJoin(req, res, code, name, nope) {
  const key = A.newToken();
  const out = await db.tx(async q => {
    const row = (await q('select data from demo_classes where code = $1 for update', [code]))[0];
    if (!row) return null;
    const d = row.data; d.students = d.students || [];
    if (d.students.some(s => s.name.toLowerCase() === name.toLowerCase())) return { taken: true };
    if (d.students.length >= DEMO_STUDENTS) return { full: true };
    const n = Number(d.next) || d.students.length + 1, id = 'j' + n;
    d.next = n + 1;
    d.students.push({ id, name, joined: new Date().toISOString(), key: A.tokenHash(key), progress: {} });
    await q('update demo_classes set data = $2::jsonb, updated_at = now() where code = $1', [code, JSON.stringify(d)]);
    return { id, d };
  });
  if (!out) return fail(res, 404, nope);
  if (out.taken) return res.status(409).json({ error: 'Someone in this class already joined as ' + name + '. Add the first letter of your last name, like “' + name + ' R.”', taken: true });
  if (out.full) return fail(res, 403, 'This class is full. Ask your teacher.');
  res.json({ ok: true, demo: true, code, sid: out.id, key, name, className: out.d.name, class: demoView(out.d) });
}
/* a student in a demo class saves their practice; gets back the class's practices, in case the teacher changed them */
app.post('/api/demo/join/:code', needDb, h(async (req, res) => {
  const code = demoCode(req.params.code), b = req.body || {}, sid = str(b.sid, 12), kh = A.tokenHash(str(b.key, 200));
  if (b.progress !== undefined && (!isObj(b.progress) || bytes(b.progress) > 100000)) return fail(res, 400, 'Progress is not in the right shape.');
  const out = await db.tx(async q => {
    const row = (await q('select data from demo_classes where code = $1 for update', [code]))[0];
    const s = row && (row.data.students || []).find(x => x.id === sid && x.key === kh);
    if (!s) return null;
    if (isObj(b.progress)) {
      s.progress = b.progress;
      await q('update demo_classes set data = $2::jsonb, updated_at = now() where code = $1', [code, JSON.stringify(row.data)]);
    }
    return row.data;
  });
  if (!out) return fail(res, 404, 'This class has ended. Ask your teacher for a new code.');
  res.json({ class: demoView(out) });
}));

/* the sample class: fills a class with 30 sample students and their practice, for trying the teacher
   view. Only for accounts listed in the SAMPLE_STUDENTS variable (none unless it is set). */
app.post('/api/classes/:gid/sample', needDb, adultOnly, h(async (req, res) => {
  const w = req._who, gid = String(req.params.gid);
  if (!C.sampleAllowed(w.email)) return fail(res, 404, 'Not found.');
  const byId = {};
  content.readFiles().forEach(r => { byId[r.id] = r.data; });
  const out = await db.tx(async q => {
    const cur = (await q('select doc, version from workspaces where account_id = $1 for update', [w.accountId]))[0];
    const doc = cur.doc, g = (doc.groups || []).find(x => x && x.id === gid);
    if (!g) return null;
    doc.assigned = doc.assigned || {};
    const add = C.sampleStudents(doc, g, Math.max(1, Math.min(40, Number((req.body || {}).n) || 30)), id => byId[id]);
    const codes = await C.addRows(q, w.accountId, add.sids);
    doc.students.forEach(s => { if (codes[s.id]) s.code = codes[s.id]; });
    for (const sid of add.sids) await q('update students set progress = $3::jsonb where account_id = $1 and sid = $2', [w.accountId, sid, JSON.stringify(add.progress[sid])]);
    await q('update workspaces set doc = $2::jsonb, version = $3, updated_at = now() where account_id = $1', [w.accountId, JSON.stringify(doc), cur.version + 1]);
    return add.sids.length;
  });
  if (out == null) return fail(res, 404, 'Still saving this class. Try again in a moment.');
  res.json(Object.assign({ added: out }, await fullState(db.q, w.accountId)));
}));

app.use('/api', (req, res) => fail(res, 404, 'Not found.'));

/* ───────── the app ───────── */
/* every stylesheet, script and icon the page loads gets ?v=<fingerprint of the file>, so after a
   deploy browsers fetch the new copy instead of reusing an old one they kept */
const fingerprints = {};
function fingerprint(rel) {
  if (!(rel in fingerprints)) {
    try { fingerprints[rel] = require('crypto').createHash('sha1').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 10); }
    catch (e) { fingerprints[rel] = ''; }
  }
  return fingerprints[rel];
}
function versioned(html) {
  return html.replace(/(href|src)="((?:css|js|audio|img)\/[^"?#]+)"/g, (m, attr, rel) => {
    const v = fingerprint(rel);
    return v ? attr + '="' + rel + '?v=' + v + '"' : m;
  });
}
function indexHtml(req) {
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  /* link previews need the picture's full address */
  if (req) html = html.replace('content="img/share.png"', 'content="' + billing.siteUrl(req) + '/img/share.png"');
  if (db) {
    /* with a database, the scenarios come from it rather than from the content files */
    html = html.replace(/\s*<script src="js\/data-faith\.js"><\/script>/, '').replace(/\s*<script src="js\/levels-\d+\.js"><\/script>/g, '')
      .replace(/\s*<!-- packs -->[\s\S]*?<!-- \/packs -->/, '').replace(/\s*<script src="js\/packs\/[^"]+"><\/script>/g, '')
      .replace('<script src="audio/voices.js"></script>', '<script src="content.js"></script>\n  <script src="audio/voices.js"></script>');
  }
  return versioned(html);
}
app.get(['/', '/index.html'], (req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.type('html').send(indexHtml(req));
});
app.get('/content.js', h(async (req, res) => {
  if (!db) return res.status(404).type('js').send('/* no database */');
  if (!contentJs || Date.now() - contentAt > 60000) {
    const next = await content.script(db), tag = '"' + require('crypto').createHash('sha1').update(next).digest('hex').slice(0, 20) + '"';
    if (tag !== contentTag) { contentTag = tag; contentZip = {}; }
    contentJs = next; contentAt = Date.now();
  }
  /* the library is big: it goes out compressed, and a browser that already has this copy is told so */
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('ETag', contentTag);
  res.setHeader('Vary', 'Accept-Encoding');
  if (req.headers['if-none-match'] === contentTag) return res.status(304).end();
  const kind = encodingFor(req);
  res.type('js');
  if (!kind) return res.send(contentJs);
  if (!contentZip[kind]) contentZip[kind] = squeeze(Buffer.from(contentJs, 'utf8'), kind);
  res.setHeader('Content-Encoding', kind);
  res.send(contentZip[kind]);
}));
/* scripts and styles go out compressed too; the compressed copy of each file is kept until the file changes */
function encodingFor(req) {
  const enc = String(req.headers['accept-encoding'] || '');
  return /\bbr\b/.test(enc) ? 'br' : /\bgzip\b/.test(enc) ? 'gzip' : '';
}
function squeeze(buf, kind) {
  return kind === 'br' ? zlib.brotliCompressSync(buf, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: buf.length } }) : zlib.gzipSync(buf, { level: 8 });
}
const zipped = {};
function compressed(dir) {
  const base = path.join(ROOT, dir) + path.sep;
  return (req, res, next) => {
    const kind = encodingFor(req);
    let rel = '';
    try { rel = decodeURIComponent(req.path); } catch (e) { return next(); }
    if (!kind || (req.method !== 'GET' && req.method !== 'HEAD') || !/\.(js|css|json|svg)$/.test(rel) || req.headers.range) return next();
    const file = path.join(base, rel);
    if (file.indexOf(base) !== 0) return next();
    fs.stat(file, (err, st) => {
      if (err || !st.isFile() || st.size < 1024) return next();
      const tag = 'W/"' + st.size.toString(16) + '-' + Math.round(st.mtimeMs).toString(16) + '-' + kind + '"', key = file + '|' + kind;
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('ETag', tag);
      res.setHeader('Cache-Control', 'public, max-age=0');
      if (req.headers['if-none-match'] === tag) return res.status(304).end();
      const send = buf => { res.setHeader('Content-Encoding', kind); res.type(path.extname(file)); if (req.method === 'HEAD') { res.setHeader('Content-Length', buf.length); return res.end(); } res.send(buf); };
      if (zipped[key] && zipped[key].tag === tag) return send(zipped[key].buf);
      fs.readFile(file, (e2, raw) => {
        if (e2) return next();
        zipped[key] = { tag: tag, buf: squeeze(raw, kind) };
        send(zipped[key].buf);
      });
    });
  };
}
app.use('/css', compressed('css'));
app.use('/runner-lib', express.static(path.join(ROOT, 'node_modules/three/build'), { index: false }));
app.use('/js', compressed('js'));
app.use('/css', express.static(path.join(ROOT, 'css'), { index: false }));
app.use('/js', express.static(path.join(ROOT, 'js'), { index: false }));
app.use('/audio', express.static(path.join(ROOT, 'audio'), { index: false, maxAge: '7d' }));
app.use('/img', express.static(path.join(ROOT, 'img'), { index: false, maxAge: '7d' }));
app.get('/favicon.ico', (req, res) => res.sendFile(path.join(ROOT, 'img', 'favicon.ico'), { maxAge: '7d' }));
app.use((req, res) => res.status(404).type('text').send('Not found'));

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err.type === 'entity.parse.failed' || err.type === 'entity.too.large') return fail(res, 400, 'That request could not be read.');
  console.error(err);
  fail(res, 500, 'Something went wrong on the server. Try again.');
});

async function start() {
  db = await DB.open();
  if (db) {
    await DB.migrate(db);
    if (!/^(off|false|0)$/i.test(process.env.SEED_SCENARIOS || '')) {
      const s = await content.seed(db);
      console.log('Scenarios in the database: ' + s.total + ' (' + s.added + ' added, ' + s.updated + ' updated from the content files)');
    }
  }
  return new Promise(resolve => {
    const srv = app.listen(PORT, () => {
      console.log('ChoiceLabs is running on port ' + PORT + (db ? ' with a ' + db.kind + ' database' : ' as the demo only (no database)'));
      if (db && require.main === module) billing.selfCheck().catch(e => console.error('Stripe check failed:', e.message));
      resolve(srv);
    });
  });
}

/* a stray error somewhere is written to the log instead of stopping the whole site */
if (require.main === module) {
  process.on('unhandledRejection', e => console.error('Unhandled error:', e));
  process.on('uncaughtException', e => console.error('Uncaught error:', e));
}
if (require.main === module) start().catch(e => { console.error('ChoiceLabs could not start:', e); process.exit(1); });

module.exports = { app, start, getDb: () => db };
