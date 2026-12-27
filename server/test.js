/* npm test: starts the server with a throwaway in-memory database and walks through sign-up,
   saving, student sign-in with a code and PIN, lockouts, the scenarios, and payments (with a
   pretend Stripe, so nothing goes over the internet and no keys are needed). */
'use strict';
process.env.LOCAL_DB = 'memory';
process.env.PORT = process.env.TEST_PORT || '8799';
/* made-up test values: the pretend Stripe below never calls Stripe */
Object.assign(process.env, {
  STRIPE_SECRET_KEY: 'sk_test_pretend', STRIPE_WEBHOOK_SECRET: 'whsec_pretend',
  STRIPE_PRICE_FAMILY_MONTHLY: 'price_fm', STRIPE_PRICE_FAMILY_YEARLY: 'price_fy', STRIPE_PRICE_SCHOOL_25: 'price_s25', STRIPE_PRICE_SCHOOL_50: 'price_s50'
});
delete process.env.FAMILY_TRIAL_DAYS;
delete process.env.REQUIRE_PLAN;
delete process.env.PAYMENTS;
/* email: a pretend Resend that keeps what would have been sent */
Object.assign(process.env, { RESEND_API_KEY: 're_pretend', EMAIL_FROM: 'ChoiceLabs <hello@example.test>', EMAIL_TO: 'owner@example.test' });
delete process.env.EMAIL_REPLY_TO;
const sent = [];
require('./email').useSender(async m => { sent.push(m); return { id: 'email_' + sent.length }; });
const pause = ms => new Promise(r => setTimeout(r, ms));
const mailTo = (to, re) => sent.filter(m => m.to[0] === to && (!re || re.test(m.subject)));
const assert = require('assert');
const { start, getDb } = require('./index');
const billing = require('./billing');

