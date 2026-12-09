/* The database: Postgres on Railway (DATABASE_URL), or an in-process Postgres (PGlite) on your
   own computer for trying things out. Both speak the same SQL.
   Every helper here takes SQL with $1, $2 … parameters. JSON goes in as text with a ::jsonb cast. */
'use strict';
const path = require('path');
const fs = require('fs');

const SCHEMA = `
create table if not exists accounts (
  id integer generated always as identity primary key,
  email text not null unique,
  name text not null,
  role text not null default 'parent',
  password_hash text not null,
  plan text not null default 'free',
  failed_logins integer not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);
create table if not exists workspaces (
  account_id integer primary key references accounts(id) on delete cascade,
  doc jsonb not null,
  version integer not null default 1,
  updated_at timestamptz not null default now()
);
create table if not exists students (
  account_id integer not null references accounts(id) on delete cascade,
  sid text not null,
  code text not null unique,
  pin_hash text not null,
  progress jsonb not null default '{}'::jsonb,
  failed_pins integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now(),
  primary key (account_id, sid)
);
create table if not exists sessions (
  token_hash text primary key,
  account_id integer not null references accounts(id) on delete cascade,
  sid text,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists sessions_expires on sessions (expires_at);
-- payments (Stripe): who the account is in Stripe, and the plan it has paid for
alter table accounts add column if not exists stripe_customer_id text unique;
alter table accounts add column if not exists stripe_subscription_id text;
alter table accounts add column if not exists billing_plan text;
alter table accounts add column if not exists billing_status text;
alter table accounts add column if not exists billing_renews_at timestamptz;
alter table accounts add column if not exists billing_cancel_at_end boolean not null default false;
alter table accounts add column if not exists billing_updated_at timestamptz;
alter table accounts add column if not exists trial_used boolean not null default false;
-- "Forgot your password?" links: only a hash of each link's token is kept
create table if not exists password_resets (
  token_hash text primary key,
  account_id integer not null references accounts(id) on delete cascade,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
-- School Plan enquiries from the Pricing page
create table if not exists enquiries (
  id integer generated always as identity primary key,
  name text not null,
  email text not null,
  school text not null,
  role text not null default '',
  students text not null default '',
  message text not null default '',
  account_id integer references accounts(id) on delete set null,
  answered boolean not null default false,
  created_at timestamptz not null default now()
);
-- class codes: students type one, with their first name, to join a teacher's class
create table if not exists class_codes (
  code text primary key,
  account_id integer not null references accounts(id) on delete cascade,
  gid text not null,
  created_at timestamptz not null default now(),
  unique (account_id, gid)
);
-- demo classes: a class made in the demo (no account) gets a real class code, so students can join
-- from their own devices; removed 30 days after it was last used
create table if not exists demo_classes (
  code text primary key,
  token_hash text not null,
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists scenarios (
  id text primary key,
  position integer not null,
  topic text not null,
  data jsonb not null,
  wording jsonb not null default '{}'::jsonb,
  source_hash text not null,
  active boolean not null default true,
  edited boolean not null default false,
  updated_at timestamptz not null default now()
);
`;

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

/* Postgres through the pg package. tx() runs a function inside one transaction. */
async function openPg(url) {
  const { Pool } = require('pg');
  const ssl = /^(require|true|on)$/i.test(process.env.PGSSL || '') ? { rejectUnauthorized: false } : false;
  const pool = new Pool({ connectionString: url, ssl, max: Number(process.env.PG_POOL || 10) });
  pool.on('error', e => console.error('Database connection error:', e.message));
  for (let i = 1; ; i++) {
    try { await pool.query('select 1'); break; } catch (e) {
      if (i >= 20) throw e;
      console.log('Waiting for the database (' + e.message + ')…');
      await wait(3000);
    }
  }
  return {
    kind: 'postgres',
    async q(sql, params) { return (await pool.query(sql, params)).rows; },
    async exec(sql) { await pool.query(sql); },
    async tx(fn) {
      const c = await pool.connect();
      try {
        await c.query('begin');
        const out = await fn(async (sql, params) => (await c.query(sql, params)).rows);
        await c.query('commit');
        return out;
      } catch (e) {
        try { await c.query('rollback'); } catch (e2) { /* connection already gone */ }
        throw e;
      } finally { c.release(); }
    },
    async close() { await pool.end(); }
  };
}

/* PGlite: Postgres running inside Node, saved in a folder. For local use only. */
async function openLite(dir) {
  const { PGlite } = await import('@electric-sql/pglite');
  if (dir !== 'memory://') fs.mkdirSync(dir, { recursive: true });
  const db = await PGlite.create(dir);
  /* PGlite has one connection, so transactions wait their turn */
  let chain = Promise.resolve();
  const serial = fn => { const p = chain.then(fn, fn); chain = p.catch(() => {}); return p; };
  return {
    kind: 'pglite',
    q: (sql, params) => serial(async () => (await db.query(sql, params)).rows),
    exec: sql => serial(() => db.exec(sql)),
    tx: fn => serial(() => db.transaction(tx => fn(async (sql, params) => (await tx.query(sql, params)).rows))),
    close: () => db.close()
  };
}

/* Which database to use:
   DATABASE_URL set          → that Postgres (Railway sets it when you add a Postgres service)
   on Railway without it     → none: the site runs as the demo only, and the log says why
   on your computer          → PGlite in .data/pglite (LOCAL_DB=memory for a throwaway one, LOCAL_DB=off for none) */
async function open() {
  if (process.env.DATABASE_URL) return openPg(process.env.DATABASE_URL);
  if (process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_PROJECT_ID) {
    console.warn('\n*** No DATABASE_URL. Add a Postgres service on Railway and a DATABASE_URL variable that points to it.\n*** Until then ChoiceLabs runs as the demo only: no accounts, nothing saved on the server.\n');
    return null;
  }
  const mode = process.env.LOCAL_DB || '';
  if (/^off$/i.test(mode)) return null;
  try {
    const dir = /^memory$/i.test(mode) ? 'memory://' : path.resolve(__dirname, '..', '.data', 'pglite');
    const db = await openLite(dir);
    console.log('Using a local database (PGlite) in ' + (dir === 'memory://' ? 'memory' : dir));
    return db;
  } catch (e) {
    console.warn('No DATABASE_URL and no local database (' + e.message + '). Running as the demo only.');
    return null;
  }
}

async function migrate(db) { await db.exec(SCHEMA); }

module.exports = { open, migrate };
