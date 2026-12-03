/* Payments with Stripe. Stripe hosts the checkout page and the "Manage billing" page, so card
   numbers never reach ChoiceLabs. This file only keeps track of which plan each account has paid for.

   Railway variables (all set by you in Railway, never in the code):
     STRIPE_SECRET_KEY              sk_test_… while testing, sk_live_… for real payments
     STRIPE_WEBHOOK_SECRET          whsec_… from the webhook endpoint you add in Stripe
     STRIPE_PRICE_FAMILY_MONTHLY    price_… for the Family Plan, $4.99 a month
     STRIPE_PRICE_FAMILY_YEARLY     price_… for the Family Plan, $49.99 a year
     STRIPE_PRICE_SCHOOL_25         not used for now: the School Plan is by enquiry (Pricing page).
     STRIPE_PRICE_SCHOOL_50         If set, checkout for it works (25 / 50 students), but the page has no button.
   Optional:
     STRIPE_TAX=on                  let Stripe Tax add sales tax at checkout (turn on Stripe Tax first)
     PUBLIC_URL                     the site's address, if Stripe should send people back somewhere
                                    other than the address they came from
     FAMILY_TRIAL_DAYS              free days before the first Family Plan charge (default 7; 0 = no trial)
     MEMBER_EMAILS                  emails of accounts that get everything without paying (yours, a tester's),
                                    with commas between them

   Free trial: the Family Plan (monthly and yearly) starts with a free trial, once per account.
   The card is taken at checkout and first charged when the trial ends; cancelling before then
   costs nothing. The School Plan has no trial.

   Without STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET, payments are off and the Pricing page
   says sign-up opens soon, as before.

   The master switch: payments stay off, whatever keys are set, until `payments: true` in
   js/config.js or the Railway variable PAYMENTS=on. While off, nothing can be bought, no trial
   is offered, and no account needs a plan (REQUIRE_PLAN is ignored). */
'use strict';

const PLANS = {
  'family-monthly': { env: 'STRIPE_PRICE_FAMILY_MONTHLY', name: 'Family Plan', every: 'month', limit: 0, trial: true, cents: 499 },
  'family-yearly': { env: 'STRIPE_PRICE_FAMILY_YEARLY', name: 'Family Plan', every: 'year', limit: 0, trial: true, cents: 4999 },
  'school-25': { env: 'STRIPE_PRICE_SCHOOL_25', name: 'School Plan', every: 'year', limit: 25, trial: false, cents: 24900 },
  'school-50': { env: 'STRIPE_PRICE_SCHOOL_50', name: 'School Plan', every: 'year', limit: 50, trial: false, cents: 49900 }
};
function trialDays() {
  const v = process.env.FAMILY_TRIAL_DAYS;
  const d = v == null || v === '' ? 7 : Math.floor(Number(v));
  return d > 0 && d <= 60 ? d : 0;
}
/* one free trial per account, and none for someone who has already subscribed */
function trialOk(row) { return trialDays() > 0 && !!row && !row.trial_used && !row.stripe_subscription_id; }
/* past_due: Stripe is still retrying the card, so the plan keeps working meanwhile */
const PAID = ['active', 'trialing', 'past_due'];

let client = null, clientKey = '';
/* keys pasted into Railway sometimes carry a space or a line break; those are dropped */
const secretKey = () => (process.env.STRIPE_SECRET_KEY || '').trim();
const webhookSecret = () => (process.env.STRIPE_WEBHOOK_SECRET || '').trim();
function stripe() {
  const key = secretKey();
  if (client && (clientKey === key || clientKey === 'fake')) return client;
  const Stripe = require('stripe');
  /* give up on a slow Stripe after 20 seconds, so the page can say why instead of waiting */
  client = new Stripe(key, { timeout: 20000, maxNetworkRetries: 1 }); clientKey = key;
  return client;
}
/* for npm test: a pretend Stripe that answers without the internet */
function useClient(fake) { client = fake; clientKey = 'fake'; }

/* the payments switch: js/config.js says the default, and PAYMENTS=on or off in Railway overrides it */
let fileSwitch = false;
function useConfig(cfg) { fileSwitch = !!(cfg && cfg.payments); }
function switchedOn() {
  const v = (process.env.PAYMENTS || '').trim();
  if (/^(on|true|1)$/i.test(v)) return true;
  if (/^(off|false|0)$/i.test(v)) return false;
  return fileSwitch;
}
function on() { return switchedOn() && !!(secretKey() && webhookSecret()); }
function priceOf(plan) { return PLANS[plan] ? (process.env[PLANS[plan].env] || '').trim() : ''; }
function planOfPrice(price) { return Object.keys(PLANS).filter(p => priceOf(p) && priceOf(p) === price)[0] || null; }
/* the plans that can be bought right now */
function available() { return on() ? Object.keys(PLANS).filter(priceOf) : []; }

