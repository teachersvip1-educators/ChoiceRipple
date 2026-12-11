/* ChoiceLabs — checks the scenario packs in js/packs/.

   Run:   node tools/check-packs.js            every pack
          node tools/check-packs.js family     only these topics
          node tools/check-packs.js --quiet    errors only, no warnings

   A pack is one topic's scenarios, in one file: js/packs/<topic id>.js, which is
   (for one of the first twelve topics in js/data.js, a pack adds a few more scenarios to it)
   CRData.pack({ "topic": "...", "scenarios": [ ... ] });  with plain JSON inside the brackets.
   Each scenario carries its own `levels` (the wording for the other grade levels).

   This looks for what would break the app or let a child down: a missing field, a choice with
   no outcome, a picture word the artist does not know, a grade level left out, K–2 sentences
   that are too long, a scripture reference that does not exist. It exits with 1 on any error. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'js', 'packs');

/* the picture words js/art.js knows (keep in step with EXPR, POSE, item(), BG, EXTRA, ACTS, ADULTS there) */
const EXPR = 'neutral smile happy talk cheeky smirk bossy laugh mock angry shout annoyed pout sad down hurt stung worried nervous uneasy shock scared embarrassed confused thinking firm caring plead disgust overwhelmed hopeful curious regret alarmed'.split(' ');
const POSE = 'down crossed stop raise half phone faceHide mouthCover point fists tense neck chin shrug hug headHold hairGrab offer reach hold comfort pinch wave together keepAway write hip'.split(' ');
const ITEM = 'phone paper papers book lunchbox pencil ball cash controller'.split(' ');
const BG = 'hall classroom cafe field brick gate room lab library dusk home church bus plain'.split(' ');
const EXTRA = ['ha', '?', '!', 'dots', 'table', 'heart', 'storm', 'light', 'chat'];
const ACTS = 'calm yell ask kind refuse honest lie tell joke walk silent ignore hide giveIn help breathe think phone post block pray write worry grab share read'.split(' ');
const ADULTS = 'teacher coach mom dad grandma pastor leader counselor'.split(' ');
const KINDS = ['strong', 'mixed', 'risky'];

/* how long each part may be, in characters, at each grade level: [shortest, longest] */
const LEN = {
  title: { all: [6, 36] },
  place: { all: [8, 46] },
  alt: { all: [55, 170] },
  ask: { all: [12, 66] },
  text: { early: [60, 175], upper: [110, 245], middle: [120, 265], high: [170, 310], adult: [190, 345] },
  talk: { early: [20, 80], upper: [38, 115], middle: [50, 145], high: [70, 155], adult: [70, 155] },
  label: { early: [10, 58], upper: [14, 80], middle: [14, 105], high: [24, 100], adult: [24, 100] },
  impact: { early: [40, 125], upper: [70, 190], middle: [110, 245], high: [160, 275], adult: [160, 290] },
  next: { early: [22, 95], upper: [40, 145], middle: [45, 185], high: [60, 180], adult: [60, 180] },
  close: { early: [12, 52], upper: [16, 72], middle: [18, 92], high: [20, 92], adult: [20, 92] }
};
/* the longest sentence allowed, in words */
const SENTENCE = { early: 12, upper: 19, middle: 28, high: 31, adult: 31 };

