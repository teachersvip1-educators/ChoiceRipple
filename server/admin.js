/* Looking after accounts from a terminal (on Railway: `railway ssh` into the ChoiceLabs service first).
     npm run admin -- list                         accounts, with how many students each has
     npm run admin -- reset-password <email>       makes a new temporary password and prints it
     npm run admin -- set-plan <email> member      turns on members-only previews for that account (or: free)
     npm run admin -- enquiries                    School Plan enquiries waiting for a reply (add: all)
     npm run admin -- answered <number>            marks an enquiry answered
     npm run admin -- seed                         saves the scenarios from the content files into the database now
     npm run admin -- sample-class <email> [n]     adds n sample students (30 if left out), with practice, to that
                                                   teacher's first class: for showing or trying the teacher view */
'use strict';
const DB = require('./db');
const A = require('./auth');
const content = require('./content');
const C = require('./classes');

(async () => {
  const [cmd, email, arg] = process.argv.slice(2);
  const db = await DB.open();
  if (!db) throw new Error('No database. Set DATABASE_URL.');
  await DB.migrate(db);
  const find = async () => {
    const a = (await db.q('select id, email, name from accounts where email = $1', [String(email || '').trim().toLowerCase()]))[0];
    if (!a) throw new Error('No account with the email ' + email);
    return a;
  };
  if (cmd === 'list') {
    const rows = await db.q(`select a.email, a.name, a.role, a.plan, a.billing_plan, a.billing_status, a.created_at, a.last_login_at, count(s.sid)::int as students
      from accounts a left join students s on s.account_id = a.id group by a.id order by a.created_at`);
    rows.forEach(r => console.log([r.email, r.name, r.role, r.plan + (r.billing_plan ? ' · Stripe: ' + r.billing_plan + ' (' + r.billing_status + ')' : ''), r.students + ' students', 'joined ' + r.created_at.toISOString().slice(0, 10),
      'last login ' + (r.last_login_at ? r.last_login_at.toISOString().slice(0, 10) : 'never')].join('  ·  ')));
    console.log(rows.length + ' accounts');
  } else if (cmd === 'reset-password') {
    const a = await find(), pw = A.newPassword();
    await db.q('update accounts set password_hash = $2, failed_logins = 0, locked_until = null where id = $1', [a.id, await A.hash(pw)]);
    await db.q('delete from sessions where account_id = $1 and sid is null', [a.id]);
    console.log('New temporary password for ' + a.email + ': ' + pw + '\nGive it to them privately. Their other sign-ins have been ended.');
  } else if (cmd === 'set-plan') {
    if (arg !== 'member' && arg !== 'free') throw new Error('The plan is member or free.');
    const a = await find();
    await db.q('update accounts set plan = $2 where id = $1', [a.id, arg]);
    console.log(a.email + ' is now on the ' + arg + ' plan.');
  } else if (cmd === 'enquiries') {
    /* School Plan enquiries, newest first; "all" includes the ones already marked answered */
    const rows = await db.q(`select * from enquiries ${email === 'all' ? '' : 'where not answered'} order by created_at desc`);
    rows.forEach(r => console.log('#' + r.id + '  ' + r.created_at.toISOString().slice(0, 10) + (r.answered ? '  (answered)' : '') +
      '\n  ' + r.name + ' <' + r.email + '>  ·  ' + r.role + '\n  ' + r.school + '  ·  ' + r.students + ' students' + (r.message ? '\n  "' + r.message + '"' : '') + '\n'));
    console.log(rows.length + (email === 'all' ? ' enquiries' : ' enquiries waiting for a reply (add "all" to see answered ones too)'));
  } else if (cmd === 'answered') {
    const r = await db.q('update enquiries set answered = true where id = $1 returning id', [Number(email) || 0]);
    console.log(r.length ? 'Enquiry #' + r[0].id + ' is marked answered.' : 'No enquiry #' + email + '.');
  } else if (cmd === 'stripe-check') {
    await require('./billing').selfCheck();
  } else if (cmd === 'seed') {
    const s = await content.seed(db);
    console.log('Scenarios in the database: ' + s.total + ' (' + s.added + ' added, ' + s.updated + ' updated)');
  } else if (cmd === 'sample-class') {
    const a = await find(), byId = {};
    content.readFiles().forEach(r => { byId[r.id] = r.data; });
    const n = await db.tx(async q => {
      const cur = (await q('select doc, version from workspaces where account_id = $1 for update', [a.id]))[0];
      const doc = cur.doc, g = (doc.groups || []).find(x => x && x.kind === 'Class') || (doc.groups || [])[0];
      if (!g) throw new Error(a.email + ' has no class yet.');
      doc.assigned = doc.assigned || {};
      const add = C.sampleStudents(doc, g, Math.max(1, Math.min(40, Number(arg) || 30)), id => byId[id]);
      const codes = await C.addRows(q, a.id, add.sids);
      doc.students.forEach(s => { if (codes[s.id]) s.code = codes[s.id]; });
      for (const sid of add.sids) await q('update students set progress = $3::jsonb where account_id = $1 and sid = $2', [a.id, sid, JSON.stringify(add.progress[sid])]);
      await q('update workspaces set doc = $2::jsonb, version = $3, updated_at = now() where account_id = $1', [a.id, JSON.stringify(doc), cur.version + 1]);
      return add.sids.length + ' sample students added to ' + g.name;
    });
    console.log(n + ' (' + a.email + '). They can be removed from the class page like any student.');
  } else {
    console.log('Commands: list · reset-password <email> · set-plan <email> member|free · enquiries [all] · answered <number> · stripe-check · seed · sample-class <email> [n]');
  }
  await db.close();
})().catch(e => { console.error(e.message); process.exit(1); });
