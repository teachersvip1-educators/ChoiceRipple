/* Looking after accounts from a terminal (on Railway: `railway ssh` into the ChoiceLabs service first).
     npm run admin -- list                         accounts, with how many students each has
     npm run admin -- reset-password <email>       makes a new temporary password and prints it
     npm run admin -- set-plan <email> member      turns on members-only previews for that account (or: free)
     npm run admin -- enquiries                    School Plan enquiries waiting for a reply (add: all)
     npm run admin -- answered <number>            marks an enquiry answered
     npm run admin -- seed                         saves the scenarios from the content files into the database now */
'use strict';
const DB = require('./db');
const A = require('./auth');
const content = require('./content');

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
  } else {
    console.log('Commands: list · reset-password <email> · set-plan <email> member|free · enquiries [all] · answered <number> · stripe-check · seed');
  }
  await db.close();
})().catch(e => { console.error(e.message); process.exit(1); });