/* Bible books: USFM code, the name used in `ref`, number of chapters */
const BOOKS = [['GEN', 'Genesis', 50], ['EXO', 'Exodus', 40], ['LEV', 'Leviticus', 27], ['NUM', 'Numbers', 36], ['DEU', 'Deuteronomy', 34], ['JOS', 'Joshua', 24], ['JDG', 'Judges', 21], ['RUT', 'Ruth', 4],
  ['1SA', '1 Samuel', 31], ['2SA', '2 Samuel', 24], ['1KI', '1 Kings', 22], ['2KI', '2 Kings', 25], ['1CH', '1 Chronicles', 29], ['2CH', '2 Chronicles', 36], ['EZR', 'Ezra', 10], ['NEH', 'Nehemiah', 13], ['EST', 'Esther', 10],
  ['JOB', 'Job', 42], ['PSA', 'Psalm', 150], ['PRO', 'Proverbs', 31], ['ECC', 'Ecclesiastes', 12], ['SNG', 'Song of Songs', 8], ['ISA', 'Isaiah', 66], ['JER', 'Jeremiah', 52], ['LAM', 'Lamentations', 5], ['EZK', 'Ezekiel', 48],
  ['DAN', 'Daniel', 12], ['HOS', 'Hosea', 14], ['JOL', 'Joel', 3], ['AMO', 'Amos', 9], ['OBA', 'Obadiah', 1], ['JON', 'Jonah', 4], ['MIC', 'Micah', 7], ['NAM', 'Nahum', 3], ['HAB', 'Habakkuk', 3], ['ZEP', 'Zephaniah', 3],
  ['HAG', 'Haggai', 2], ['ZEC', 'Zechariah', 14], ['MAL', 'Malachi', 4], ['MAT', 'Matthew', 28], ['MRK', 'Mark', 16], ['LUK', 'Luke', 24], ['JHN', 'John', 21], ['ACT', 'Acts', 28], ['ROM', 'Romans', 16],
  ['1CO', '1 Corinthians', 16], ['2CO', '2 Corinthians', 13], ['GAL', 'Galatians', 6], ['EPH', 'Ephesians', 6], ['PHP', 'Philippians', 4], ['COL', 'Colossians', 4], ['1TH', '1 Thessalonians', 5], ['2TH', '2 Thessalonians', 3],
  ['1TI', '1 Timothy', 6], ['2TI', '2 Timothy', 4], ['TIT', 'Titus', 3], ['PHM', 'Philemon', 1], ['HEB', 'Hebrews', 13], ['JAS', 'James', 5], ['1PE', '1 Peter', 5], ['2PE', '2 Peter', 3], ['1JN', '1 John', 5],
  ['2JN', '2 John', 1], ['3JN', '3 John', 1], ['JUD', 'Jude', 1], ['REV', 'Revelation', 22]];

/* words that should not turn up in a children's practice library without a person looking at them */
const LOOK = /\b(suicid\w*|kill\w*|gun|guns|knife|weapon\w*|sex\w*|naked|porn\w*|drunk|alcohol|beer|wine|vodka|weed|marijuana|drug|drugs|cigarette\w*|vap\w+|abus\w+|molest\w*|rape\w*|cutting|self-harm|die|dies|died|dead|death|hell|damn\w*|stupid|idiot\w*|hate|hates|fat|ugly|diet\w*|calorie\w*|sin|sins|sinner\w*|devil|satan|demon\w*)\b/i;

function readPack(file) {
  const src = fs.readFileSync(file, 'utf8');
  const a = src.indexOf('CRData.pack('), b = src.lastIndexOf(');');
  if (a < 0 || b < 0) throw new Error('the file must be CRData.pack({ ... });');
  return JSON.parse(src.slice(a + 12, b));
}

/* the topics and the scenarios that are already in the app */
function existing() {
  const ctx = {};
  ctx.window = ctx;
  vm.createContext(ctx);
  const run = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  run('js/data.js');
  run('js/data-faith.js');
  const first = ctx.CRData.allTopics.map(t => t.id);   // the first twelve: a pack only adds a few to these
  if (fs.existsSync(path.join(ROOT, 'js/topics-more.js'))) run('js/topics-more.js');
  return { topics: (ctx.CRData.allTopics || ctx.CRData.topics).map(t => ({ id: t.id, group: t.group, first: first.indexOf(t.id) >= 0 })), scenarios: ctx.CRData.scenarios.map(s => ({ id: s.id, title: s.title, verse: s.verse && s.verse.usfm })) };
}

const sentences = t => String(t).replace(/[“”]/g, '').split(/(?<=[.!?…])\s+/).filter(Boolean);
const words = t => String(t).trim().split(/\s+/).filter(Boolean).length;