/* accounts that have everything without paying: the "member" plan set by hand (npm run admin -- set-plan),
   or an email listed in the Railway variable MEMBER_EMAILS (commas between them), for the owner and helpers */
function memberEmails() { return (process.env.MEMBER_EMAILS || '').toLowerCase().split(/[\s,;]+/).filter(Boolean); }
function byHand(row) { return !!row && (row.plan === 'member' || (!!row.email && memberEmails().indexOf(String(row.email).toLowerCase()) >= 0)); }
function isPaid(row) { return !!row && (byHand(row) || PAID.indexOf(row.billing_status) >= 0); }
/* how many students the account's plan allows (0 = no limit) */
function limitOf(row) {
  if (!row || byHand(row) || PAID.indexOf(row.billing_status) < 0) return 0;
  return (PLANS[row.billing_plan] || {}).limit || 0;
}
/* what the app is told about an account's plan */
function summary(row) {
  const p = PLANS[row.billing_plan];
  return {
    paid: isPaid(row),
    plan: p && row.billing_status && row.billing_status !== 'canceled' ? row.billing_plan : null,
    name: p ? p.name : '',
    every: p ? p.every : '',
    limit: limitOf(row),
    status: row.billing_status || '',
    renews: row.billing_renews_at ? new Date(row.billing_renews_at).toISOString() : null,
    ending: !!row.billing_cancel_at_end,
    manage: !!row.stripe_customer_id && on(),
    byHand: byHand(row),
    trialDays: on() && trialOk(row) ? trialDays() : 0
  };
}

function siteUrl(req) {
  const u = (process.env.PUBLIC_URL || '').trim().replace(/\/+$/, '');
  return u || (req.protocol + '://' + req.get('host'));
}

/* make (or reuse) the Stripe customer for an account */
async function customerFor(db, acct) {
  if (acct.stripe_customer_id) return acct.stripe_customer_id;
  const c = await stripe().customers.create({ email: acct.email, name: acct.name, metadata: { account_id: String(acct.id) } });
  const r = await db.q('update accounts set stripe_customer_id = $2 where id = $1 and stripe_customer_id is null returning stripe_customer_id', [acct.id, c.id]);
  if (r.length) return c.id;
  /* two taps at once: keep the one that was saved first */
  return (await db.q('select stripe_customer_id from accounts where id = $1', [acct.id]))[0].stripe_customer_id;
}

/* copy a subscription from Stripe onto the account it belongs to */
async function saveSubscription(db, sub) {
  if (!sub || !sub.id) return null;
  const custId = typeof sub.customer === 'string' ? sub.customer : sub.customer && sub.customer.id;
  const metaId = Number((sub.metadata || {}).account_id) || 0;
  let acct = (await db.q('select id, stripe_customer_id, stripe_subscription_id, billing_status from accounts where stripe_customer_id = $1', [custId]))[0];
  if (!acct && metaId) acct = (await db.q('select id, stripe_customer_id, stripe_subscription_id, billing_status from accounts where id = $1', [metaId]))[0];
  if (!acct) { console.warn('Stripe: no account for customer ' + custId); return null; }
  const items = (sub.items && sub.items.data) || [];
  const price = items[0] && items[0].price ? items[0].price.id : null;
  const live = PAID.indexOf(sub.status) >= 0;
  /* an older subscription ending must not undo a newer one that is paid for */
  if (acct.stripe_subscription_id && acct.stripe_subscription_id !== sub.id && PAID.indexOf(acct.billing_status) >= 0 && !live) return acct.id;
  /* during a trial, the next charge is when the trial ends */
  const end = (sub.status === 'trialing' && sub.trial_end) || sub.current_period_end || (items[0] && items[0].current_period_end) || null;
  await db.q(`update accounts set stripe_customer_id = coalesce(stripe_customer_id, $2), stripe_subscription_id = $3, billing_plan = $4,
      billing_status = $5, billing_renews_at = $6, billing_cancel_at_end = $7, trial_used = trial_used or $8, billing_updated_at = now() where id = $1`,
  [acct.id, custId, sub.id, planOfPrice(price) || price, sub.status, end ? new Date(end * 1000) : null, !!(sub.cancel_at_period_end || sub.cancel_at), !!sub.trial_end]);
  return acct.id;
}
async function refresh(db, subId) { return saveSubscription(db, await stripe().subscriptions.retrieve(subId)); }

/* On every start: check the Stripe settings and say in the log what is wrong, if anything.
   Only reads from Stripe (the prices); changes nothing. Also: npm run admin -- stripe-check */
