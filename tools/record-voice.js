#!/usr/bin/env node
/* Records every sentence ChoiceLabs reads aloud with one ElevenLabs voice, once, and saves the
   sound files and word timings in audio/<voice>/. The app then plays them instead of the
   device's voice, and lights up each word as it is said.

   Needs Node 18 or newer, and your ElevenLabs API key, either in the environment variable
   ELEVENLABS_API_KEY or on the first line of tools/elevenlabs-key.txt (git ignores that file).

   See what your account has:
     node tools/record-voice.js --list-voices
   Count what would be recorded (nothing is sent, no credits used):
     node tools/record-voice.js --voice <voice id> --name "Rachel"
   Try the first 20 sentences, then listen in the app:
     node tools/record-voice.js --voice <voice id> --name "Rachel" --limit 20 --go
   Record the rest (sentences already recorded are skipped, so it can be stopped and rerun):
     node tools/record-voice.js --voice <voice id> --name "Rachel" --about "warm, calm" --go

   Other options: --model (default eleven_multilingual_v2), --format (default mp3_44100_64).
   The sentences come from audio/lines.json; after changing any wording, open index.html?lines,
   save the list as audio/lines.json, and run this again to record only what is new. */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const AUDIO = path.join(ROOT, 'audio');
const API = 'https://api.elevenlabs.io/v1';

function arg(name, def) {
  const i = process.argv.indexOf('--' + name);
  if (i < 0) return def;
  const v = process.argv[i + 1];
  return v !== undefined && !v.startsWith('--') ? v : true;
}
function fail(msg) { console.error('\n' + msg + '\n'); process.exit(1); }

function apiKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const f = path.join(__dirname, 'elevenlabs-key.txt');
  if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8').split(/\r?\n/)[0].trim();
  return '';
}

async function listVoices() {
  const key = apiKey();
  if (!key) fail('No API key. Set ELEVENLABS_API_KEY or put the key in tools/elevenlabs-key.txt.');
  const r = await fetch(API + '/voices', { headers: { 'xi-api-key': key } });
  if (!r.ok) fail('ElevenLabs said ' + r.status + ': ' + (await r.text()).slice(0, 300));
  const j = await r.json();
  console.log('\nVoices on your account (use the id with --voice):\n');
  (j.voices || []).forEach(v => {
    const l = v.labels || {};
    console.log('  ' + v.voice_id + '  ' + v.name + '  ' + [l.gender, l.age, l.accent, l.description || l.descriptive, l.use_case || l.use].filter(Boolean).join(', '));
  });
  console.log('\nMore voices are in the Voice Library on elevenlabs.io; add one to "My Voices" and it shows up here.\n');
}

/* the start time (ms) of each word: the words are the text split at single spaces, as in the app */
function wordStarts(text, al) {
  const pos = [];
  for (let i = 0; i < text.length; i++) if (text[i] !== ' ' && (i === 0 || text[i - 1] === ' ')) pos.push(i);
  const ch = al && al.characters, st = al && al.character_start_times_seconds;
  if (ch && st && ch.length) {
    let idx = new Array(text.length);
    if (ch.length === text.length) { for (let i = 0; i < text.length; i++) idx[i] = i; }
    else {
      let j = 0, last = 0;
      for (let i = 0; i < text.length; i++) {
        let k = j;
        while (k < ch.length && ch[k] !== text[i]) k++;
        if (k < ch.length) { idx[i] = k; last = k; j = k + 1; } else idx[i] = last;
      }
    }
    return pos.map(p => Math.max(0, Math.round(st[idx[p]] * 1000)));
  }
  return pos.map(p => p * 62); /* no timing came back: an even reading pace */
}

function readClips(file) {
  if (!fs.existsSync(file)) return {};
  const m = fs.readFileSync(file, 'utf8').match(/addClips\([^,]+,\s*([\s\S]*)\);\s*$/);
  try { return m ? JSON.parse(m[1]) : {}; } catch (e) { return {}; }
}
function writeClips(file, id, clips) {
  const keys = Object.keys(clips).sort();
  const body = '{\n' + keys.map(k => JSON.stringify(k) + ':' + JSON.stringify(clips[k])).join(',\n') + '\n}';
  fs.writeFileSync(file, '/* Made by tools/record-voice.js: each sentence\'s sound file name and when each of its words starts (ms). */\nCRAudio.addClips(' + JSON.stringify(id) + ', ' + body + ');\n');
}
function writeVoice(entry) {
  const file = path.join(AUDIO, 'voices.js');
  let src = fs.readFileSync(file, 'utf8');
  const m = src.match(/voices: (\[[\s\S]*?\]),\r?\n  clips:/);
  if (!m) fail('Could not find the voices list in audio/voices.js.');
  let list = [];
  try { list = JSON.parse(m[1]); } catch (e) { fail('The voices list in audio/voices.js is not valid JSON; fix it by hand.'); }
  list = list.filter(v => v.id !== entry.id).concat([entry]);
  const txt = list.length ? '[\n' + list.map(v => '    ' + JSON.stringify(v)).join(',\n') + '\n  ]' : '[]';
  src = src.replace(m[0], 'voices: ' + txt + ',\n  clips:');
  fs.writeFileSync(file, src);
}