function check(pack, file, base, seen, quiet) {
  const errs = [], warns = [];
  const E = (where, m) => errs.push(where + ': ' + m), W = (where, m) => warns.push(where + ': ' + m);
  const topic = base.topics.filter(t => t.id === pack.topic)[0];
  const name = path.basename(file, '.js');
  if (!topic) { E(name, 'topic "' + pack.topic + '" is not in js/topics-more.js'); return { errs, warns }; }
  if (pack.topic !== name) E(name, 'the file name and the topic must match (' + pack.topic + ')');
  const faith = topic.group === 'faith';
  const need = faith ? ['early', 'upper', 'high', 'adult'] : ['early', 'upper'];
  const list = pack.scenarios;
  if (!Array.isArray(list) || !list.length) { E(name, 'no scenarios'); return { errs, warns }; }
  if (list.length !== 10 && !topic.first) W(name, list.length + ' scenarios (a pack has 10)');

  function prose(where, field, lv, t) {
    if (typeof t !== 'string' || !t.trim()) return E(where, lv + ' ' + field + ' is missing');
    if (t !== t.trim() || /\s{2,}|\n|\t/.test(t)) E(where, lv + ' ' + field + ' has stray spaces or a line break');
    if (/['"]/.test(t)) E(where, lv + ' ' + field + ' uses a straight quote; use curly ones (’ “ ”): ' + t.slice(0, 50));
    if (/—|--/.test(t)) E(where, lv + ' ' + field + ' uses a dash (—); write two sentences or use a comma');
    if (/;|…|\.\.\./.test(t)) E(where, lv + ' ' + field + ' uses a semicolon or an ellipsis; write two sentences');
    const r = (LEN[field][lv] || LEN[field].all);
    if (t.length < r[0] || t.length > r[1]) E(where, lv + ' ' + field + ' is ' + t.length + ' characters; it should be ' + r[0] + ' to ' + r[1]);
    if (field !== 'title' && field !== 'place' && field !== 'alt' && field !== 'label') {
      if (!/[.!?”…]$/.test(t)) E(where, lv + ' ' + field + ' does not end with a full stop, ! or ?');
      const long = sentences(t).filter(s => words(s) > SENTENCE[lv]);
      if (long.length) E(where, lv + ' ' + field + ' has a sentence of ' + words(long[0]) + ' words (limit ' + SENTENCE[lv] + ' at this level): “' + long[0].slice(0, 70) + '…”');
    }
    if (field === 'label' && lv === 'early' && words(t) > 10) E(where, 'early label has ' + words(t) + ' words (limit 10)');
    if (field === 'label' && /[.]$/.test(t)) E(where, lv + ' label should not end with a full stop');
    const m = t.match(LOOK);
    if (m && !quiet) W(where, lv + ' ' + field + ' has the word “' + m[0] + '”: read it again with a child in mind');
  }

  const pos = [0, 0, 0];
  list.forEach((s, i) => {
    const at = s && s.id ? s.id : name + ' #' + (i + 1);
    if (!s || typeof s !== 'object') return E(at, 'not a scenario');
    if (!new RegExp('^' + pack.topic + '-[a-z][a-z0-9]{1,17}$').test(s.id || '')) E(at, 'the id must be "' + pack.topic + '-" and then one short lowercase word, e.g. "' + pack.topic + '-remote"');
    if (seen.ids[s.id]) E(at, 'this id is already used (' + seen.ids[s.id] + ')'); else seen.ids[s.id] = name;
    const tkey = String(s.title || '').toLowerCase();
    if (seen.titles[tkey]) E(at, 'the title “' + s.title + '” is already used (' + seen.titles[tkey] + ')'); else seen.titles[tkey] = at;
    if (s.topic && s.topic !== pack.topic) E(at, 'topic does not match the pack');
    Object.keys(s).forEach(k => { if (['id', 'topic', 'title', 'place', 'verse', 'text', 'ask', 'alt', 'talk', 'adult', 'scene', 'choices', 'levels', 'note', 'resource'].indexOf(k) < 0) E(at, 'unknown field "' + k + '"'); });
    ['title', 'place', 'text', 'ask', 'alt', 'talk'].forEach(f => prose(at, f, 'middle', s[f]));
    if (typeof s.place === 'string' && s.place.indexOf(' · ') < 0) E(at, 'place should be “Where · when”, with a middle dot');
    if (s.adult != null && ADULTS.indexOf(s.adult) < 0) E(at, 'adult "' + s.adult + '" is not one of: ' + ADULTS.join(', '));

    /* scripture */
    if (faith) {
      const v = s.verse || {};
      const m = /^([1-3A-Z]{3})\.(\d+)\.(\d+)(?:-(\d+))?$/.exec(v.usfm || '');
      const b = m && BOOKS.filter(x => x[0] === m[1])[0];
      if (!m || !b) E(at, 'verse.usfm should look like PHP.4.6-7 with a real book code (got ' + JSON.stringify(v.usfm) + ')');
      else {
        if (+m[2] < 1 || +m[2] > b[2]) E(at, b[1] + ' has ' + b[2] + ' chapters; verse.usfm says chapter ' + m[2]);
        if (m[4] && +m[4] <= +m[3]) E(at, 'verse range runs backwards');
        if (+m[3] < 1 || +(m[4] || m[3]) > 176 || (m[4] && +m[4] - +m[3] > 5)) E(at, 'verse numbers look wrong, or the passage is longer than six verses');
        const want = b[1] + ' ' + m[2] + ':' + m[3] + (m[4] ? '–' + m[4] : '');
        if (v.ref !== want) E(at, 'verse.ref should be “' + want + '” to match verse.usfm (got ' + JSON.stringify(v.ref) + ')');
        if (seen.verses[v.usfm]) W(at, 'the same scripture is used by ' + seen.verses[v.usfm]); else seen.verses[v.usfm] = at;
      }
    } else if (s.verse) E(at, 'an everyday scenario has no verse');

    /* the picture */
    const sc = s.scene;
    let cast = 0;
    if (!sc || typeof sc !== 'object') E(at, 'scene is missing');
    else {
      if (BG.indexOf(sc.bg) < 0) E(at, 'scene.bg "' + sc.bg + '" is not one of: ' + BG.join(', '));
      const person = (p, who) => {
        if (!Array.isArray(p) || p.length < 2 || p.length > 3) return E(at, who + ' should be [expression, pose] or [expression, pose, item]');
        if (EXPR.indexOf(p[0]) < 0) E(at, who + ' expression "' + p[0] + '" is not known');
        if (POSE.indexOf(p[1]) < 0) E(at, who + ' pose "' + p[1] + '" is not known');
        if (p[2] != null && ITEM.indexOf(p[2]) < 0) E(at, who + ' item "' + p[2] + '" is not known');
      };
      person(sc.me, 'scene.me');
      const them = sc.them == null ? [] : sc.them;
      if (!Array.isArray(them) || them.length > 2) E(at, 'scene.them should be a list of at most two people');
      else {
        cast = them.length;
        them.forEach((t, k) => {
          if (!Array.isArray(t) || !(/^k([1-9]|1[0-2])$/.test(t[0]) || ADULTS.indexOf(t[0]) >= 0)) return E(at, 'scene.them[' + k + '] should start with k1…k12 or one of: ' + ADULTS.join(', '));
          person(t.slice(1), 'scene.them[' + k + ']');
        });
        if (them.length === 2 && them[0][0] === them[1][0]) E(at, 'the two people in scene.them are the same person');
      }
      if (sc.extra != null && EXTRA.indexOf(sc.extra) < 0) E(at, 'scene.extra "' + sc.extra + '" is not one of: ' + EXTRA.join(' '));
      Object.keys(sc).forEach(k => { if (['bg', 'me', 'them', 'extra'].indexOf(k) < 0) E(at, 'unknown scene field "' + k + '"'); });
    }

    /* three choices: one that helps, one that partly helps, one that makes it harder */
    const cs = s.choices, ids = [];
    if (!Array.isArray(cs) || cs.length !== 3) return E(at, 'there must be exactly three choices');
    if (cs.map(c => c.kind).sort().join() !== 'mixed,risky,strong') E(at, 'the three choices must be one strong, one mixed and one risky');
    cs.forEach((c, k) => {
      const w = at + ' choice ' + (c.id || k + 1);
      if (!/^[a-z][a-z0-9]{1,13}$/.test(c.id || '')) E(w, 'a choice id is one short lowercase word');
      if (ids.indexOf(c.id) >= 0) E(w, 'two choices share an id');
      ids.push(c.id);
      if (c.kind === 'strong') pos[k]++;
      if (ACTS.indexOf(c.act) < 0) E(w, 'act "' + c.act + '" is not one of: ' + ACTS.join(' '));
      if (c.act === 'pray' && !faith) E(w, 'act "pray" is for the faith-based collection');
      if (c.to != null && !(c.to === 'adult' || c.to === 'solo' || ((c.to === 0 || c.to === 1) && c.to < cast))) E(w, '"to" should be 0 or 1 (a person in scene.them), "adult" or "solo"');
      if ((c.act === 'tell' || c.to === 'adult') && !s.adult) E(w, 'this choice goes to an adult, so the scenario needs "adult" (' + ADULTS.join(', ') + ')');
      Object.keys(c).forEach(f => { if (['id', 'kind', 'act', 'to', 'label', 'impact', 'next', 'close'].indexOf(f) < 0) E(w, 'unknown field "' + f + '"'); });
      ['label', 'impact', 'next', 'close'].forEach(f => prose(w, f, 'middle', c[f]));
    });

    /* every grade level */
    const lv = s.levels || {};
    need.forEach(l => { if (!lv[l]) E(at, 'the ' + l + ' level is missing'); });
    Object.keys(lv).forEach(l => {
      if (need.indexOf(l) < 0) return E(at, 'level "' + l + '" does not belong here (this collection has: ' + need.join(', ') + ')');
      const o = lv[l];
      Object.keys(o).forEach(k => { if (['title', 'place', 'text', 'ask', 'talk', 'choices'].indexOf(k) < 0) E(at, l + ': unknown field "' + k + '"'); });
      ['text', 'ask', 'talk'].forEach(f => prose(at, f, l, o[f]));
      ['title', 'place'].forEach(f => { if (o[f] != null) prose(at, f, l, o[f]); });
      const oc = o.choices || {};
      Object.keys(oc).forEach(k => { if (ids.indexOf(k) < 0) E(at, l + ': choice "' + k + '" is not one of this scenario’s choices (' + ids.join(', ') + ')'); });
      ids.forEach(k => {
        if (!oc[k]) return E(at, l + ': choice "' + k + '" is missing');
        Object.keys(oc[k]).forEach(f => { if (['label', 'impact', 'next', 'close'].indexOf(f) < 0) E(at, l + ' choice ' + k + ': only label, impact, next and close change with the level'); });
        ['label', 'impact', 'next', 'close'].forEach(f => prose(at + ' choice ' + k, f, l, oc[k][f]));
      });
    });
  });
  if (list.length >= 8 && Math.max.apply(null, pos) > list.length * 0.5) E(name, 'the choice that helps is in the same place too often (first, second, third: ' + pos.join(', ') + '); mix the order');
  return { errs, warns };
}

function main() {
  const args = process.argv.slice(2), quiet = args.indexOf('--quiet') >= 0, only = args.filter(a => a[0] !== '-');
  if (!fs.existsSync(DIR)) { console.log('No packs yet (js/packs/ is missing).'); return; }
  const base = existing();
  const seen = { ids: {}, titles: {}, verses: {} };
  base.scenarios.forEach(s => { seen.ids[s.id] = 'the first 48'; seen.titles[String(s.title).toLowerCase()] = s.id; if (s.verse) seen.verses[s.verse] = s.id; });
  const files = fs.readdirSync(DIR).filter(f => /\.js$/.test(f)).sort();
  let nE = 0, nW = 0, nS = 0, nP = 0;
  files.forEach(f => {
    const file = path.join(DIR, f), name = f.slice(0, -3), shown = !only.length || only.indexOf(name) >= 0;
    let out;
    try { const p = readPack(file); nS += (p.scenarios || []).length; out = check(p, file, base, seen, quiet); }
    catch (e) { out = { errs: [name + ': cannot be read: ' + e.message], warns: [] }; }
    nP++;
    if (!shown) return;
    nE += out.errs.length; nW += out.warns.length;
    out.errs.forEach(m => console.log('ERROR  ' + m));
    if (!quiet) out.warns.forEach(m => console.log('check  ' + m));
    if (only.length) console.log(name + ': ' + (out.errs.length ? out.errs.length + ' error(s)' : 'ok') + (out.warns.length && !quiet ? ', ' + out.warns.length + ' to read again' : ''));
  });
  const missing = only.filter(n => files.indexOf(n + '.js') < 0);
  missing.forEach(n => { console.log('ERROR  ' + n + ': js/packs/' + n + '.js does not exist'); nE++; });
  if (!only.length) console.log(nP + ' packs, ' + nS + ' scenarios: ' + nE + ' error(s), ' + nW + ' to read again.');
  process.exit(nE ? 1 : 0);
}
if (require.main === module) main();
module.exports = { readPack, check, existing };