async function selfCheck(log) {
  log = log || console.log;
  const key = secretKey(), wh = webhookSecret(), bad = [];
  if (!switchedOn()) { log('Stripe: payments are switched off. Turn them on with payments: true in js/config.js, or PAYMENTS=on in Railway.'); return { ok: false, off: true }; }
  if (!key && !wh) { log('Stripe: payments are off (no STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET).'); return { ok: false, off: true }; }
  if (!key) bad.push('STRIPE_SECRET_KEY is missing.');
  else if (/^pk_/.test(key)) bad.push('STRIPE_SECRET_KEY is the publishable key (pk_…). Use the secret key (sk_test_… or sk_live_…).');
  else if (!/^(sk|rk)_(test|live)_/.test(key)) bad.push('STRIPE_SECRET_KEY should start with sk_test_ or sk_live_.');
  if (!wh) bad.push('STRIPE_WEBHOOK_SECRET is missing (whsec_… from the webhook endpoint in Stripe).');
  else if (!/^whsec_/.test(wh)) bad.push('STRIPE_WEBHOOK_SECRET should start with whsec_.');
  const live = /_live_/.test(key), seen = [];
  if (key && !/^pk_/.test(key)) {
    for (const plan of Object.keys(PLANS)) {
      const id = priceOf(plan), want = PLANS[plan];
      if (!id) { if (/^family/.test(plan)) bad.push(want.env + ' is missing.'); continue; }
      if (!/^price_/.test(id)) { bad.push(want.env + ' should be a price ID (price_…), not ' + id.slice(0, 5) + '…' + (/^prod_/.test(id) ? ' (that is the product ID: open the product and copy the price’s ID).' : '.')); continue; }
      try {
        const p = await stripe().prices.retrieve(id);
        const every = p.recurring && p.recurring.interval;
        const amount = (p.unit_amount / 100).toFixed(2) + ' ' + String(p.currency).toUpperCase() + (every ? ' a ' + every : ' once');
        if (!p.active) bad.push(want.env + ' (' + amount + ') is archived in Stripe.');
        else if (!every) bad.push(want.env + ' (' + amount + ') is a one-time price. It must be recurring (' + want.every + 'ly).');
        else if (every !== want.every) bad.push(want.env + ' is charged every ' + every + '; it should be every ' + want.every + '.');
        else if (p.livemode !== live) bad.push(want.env + ' is a ' + (p.livemode ? 'live' : 'test') + '-mode price, but the key is a ' + (live ? 'live' : 'test') + ' key.');
        if (p.active && every && p.unit_amount !== want.cents) log('Stripe: note: ' + want.env + ' is ' + amount + ', but the Pricing page shows ' + (want.cents / 100).toFixed(2) + ' USD.');
        seen.push(plan + ' ' + amount);
      } catch (e) { bad.push(want.env + ': ' + (e.message || e.type)); if (e.type === 'StripeAuthenticationError') break; }
    }
  }
  if (bad.length) bad.forEach(b => log('Stripe problem: ' + b));
  else log('Stripe: OK (' + (live ? 'live' : 'test') + ' mode): ' + seen.join(', '));
  return { ok: !bad.length, problems: bad };
}