async function speak(key, voice, model, format, text) {
  const url = API + '/text-to-speech/' + encodeURIComponent(voice) + '/with-timestamps?output_format=' + encodeURIComponent(format);
  for (let tryNo = 1; ; tryNo++) {
    let r;
    try {
      r = await fetch(url, { method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' }, body: JSON.stringify({ text, model_id: model }) });
    } catch (e) {
      if (tryNo >= 5) throw e;
      await new Promise(res => setTimeout(res, 1500 * tryNo));
      continue;
    }
    if (r.ok) return r.json();
    const body = (await r.text()).slice(0, 400);
    if (r.status === 401 || r.status === 402 || r.status === 403 || r.status === 422 || (r.status === 400 && !/rate/i.test(body))) {
      const e = new Error('ElevenLabs said ' + r.status + ': ' + body); e.stop = true; throw e;
    }
    if (tryNo >= 6) throw new Error('ElevenLabs said ' + r.status + ' after ' + tryNo + ' tries: ' + body);
    await new Promise(res => setTimeout(res, 2000 * tryNo));
  }
}

async function main() {
  if (arg('list-voices')) return listVoices();
  const voice = arg('voice'), name = arg('name');
  if (typeof voice !== 'string' || typeof name !== 'string') {
    fail('Usage: node tools/record-voice.js --voice <ElevenLabs voice id> --name "Name parents see" [--about "warm, calm"] [--limit 20] [--go]\n' +
      '       node tools/record-voice.js --list-voices');
  }
  const id = String(arg('id', name)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'voice';
  const about = typeof arg('about') === 'string' ? arg('about') : '';
  const model = String(arg('model', 'eleven_multilingual_v2')), format = String(arg('format', 'mp3_44100_64'));
  const limit = Number(arg('limit', 0)) || 0, go = arg('go', false) === true;

  const linesFile = path.join(AUDIO, 'lines.json');
  if (!fs.existsSync(linesFile)) fail('audio/lines.json is missing. Open index.html?lines and save the list there.');
  const lines = JSON.parse(fs.readFileSync(linesFile, 'utf8'));
  const dir = path.join(AUDIO, id), clipsFile = path.join(dir, 'clips.js');
  const clips = readClips(clipsFile);
  let todo = lines.filter(([k]) => !clips[k] || !fs.existsSync(path.join(dir, k + '.mp3')));
  const all = todo.length;
  if (limit) todo = todo.slice(0, limit);
  const chars = todo.reduce((a, x) => a + x[1].length, 0);
  const allChars = lines.reduce((a, x) => a + x[1].length, 0);

  console.log('\nVoice      ' + name + ' (' + voice + '), saved in audio/' + id + '/');
  console.log('Model      ' + model + ', ' + format);
  console.log('Sentences  ' + lines.length + ' in all (' + allChars.toLocaleString() + ' characters), ' + (lines.length - all) + ' already recorded');
  console.log('This run   ' + todo.length + ' sentences, ' + chars.toLocaleString() + ' characters (about that many credits on ' + model + ')');
  if (!todo.length) { console.log('\nNothing left to record.\n'); if (go) writeVoice({ id, name, about, ready: true }); return; }
  if (!go) { console.log('\nNothing was sent. Add --go to record.\n'); return; }

  const key = apiKey();
  if (!key) fail('No API key. Set ELEVENLABS_API_KEY or put the key in tools/elevenlabs-key.txt.');
  fs.mkdirSync(dir, { recursive: true });

  let done = 0, failed = 0, stop = null, next = 0;
  const save = () => writeClips(clipsFile, id, clips);
  async function worker() {
    while (!stop && next < todo.length) {
      const [k, text] = todo[next++];
      try {
        const j = await speak(key, voice, model, format, text);
        if (!j.audio_base64) throw new Error('No audio came back for: ' + text);
        fs.writeFileSync(path.join(dir, k + '.mp3'), Buffer.from(j.audio_base64, 'base64'));
        clips[k] = wordStarts(text, j.alignment || j.normalized_alignment);
        done++;
        if (done % 25 === 0) { save(); console.log('  ' + done + ' / ' + todo.length); }
      } catch (e) {
        if (e.stop) { stop = e; return; }
        failed++;
        console.warn('  skipped (will retry next run): ' + text.slice(0, 70) + '\n    ' + e.message);
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  save();
  console.log('\nRecorded ' + done + ' sentences' + (failed ? ', ' + failed + ' skipped' : '') + '.');
  if (stop) console.error('Stopped: ' + stop.message);
  if (Object.keys(clips).length) {
    writeVoice({ id, name, about, ready: true });
    console.log('"' + name + '" is now offered in ChoiceLabs\' voice lists.' + (all - done > 0 ? ' ' + (all - done) + ' sentences still use the device voice until they are recorded.' : ''));
  }
  console.log('');
}

main().catch(e => fail(e.stack || String(e)));
