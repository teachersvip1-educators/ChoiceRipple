/* The scenarios: read from the content files (js/data.js, js/data-faith.js, js/levels-*.js, js/packs/*.js),
   saved into the database's `scenarios` table when the server starts, and handed to the app
   from the database as /content.js.

   The files are the source: a scenario changed in the files is updated in the database on the
   next start. A row someone edits in the database directly can be protected from that by
   setting its `edited` column to true. A scenario removed from the files is turned off
   (active = false), not deleted. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');

/* run the content files the way the browser does, and collect every scenario and its wording for each grade level */
function readFiles() {
  const ctx = {};
  ctx.window = ctx;
  vm.createContext(ctx);
  const run = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  run('js/data.js');
  run('js/data-faith.js');
  const wording = {};
  ctx.CRData.addLevels = o => { Object.keys(o).forEach(id => { wording[id] = Object.assign(wording[id] || {}, o[id]); }); };
  fs.readdirSync(path.join(ROOT, 'js')).filter(f => /^levels-\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(7), 10) - parseInt(b.slice(7), 10))
    .forEach(f => run('js/' + f));
  /* the packs: one topic each, in the order the topics are listed in js/topics-more.js */
  const packs = path.join(ROOT, 'js', 'packs');
  if (fs.existsSync(packs)) {
    if (fs.existsSync(path.join(ROOT, 'js', 'topics-more.js'))) run('js/topics-more.js');
    const order = ctx.CRData.allTopics.map(t => t.id), at = f => { const i = order.indexOf(f.slice(0, -3)); return i < 0 ? order.length : i; };
    fs.readdirSync(packs).filter(f => /\.js$/.test(f)).sort((a, b) => at(a) - at(b) || (a < b ? -1 : 1)).forEach(f => run('js/packs/' + f));
  }
  ctx.CRData.setLevel('middle');
  const list = JSON.parse(JSON.stringify(ctx.CRData.scenarios));
  return list.map((s, i) => {
    const w = wording[s.id] || {};
    return { id: s.id, position: i, topic: s.topic, data: s, wording: w, hash: crypto.createHash('sha256').update(JSON.stringify([s, w])).digest('hex') };
  });
}

/* save the scenarios into the database; returns how many were added and updated */
async function seed(db) {
  const rows = readFiles();
  let added = 0, updated = 0;
  await db.tx(async q => {
    for (const r of rows) {
      const out = await q(
        `insert into scenarios (id, position, topic, data, wording, source_hash, active, updated_at)
         values ($1, $2, $3, $4::jsonb, $5::jsonb, $6, true, now())
         on conflict (id) do update set position = excluded.position, topic = excluded.topic, data = excluded.data,
           wording = excluded.wording, source_hash = excluded.source_hash, active = true, updated_at = now()
         where not scenarios.edited and (scenarios.source_hash <> excluded.source_hash or scenarios.position <> excluded.position or not scenarios.active)
         returning (xmax = 0) as inserted`,
        [r.id, r.position, r.topic, JSON.stringify(r.data), JSON.stringify(r.wording), r.hash]);
      if (out.length) { if (out[0].inserted) added++; else updated++; }
    }
    await q('update scenarios set active = false, updated_at = now() where active and not edited and not (id = any($1::text[]))', [rows.map(r => r.id)]);
  });
  const total = (await db.q('select count(*)::int as n from scenarios where active'))[0].n;
  return { added, updated, total };
}

/* the script the app loads instead of the content files: every active scenario, from the database */
async function script(db) {
  const rows = await db.q('select id, data, wording from scenarios where active order by position, id');
  const list = rows.map(r => r.data), wording = {};
  rows.forEach(r => { if (r.wording && Object.keys(r.wording).length) wording[r.id] = r.wording; });
  return '/* ChoiceLabs scenarios, from the database (' + rows.length + '). */\nCRData.load(' + JSON.stringify(list) + ',\n' + JSON.stringify(wording) + ');\n';
}

module.exports = { readFiles, seed, script };