/* the routes; `who` finds the signed-in person, `fail` sends an error */
function routes(app, express, getDb, who, fail) {
  /* a problem on Stripe's side (a wrong key, a price that doesn't exist) is reported plainly */
  const h = fn => (req, res, next) => fn(req, res, next).catch(e => {
    if (!e || !/^Stripe/.test(e.type || '')) return next(e);
    console.error('Stripe:', e.type, e.message);
    fail(res, 502, 'Payments aren’t working right now (Stripe: ' + String(e.message || e.type).slice(0, 160) + ').');
  });
  const ready = (req, res, next) => (!getDb() ? fail(res, 503, 'Accounts are not available on this server yet.')
    : !on() ? fail(res, 503, 'Payments aren’t open yet.') : next());
  const adult = h(async (req, res, next) => { const w = await who(req); if (!w || w.sid) return fail(res, 401, 'Please log in first.'); next(); });
  const account = async id => (await getDb().q('select * from accounts where id = $1', [id]))[0];
  /* the same checks every other change goes through (these routes sit before the general ones) */
  const json = express.json({ limit: '10kb' });
  const header = (req, res, next) => (req.get('X-ChoiceLab') === '1' ? next() : fail(res, 403, 'Missing request header.'));

  /* Stripe tells the server about payments here. Registered before express.json, because the
     signature is checked against the exact bytes Stripe sent. */
  app.post('/api/stripe/webhook', express.raw({ type: '*/*', limit: '1mb' }), h(async (req, res) => {
    const db = getDb();
    if (!db || !on()) return res.status(503).send('Payments are off');
    let ev;
    try { ev = stripe().webhooks.constructEvent(req.body, req.get('stripe-signature') || '', webhookSecret()); } catch (e) {
      return res.status(400).send('Bad signature');
    }
    const o = ev.data && ev.data.object;
    if (ev.type === 'checkout.session.completed' && o.mode === 'subscription' && o.subscription) {
      const id = Number(o.client_reference_id) || 0, cust = typeof o.customer === 'string' ? o.customer : null;
      if (id && cust) await db.q('update accounts set stripe_customer_id = coalesce(stripe_customer_id, $2) where id = $1', [id, cust]);
      await refresh(db, typeof o.subscription === 'string' ? o.subscription : o.subscription.id);
    } else if (/^customer\.subscription\.(created|updated|deleted|paused|resumed)$/.test(ev.type)) {
      /* fetch it fresh, so events arriving out of order still leave the latest state */
      await refresh(db, o.id);
    } else if (ev.type === 'customer.deleted') {
      await db.q(`update accounts set stripe_customer_id = null, stripe_subscription_id = null, billing_status = 'canceled', billing_updated_at = now() where stripe_customer_id = $1`, [o.id]);
    }
    res.json({ received: true });
  }));

  /* start paying: returns the address of Stripe's checkout page */
  app.post('/api/billing/checkout', header, json, ready, adult, h(async (req, res) => {
    const db = getDb(), plan = String((req.body || {}).plan || ''), price = priceOf(plan);
    if (!price) return fail(res, 400, 'That plan isn’t available.');
    const acct = await account(req._who.accountId), url = siteUrl(req);
    if (acct.stripe_subscription_id && PAID.indexOf(acct.billing_status) >= 0) {
      /* already subscribed: changing plans happens on Stripe's billing page, so no one pays twice */
      const p = await stripe().billingPortal.sessions.create({ customer: acct.stripe_customer_id, return_url: url + '/#/pricing' });
      return res.json({ url: p.url, portal: true });
    }
    const tax = /^(on|true|1)$/i.test(process.env.STRIPE_TAX || '');
    const params = {
      mode: 'subscription',
      customer: await customerFor(db, acct),
      client_reference_id: String(acct.id),
      line_items: [{ price, quantity: 1 }],
      subscription_data: { metadata: { account_id: String(acct.id), plan } },
      payment_method_collection: 'always',
      metadata: { account_id: String(acct.id), plan },
      allow_promotion_codes: true,
      success_url: url + '/#/pricing/thanks/{CHECKOUT_SESSION_ID}',
      cancel_url: url + '/#/pricing'
    };
    if (PLANS[plan].trial && trialOk(acct)) {
      /* Stripe's page then reads "7 days free, then $4.99 per month" with the first charge date */
      params.subscription_data.trial_period_days = trialDays();
      params.subscription_data.trial_settings = { end_behavior: { missing_payment_method: 'cancel' } };
    }
    if (tax) { params.automatic_tax = { enabled: true }; params.customer_update = { address: 'auto', name: 'auto' }; }
    const s = await stripe().checkout.sessions.create(params);
    res.json({ url: s.url });
  }));

  /* back from checkout: check it with Stripe straight away, in case the webhook is still on its way */
  app.post('/api/billing/confirm', header, json, ready, adult, h(async (req, res) => {
    const db = getDb(), id = String((req.body || {}).session || '');
    if (!/^cs_[A-Za-z0-9_]{6,200}$/.test(id)) return fail(res, 400, 'That checkout can’t be found.');
    const s = await stripe().checkout.sessions.retrieve(id);
    if (String(s.client_reference_id) !== String(req._who.accountId)) return fail(res, 403, 'That checkout belongs to another account.');
    if (s.subscription) {
      if (typeof s.customer === 'string') await db.q('update accounts set stripe_customer_id = coalesce(stripe_customer_id, $2) where id = $1', [req._who.accountId, s.customer]);
      await refresh(db, typeof s.subscription === 'string' ? s.subscription : s.subscription.id);
    }
    res.json({ billing: summary(await account(req._who.accountId)), done: s.status === 'complete' });
  }));

  /* "Manage billing": Stripe's own page to change plan, update the card, see receipts or cancel */
  app.post('/api/billing/portal', header, json, ready, adult, h(async (req, res) => {
    const acct = await account(req._who.accountId);
    if (!acct.stripe_customer_id) return fail(res, 400, 'There’s no billing for this account yet.');
    const p = await stripe().billingPortal.sessions.create({ customer: acct.stripe_customer_id, return_url: siteUrl(req) + '/#/pricing' });
    res.json({ url: p.url });
  }));
}

module.exports = { PLANS, trialDays, siteUrl, selfCheck, on, switchedOn, useConfig, available, isPaid, limitOf, summary, routes, useClient, saveSubscription };