/* a pretend Stripe: remembers what it was asked, and holds subscriptions the tests set up */
let seq = 0;
const fake = {
  made: [], subs: {}, sessions: {},
  customers: { create: async p => ({ id: 'cus_' + (++seq), email: p.email }) },
  checkout: { sessions: {
    create: async p => { const id = 'cs_test_' + (++seq) + 'abcdef'; fake.made.push(p); fake.sessions[id] = Object.assign({ id, url: 'https://checkout.stripe.test/' + id, status: 'open' }, p); return fake.sessions[id]; },
    retrieve: async id => fake.sessions[id]
  } },
  billingPortal: { sessions: { create: async p => ({ url: 'https://billing.stripe.test/' + p.customer }) } },
  subscriptions: { retrieve: async id => fake.subs[id] },
  webhooks: new (require('stripe'))('sk_test_pretend').webhooks
};
billing.useClient(fake);
const DAY = 86400, now = () => Math.floor(Date.now() / 1000);
function sub(id, customer, price, status, extra) {
  fake.subs[id] = Object.assign({ id, customer, status, cancel_at_period_end: false, metadata: {}, items: { data: [{ price: { id: price }, current_period_end: now() + 30 * DAY }] } }, extra || {});
  return fake.subs[id];
}
/* Stripe calling the webhook, signed the way Stripe signs it */
async function hook(type, object, secret) {
  const payload = JSON.stringify({ id: 'evt_' + (++seq), type, data: { object } });
  const sig = fake.webhooks.generateTestHeaderString({ payload, secret: secret || process.env.STRIPE_WEBHOOK_SECRET });
  const r = await fetch(BASE + '/api/stripe/webhook', { method: 'POST', headers: { 'content-type': 'application/json', 'stripe-signature': sig }, body: payload });
  return r.status;
}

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
    ok(/content\.js/.test(r.text) && !/levels-1\.js/.test(r.text) && !/js\/packs\//.test(r.text) && /js\/topics-more\.js/.test(r.text), 'index.html loads the scenarios from the database, not from the content files');
    ok(/href="css\/styles\.css\?v=[0-9a-f]{10}"/.test(r.text) && /src="js\/app\.js\?v=[0-9a-f]{10}"/.test(r.text) && /src="img\/logo-header-dark\.png\?v=/.test(r.text) && /src="content\.js"/.test(r.text),
      'stylesheets, scripts and images carry a version, so a deploy never mixes old and new files');
    r = await anon('GET', '/content.js');
    /* what the content files hold: the first 48, plus every pack in js/packs */
    const inFiles = require('./content').readFiles(), total = inFiles.length, faithN = inFiles.filter(x => x.data.verse).length;
    let n = 0, lv = 0;
    const faith = { high: 0, adult: 0, verse: 0 };
    require('vm').runInNewContext(r.text, { CRData: { load: (list, w) => {
      n = list.length; lv = Object.keys(w).filter(id => w[id].upper && w[id].early).length;
      list.forEach(sc => {
        const ok3 = k => w[sc.id] && w[sc.id][k] && sc.choices.every(c => { const x = (w[sc.id][k].choices || {})[c.id]; return x && x.label && x.impact && x.next && x.close; });
        if (ok3('high')) faith.high++; if (ok3('adult')) faith.adult++; if (sc.verse && sc.verse.ref && /^[1-3]?[A-Z]{2,3}\.\d+\.\d+(-\d+)?$/.test(sc.verse.usfm)) faith.verse++;
      });
    } } });
    ok(total >= 48 && n === total && lv === total, 'content.js has all ' + total + ' scenarios, each with K-2 and Grades 3-5 wording (' + n + ', ' + lv + ')');
    ok(faithN >= 16 && faith.high === faithN && faith.adult === faithN && faith.verse === faithN, 'the ' + faithN + ' faith-based scenarios also have High school and Adult wording, and a scripture (' + JSON.stringify(faith) + ')');
    ok((await getDb().q('select count(*)::int as n from scenarios where active'))[0].n === total, 'the scenarios table has ' + total + ' rows');
    {
      const http = require('http');
      const raw = (headers) => new Promise((res, rej) => http.get(BASE + '/content.js', { headers }, x => { const b = []; x.on('data', d => b.push(d)); x.on('end', () => res({ status: x.statusCode, headers: x.headers, size: Buffer.concat(b).length })); }).on('error', rej));
      const plain = await raw({}), zip = await raw({ 'accept-encoding': 'gzip' }), again = await raw({ 'accept-encoding': 'gzip', 'if-none-match': zip.headers.etag });
      ok(zip.headers['content-encoding'] === 'gzip' && zip.size < plain.size / 2 && !plain.headers['content-encoding'], 'content.js goes out compressed to browsers that ask (' + plain.size + ' → ' + zip.size + ' bytes)');
      ok(!!zip.headers.etag && again.status === 304 && again.size === 0, 'a browser that already has the scenarios is not sent them again');
      const js = await new Promise((res, rej) => http.get(BASE + '/js/app.js', { headers: { 'accept-encoding': 'br, gzip' } }, x => { x.resume(); x.on('end', () => res(x.headers)); }).on('error', rej));
      ok(js['content-encoding'] === 'br' && /javascript/.test(js['content-type'] || ''), 'scripts go out compressed');
    }
    r = await anon('GET', '/server/index.js');
    ok(r.status === 404, 'server code is not served');
    r = await anon('POST', '/api/login', { email: 'a@b.co', password: 'x' }, { 'X-ChoiceLab': '' });
    ok(r.status === 403, 'a change without the ChoiceLabs header is refused');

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
    r = await kid('PUT', '/api/me', { progress: prog, name: 'Kiddo', look: { skin: 'b', glasses: 1, tc2: '#ffffff' } });
    ok(r.status === 200, 'the student saves progress and their character');
    const ticket={sid:'s1',id:'joke',finishedAt:prog.joke.tries[0].at};
    r=await kid('POST','/api/runner/start',ticket);
    ok(r.status===409,'an assignment or legacy attempt alone does not provide a run');
    await kid('PUT','/api/me',{progress:{joke:{...prog.joke,finishedAt:ticket.finishedAt},_runner:{pass:'joke'}}});
    r=await kid('POST','/api/runner/start',{...ticket,sid:'s2'});
    ok(r.status===403,'another student cannot use the reflection');
    r=await kid('POST','/api/runner/start',{...ticket,id:'wronganswer'});
    ok(r.status===409,'a run must use the scenario just completed');
    const starts=await Promise.all([1,2].map(()=>kid('POST','/api/runner/start',ticket)));
    ok(starts.map(r=>r.status).sort().join(',')==='200,409','a reflection can only start one run across two tabs');
    const interrupted={joke:{...prog.joke,finishedAt:ticket.finishedAt},_runner:{pass:null,count:1}};
    await kid('PUT','/api/me',{progress:interrupted});
    r=await kid('POST','/api/runner/start',{...ticket,token:'tab'});
    ok(r.status===200,'an older run with no result can recover the reflection');
    r=await kid('POST','/api/runner/start',{...ticket,token:'other'});
    ok(r.status===409,'the interrupted run can only be claimed once');
    interrupted._runner.recent=[{at:ticket.finishedAt}];
    await kid('PUT','/api/me',{progress:interrupted});
    r=await kid('POST','/api/runner/start',ticket);
    ok(r.status===409,'an ended run cannot be claimed as an interrupted run');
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

    /* ───── payments ───── */
    const payer = client(), school = client();
    /* the payments switch is off until Stripe is ready, whatever keys are set */
    r = await anon('GET', '/api/me');
    ok(r.json.pay.length === 0 && r.json.trialDays === 0, 'payments switched off: nothing can be bought and no trial is offered, even with Stripe keys set');
    process.env.REQUIRE_PLAN = 'on';
    r = await other('GET', '/api/me');
    ok(r.json.planRequired === false && r.json.who.billing.trialDays === 0 && r.json.who.billing.manage === false, 'payments switched off: no plan is needed, even with REQUIRE_PLAN=on');
    r = await other('POST', '/api/billing/checkout', { plan: 'family-monthly' });
    ok(r.status === 503, 'payments switched off: checkout is refused');
    delete process.env.REQUIRE_PLAN;
    process.env.PAYMENTS = 'on';
    r = await anon('GET', '/api/me');
    ok(r.json.pay.length === 4 && r.json.trialDays === 7, 'signed out: the four plans can be bought and the Family Plan has a 7-day trial');
    r = await anon('POST', '/api/billing/checkout', { plan: 'family-monthly' });
    ok(r.status === 401, 'checkout needs an account');
    await payer('POST', '/api/signup', { name: 'Paula Payer', email: 'paula@example.test', password: 'test-pass-321', role: 'parent' });
    const payerId = (await getDb().q("select id from accounts where email = 'paula@example.test'"))[0].id;
    r = await payer('GET', '/api/me');
    ok(r.json.who.billing.paid === false && r.json.who.billing.trialDays === 7, 'a new parent has no plan yet and can have the free trial');
    r = await payer('POST', '/api/billing/checkout', { plan: 'family-monthly' }, { 'X-ChoiceLab': '' });
    ok(r.status === 403, 'checkout without the ChoiceLabs header is refused');
    r = await payer('POST', '/api/billing/checkout', { plan: 'gold' });
    ok(r.status === 400, 'an unknown plan is refused');
    r = await payer('POST', '/api/billing/checkout', { plan: 'family-monthly' });
    let made = fake.made[fake.made.length - 1];
    ok(r.status === 200 && /^https:\/\/checkout\.stripe\.test\//.test(r.json.url), 'checkout returns Stripe’s checkout page');
    ok(made.mode === 'subscription' && made.line_items[0].price === 'price_fm' && made.client_reference_id === String(payerId) && /^cus_/.test(made.customer),
      'the checkout is a subscription to the monthly price, for this account’s Stripe customer');
    ok(made.subscription_data.trial_period_days === 7 && made.payment_method_collection === 'always', 'the Family Plan checkout has the 7-day trial and asks for a card');
    ok(/#\/pricing\/thanks\/\{CHECKOUT_SESSION_ID\}$/.test(made.success_url) && /#\/pricing$/.test(made.cancel_url), 'Stripe sends people back to the Pricing page');
    const cust = made.customer, cs = r.json.url.split('/').pop();

    /* the checkout finishes: a trialing subscription */
    const trialEnd = now() + 7 * DAY;
    sub('sub_fam', cust, 'price_fm', 'trialing', { trial_end: trialEnd, metadata: { account_id: String(payerId) } });
    Object.assign(fake.sessions[cs], { status: 'complete', subscription: 'sub_fam', customer: cust });
    r = await school('POST', '/api/signup', { name: 'Sam School', email: 'sam@example.test', password: 'test-pass-654', role: 'teacher' });
    r = await school('POST', '/api/billing/confirm', { session: cs });
    ok(r.status === 403, 'another account cannot claim someone else’s checkout');
    r = await payer('POST', '/api/billing/confirm', { session: cs });
    let bl = r.json.billing;
    ok(r.status === 200 && bl.paid && bl.status === 'trialing' && bl.plan === 'family-monthly' && Math.abs(Date.parse(bl.renews) / 1000 - trialEnd) < 2,
      'back from checkout: the trial is on, and the first charge date is the end of the trial');
    ok(bl.trialDays === 0 && bl.manage === true, 'the trial can’t be used twice, and Manage billing is offered');

    /* Stripe's webhook */
    ok(await hook('customer.subscription.updated', fake.subs.sub_fam, 'whsec_wrong') === 400, 'a webhook with a wrong signature is refused');
    sub('sub_fam', cust, 'price_fm', 'active', { metadata: { account_id: String(payerId) } });
    ok(await hook('customer.subscription.updated', fake.subs.sub_fam) === 200, 'a signed webhook is accepted (it needs no ChoiceLabs header)');
    r = await payer('GET', '/api/me');
    ok(r.json.who.billing.status === 'active' && r.json.who.paid === true, 'after the trial, the paid plan shows as active');
    r = await payer('POST', '/api/billing/portal');
    ok(r.status === 200 && r.json.url.indexOf(cust) > 0, 'Manage billing opens Stripe’s billing page for this customer');
    r = await payer('POST', '/api/billing/checkout', { plan: 'family-yearly' });
    ok(r.status === 200 && r.json.portal === true, 'someone already subscribed is sent to Manage billing instead of paying twice');
    sub('sub_fam', cust, 'price_fm', 'canceled', { metadata: { account_id: String(payerId) } });
    await hook('customer.subscription.deleted', fake.subs.sub_fam);
    r = await payer('GET', '/api/me');
    ok(r.json.who.paid === false && r.json.who.billing.plan === null && r.json.who.billing.trialDays === 0, 'a cancelled plan ends, and no second free trial is offered');
    r = await payer('POST', '/api/billing/checkout', { plan: 'family-monthly' });
    made = fake.made[fake.made.length - 1];
    ok(r.status === 200 && !made.subscription_data.trial_period_days && made.customer === cust, 'subscribing again: no trial, same Stripe customer');

    /* School Plan: no trial, and a limit of 25 students */
    r = await school('POST', '/api/billing/checkout', { plan: 'school-25' });
    made = fake.made[fake.made.length - 1];
    ok(r.status === 200 && made.line_items[0].price === 'price_s25' && !made.subscription_data.trial_period_days, 'the School Plan checkout has no free trial');
    const schoolId = (await getDb().q("select id from accounts where email = 'sam@example.test'"))[0].id;
    await hook('checkout.session.completed', { mode: 'subscription', client_reference_id: String(schoolId), customer: made.customer, subscription: sub('sub_sch', made.customer, 'price_s25', 'active').id });
    r = await school('GET', '/api/me');
    ok(r.json.who.billing.plan === 'school-25' && r.json.who.billing.limit === 25, 'a completed checkout reaches the account through the webhook alone');
    r = await school('GET', '/api/state');
    const sdoc = r.json.doc;
    for (let i = 1; i <= 26; i++) sdoc.students.push({ id: 's' + i, name: 'Student ' + i, level: 'middle', look: {} });
    r = await school('PUT', '/api/state', { version: r.json.version, doc: sdoc, progress: {} });
    ok(r.status === 403 && r.json.limit === 25 && r.json.doc.students.length === 0, 'a 26th student is refused on the 25-student plan, and the saved list comes back');
    sdoc.students.pop();
    r = await school('PUT', '/api/state', { version: r.json.version, doc: sdoc, progress: {} });
    ok(r.status === 200 && Object.keys(r.json.codes).length === 25, '25 students fit on the 25-student plan');

    /* ───── the requirePlan switch ───── */
    const fresh = client(), freshKid = client();
    await fresh('POST', '/api/signup', { name: 'Fran Fresh', email: 'fran@example.test', password: 'test-pass-987', role: 'parent' });
    r = await fresh('GET', '/api/me');
    ok(r.json.planRequired === false, 'requirePlan is off unless it is switched on');
    r = await fresh('GET', '/api/state');
    const fdoc = r.json.doc;
    fdoc.students.push({ id: 's1', name: 'Fay', level: 'early', look: {} }); fdoc.family.push('s1');
    fdoc.assigned.s1 = [{ id: 'joke', by: 'parent' }];
    r = await fresh('PUT', '/api/state', { version: r.json.version, doc: fdoc, progress: {} });
    ok(r.status === 200, 'switch off: an account without a plan adds a student and assigns a Lab');
    const fCode = r.json.codes.s1, fPin = r.json.pins.s1;
    let fVersion = r.json.version;

    process.env.REQUIRE_PLAN = 'on';
    r = await fresh('GET', '/api/me');
    ok(r.json.planRequired === true && r.json.who.paid === false, 'switch on: the app is told a plan is needed, and this account has none');
    fdoc.students.push({ id: 's2', name: 'Finn', level: 'early', look: {} }); fdoc.family.push('s2');
    r = await fresh('PUT', '/api/state', { version: fVersion, doc: fdoc, progress: {} });
    ok(r.status === 403 && r.json.plan === true && r.json.doc.students.length === 1, 'switch on, no plan: a new student is refused and the saved list comes back');
    fdoc.students.pop(); fdoc.family.pop();
    fdoc.assigned.s1.push({ id: 'shared-snack', by: 'parent' });
    r = await fresh('PUT', '/api/state', { version: fVersion, doc: fdoc, progress: {} });
    ok(r.status === 403 && /Assigning Labs/.test(r.json.error), 'switch on, no plan: a new assignment is refused');
    fdoc.assigned.s1 = []; fdoc.students[0].name = 'Fay F';
    r = await fresh('PUT', '/api/state', { version: fVersion, doc: fdoc, progress: {} });
    ok(r.status === 200, 'switch on, no plan: removing an assignment and renaming a student still save');
    fVersion = r.json.version;
    r = await freshKid('POST', '/api/student/login', { code: fCode, pin: fPin });
    ok(r.status === 200, 'switch on, no plan: the student can still sign in');
    r = await freshKid('PUT', '/api/me', { progress: { joke: { tries: [{ c: 'speak', at: new Date().toISOString() }] } } });
    ok(r.status === 200, 'switch on, no plan: the student can still save their practice');
    r = await school('GET', '/api/state');
    const sd = r.json.doc; sd.assigned.s1 = [{ id: 'joke', by: 'teacher' }];
    r = await school('PUT', '/api/state', { version: r.json.version, doc: sd, progress: {} });
    ok(r.status === 200, 'switch on: an account with a paid plan assigns as usual');
    await getDb().q("update accounts set plan = 'member' where email = 'fran@example.test'");
    fdoc.assigned.s1 = [{ id: 'joke', by: 'parent' }];
    r = await fresh('PUT', '/api/state', { version: fVersion, doc: fdoc, progress: {} });
    ok(r.status === 200, 'switch on: an account given the member plan by hand has access');
    process.env.REQUIRE_PLAN = 'off';

    /* ───── MEMBER_EMAILS: the owner's account has everything without paying ───── */
    r = await other('GET', '/api/me');
    ok(r.json.who.paid === false, 'an account without a plan is not a member');
    process.env.MEMBER_EMAILS = 'someone@example.test, TESS@example.test';
    r = await other('GET', '/api/me');
    ok(r.json.who.paid === true && r.json.who.billing.byHand === true, 'an email listed in MEMBER_EMAILS has full access');
    delete process.env.MEMBER_EMAILS;

    /* ───── class codes: students join with a code and their first name ───── */
    const teach = client(), j1 = client(), j2 = client(), j3 = client();
    r = await teach('POST', '/api/signup', { name: 'Cole Class', email: 'cole@example.test', password: 'test-pass-1122', role: 'teacher' });
    ok(r.status === 200 && r.json.role === 'teacher' && r.json.gid === 'g1', 'a new teacher is sent straight to their first class');
    r = await teach('GET', '/api/state');
    const tg = (r.json.doc.groups || [])[0];
    ok(tg && tg.id === 'g1' && tg.kind === 'Class' && tg.assigned.length===0 && tg.optional.length===0, 'a new class starts with no automatic assignments');
    r = await teach('POST', '/api/classes/g1/code');
    const cCode = r.json && r.json.code;
    ok(r.status === 200 && /^[A-Z2-9]{5}$/.test(cCode), 'the class has a 5-letter class code (' + cCode + ')');
    r = await teach('POST', '/api/classes/g1/code');
    ok(r.json.code === cCode, 'asking again gives the same code');
    r = await teach('POST', '/api/classes/g9/code');
    ok(r.status === 404, 'a class that is not saved yet has no code');
    r = await anon('POST', '/api/classes/g1/code');
    ok(r.status === 401, 'only the teacher can ask for the code');
    r = await j1('POST', '/api/join', { code: 'ZZZZ', name: 'Ana' });
    ok(r.status === 400, 'a code of the wrong length is refused');
    r = await j1('POST', '/api/join', { code: cCode === 'ZZZZZ' ? 'YYYYY' : 'ZZZZZ', name: 'Ana' });
    ok(r.status === 404 && /doesn’t work/.test(r.json.error), 'an unknown class code is refused');
    r = await j1('POST', '/api/join', { code: cCode, name: '  12 ' });
    ok(r.status === 400 && /first name/.test(r.json.error), 'a name with no letters is refused');
    r = await j1('POST', '/api/join', { code: cCode.toLowerCase(), name: 'ana' });
    ok(r.status === 200 && r.json.className === tg.name, 'a student joins with the code (any capitals) and their first name');
    r = await j1('GET', '/api/me');
    ok(r.json.who && r.json.who.type === 'student', 'and is signed in on that device, with no email or PIN');
    r = await j1('GET', '/api/state');
    ok(r.json.doc.students.length === 1 && r.json.doc.students[0].name === 'Ana' && r.json.doc.assigned[r.json.doc.students[0].id].length === tg.assigned.length,
      'the student sees their own name, capitalized, and the class’s practices');
    r = await j2('POST', '/api/join', { code: cCode, name: 'ANA' });
    ok(r.status === 409 && r.json.taken === true, 'a second Ana in the class is asked to add a last initial');
    r = await j2('POST', '/api/join', { code: cCode, name: 'Ana R' });
    ok(r.status === 200, 'Ana R joins');
    await j2('PUT','/api/me',{progress:{...prog,incomplete:{tries:[{c:'wait'}]},_runner:{count:12}}});
    r=await j1('GET','/api/practice-board');
    ok(r.status===200 && JSON.stringify(r.json)==='{"scores":[1]}','leaderboard only shares anonymous counts of reflected scenarios');
    r = await teach('GET', '/api/state');
    const tg2 = r.json.doc.groups[0], joined = tg2.students.map(sid => r.json.doc.students.find(s => s.id === sid));
    ok(joined.length === 2 && joined.every(s => s && s.joinedWithCode && /^[A-Z2-9]{6}$/.test(s.code)) && r.json.version >= 3,
      'the teacher sees both students in the class, each with their own access code for another device');
    /* the sample class is off unless SAMPLE_STUDENTS lists the account */
    r = await teach('GET', '/api/me');
    ok(r.json.who.sample === false, 'the sample class tool is hidden by default');
    r = await teach('POST', '/api/classes/g1/sample', {});
    ok(r.status === 404, 'and its route does nothing');
    process.env.SAMPLE_STUDENTS = 'someone@example.test, COLE@example.test';
    r = await teach('GET', '/api/me');
    ok(r.json.who.sample === true, 'an account listed in SAMPLE_STUDENTS sees the tool');
    r = await teach('POST', '/api/classes/g1/sample', { n: 30 });
    const sampled = r.json.doc && r.json.doc.students.filter(s => s.sample);
    ok(r.status === 200 && r.json.added === 30 && sampled.length === 30 && r.json.doc.groups[0].students.length === 32, 'it fills the class with 30 sample students');
    ok(sampled.filter(s => r.json.progress[s.id] && Object.keys(r.json.progress[s.id]).length).length >= 10, 'most sample students have some practice to look at');
    delete process.env.SAMPLE_STUDENTS;
    /* removing the class removes its code */
    const tdoc = r.json.doc; tdoc.groups = [];
    r = await teach('PUT', '/api/state', { version: r.json.version, doc: tdoc, progress: r.json.progress });
    ok(r.status === 200 && !(await getDb().q("select 1 from class_codes where code = $1", [cCode])).length, 'deleting the class deletes its code');
    r = await j3('POST', '/api/join', { code: cCode, name: 'Late' });
    ok(r.status === 404, 'and nobody can join with it any more');

    /* ───── demo classes: the demo's class codes work on students' own devices ───── */
    const demoT = client(), dk1 = client(), dk2 = client();
    r = await demoT('POST', '/api/demo/classes', { want: 'HWZW8', name: 'Grade 8 Tester', level: 'middle', assigned: ['joke', 'newschool', '<bad id>'], optional: [] });
    const dCode = r.json && r.json.code, dTok = r.json && r.json.token;
    ok(r.status === 200 && dCode === 'HWZW8' && dTok && dTok.length > 20, 'a demo class keeps the code the demo already showed, and gets a secret token');
    r = await demoT('POST', '/api/demo/classes', { want: 'HWZW8', name: 'Another' });
    ok(r.status === 200 && r.json.code !== 'HWZW8', 'a code that is taken is never given out twice');
    r = await dk1('POST', '/api/join', { code: 'hwzw8', name: 'lt' });
    const dj = r.json || {};
    ok(r.status === 200 && dj.demo === true && dj.name === 'Lt' && dj.class.name === 'Grade 8 Tester' && dj.class.assigned.join() === 'joke,newschool' && dj.key,
      'a student joins the demo class from their own device, and gets its practices and a key');
    r = await dk1('GET', '/api/me');
    ok(r.json.who === null, 'joining a demo class signs no one in');
    r = await dk2('POST', '/api/join', { code: 'HWZW8', name: 'LT' });
    ok(r.status === 409 && r.json.taken, 'a second LT in the demo class is asked to add a last initial');
    r = await demoT('POST', '/api/demo/classes/HWZW8/sync', { token: 'wrong-token-wrong-token-wrong', name: 'x' });
    ok(r.status === 404, 'without the class’s token, no one can see who joined');
    const dProg = { joke: { tries: [{ c: 'speak', at: new Date().toISOString() }], value: 'Courage' } };
    r = await dk1('POST', '/api/demo/join/HWZW8', { sid: dj.sid, key: 'not-the-key-not-the-key-not', progress: dProg });
    ok(r.status === 404, 'a device without the student’s key can’t save their practice');
    r = await dk1('POST', '/api/demo/join/HWZW8', { sid: dj.sid, key: dj.key, progress: dProg });
    ok(r.status === 200 && r.json.class.assigned.length === 2, 'the student’s device saves their practice');
    r = await demoT('POST', '/api/demo/classes/HWZW8/sync', { token: dTok, name: 'Grade 8 Tester', level: 'middle', assigned: ['joke', 'newschool', 'heated'], optional: [] });
    ok(r.status === 200 && r.json.students.length === 1 && r.json.students[0].name === 'Lt' && r.json.students[0].progress.joke.value === 'Courage' && !('key' in r.json.students[0]),
      'the teacher’s demo page sees who joined and their practice, never their key');
    r = await dk1('POST', '/api/demo/join/HWZW8', { sid: dj.sid, key: dj.key });
    ok(r.json.class.assigned.indexOf('heated') >= 0, 'a practice the teacher adds reaches the student’s device');
    ok(dj.class.family === false, 'a demo class says it is a class');
    r = await demoT('POST', '/api/demo/classes', { name: 'Sam', level: 'upper', assigned: ['joke'], optional: [], family: true });
    const famC = r.json && r.json.code;
    r = await dk2('POST', '/api/join', { code: famC, name: 'Sam' });
    ok(r.status === 200 && r.json.demo && r.json.class.family === true && r.json.class.level === 'upper', 'a demo child’s own code joins as family, at the child’s level');

    /* ───── School Plan enquiries ───── */
    const enq = client();
    r = await enq('POST', '/api/enquiries', { name: 'Ms Rivera', email: 'not-an-email', school: 'Oak Middle' });
    ok(r.status === 400, 'an enquiry needs a valid email');
    r = await enq('POST', '/api/enquiries', { name: 'Ms Rivera', email: 'Rivera@Example.test', school: 'Oak Middle', role: 'Counselor', students: '51 to 100', message: 'Pilot in the spring?' });
    ok(r.status === 200, 'a School Plan enquiry is accepted without an account');
    r = await enq('POST', '/api/enquiries', { name: 'Bot', email: 'bot@example.test', school: 'Spam', website: 'http://spam.example' });
    const enqRows = await getDb().q('select * from enquiries order by id');
    ok(r.status === 200 && enqRows.length === 1 && enqRows[0].email === 'rivera@example.test' && enqRows[0].students === '51 to 100',
      'the enquiry is saved, and one filled in by a robot is quietly dropped');
    await pause(100);
    const alert = mailTo('owner@example.test', /New School Plan enquiry: Oak Middle/)[0];
    ok(alert && alert.reply_to === 'rivera@example.test' && /Pilot in the spring\?/.test(alert.text) && alert.from === 'ChoiceLabs <hello@example.test>',
      'the enquiry is emailed to EMAIL_TO, and replying goes straight to the school');
    ok(mailTo('rivera@example.test', /School Plan enquiry/).length === 1 && !mailTo('bot@example.test').length, 'the school gets a thank-you email; the robot gets nothing');

    /* ───── password reset by email ───── */
    const lost = client(), other2 = client();
    r = await lost('GET', '/api/me');
    ok(r.json.mail === true, 'the app is told password reset by email is available');
    sent.length = 0;
    r = await lost('POST', '/api/password/forgot', { email: 'nobody@example.test' });
    await pause(100);
    ok(r.status === 200 && sent.length === 0, 'an email with no account gets the same answer, and nothing is sent');
    r = await lost('POST', '/api/password/forgot', { email: 'Paula@Example.test' });
    await pause(150);
    const resetMail = mailTo('paula@example.test', /Reset your ChoiceLabs password/)[0];
    const link = resetMail && (resetMail.text.match(/#\/reset\/([A-Za-z0-9_-]{20,})/) || [])[1];
    ok(r.status === 200 && !!link && /http:\/\/127\.0\.0\.1:\d+\/#\/reset\//.test(resetMail.text), 'the account’s owner is emailed a reset link to this site');
    ok((await getDb().q('select token_hash from password_resets'))[0].token_hash !== link, 'only a hash of the link is stored');
    r = await lost('POST', '/api/password/reset', { token: link, password: 'short' });
    ok(r.status === 400, 'a new password under 8 characters is refused');
    r = await lost('POST', '/api/password/reset', { token: 'made-up-token-made-up-token', password: 'new-pass-2468' });
    ok(r.status === 400 && /expired|used/.test(r.json.error), 'a made-up link is refused');
    r = await lost('POST', '/api/password/reset', { token: link, password: 'new-pass-2468' });
    ok(r.status === 200 && r.json.role === 'parent', 'the link sets a new password');
    r = await lost('GET', '/api/me');
    ok(r.json.who && r.json.who.email === 'paula@example.test', 'and logs in on this device');
    r = await payer('GET', '/api/state');
    ok(r.status === 401, 'the account’s other sign-ins are ended');
    r = await other2('POST', '/api/login', { email: 'paula@example.test', password: 'test-pass-321' });
    ok(r.status === 401, 'the old password stops working');
    r = await other2('POST', '/api/login', { email: 'paula@example.test', password: 'new-pass-2468' });
    ok(r.status === 200, 'the new password works');
    r = await lost('POST', '/api/password/reset', { token: link, password: 'another-pass-1357' });
    ok(r.status === 400, 'a link works only once');
    await pause(100);
    ok(mailTo('paula@example.test', /password was changed/).length === 1, 'the owner is emailed that the password changed');
    await lost('POST', '/api/password/forgot', { email: 'paula@example.test' });
    await pause(150);
    const link2 = (mailTo('paula@example.test', /Reset your/).pop().text.match(/#\/reset\/([A-Za-z0-9_-]{20,})/) || [])[1];
    await getDb().q("update password_resets set expires_at = now() - interval '1 minute' where used_at is null");
    r = await lost('POST', '/api/password/reset', { token: link2, password: 'another-pass-1357' });
    ok(link2 && link2 !== link && r.status === 400, 'a link older than an hour is refused');
    for (let i = 0; i < 4; i++) { await lost('POST', '/api/password/forgot', { email: 'tess@example.test' }); await pause(60); }
    await pause(200);
    ok(mailTo('tess@example.test', /Reset your/).length === 3, 'one account gets at most 3 links an hour');
    const keyWas = process.env.RESEND_API_KEY; delete process.env.RESEND_API_KEY;
    r = await anon('POST', '/api/password/forgot', { email: 'tess@example.test' });
    ok(r.status === 503, 'without RESEND_API_KEY, reset by email says it isn’t set up');
    process.env.RESEND_API_KEY = keyWas;

    console.log('\nAll ' + passed + ' checks passed.');
  } finally {
    srv.close();
    await getDb().close();
  }
})().catch(e => { console.error('\nFAILED:', e.message); process.exit(1); });
