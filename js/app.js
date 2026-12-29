/* ChoiceLabs — app logic: profiles, student practice flow, parent and teacher progress. */
(function () {
  'use strict';
  var D = window.CRData, A = window.CRArt;
  var app = document.getElementById('app');
  var KEY = 'choiceRipple.v1';
  var DAY = 86400000;
  /* Student access codes and PINs are a preview of the future sign-in. Off unless js/config.js turns it on (or ?access=on). */
  var ACCESS = !!(window.CRConfig && window.CRConfig.studentAccess) || /[?&]access=on\b/.test(location.search);
  var CFG = window.CRConfig || {};
  /* Members-only previews: when on, a visitor who is not a paid member can open only the free previews. Off until accounts exist (or ?members=on to look at it). */
  var LOCKED = (!!CFG.membersOnlyPreviews || /[?&]members=on\b/.test(location.search)) && !CFG.paidMember;
  /* Where saved work lives.
     static   no ChoiceLabs server (the files opened directly, or a server without a database): sample data in this browser
     demo     on the server, trying the demo: sample data in this browser
     guest    on the server, signed out
     adult    a parent or teacher account: everything is saved to the server
     student  a student signed in with their access code and PIN: their own progress is saved to the server */
  var MODE = 'static', WHO = null, HAS_DB = false;
  var PAY = [], TRIAL = 0; // plans that can be bought on this server (Stripe), and the Family Plan's free days
  var PLAN_REQ = false;     // the requirePlan switch, as the server reports it
  var MAIL = false;         // the server can send email (password reset links)
  function live() { return MODE === 'adult' || MODE === 'student'; }
  function canPreview(id) { return !LOCKED || D.featured.indexOf(id) >= 0; }
  var CODE_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I/L, so a code is easy to read out and type
  function rnd(n) {
    if (window.crypto && window.crypto.getRandomValues) { var a = new Uint32Array(1); window.crypto.getRandomValues(a); return a[0] % n; }
    return Math.floor(Math.random() * n);
  }
  function newCode(s) {
    var c;
    do { c = ''; for (var i = 0; i < 6; i++) c += CODE_ABC.charAt(rnd(CODE_ABC.length)); } while (s.students.some(function (x) { return x.code === c; }));
    return c;
  }
  function newPin() { return ('000' + rnd(10000)).slice(-4); }
  /* a class code: 5 letters and numbers, so it never looks like a student's own access code (6) */
  function newClassCode(s) {
    var c, used = function (x) { return s.groups.some(function (g) { return g.join === x; }); };
    do { c = ''; for (var i = 0; i < 5; i++) c += CODE_ABC.charAt(rnd(CODE_ABC.length)); } while (used(c));
    return c;
  }

  /* ───────── state ───────── */
  function daysAgo(n, h) { var d = new Date(Date.now() - n * DAY); d.setHours(h || 16, 12, 0, 0); return d.toISOString(); }
  function addAssign(s, sid, id, by, g, opt) {
    var list = s.assigned[sid] || (s.assigned[sid] = []);
    if (list.some(function (a) { return a.id === id; })) return;
    var e = { id: id, by: by };
    if (s===state || sid==='me') e.assignedAt=new Date().toISOString();
    if (g) e.g = g;
    if (opt) e.opt = true;
    list.push(e);
  }
  /* sample class for the teacher view; classmates use ids c1–c5 so they never collide with added students */
  function addSchool(s) {
    var mates = [
      { id: 'c1', name: 'Jordan Reyes', grade: 'Grade 7', avatar: 4, joined: daysAgo(20) },
      { id: 'c2', name: 'Priyanka Shah', grade: 'Grade 7', avatar: 9, joined: daysAgo(20) },
      { id: 'c3', name: 'Dante Williams', grade: 'Grade 7', avatar: 10, joined: daysAgo(20) },
      { id: 'c4', name: 'Hana Sato', grade: 'Grade 7', avatar: 7, joined: daysAgo(18) },
      { id: 'c5', name: 'Elias Novak', grade: 'Grade 7', avatar: 3, joined: daysAgo(6) }
    ];
    var theirs = {
      c1: { joke: { tries: [{ c: 'join', at: daysAgo(4) }, { c: 'speak', at: daysAgo(4) }], value: 'Fitting in' }, wronganswer: { tries: [{ c: 'quiet', at: daysAgo(3) }], value: 'Staying calm' } },
      c2: { joke: { tries: [{ c: 'speak', at: daysAgo(4), note: 'I said something because Ben looked really sad and I would want someone to do that for me.' }], value: 'Courage' }, wronganswer: { tries: [{ c: 'support', at: daysAgo(3) }], value: 'Kindness' }, picture: { tries: [{ c: 'support', at: daysAgo(1) }], value: 'Being fair' } },
      c3: { joke: { tries: [{ c: 'join', at: daysAgo(3) }], value: 'Fitting in' }, heated: { tries: [{ c: 'snap', at: daysAgo(1) }, { c: 'walk', at: daysAgo(1) }], value: 'Staying calm' } },
      c4: { joke: { tries: [{ c: 'silent', at: daysAgo(2) }], value: 'Staying safe' }, picture: { tries: [{ c: 'emoji', at: daysAgo(1) }, { c: 'support', at: daysAgo(1) }], value: 'Kindness' } },
      c5: {}
    };
    s.teacher = { name: 'Ms. Rivera', role: 'Teacher' };
    s.nextGroup = 3;
    s.groups = [
      { id: 'g1', name: 'Grade 7 · Period 3', kind: 'Class', students: ['s1', 'c1', 'c2', 'c3', 'c4', 'c5'], assigned: ['joke', 'wronganswer', 'picture'], optional: ['pileon'] },
      { id: 'g2', name: 'Reflection room', kind: 'ISS / detention group', students: ['c3', 'c5'], assigned: ['heated', 'blamed'], optional: [] }
    ];
    mates.forEach(function (m) {
      if (!s.students.some(function (x) { return x.id === m.id; })) { s.students.push(m); s.progress[m.id] = theirs[m.id]; }
    });
    s.groups.forEach(function (g) {
      g.students = g.students.filter(function (id) { return s.students.some(function (x) { return x.id === id; }); });
      g.students.forEach(function (sid) {
        g.assigned.forEach(function (id) { addAssign(s, sid, id, 'teacher', g.id); });
        (g.optional || []).forEach(function (id) { addAssign(s, sid, id, 'teacher', g.id, true); });
      });
    });
    return s;
  }
  function seed() {
    return addSchool({
      v: 1, active: null, nextId: 3, family: ['s1', 's2'],
      students: [
        { id: 's1', name: 'Maya Okafor', grade: 'Grade 7', avatar: 0, joined: daysAgo(24) },
        { id: 's2', name: 'Leo Okafor', grade: 'Grade 5', avatar: 1, joined: daysAgo(9) }
      ],
      progress: {
        s1: {
          heated: { tries: [{ c: 'snap', at: daysAgo(12) }, { c: 'walk', at: daysAgo(12), note: 'I picked walking away because yelling back just makes it bigger. Next time I will take a breath first.', secs: 412 }], value: 'Staying calm', took: 412 },
          picture: { tries: [{ c: 'support', at: daysAgo(8), secs: 236 }], value: 'Kindness', took: 236 },
          badgrade: { tries: [{ c: 'dismiss', at: daysAgo(5) }, { c: 'offer', at: daysAgo(5) }], value: 'Kindness' },
          joke: { tries: [{ c: 'silent', at: daysAgo(2), note: 'I stayed quiet because I did not want them to pick on me too. Next time I could ask Ben to sit with me.', secs: 305 }], value: 'Fitting in', took: 305 },
          /* started (a choice was made) but the reflection is not finished yet */
          talkedover: { tries: [{ c: 'giveup', at: daysAgo(0, 9) }], open: true }
        },
        s2: { directions: { tries: [{ c: 'raise', at: daysAgo(3), secs: 188 }], value: 'Courage', took: 188 } }
      },
      assigned: {
        s1: [{ id: 'heated', by: 'parent' }, { id: 'badgrade', by: 'parent' }, { id: 'talkedover', by: 'parent' }, { id: 'phonegrab', by: 'parent' }, { id: 'apology', by: 'parent' }, { id: 'stagefright', by: 'parent', opt: true }],
        s2: [{ id: 'directions', by: 'parent' }, { id: 'dare', by: 'parent' }, { id: 'nickname', by: 'parent' }, { id: 'ragequit', by: 'parent', opt: true }]
      }
    });
  }
  /* older profiles stored a grade ("Grade 5"); newer ones store one of the three grade levels */
  function levelFromGrade(g) {
    var m = /(\d+)/.exec(g || ''), k = /^\s*(k\b|kinder)/i.test(g || '');
    return k || (m && Number(m[1]) <= 2) ? 'early' : m && Number(m[1]) <= 5 ? 'upper' : m && Number(m[1]) >= 9 ? 'high' : 'middle';
  }
  /* bring data saved by the earlier parent-and-student-only version up to date */
  function migrate(s) {
    s.progress = s.progress || {}; s.assigned = s.assigned || {};
    Object.keys(s.assigned).forEach(function (sid) {
      s.assigned[sid] = s.assigned[sid].map(function (a) { return typeof a === 'string' ? { id: a, by: 'parent' } : a; });
    });
    if (!s.family) s.family = s.students.map(function (x) { return x.id; });
    if (!live() && (!s.groups || !s.teacher)) addSchool(s);
    if (!s.groups) s.groups = [];
    if (!s.teacher) s.teacher = { name: '', role: 'Teacher' };
    s.groups.forEach(function (g) { g.optional = g.optional || []; });
    /* every student has a character they can edit; older profiles start from their preset picture */
    s.students.forEach(function (x) { if (!x.look) x.look = A.preset(x.avatar || 0); });
    /* on the server, access codes and PINs are made and kept by the server */
    if (!live()) s.students.forEach(function (x) { if (!x.code) x.code = newCode(s); if (!/^\d{4}$/.test(x.pin || '')) x.pin = newPin(); });
    s.students.forEach(function (x) { if (!D.levels.some(function (l) { return l.id === x.level; })) x.level = levelFromGrade(x.grade); });
    return s;
  }
  var state;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { var s = JSON.parse(raw); if (s && s.v === 1 && s.students) return migrate(s); } } catch (e) { /* storage unavailable */ }
    return migrate(seed());
  }
  function save() {
    if (PEEK) return;
    if (live()) { queueSync(); return; }
    if (MODE === 'guest') return;
    if (MODE === 'demo' && !joinedDemo()) {
      try { sessionStorage.setItem(DEMO_TAB,JSON.stringify(state)); } catch {}
      return;
    }
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* keep running in memory */ }
    if (joinedDemo()) demoPush();
  }
  function emptyState() {
    return { v: 1, active: null, nextId: 1, nextGroup: 1, family: [], students: [], groups: [], teacher: { name: '', role: 'Teacher' }, progress: {}, assigned: {} };
  }

  /* ───────── accounts: talking to the ChoiceLabs server ───────── */
  var DEMO_KEY = 'choiceLab.demo';
  const DEMO_TAB = 'choiceLab.sampleTab', DRAFT = 'choiceLab.practiceStep';
  const reloading = performance.getEntriesByType?.('navigation')[0]?.type === 'reload';
  function rememberPractice() {
    try {
      if (!play || !state) return;
      const st=activeStudent();
      const {id,mode,step,sel,note,value,first}=play;
      sessionStorage.setItem(DRAFT, JSON.stringify({id,mode,step,sel,note,value,first,
        owner:[MODE, WHO?.email, st?.code, st?.joined, st?.id].join('|')}));
    } catch {}
  }
  window.addEventListener('pagehide',rememberPractice);
  window.addEventListener('pageshow',event=>{
    if (event.persisted && MODE==='demo' && !joinedDemo() && !play) leave('#/');
  });
  var sync = { version: 0, doc: '', prog: {}, me: '', busy: false, again: false, timer: 0, tries: 0, noteTimer: 0 };
  var freshPins = {};        // PINs the server just made, shown to the adult until they close ChoiceLabs
  function api(method, url, body, keep) {
    var o = { method: method, credentials: 'same-origin', headers: { 'X-ChoiceLab': '1' } };
    if (body !== undefined) {
      o.headers['Content-Type'] = 'application/json';
      o.body = JSON.stringify(body);
      if (keep && o.body.length < 60000) o.keepalive = true;
    }
    return fetch(url, o).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { j = j || {}; j.status = r.status; return j; });
    });
  }
  function activeKey() { return 'choiceLab.active.' + ((WHO && WHO.email) || ''); }
  /* what an adult's save sends: everything except progress (saved per student) and who is practicing on this device */
  function docOf(s) {
    var d = {};
    Object.keys(s).forEach(function (k) { if (k !== 'progress' && k !== 'active') d[k] = s[k]; });
    d.students = s.students.map(function (x) { var y = Object.assign({}, x); delete y.pin; return y; });
    return d;
  }
  function meOf() { var me = activeStudent(); return me ? { progress: state.progress[me.id] || {}, name: me.name, look: me.look } : null; }
  function fromServer(j) {
    var s = j.doc || {};
    s.v = 1; s.progress = j.progress || {}; s.active = null;
    ['students', 'family', 'groups'].forEach(function (k) { if (!Array.isArray(s[k])) s[k] = []; });
    if (!s.assigned) s.assigned = {};
    if (!s.teacher) s.teacher = { name: '', role: 'Teacher' };
    s.nextId = s.nextId || 1; s.nextGroup = s.nextGroup || 1;
    s.students.forEach(function (x) { var m = /^s(\d+)$/.exec(x.id); if (m && Number(m[1]) >= s.nextId) s.nextId = Number(m[1]) + 1; });
    s.groups.forEach(function (g) { var m = /^g(\d+)$/.exec(g.id); if (m && Number(m[1]) >= s.nextGroup) s.nextGroup = Number(m[1]) + 1; });
    migrate(s);
    if (MODE === 'student') s.active = WHO.sid;
    else { try { var a = localStorage.getItem(activeKey()); if (a && s.students.some(function (x) { return x.id === a; })) s.active = a; } catch (e) { /* no storage */ } }
    sync.version = j.version || 0;
    sync.doc = JSON.stringify(docOf(s));
    sync.prog = {};
    Object.keys(s.progress).forEach(function (sid) { sync.prog[sid] = JSON.stringify(s.progress[sid] || {}); });
    return s;
  }
  function queueSync() {
    clearTimeout(sync.timer);
    syncNote('saving');
    sync.timer = setTimeout(function () { flush(); }, 400);
  }
  /* send what changed; keep is for the last save as the page closes */
  function flush(keep) {
    clearTimeout(sync.timer); sync.timer = 0;
    if (!live() || !state || PEEK) return;
    if (sync.busy) { sync.again = true; return; }
    var req;
    if (MODE === 'student') {
      var me = meOf(), mj = JSON.stringify(me);
      if (!me || mj === sync.me) { syncNote('saved'); return; }
      req = api('PUT', '/api/me', me, keep).then(function (j) { if (j.status !== 200) return j; sync.me = mj; return true; });
    } else {
      try { localStorage.setItem(activeKey(), state.active || ''); } catch (e) { /* no storage */ }
      var dj = JSON.stringify(docOf(state)), prog = {}, sent = {}, docChanged = dj !== sync.doc;
      Object.keys(state.progress).forEach(function (sid) {
        var pj = JSON.stringify(state.progress[sid] || {});
        if (pj !== sync.prog[sid]) { prog[sid] = state.progress[sid]; sent[sid] = pj; }
      });
      if (!docChanged && !Object.keys(sent).length) { syncNote('saved'); return; }
      req = api('PUT', '/api/state', { version: sync.version, doc: docChanged ? JSON.parse(dj) : null, progress: prog }, keep).then(function (j) {
        if (j.status === 409) { conflict(j); return true; }
        if (j.status === 403 && (j.limit || j.plan)) { conflict(j); return j; }
        if (j.status !== 200) return j;
        sync.version = j.version;
        Object.keys(sent).forEach(function (sid) { sync.prog[sid] = sent[sid]; });
        var codes = j.codes || {}, news = Object.keys(codes);
        news.forEach(function (sid) { var st = student(sid); if (st) st.code = codes[sid]; });
        Object.keys(j.pins || {}).forEach(function (sid) { freshPins[sid] = j.pins[sid]; });
        if (docChanged) {
          var d = JSON.parse(dj);
          d.students.forEach(function (x) { if (codes[x.id]) x.code = codes[x.id]; });
          sync.doc = JSON.stringify(d);
        }
        /* a student was just added: show their new access code and PIN on the page the adult is on */
        if (news.length && !play) {
          var r = route(), on = news.filter(function (sid) { return sid === r.a || sid === r.b; })[0];
          if (on) { showPin = on; }
          render(true);
        }
        return true;
      });
    }
    sync.busy = true;
    req.then(function (res) {
      sync.busy = false;
      if (res === true) { sync.tries = 0; syncNote('saved'); } else problem(res);
      if (sync.again) { sync.again = false; flush(); }
    }, function () { sync.busy = false; problem(null); });
  }
  function problem(j) {
    if (j && j.status === 401) { syncNote('out'); return; }
    if (j && j.status >= 400 && j.status < 500) { syncNote('error', j.error); return; }
    sync.tries++;
    syncNote('offline');
    clearTimeout(sync.timer);
    sync.timer = setTimeout(function () { flush(); }, Math.min(30000, 2000 * sync.tries));
  }
  /* someone saved this account from another device first: take their version */
  function conflict(j) {
    state = fromServer(j);
    render(true);
    syncNote('reloaded');
  }
  function syncNote(kind, msg) {
    var el = document.getElementById('syncNote');
    if (!el) return;
    clearTimeout(sync.noteTimer);
    var t = { saving: 'Saving…', saved: 'Saved', offline: 'Not saved yet. Trying again…', out: 'You’ve been signed out. Log in again to keep saving.',
      reloaded: 'Updated with changes from another device. Check your last change.', error: msg || 'That couldn’t be saved.' }[kind] || '';
    el.textContent = t;
    el.className = 'sync-note' + (kind === 'saved' || kind === 'saving' ? '' : ' is-warn');
    if (kind === 'saved') sync.noteTimer = setTimeout(function () { el.textContent = ''; }, 2500);
  }
  function leave(hash) { location.href = location.pathname + location.search + hash; location.reload(); }
  function logout() {
    if (live()) flush(true);
    api('POST', '/api/logout', {}).then(function () { leave('#/'); }, function () { leave('#/'); });
  }
  function enterDemo(destination) {
    MODE='demo'; state=migrate(seed()); state.active=null;
    sessionDone=[]; play=null;
    save(); paintAccount(); paintTheme();
    location.replace(destination || '#/');
  }
  function exitDemo() { try { if (joinedDemo()) localStorage.removeItem(KEY); localStorage.removeItem(DEMO_KEY); } catch (e) { /* no storage */ } leave('#/'); }
  function formBusy(f, on, msgId, msg) {
    var b = f.querySelector('button[type=submit]'); if (b) b.disabled = on;
    var m = document.getElementById(msgId); if (m) m.textContent = msg || '';
  }
  function studentLogin(f) {
    var code = f.elements.code.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), pin = f.elements.pin.value.trim();
    formBusy(f, true, 'signInMsg', '');
    api('POST', '/api/student/login', { code: code, pin: pin }).then(function (j) {
      if (j.status === 200) { try { localStorage.removeItem(DEMO_KEY); } catch (e) { /* no storage */ } leave('#/student'); return; }
      formBusy(f, false, 'signInMsg', j.error || 'That didn’t work. Try again.');
      f.elements.pin.value = ''; f.elements.pin.focus();
    }, function () { formBusy(f, false, 'signInMsg', 'ChoiceLabs can’t be reached. Check your internet connection.'); });
  }
  function adultLogin(f) {
    var up = f.id === 'signupForm', el = f.elements, role = up ? (f.querySelector('input[name=role]:checked') || {}).value : '';
    var body = { email: el.email.value.trim(), password: el.password.value };
    if (up) { body.name = el.name.value.trim(); body.role = role || 'parent'; }
    formBusy(f, true, 'acctMsg', '');
    api('POST', up ? '/api/signup' : '/api/login', body).then(function (j) {
      if (j.status === 200) {
        try { localStorage.removeItem(DEMO_KEY); } catch (e) { /* no storage */ }
        var wp = wantPlan();
        leave(wp ? '#/pricing/go/' + wp : j.role === 'teacher' ? (j.gid ? '#/teacher/g/' + j.gid : '#/teacher') : '#/parent');
        return;
      }
      formBusy(f, false, 'acctMsg', j.error || 'That didn’t work. Try again.');
    }, function () { formBusy(f, false, 'acctMsg', 'ChoiceLabs can’t be reached. Check your internet connection.'); });
  }
  /* the account corner of the header, the demo bar and the footer line */
  function paintAccount() {
    document.body.setAttribute('data-mode', MODE);
    var el = document.getElementById('acct'), bar = document.getElementById('modeBar'), foot = document.getElementById('footNote');
    var note = '<span id="syncNote" class="sync-note" role="status" aria-live="polite"></span>';
    if (el) el.innerHTML = note + (PEEK ? '<span class="acct-demo">Student view</span>' : MODE === 'adult' ? '<span class="acct-who" title="' + esc(WHO.email) + '">' + esc(first(WHO.name)) + '</span><button type="button" class="btn small quiet" data-act="logout">Log out</button>'
      : MODE === 'student' ? '<span class="acct-who">' + esc(first(WHO.name)) + '</span><button type="button" class="btn small quiet" data-act="logout">Sign out</button>'
      : MODE === 'guest' ? '<a class="btn small ghost" href="#/login">Log in</a>'
      : MODE === 'demo' ? (joinedDemo() ? '<span class="acct-who">' + esc(first(joinedDemo().name)) + '</span>' : HAS_DB ? '<a class="btn small ghost" href="#/login">Log in</a>' : '') : '');
    if (bar) {
      bar.hidden = !PEEK && !joinedDemo();
      bar.innerHTML = PEEK ? '<p><strong>This is what students in ' + esc(PEEK.name) + ' see.</strong> Try anything: nothing here is saved, and your class doesn’t change. <button type="button" class="linklike" data-act="peek-exit">Close the student view</button></p>'
        : joinedDemo() ? ((group('g1') || {}).family ? '<p><strong>You’re connected.</strong> Your parent sees your practice. <button type="button" class="linklike" data-act="demo-exit">Disconnect</button></p>'
          : '<p><strong>You joined ' + esc((group('g1') || {}).name || 'a class') + '.</strong> Your teacher sees your practice. <button type="button" class="linklike" data-act="demo-exit">Leave the class</button></p>')
        : '';
    }
    if (foot) foot.innerHTML = live() ? 'Your work is saved to your ChoiceLabs account.'
      : MODE === 'guest' ? 'Parents and teachers: <a href="#/login">log in</a>, <a href="#/signup">create an account</a>, or <a href="#/demo">try the demo</a>.'
      : (MODE === 'demo' && !joinedDemo() ? 'A new demo visit starts with fresh sample data. ' : 'Profiles and progress are saved only in this browser. ') + '<button type="button" class="linklike" data-act="reset">Reset sample data</button>' +
        (MODE === 'demo' && !joinedDemo() ? ' · <button type="button" class="linklike" data-act="demo-exit">Leave the demo</button>' : '');
  }

  /* ───────── payments (Stripe hosts the card pages) ───────── */
  var PLAN_INFO = {
    'family-monthly': { name: 'Family Plan (monthly)', price: '$4.99', per: 'month', family: true },
    'family-yearly': { name: 'Family Plan (yearly)', price: '$49.99', per: 'year', family: true },
    'school-25': { name: 'School Plan, up to 25 students', price: '$249', per: 'year' },
    'school-50': { name: 'School Plan, up to 50 students', price: '$499', per: 'year' }
  };
  var billNote = '', billBusy = false;
  function longDate(d) { return new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }); }
  function visitor() { return MODE === 'guest' || MODE === 'demo'; }
  function payOpen(plan) { return HAS_DB && (visitor() || MODE === 'adult') && PAY.indexOf(plan) >= 0; }
  function billingOf() { return MODE === 'adult' && WHO ? WHO.billing || {} : {}; }
  function trialFor(plan) {
    if (!PLAN_INFO[plan] || !PLAN_INFO[plan].family) return 0;
    return MODE === 'adult' ? billingOf().trialDays || 0 : visitor() ? TRIAL : 0;
  }
  /* what will be charged, and when, shown before anyone signs up or pays */
  function payTerms(plan) {
    var i = PLAN_INFO[plan], t = trialFor(plan);
    if (t) {
      var d = new Date(); d.setDate(d.getDate() + t);
      return '<strong>' + t + ' days free</strong>, then ' + i.price + ' a ' + i.per + '. Your card is first charged <strong>' + i.price + ' on ' + longDate(d) + '</strong>, then every ' + i.per + ' on that date until you cancel. Cancel before then and you pay nothing.';
    }
    return '<strong>' + i.price + '</strong> charged today, then every ' + i.per + ' until you cancel.';
  }
  function wantPlan(plan) {
    try {
      if (plan === undefined) { var w = sessionStorage.getItem('choiceLab.plan') || ''; return PLAN_INFO[w] ? w : ''; }
      if (plan) sessionStorage.setItem('choiceLab.plan', plan); else sessionStorage.removeItem('choiceLab.plan');
    } catch (e) { /* no storage */ }
    return '';
  }
  function payMsg(t) { var m = document.getElementById('payMsg'); if (m) m.textContent = t || ''; }
  function payGo(url, body, btn) {
    if (billBusy) return;
    billBusy = true; if (btn) btn.disabled = true;
    payMsg('Opening Stripe’s secure page…');
    api('POST', url, body || {}).then(function (j) {
      billBusy = false;
      if (j.status === 200 && j.url) { wantPlan(''); location.href = j.url; return; }
      if (btn) btn.disabled = false;
      payMsg(j.error || (j.status === 200 ? 'Stripe didn’t return a checkout page. Try again.'
        : 'That didn’t work (the server answered ' + j.status + '). Try again in a minute. If it keeps happening, check the Railway logs.'));
    }, function () { billBusy = false; if (btn) btn.disabled = false; payMsg('ChoiceLabs can’t be reached. Check your internet connection.'); });
  }
  /* requirePlan is on and this account has no plan (or trial): adding students, assigning Labs and progress reports wait for one */
  function planLock() { return PLAN_REQ && MODE === 'adult' && !(WHO && WHO.paid); }
  /* when a plan is needed, "Add a student" stays where people look for it, locked, with the way to unlock it */
  function lockedAdd(cls, h) {
    var t = billingOf().trialDays || 0, who = state && state.students.length ? 'another student' : 'your first student';
    return '<section class="' + cls + ' add-locked"><' + h + '>' + ICON.lock + ' Add a student</' + h + '>' +
      '<p class="hint">' + (t ? 'Start your ' + t + '-day free trial to add ' + who + '. You won’t be charged for ' + t + ' days, and you can cancel before then.' : 'Choose a plan to add ' + who + '.') + '</p>' +
      (PAY.length ? '<div class="actions"><a class="btn primary" href="#/pricing">' + (t ? 'Start your free trial' : 'See plans') + ' ' + ICON.arrow + '</a></div>' : '<p class="hint">Contact ChoiceLabs to get a plan.</p>') + '</section>';
  }
  function planPanel(what) {
    var b = billingOf(), t = b.trialDays || 0;
    var head = t ? 'Start your ' + t + '-day free trial' : b.status ? 'Your plan has ended' : 'Choose a plan';
    return '<section class="panel planlock"><span class="planlock-icon" aria-hidden="true">' + ICON.lock + '</span><div>' +
      '<h2>' + head + '</h2>' +
      '<p>To ' + what + ', ' + (t ? 'start your free trial. You won’t be charged for ' + t + ' days, and you can cancel before then.' : 'choose a plan.') + (state && state.students.length ? ' Your students can still sign in and finish what’s already assigned.' : '') + '</p>' +
      (PAY.length ? '<a class="btn primary" href="#/pricing">' + (t ? 'Start your free trial' : 'See plans') + ' ' + ICON.arrow + '</a>' : '<p class="hint">Contact ChoiceLabs to get a plan.</p>') +
    '</div></section>';
  }
  /* back from Stripe's checkout: ask the server to check it, then show the plan */
  function confirmCheckout(id) {
    if (billBusy) return;
    billBusy = true;
    var done = function (note) { billBusy = false; billNote = note; location.replace('#/pricing'); };
    api('POST', '/api/billing/confirm', { session: id }).then(function (j) {
      if (j.status !== 200) { done('error:' + (j.error || 'Your payment couldn’t be checked.')); return; }
      WHO.billing = j.billing; WHO.paid = j.billing.paid;
      if (WHO.paid) LOCKED = false;
      done(j.done ? 'thanks' : 'pending');
    }, function () { done('error:ChoiceLabs can’t be reached. Check your internet connection.'); });
  }

  /* ───────── helpers ───────── */
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function student(id) { return state.students.filter(function (s) { return s.id === id; })[0]; }
  function activeStudent() { return state.active ? student(state.active) : null; }
  function first(name) { return String(name || '').trim().split(/\s+/)[0] || 'Student'; }
  function prog(sid) { return state.progress[sid] || (state.progress[sid] = {}); }
  function assignedTo(sid) { return state.assigned[sid] || (state.assigned[sid] = []); }
  function rec(sid, scid) { return prog(sid)[scid]; }
  /* a practice counts once its reflection is finished; `open` marks one that was started and not finished */
  function isDone(sid, scid) { var r = rec(sid, scid); return !!(r && r.tries && r.tries.length && !r.open); }
  function isStarted(sid, scid) { var r = rec(sid, scid); return !!(r && r.open && r.tries && r.tries.length); }
  /* the practice this student has started and not finished, if there is one: it has to be finished before another opens */
  function openOne(sid) {
    const review = prog(sid)._runner?.review;
    if (review && (assignEntry(sid,review) || review===runnerReviewId(sid)) && D.scenario(review)) return review;
    var p = prog(sid);
    return Object.keys(p).filter(function (id) { return assignEntry(sid,id) && isStarted(sid, id) && D.scenario(id); })[0] || null;
  }
  function progressChip(sid, scid) {
    return isDone(sid, scid) ? '<span class="status done">' + ICON.check + ' Completed</span>'
      : isStarted(sid, scid) ? '<span class="status started">Started</span>' : '<span class="status todo">Not started</span>';
  }
  function choiceOf(s, cid) { return s.choices.filter(function (c) { return c.id === cid; })[0]; }
  function pending(sid, opt) { return assignedTo(sid).filter(function (a) { return !!a.opt === opt && !isDone(sid, a.id) && D.scenario(a.id); }).map(function (a) { return a.id; }); }
  function waiting(sid) { return pending(sid, false); }
  function optional(sid) { return pending(sid, true); }
  function assignEntry(sid, id) { return assignedTo(sid).filter(function (a) { return a.id === id; })[0]; }
  function fromLabel(sid, id) { var a = assignEntry(sid, id); return a && a.by === 'teacher' ? 'From ' + state.teacher.name : 'From your parent'; }
  /* students only see what was assigned or offered to them, plus anything they already practiced */
  function runnerReviewId(sid) { return prog(sid)._runner?.extraReview || null; }
  function canSee(sid, id) { return !!(runnerReviewId(sid)===id || assignEntry(sid, id) || rec(sid, id)); }
  function scopeCount(sid) { return doneList(sid).length + waiting(sid).length + optional(sid).length; }
  function lookOf(st) { return st ? st.look : null; }
  var MIN_WORDS = 10;
  function words(t) { return String(t || '').split(/\s+/).filter(function (w) { return /[A-Za-z0-9\u00C0-\uFFFF]/.test(w); }).length; }
  function family() { return state.family.map(student).filter(Boolean); }
  function group(id) { return state.groups.filter(function (g) { return g.id === id; })[0]; }
  function groupStudents(g) { return g.students.map(student).filter(Boolean); }
  function levelOf(st) { return (st && st.level) || 'middle'; }
  function gradeText(st) { var l = D.level(levelOf(st)); return l.name + ' · ' + l.grades; }
  function levelOptions(cur) {
    return D.levels.map(function (l) { return '<option value="' + l.id + '"' + (l.id === cur ? ' selected' : '') + '>' + l.name + ' (' + l.grades + ')</option>'; }).join('');
  }
  function newStudent(name, level, voice) {
    var id = 's' + (state.nextId++);
    var st = { id: id, name: name, level: level || 'middle', voice: voice || '', look: A.preset(state.students.length + 1), joined: new Date().toISOString() };
    if (!live()) { st.code = newCode(state); st.pin = newPin(); } /* on the server, the server makes them */
    state.students.push(st);
    return id;
  }
  function dropGroupAssign(sid, gid, id) {
    state.assigned[sid] = assignedTo(sid).filter(function (a) { return !(a.g === gid && (!id || a.id === id)); });
  }
  function doneList(sid) {
    return D.scenarios.filter(function (s) { return isDone(sid, s.id); }).sort(function (a, b) {
      var ra = rec(sid, a.id).tries, rb = rec(sid, b.id).tries;
      return new Date(rb[rb.length - 1].at) - new Date(ra[ra.length - 1].at);
    });
  }
  function queue(sid) { return waiting(sid).concat(optional(sid)); }
  function fmtDate(iso) {
    var d = new Date(iso), n = new Date(), a = new Date(d.getFullYear(), d.getMonth(), d.getDate()), b = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    var diff = Math.round((b - a) / DAY);
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return diff + ' days ago';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  function lets(html) { return html.replace(/Let’s/g, '<span class="lets">Let’s</span>'); }
  function said(text) { return esc(text).replace(/“[^”]+”/g, function (m) { return '<span class="said">' + m + '</span>'; }); }
  function art(id, cls) { var s = D.scenario(id); return '<span class="art ' + (cls || '') + '">' + A.scene(id, s && s.alt, lookNow, s && s.scene) + '</span>'; }
  function choiceArt(s, c, cls) { return '<span class="art ' + (cls || '') + '">' + A.choicePic(s, c, lookNow, 'Picture of this choice: ' + c.label) + '</span>'; }
  function effectArt(s, c, cls) { return '<span class="art ' + (cls || '') + '">' + A.effectPic(s, c, lookNow, 'Picture of what could happen after this choice') + '</span>'; }
  function chip(topicId) { var t = D.topic(topicId); return '<span class="chip" style="--chip-bg:' + t.bg + ';--chip-ink:' + t.ink + '">' + esc(t.short || t.name) + '</span>'; }
  function avatar(st, cls) { return '<span class="avatar ' + (cls || '') + '">' + A.avatar(st.look, '') + '</span>'; }
  function tone(kind, you) { return '<span class="tone tone-' + kind + '">' + (you ? D.kind[kind].you : D.kind[kind].tag) + '</span>'; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  /* how long a practice took, for the adult's review pages */
  function fmtDur(secs) {
    secs = Math.round(secs || 0);
    if (secs < 60) return Math.max(1, secs) + ' sec';
    var m = Math.floor(secs / 60), x = secs % 60;
    if (m < 60) return m + ' min' + (x ? ' ' + x + ' sec' : '');
    return Math.floor(m / 60) + ' hr ' + (m % 60) + ' min';
  }
  /* Time on a practice adds up while its pages are open, from the situation to the finished reflection.
     A pause of more than 5 minutes counts as 5, and time with the page hidden is not counted.
     On a record: `t` = seconds so far in an unfinished practice, `took` = seconds the first time it was finished,
     and each finishing try keeps its own `secs`. */
  var GAP_MAX = 5 * 60000;
  function clockAdd() {
    if (!play || play.mode !== 'practice' || !play.at) return;
    var now = Date.now(), d = Math.min(now - play.at, GAP_MAX), st = activeStudent();
    play.at = now;
    if (d > 0) play.ms = (play.ms || 0) + d;
    var r = st && rec(st.id, play.id);
    if (r && r.open && play.ms >= 1000) { var whole = Math.floor(play.ms / 1000); r.t = (r.t || 0) + whole; play.ms -= whole * 1000; }
  }
  /* the scripture that goes with a faith-based scenario, linked to that passage in an online Bible */
  var BIBLE = { NIV: 111, NIRV: 110, KJV: 1, NKJV: 114, ESV: 59, NLT: 116 };
  function verseLink(sc, cls) {
    if (!sc || !sc.verse || !sc.verse.usfm) return '';
    var lv = D.level().id, v = String(CFG.bibleVersion || '').toUpperCase();
    if (!BIBLE[v]) v = lv === 'early' || lv === 'upper' ? 'NIRV' : 'NIV';
    return '<a class="verse' + (cls ? ' ' + cls : '') + '" href="https://www.bible.com/bible/' + BIBLE[v] + '/' + esc(sc.verse.usfm) + '.' + v + '" target="_blank" rel="noopener" title="Opens the Bible in a new tab">' +
      ICON.book + '<span>' + esc(sc.verse.ref) + '</span><small>Read it</small></a>';
  }
  /* decorative concentric rings: the ripple motif */
  /* Courage Credits: the same amount for every finished practice, whatever the choice was */
  var CREDIT = 20;
  // Badges track lifetime earnings. Purchases only reduce the spendable balance.
  const colors=[
    ['tc','#8755f2','Electric violet',10],['tc','#00cbbb','Lagoon',15],
    ['bg','#ffb384','Sunset sky',15],['bg','#89ddff','Arctic sky',20]
  ];
  function lifetime(sid) { return doneList(sid).length*CREDIT + (Number(prog(sid)._runner?.earned)||0); }
  function credits(sid) {
    const paid=Object.values(prog(sid)._runner?.paid || {}).reduce((sum,n)=>sum+(Number(n)||0),0);
    return Math.max(0,lifetime(sid)-paid);
  }
  function achievements(st){
    const done=doneList(st.id),days=new Set();
    for(const s of done)for(const t of rec(st.id,s.id).tries){
      if(t.note)days.add(new Date(t.reflectedAt || t.at).toDateString());
    }
    const date=new Date();
    if(!days.has(date.toDateString()))date.setDate(date.getDate()-1);
    let streak=0;
    while(days.has(date.toDateString())){streak++;date.setDate(date.getDate()-1);}
    return '<section class="practice-track"><div><strong>Level '+(1+Math.floor(done.length/5))+'</strong> · '+(5-done.length%5)+' to next level</div>'+
      '<strong>'+streak+'-day streak</strong><details class="practice-board"><summary>Practice leaderboard</summary>'+
      '<p>Each different scenario you finish with a reflection counts once. Five move you up a level.</p><ol></ol></details></section>';
  }
  document.addEventListener('toggle',async e=>{
    const board=e.target;
    if(!board.open || !board.matches?.('.practice-board'))return;
    const sid=activeStudent().id,list=board.querySelector('ol');
    const peers=new Set([state.family,...state.groups.map(g=>g.students)].filter(ids=>ids?.includes(sid)).flat());
    peers.delete(sid);
    let scores=[...peers].filter(id=>!student(id)?.runnerSample).map(id=>doneList(id).length);
    if(MODE==='student' && !PEEK){
      list.textContent='Loading…';
      const j=await api('GET','/api/practice-board').catch(()=>null);
      if(!j?.scores){list.textContent='Could not load scores. Close and reopen to retry.';return;}
      scores=j.scores;
    }
    if(!board.isConnected)return;
    const rows=scores.map(score=>({score}));
    rows.push({score:doneList(sid).length,me:true});
    rows.sort((a,b)=>b.score-a.score);
    let rank=1;
    list.innerHTML=rows.map(({score,me},i)=>{
      if(i && rows[i-1].score!==score)rank=i+1;
      return '<li'+(me?' class="mine"':'')+'>#'+rank+' · '+(me?'You':'Practice partner')+'<b>'+score+'</b></li>';
    }).join('')+(rows.length===1?'<li>Only your score is available so far.</li>':'');
  },true);
  /* milestones: credits add up to badges (3, 7, 12, 20, 30 and 48 finished practices) */
  var MILESTONES = [[60, 'Brave Starter'], [140, 'Steady Thinker'], [240, 'Kind Helper'], [400, 'Courage Builder'], [600, 'Wise Chooser'], [960, 'ChoiceLabs Champion']];
  var BADGE = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400l-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.9z" fill="currentColor"/></svg>';
  function milestone(total) {
    var got = MILESTONES.filter(function (m) { return total >= m[0]; }), next = MILESTONES[got.length] || null, prev = got.length ? got[got.length - 1] : null, from = prev ? prev[0] : 0;
    return { got: got, badge: prev ? prev[1] : '', at: from, next: next, left: next ? next[0] - total : 0, pct: next ? Math.round((total - from) / (next[0] - from) * 100) : 100 };
  }
  function milesCard(total) {
    var m = milestone(total);
    return '<section class="miles" aria-label="Courage Credits and badges"><span class="miles-badge' + (m.badge ? ' is-on' : '') + '" aria-hidden="true">' + BADGE + '</span>' +
      '<div class="miles-main"><p class="miles-top"><span><strong>' + total + '</strong> lifetime credits</span>' + (m.badge ? '<span class="miles-name">' + m.badge + '</span>' : '') + '</p>' +
      '<div class="miles-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + m.pct + '" aria-label="Progress to your next badge"><i style="width:' + Math.max(3, m.pct) + '%"></i></div>' +
      '<p class="miles-next">' + (m.next ? '<b>' + m.left + ' more</b> to earn the <b>' + m.next[1] + '</b> badge. Each finished practice is ' + CREDIT + '.' : 'You’ve earned every badge. Amazing work!') + '</p>' +
      '<ul class="miles-list" aria-label="Badges">' + MILESTONES.map(function (x) {
        var on = total >= x[0];
        return '<li class="' + (on ? 'is-on' : '') + '">' + (on ? ICON.check : '') + x[1] + '<small>' + x[0] + '</small><span class="sr">' + (on ? ' earned' : ' not earned yet') + '</span></li>';
      }).join('') + '</ul></div></section>';
  }
  /* a short happy sound when a scenario is finished (made in the browser; the game's mute button turns it off too) */
  var doneCtx = null;
  function doneSound() {
    try { if (localStorage.getItem('choiceLab.gameSound') === 'off') return; } catch (e) { /* no storage */ }
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      var a = doneCtx || (doneCtx = new C());
      if (a.state === 'suspended') a.resume();
      [[523.25, 0], [659.25, 0.1], [783.99, 0.2], [1046.5, 0.32], [1318.5, 0.46], [1568, 0.46]].forEach(function (n, i) {
        var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + n[1], d = i > 2 ? 0.7 : 0.26;
        o.type = 'triangle'; o.frequency.setValueAtTime(n[0], t);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(i > 3 ? 0.07 : 0.14, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
      });
    } catch (e) { /* sound is a bonus */ }
  }
  /* the first line of the paragraph on the complete page. It has to be honest about the choice:
     a choice that helps is praised; one that partly helps or makes things harder is named as that,
     and the paragraph then gives the better step (the choice's own `next`) before its closing line. */
  var WRAP = {
    strong: 'You thought it through and picked a step that helps.',
    mixed: 'That choice helps in part, but it leaves some of the problem in place.',
    risky: 'In real life, that choice would likely make things harder.'
  };
  var WRAP_EARLY = {
    strong: 'You thought about it. You picked a step that helps.',
    mixed: 'That choice helps a little. It can be even better.',
    risky: 'That choice can make things harder.'
  };
  function wrapLine(kind) { return (D.level().id === 'early' ? WRAP_EARLY : WRAP)[kind]; }
  function rings(cls, n) {
    var c = '';
    for (var i = 1; i <= (n || 7); i++) c += '<circle cx="200" cy="200" r="' + (i * 28) + '"/>';
    return '<svg class="rings ' + (cls || '') + '" viewBox="0 0 400 400" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6">' + c + '</g></svg>';
  }
  function topicVars(topicId) { var t = D.topic(topicId); return ' style="--chip-bg:' + t.bg + ';--chip-ink:' + t.ink + '"'; }
  /* an avatar wrapped in a ring that fills with progress */
  function ringAvatar(st, cls, pct, label) { return '<span class="pring" style="--p:' + pct + '" role="img" aria-label="' + esc(label) + '">' + avatar(st, cls) + '</span>'; }
  var ICON = {
    sound: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14m-6-6l6 6l-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M19 12H5m6-6l-6 6l6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sparks: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M30 4c1.6 8.6 4.4 11.4 13 13c-8.6 1.6-11.4 4.4-13 13c-1.6-8.6-4.4-11.4-13-13c8.6-1.6 11.4-4.4 13-13z" fill="currentColor"/><path d="M12 26c1 5.4 2.6 7 8 8c-5.4 1-7 2.6-8 8c-1-5.4-2.6-7-8-8c5.4-1 7-2.6 8-8z" fill="currentColor" opacity=".8"/></svg>',
    bubble: '<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path d="M7 5h18a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H14l-6.5 5v-5H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9.5 11.5h13M9.5 16.5h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.2" fill="currentColor"/></svg>',
    burst: '<svg class="burst" viewBox="0 0 32 32" aria-hidden="true"><path d="M7 21h9M9.5 9.5l5.5 6M20 4.5l1.5 8" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" fill="currentColor"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500c2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V19.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.500V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ripple: '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="16" cy="16" r="3" fill="currentColor" stroke="none"/><circle cx="16" cy="16" r="8" opacity=".7"/><circle cx="16" cy="16" r="13" opacity=".35"/></g></svg>'
  };

  /* ───────── read-aloud ─────────
     Uses the voices already on the device. It picks the most natural-sounding English voice it
     can find (the "Natural" voices in Edge, Google voices in Chrome, enhanced voices on Apple
     devices) unless a parent or teacher chose one for the student. It reads sentence by
     sentence so the pauses sound right, and lights up each word on the page as it is read.
     Recorded voices (audio/voices.js, made with tools/record-voice.js) play a sound file for each
     sentence instead, and sound the same on every device. A sentence without a recording, such
     as the student's own reflection, is read by the device's voice. */
  var REC = window.CRAudio || { voices: [], clips: {} };
  /* the name of a sentence's sound file: two 32-bit FNV-1a hashes of the sentence */
  function lineKey(t) {
    t = String(t).replace(/\s+/g, ' ').trim();
    var a = 0x811c9dc5, b = 0x050c5d1f;
    for (var i = 0; i < t.length; i++) {
      var c = t.charCodeAt(i);
      a = Math.imul(a ^ c, 0x01000193) >>> 0;
      b = Math.imul(b ^ c, 0x01000193) >>> 0;
      b = (b ^ (b >>> 13)) >>> 0;
    }
    return ('0000000' + a.toString(16)).slice(-8) + ('0000000' + b.toString(16)).slice(-8);
  }
  var VOICE_TEST = ['Hi! This is the voice that will read each practice aloud.', 'Listen for how natural it sounds.'];
  var voiceName = '';        // the voice an adult chose for the student on this page ('' = best on this device)
  /* how fast read-aloud goes: the 1× button beside each Listen button changes it (kept on this device) */
  var SPEEDS = [1, 1.25, 1.5, 2, 0.75], speed = 1;
  try { speed = Number(localStorage.getItem('choiceLab.speed')) || 1; } catch (e) { /* the usual speed */ }
  if (SPEEDS.indexOf(speed) < 0) speed = 1;
  function paintSpeed() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="speed"]'), function (b) {
      b.textContent = speed + '×';
      b.setAttribute('aria-label', 'Reading speed ' + speed + ' times. Tap to change it.');
      b.classList.toggle('is-changed', speed !== 1);
    });
  }
  var Voice = {
    key: null, now: null, timers: [], bnd: {}, audio: null, raf: 0, loading: {}, gen: 0, segs: null, opts: null, at: 0, recOn: false,
    ok: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    list: function () {
      if (!this.ok) return [];
      return window.speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    },
    score: function (v) {
      var n = v.name, s = 0, want = (navigator.language || 'en-US').toLowerCase();
      if (/natural|neural/i.test(n)) s += 60;
      if (/google/i.test(n)) s += 40;
      if (/premium|enhanced|siri/i.test(n)) s += 45;
      if (/online/i.test(n)) s += 10;
      if (/^(samantha|ava|allison|susan|zoe|nicky|karen|serena|moira|tessa|daniel)\b/i.test(n)) s += 25;
      if (/aria|jenny|emma|sonia|libby|michelle|ana\b|andrew|brian/i.test(n)) s += 8;
      if (/natural/i.test(n) && /\b(ava|emma|andrew|brian)\b/i.test(n)) s += 14; /* the newest, most human-sounding Edge voices */
      if (/compact|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|jester|organ|trinoids|whisper|zarvox|junior|ralph|kathy|superstar|wobble|good news|deranged|hysterical|pipe/i.test(n)) s -= 90;
      var l = v.lang.toLowerCase().replace('_', '-');
      if (l === want) s += 12; else if (l === 'en-us') s += 8;
      return s;
    },
    sorted: function () { var self = this; return this.list().slice().sort(function (a, b) { return self.score(b) - self.score(a); }); },
    nice: function (v) { return v.name.replace(/^Microsoft |^Google /, '').replace(/ - .*$/, ''); },
    /* the voice an adult chose, when this device has it; otherwise the best one here */
    best: function (name) {
      var vs = this.sorted();
      if (!vs.length) return null;
      if (name == null) name = voiceName;
      return (name && vs.filter(function (v) { return v.name === name; })[0]) || vs[0];
    },
    mark: function (el) {
      if (this.now) this.now.classList.remove('is-now');
      this.now = el || null;
      if (el) el.classList.add('is-now');
    },
    clearTimers: function () { this.timers.forEach(function (t) { clearTimeout(t); }); this.timers = []; },
    stop: function () {
      if (this.ok) window.speechSynthesis.cancel();
      if (this.audio) { this.audio.onended = this.audio.onerror = null; try { this.audio.pause(); } catch (e) { /* nothing playing */ } }
      if (this.raf) cancelAnimationFrame(this.raf);
      this.gen++; this.raf = 0; this.clearTimers(); this.mark(null); this.key = null; this.paint();
    },
    /* recorded voices that are ready to play */
    recVoices: function () { return (REC.voices || []).filter(function (v) { return v && v.id && v.ready; }); },
    /* the recorded voice to use for a choice: 'rec:<id>', or '' (best) when a recorded voice exists */
    recFor: function (name) {
      var vs = this.recVoices();
      if (!vs.length) return null;
      if (name == null) name = voiceName;
      if (/^rec:/.test(name)) { var id = name.slice(4); return (vs.filter(function (v) { return v.id === id; })[0] || vs[0]).id; }
      return name ? null : vs[0].id;
    },
    /* load a recorded voice's list of sentences (once) */
    need: function (id, cb) {
      if (!id) { if (cb) cb(); return; }
      if (REC.clips && REC.clips[id]) { if (cb) cb(); return; }
      var w = this.loading[id];
      if (w) { if (cb) w.push(cb); return; }
      w = this.loading[id] = cb ? [cb] : [];
      var sc = document.createElement('script'), self = this;
      sc.src = 'audio/' + encodeURIComponent(id) + '/clips.js';
      sc.onload = sc.onerror = function () { if (!REC.clips) REC.clips = {}; if (!REC.clips[id]) REC.clips[id] = {}; self.loading[id] = null; w.forEach(function (f) { f(); }); };
      document.head.appendChild(sc);
    },
    /* speech engines stumble on quote marks and separators, so read the words without them */
    clean: function (t) { return String(t).replace(/[“”"]/g, '').replace(/\s*·\s*/g, ', ').replace(/\s*[—–]\s*/g, ', ').replace(/…/g, '.'); },
    /* wrap each word of an element in its own span (once), so it can light up while it is read */
    wordsIn: function (el) {
      if (el.__w) return el.__w;
      var out = [], nodes = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nd;
      while ((nd = tw.nextNode())) if (/\S/.test(nd.nodeValue) && !nd.parentNode.closest('svg')) nodes.push(nd);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var sp = document.createElement('span');
          sp.className = 'w'; sp.textContent = part;
          frag.appendChild(sp); out.push(sp);
        });
        node.parentNode.replaceChild(frag, node);
      });
      return (el.__w = out);
    },
    /* items: text to say, or elements on the page to read and follow word by word.
       Returns the sentences to read; a sentence from the page lists its words so they can light up. */
    segments: function (items) {
      var self = this, list = [];
      (items || []).forEach(function (it) {
        if (!it) return;
        if (typeof it === 'string') {
          var t = self.clean(it);
          (t.match(/[^.!?]+[.!?]+[’')]*|[^.!?]+$/g) || [t]).forEach(function (x) { if (x.trim()) list.push({ text: x.trim() }); });
          return;
        }
        var cur = null;
        self.wordsIn(it).forEach(function (sp) {
          var w = self.clean(sp.textContent).trim();
          if (!/[A-Za-z0-9\u00C0-\u024F]/.test(w)) { if (cur && w) { cur.text += w.charAt(0); if (/[.!?]/.test(w)) cur = null; } return; }
          if (!cur) list.push(cur = { text: '', words: [] });
          if (cur.text) cur.text += ' ';
          cur.words.push({ el: sp, at: cur.text.length, len: w.length });
          cur.text += w;
          if (/[.!?][’')]*$/.test(w)) cur = null;
        });
      });
      return list;
    },
    toggle: function (key, items, opts) {
      var self = this, rid = this.recFor(opts && opts.voice != null ? opts.voice : null);
      if (!this.ok && !rid) { this.paint('Read-aloud isn’t available in this browser.'); return; }
      if (this.key === key) { this.stop(); return; }
      this.stop();
      this.key = key;
      var list = this.segments(items);
      if (!list.length) { this.key = null; this.paint(); return; }
      this.segs = list; this.opts = opts; this.recOn = !!rid;
      if (rid) {
        /* the recording plays on one audio element, started inside the tap so phones allow it */
        if (!this.audio) this.audio = new Audio();
        if (REC.clips && REC.clips[rid]) this.playRec(key, list, rid, opts);
        else this.need(rid, function () { if (self.key === key) self.playRec(key, list, rid, opts); });
        this.paint();
        return;
      }
      this.speakFrom(key, list, 0, opts);
      this.paint();
    },
    /* read the sentences from one of them to the end with a voice on this device */
    speakFrom: function (key, list, from, opts) {
      var self = this, v = this.best(opts && opts.voice), rate = this.rateFor(v);
      this.at = from;
      list.slice(from).forEach(function (seg, j) {
        var i = from + j;
        self.utter(key, seg, v, rate, i === list.length - 1 ? function () { self.done(key); } : null, i);
      });
    },
    /* the speed changed: a recording speeds up at once; a device voice starts its sentence again at the new speed */
    setSpeed: function () {
      var self = this;
      if (this.audio) this.audio.defaultPlaybackRate = this.audio.playbackRate = speed;
      if (this.key && !this.recOn && this.ok && this.segs) {
        var key = this.key, at = this.at || 0, g = ++this.gen;
        window.speechSynthesis.cancel(); this.clearTimers(); this.mark(null);
        setTimeout(function () { if (self.key === key && self.gen === g) self.speakFrom(key, self.segs, at, self.opts); }, 60);
      }
      paintSpeed();
    },
    rateFor: function (v) { return (v && this.score(v) >= 40 ? 0.97 : 0.9) * speed; },
    done: function (key) { if (this.key !== key) return; this.clearTimers(); this.mark(null); this.key = null; this.paint(); },
    /* say one sentence with a voice on this device; then() runs when it ends */
    utter: function (key, seg, v, rate, then, idx) {
      var self = this, g = this.gen, vn = v ? v.name : '', u = new SpeechSynthesisUtterance(seg.text);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = rate; u.pitch = 1;
      u.onstart = function () {
        if (self.key !== key || self.gen !== g) return;
        if (idx != null) self.at = idx;
        self.clearTimers();
        if (!seg.words) { self.mark(null); return; }
        if (self.bnd[vn]) return;
        /* until this voice shows that it reports each word, follow along at a reading pace */
        var t = 0;
        seg.words.forEach(function (w) {
          self.timers.push(setTimeout(function () { if (self.key === key) self.mark(w.el); }, t));
          t += (w.len * 58 + 95 + (/[,;:]$/.test(seg.text.substr(w.at, w.len)) ? 190 : 0)) / rate;
        });
      };
      if (seg.words) u.onboundary = function (ev) {
        if (self.key !== key || self.gen !== g || (ev.name && ev.name !== 'word')) return;
        if (!self.bnd[vn]) { self.bnd[vn] = true; self.clearTimers(); }
        var hit = null;
        for (var j = 0; j < seg.words.length; j++) { if (seg.words[j].at <= ev.charIndex) hit = seg.words[j]; else break; }
        if (hit) self.mark(hit.el);
      };
      u.onend = function () { if (self.key === key && self.gen === g && then) then(); };
      u.onerror = function (ev) {
        if (ev.error === 'canceled' || ev.error === 'interrupted' || self.key !== key || self.gen !== g) return;
        if (then && then.keepGoing) { then(); return; }
        self.clearTimers(); self.mark(null); self.key = null;
        self.paint('Your browser couldn’t find a voice. Check its text-to-speech settings.');
      };
      window.speechSynthesis.speak(u);
    },
    /* play the recorded sentences one after another, lighting up each word at its time in the recording */
    playRec: function (key, list, rid, opts) {
      var self = this, clips = REC.clips[rid] || {}, a = this.audio, i = -1, dv = null, rate = 0.9;
      if (this.ok) { dv = this.best(opts && opts.voice != null ? opts.voice : voiceName); rate = this.rateFor(dv); }
      function next() {
        if (self.key !== key) return;
        if (self.raf) cancelAnimationFrame(self.raf);
        self.raf = 0; self.clearTimers(); self.mark(null);
        i++;
        if (i >= list.length) { self.done(key); return; }
        var seg = list[i], k = lineKey(seg.text), at = clips[k];
        if (!at) { device(seg); return; }
        a.onended = next;
        a.onerror = function () { if (self.key === key) { a.onended = a.onerror = null; device(seg); } };
        a.src = 'audio/' + encodeURIComponent(rid) + '/' + k + '.mp3';
        a.defaultPlaybackRate = a.playbackRate = speed;
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function (e) { if (self.key === key && !(e && e.name === 'AbortError')) { a.onended = a.onerror = null; device(seg); } });
        if (seg.words) {
          var tick = function () {
            if (self.key !== key) return;
            var t = a.currentTime * 1000, hit = null;
            for (var j = 0; j < seg.words.length && j < at.length; j++) { if (at[j] <= t + 40) hit = seg.words[j]; else break; }
            if (hit && hit.el !== self.now) self.mark(hit.el);
            self.raf = requestAnimationFrame(tick);
          };
          self.raf = requestAnimationFrame(tick);
        }
      }
      /* a sentence with no recording (for example what the student wrote) uses the device's voice */
      function device(seg) {
        if (!self.ok) { next(); return; }
        next.keepGoing = true;
        self.utter(key, seg, dv, self.ok ? self.rateFor(dv) : rate, next);
      }
      next();
    },
    paint: function (msg) {
      var self = this;
      Array.prototype.forEach.call(document.querySelectorAll('[data-speak]'), function (b) {
        var on = b.getAttribute('data-speak') === self.key;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.innerHTML = (on ? ICON.stop : ICON.sound) + '<span>' + (on ? 'Stop' : b.getAttribute('data-label')) + '</span>';
      });
      var st = document.getElementById('voiceStatus');
      if (st) st.textContent = msg || '';
    },
    tip: function (name) {
      if (this.recFor(name || '')) return 'A recorded voice: it sounds the same on every device. Anything typed in, like the student’s own reflection, is read by the device’s voice.';
      if (!this.ok) return 'Read-aloud isn’t available in this browser.';
      var v = this.best(name || '');
      if (!v) return '';
      return this.score(v) >= 40 ? 'This is one of the natural-sounding voices on this device.'
        : 'This device only has basic voices. For a natural voice, open ChoiceLabs in Microsoft Edge or Google Chrome, or download an “Enhanced” voice in your iPhone, iPad or Mac settings (Accessibility → Spoken Content → Voices).';
    },
    options: function (cur) {
      var self = this, vs = this.sorted(), rv = this.recVoices();
      var dev = vs.map(function (v) { return '<option value="' + esc(v.name) + '"' + (cur === v.name ? ' selected' : '') + '>' + esc(self.nice(v)) + (self.score(v) >= 40 ? ' · natural' : '') + '</option>'; }).join('');
      if (!rv.length) return '<option value="">Best voice on this device' + (vs.length ? ' (' + esc(self.nice(vs[0])) + ')' : '') + '</option>' + dev;
      return '<option value="">Recommended: ' + esc(rv[0].name) + ' (recorded)</option>' +
        '<optgroup label="Recorded voices (the same on every device)">' + rv.map(function (v) {
          return '<option value="rec:' + esc(v.id) + '"' + (cur === 'rec:' + v.id ? ' selected' : '') + '>' + esc(v.name) + (v.about ? ' · ' + esc(v.about) : '') + '</option>';
        }).join('') + '</optgroup>' +
        (dev ? '<optgroup label="Voices on this device">' + dev + '</optgroup>' : '');
    },
    label: function (name) {
      var rid = this.recFor(name || '');
      if (rid) return this.recVoices().filter(function (x) { return x.id === rid; })[0].name + ' (recorded)';
      var v = name && this.list().filter(function (x) { return x.name === name; })[0];
      return v ? this.nice(v) : name ? 'best on this device (the chosen voice isn’t on this device)' : 'best on this device';
    }
  };
  if (Voice.ok) {
    Voice.list();
    window.speechSynthesis.onvoiceschanged = function () {
      Array.prototype.forEach.call(document.querySelectorAll('select.voice-pick'), function (sel) {
        var cur = sel.value || sel.getAttribute('data-cur') || '';
        sel.innerHTML = Voice.options(cur);
        var tip = sel.closest('.voice-field').querySelector('.voice-tip');
        if (tip) tip.textContent = Voice.tip(cur);
      });
    };
  }
  /* the voice picker adults use when they add a student and on the student's profile */
  function voiceField(id, cur, attrs) {
    return '<div class="field voice-field"><label for="' + id + '"><span>Read-aloud voice</span></label><div class="voice-row"><select id="' + id + '" name="voice" class="voice-pick" data-cur="' + esc(cur || '') + '"' + (attrs || '') + '>' + Voice.options(cur || '') + '</select>' +
      '<button type="button" class="btn small ghost" data-act="voice-test" data-for="' + id + '">' + ICON.sound + ' Hear it</button></div>' +
      '<p class="hint"><span class="voice-tip">' + esc(Voice.tip(cur || '')) + '</span> Voices belong to each device, so choose on the one your student will use.</p></div>';
  }
  /* marks text the Listen button reads aloud; `say` is spoken just before it and not shown */
  function rd(key, say) { return ' data-read="' + key + '"' + (say ? ' data-say="' + esc(say) + '"' : ''); }
  function speakBtn(key, label, cls) {
    return '<span class="speak-set"><button type="button" class="speak ' + (cls || '') + '" data-act="speak" data-speak="' + key + '" data-label="' + esc(label) + '" aria-pressed="false">' + ICON.sound + '<span>' + esc(label) + '</span></button>' +
      '<button type="button" class="speed' + (speed !== 1 ? ' is-changed' : '') + '" data-act="speed" title="Reading speed" aria-label="Reading speed ' + speed + ' times. Tap to change it.">' + speed + '×</button></span>';
  }

  /* talking instead of typing the reflection: the browser turns what the student says into words */
  var TALK_ERR = {
    'not-allowed': 'The microphone is blocked. Allow it for this site in the browser settings, or type instead.',
    'service-not-allowed': 'Talking isn’t turned on for this browser. Type instead, or tap the microphone on your keyboard.',
    'no-speech': 'I didn’t hear anything. Tap Talk and try again.',
    'audio-capture': 'No microphone was found. Type instead.',
    'network': 'Talking needs the internet. Try again, or type instead.',
    'aborted': ''
  };
  var Talk = {
    Rec: window.SpeechRecognition || window.webkitSpeechRecognition || null,
    rec: null, on: false, base: '', msg: '', got: false,
    ok: function () { return !!this.Rec && CRConfig.talkToAnswer !== false; },
    start: function () {
      var ta = document.getElementById('reflectText'), self = this, r;
      if (!ta || !play || !this.ok()) return;
      Voice.stop();
      try { r = new this.Rec(); } catch (e) { this.paint('Talking isn’t available in this browser. Type instead.'); return; }
      this.rec = r; this.base = ta.value.replace(/\s+$/, ''); this.msg = ''; this.got = false;
      r.lang = /^en/i.test(navigator.language || '') ? navigator.language : 'en-US';
      r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
      r.onresult = function (ev) {
        if (self.rec !== r) return;
        var said = '';
        for (var i = 0; i < ev.results.length; i++) said += ' ' + ev.results[i][0].transcript;
        self.put(said);
      };
      r.onerror = function (ev) { if (self.rec === r) self.msg = TALK_ERR[ev.error] != null ? TALK_ERR[ev.error] : 'Talking stopped. Tap Talk to try again, or type instead.'; };
      r.onend = function () {
        if (self.rec !== r) return;
        self.rec = null; self.on = false;
        if (!self.msg && self.got) self.msg = 'Check your words. Tap the box to fix anything, or tap Talk to add more.';
        self.paint();
      };
      try { r.start(); } catch (e) { this.rec = null; this.paint('Talking isn’t available right now. Type instead.'); return; }
      this.on = true;
      this.paint('Listening… Say your answer. It stops when you stop talking.');
    },
    /* the words so far go after what was already in the box */
    put: function (said) {
      var ta = document.getElementById('reflectText');
      said = said.replace(/\s+/g, ' ').trim();
      if (!ta || !play || !said) return;
      var b = this.base;
      if (!b || /[.!?]$/.test(b)) said = said.charAt(0).toUpperCase() + said.slice(1);
      ta.value = ((b ? b + ' ' : '') + said).slice(0, 600);
      play.note = ta.value; this.got = true;
      paintReflect();
    },
    stop: function () { if (this.rec) { try { this.rec.stop(); } catch (e) { /* already stopped */ } } },
    /* leaving the page: stop listening and forget the message */
    halt: function () {
      var r = this.rec;
      this.rec = null; this.on = false; this.msg = '';
      if (r) { try { r.abort(); } catch (e) { /* already stopped */ } this.paint(); }
    },
    paint: function (msg) {
      var b = document.getElementById('talkBtn'), st = document.getElementById('talkStatus'), ta = document.getElementById('reflectText');
      if (b) {
        b.classList.toggle('is-on', this.on);
        b.setAttribute('aria-pressed', this.on ? 'true' : 'false');
        b.innerHTML = this.on ? ICON.stop + '<span>Stop</span>' : ICON.mic + '<span>' + (ta && /\S/.test(ta.value) ? 'Talk to add more' : 'Talk instead of typing') + '</span>';
      }
      if (st) st.textContent = msg != null ? msg : this.msg;
    }
  };
  function talkRow() {
    if (Talk.ok()) return '<div class="talk-row"><button type="button" class="talk" id="talkBtn" data-act="talk" aria-pressed="false">' + ICON.mic + '<span>' + (/\S/.test(play.note || '') ? 'Talk to add more' : 'Talk instead of typing') + '</span></button>' +
      '<p id="talkStatus" class="talk-status" role="status" aria-live="polite"></p></div>';
    if (CRConfig.talkToAnswer !== false && window.matchMedia && matchMedia('(pointer: coarse)').matches)
      return '<p class="talk-tip">' + ICON.mic + '<span>To talk instead of typing, tap the microphone on your keyboard.</span></p>';
    return '';
  }

  /* ───────── routing ───────── */
  var play = null;           // { id, mode, step 1-5, sel, note, first }
  var sessionDone = [];      // scenario ids finished since the app opened
  var libGroup = 'all', assignGroup = 'everyday';
  /* with dozens of topics, each one opens on its own, and its rows are drawn when it is opened */
  var libOpen = {}, assignOpen = {}, assignBtns = null, libFind = '';
  var assignWho = {};        // on a class page: who the assign list is for ('all' or one student's id)
  var lastPage = '#/';       // last page that was not a practice or a preview
  var lastRole = 'home';     // which tab stays lit while an adult previews or browses the library
  var lookNow = null;        // whose character is drawn into the pictures on this page
  var trail = [];            // pages visited in the app, so "Back" returns to the previous one
  var draft = null;          // the character and name being edited on the profile page
  var folds = {}, foldsFor = ''; // which fold-away sections are open on the current page
  var joinCode = '';         // access code carried in by a sign-in link (#/join/CODE), the link a QR code will hold
  var showPin = null;        // the student whose PIN an adult has chosen to show on this page
  var previewLevel = 'middle'; // the grade level adults are previewing at
  var lockNote = false;      // a members-only preview was just refused: say so on the Pricing page
  var pendingAssign = false; // "Assign practice" was tapped on a card: open the next page at its assign list
  var classCodes = {};       // class codes the server has made (class id → code)
  var PEEK = null;           // "See what students see": this tab shows a class's student view and saves nothing
  var justAdded = null;      // the child a parent just added: the parent page offers "Start as …"
  var pollTimer = 0;         // a class page and its board check every few seconds for students who joined
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var p = h.split('/').filter(Boolean);
    return { name: p[0] || 'home', a: p[1], b: p[2], c: p[3] };
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function backBtn(fallback, label) { return '<a class="back" data-act="back" href="' + esc(fallback) + '">' + ICON.back + ' ' + (label || 'Back') + '</a>'; }

  function render(keepScroll) {
    Voice.stop();
    Talk.halt();
    if (!state) return; /* still starting */

    clockAdd();
    if (gameNow) { gameNow.destroy(); gameNow = null; }
    var r = route(), html, nav = 'home', here = location.hash || '#/';
    if (r.name === 'runner') {
      if (MODE === 'guest') { MODE='demo'; state=migrate(seed()); paintTheme(); }
      if (['demo','static'].includes(MODE) && !joinedDemo() && !PEEK) {
        // Keep the standalone example separate from existing demo students and real accounts.
        let sample = state.students.find(s => s.runnerSample);
        if (!sample) {
          sample = student(newStudent('Alex (runner demo)', 'middle'));
          sample.runnerSample = true;
          state.family.push(sample.id);
          state.assigned[sample.id] = [{id:'heated', by:'parent'},{id:'wronganswer',by:'parent'}];
          const at = new Date().toISOString();
          prog(sample.id).heated = {finishedAt:at, value:'Staying calm', tries:[{c:'walk', at,
            note:'I can take a breath and walk away before I say something hurtful.'}]};
        }
        const demoProgress=prog(sample.id);
        if(!demoProgress._runner)demoProgress._runner={pass:'heated'};
        state.active = sample.id;
        paintAccount();
        sessionDone = [];
        save();
      }
      location.replace('#/student/runner');
      return;
    }
    if (r.name === 'demo') { if (HAS_DB && !live() && !joinedDemo()) enterDemo(); else location.replace('#/'); return; }
    if ((r.name === 'login' || r.name === 'signup' || r.name === 'forgot' || r.name === 'reset') && !HAS_DB) { location.replace('#/'); return; }
    if (r.name === 'reset' && r.a) {
      /* the link from the email: keep the token out of the address bar and the history */
      try { sessionStorage.setItem('choiceLab.reset', r.a); } catch (e) { resetToken = r.a; }
      location.replace('#/reset');
      return;
    }
    if (MODE === 'student' && (r.name === 'parent' || r.name === 'teacher' || r.name === 'login' || r.name === 'signup' || r.name === 'enquire' || r.name === 'forgot')) { location.replace('#/student'); return; }
    if (MODE === 'adult' && (r.name === 'login' || r.name === 'signup')) { location.replace(WHO.role === 'teacher' ? '#/teacher' : '#/parent'); return; }
    if (r.name === 'peek') {
      /* "See what students see" opened in a tab that was already showing ChoiceLabs: start the student view afresh */
      try { sessionStorage.setItem('choiceLab.peek', String(r.a || '')); } catch (e) { /* no storage */ }
      leave('#/student');
      return;
    }
    if (PEEK && ['student', 'practice', 'done', 'preview'].indexOf(r.name) < 0) { location.replace('#/student'); return; }
    if (MODE === 'guest' && (r.name === 'practice' || r.name === 'done')) { location.replace('#/student'); return; }
    if (r.name === 'join') {
      /* a sign-in link or a class's QR code: carry the code to the code page. A class code (5) then asks
         for a first name; a student's own access code (6) for their PIN */
      var jc = String(r.a || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      if (ACCESS || HAS_DB || jc.length === 5) {
        joinCode = jc;
        var cur = activeStudent();
        if (cur && cur.code !== joinCode && MODE !== 'student') { state.active = null; save(); }
      }
      location.replace(MODE === 'student' ? '#/student' : '#/student/code');
      return;
    }
    if (trail[trail.length - 2] === here && !keepScroll) trail.pop(); else if (trail[trail.length - 1] !== here) trail.push(here);
    if (foldsFor !== here) { folds = {}; foldsFor = here; showPin = null; }
    if (pendingAssign) folds.assign = true;
    if (r.name === 'home' || r.name === 'student' || r.name === 'parent' || r.name === 'teacher') lastRole = r.name;
    if (!(r.name === 'student' && r.a === 'profile')) draft = null;
    lookNow = null;
    /* whose grade level and voice this page uses */
    var forSt = (r.name === 'student' || r.name === 'practice' || r.name === 'done') ? activeStudent()
      : r.name === 'parent' && r.a ? student(r.a) : r.name === 'teacher' && r.a === 's' ? student(r.b) : null;
    var adultPage = r.name === 'parent' || r.name === 'teacher';
    if (forSt && adultPage) previewLevel = levelOf(forSt);
    if (r.name === 'home') previewLevel = 'middle';
    D.setLevel(r.name === 'preview' || r.name === 'library' ? previewLevel : forSt ? levelOf(forSt) : 'middle');
    voiceName = forSt && !adultPage ? (forSt.voice || state.voice || '') : '';
    if (adultPage) Voice.recVoices().forEach(function (v) { Voice.need(v.id); }); else Voice.need(Voice.recFor());
    if (!(r.name === 'parent' && !r.a)) justAdded = null;
    if (r.name === 'login' || r.name === 'signup' || (MODE === 'guest' && (r.name === 'parent' || r.name === 'teacher'))) {
      var forRole = r.name === 'parent' || r.name === 'teacher' ? r.name : r.a === 'parent' || r.a === 'teacher' ? r.a : lastRole;
      nav = forRole === 'parent' || forRole === 'teacher' ? forRole : lastRole;
      html = viewAccount(r.name === 'signup' ? 'signup' : 'login', forRole);
    }
    else if (r.name === 'student') { nav = 'student'; lookNow = lookOf(activeStudent()); html = r.a === 'profile' ? viewProfileEdit() : r.a === 'code' ? viewCode() : viewStudent(); }
    else if (r.name === 'practice') { nav = 'student'; lookNow = lookOf(activeStudent()); html = viewPlay(r.a, 'practice'); }
    else if (r.name === 'preview') { nav = lastRole === 'student' ? 'home' : lastRole; html = viewPlay(r.a, 'preview'); }
    else if (r.name === 'done') { nav = 'student'; lookNow = lookOf(activeStudent()); html = viewDone(); }
    else if (r.name === 'library') { nav = lastRole === 'student' ? 'home' : lastRole; html = viewLibrary(); }
    else if (r.name === 'parent') { nav = 'parent'; lookNow = r.a ? lookOf(student(r.a)) : null; html = r.a ? viewParentStudent(r.a) : viewParent(); }
    else if (r.name === 'teacher') { nav = 'teacher'; lookNow = r.a === 's' ? lookOf(student(r.b)) : null; html = r.a === 'g' ? viewTeacherGroup(r.b) : r.a === 's' ? viewTeacherStudent(r.b) : r.a === 'board' ? viewBoard(r.b) : viewTeacher(); }
    else if (r.name === 'pricing') { nav = 'pricing'; html = viewPricing(r.a, r.b); }
    else if (r.name === 'enquire') { nav = 'pricing'; html = viewEnquire(); }
    else if (r.name === 'forgot') { nav = lastRole; html = viewForgot(); }
    else if (r.name === 'reset') { nav = lastRole; html = viewReset(); }
    else html = viewHome();
    if (html == null) return; // a view redirected
    if (r.name !== 'practice' && r.name !== 'preview') {
      /* leaving a practice part-way: keep the time it has taken so far */
      if (play && play.mode === 'practice' && live() && activeStudent() && isStarted(activeStudent().id, play.id)) save();
      play = null; if (r.name !== 'done') lastPage = here;
    }
    if (play && play.mode === 'practice' && !play.at) play.at = Date.now();
    app.classList.toggle('no-anim', !!keepScroll);
    app.innerHTML = html;
    if (!play) { try { sessionStorage.removeItem(DRAFT); } catch {} }
    rememberPractice();
    if (r.name === 'student' && r.a === 'runner') {
      const card = app.querySelector('.run-card');
      if (card) requestAnimationFrame(() => card.scrollIntoView({block:'center'}));
    }
    mountGame();
    var onBoard = r.name === 'teacher' && r.a === 'board';
    document.body.classList.toggle('on-board', onBoard);
    if (onBoard && r.c === 'print') {
      /* "Print" from the class page: print the board once, without printing again when it is drawn again */
      history.replaceState(null, '', '#/teacher/board/' + r.b);
      setTimeout(function () { window.print(); }, 400);
    }
    pollClass(r);
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      var on = a.getAttribute('data-nav') === nav;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.body.setAttribute('data-view', r.name);
    document.body.setAttribute('data-mode', MODE);
    if (!keepScroll) window.scrollTo(0, 0);
    gameIntoView();
    if (pendingAssign) {
      pendingAssign = false;
      var fa = document.getElementById('fold-assign');
      if (fa) { fa.scrollIntoView({ block: 'start' }); var fs = fa.querySelector('summary'); if (fs) fs.focus({ preventScroll: true }); }
    }
  }
  function focusTitle() { var t = document.querySelector('.step-title'); if (t) t.focus({ preventScroll: true }); }

  /* ───────── HOME ───────── */
  function previewCard(id) {
    var s = D.scenario(id);
    return '<article class="pcard"' + topicVars(s.topic) + '><div class="pcard-top">' + art(id, 'art-card') + chip(s.topic) + '</div>' +
      '<div class="pcard-body"><h3>' + esc(s.title) + '</h3><p>' + esc(s.ask) + '</p>' +
      '<a class="btn small primary" href="#/preview/' + id + '">Try this practice ' + ICON.arrow + '</a></div></article>';
  }
  function groupTabs(act, cur, withAll) {
    var tabs = (withAll ? [{ id: 'all', name: 'All ' + D.scenarios.length }] : []).concat(D.groups);
    return '<div class="filter gtabs" role="group" aria-label="Choose a type of practice">' + tabs.map(function (g) {
      var n = g.id === 'all' ? '' : ' · ' + D.scenarios.filter(function (s) { return D.topic(s.topic).group === g.id; }).length;
      return '<button type="button" class="fchip' + (cur === g.id ? ' is-on' : '') + '" data-act="' + act + '" data-group="' + g.id + '" aria-pressed="' + (cur === g.id) + '">' + esc(g.tab || g.name) + n + '</button>';
    }).join('') + '</div>';
  }
  /* the three ways in, on the front page */
  function whoCard(k) {
    var guest = MODE === 'guest', c = {
      teacher: { href: guest ? '#/signup/teacher' : '#/teacher', t: 'I’m a teacher', p: 'Make a class. Students join with a code.' },
      parent: { href: guest ? '#/signup/parent' : '#/parent', t: 'I’m a parent', p: 'Add your child, then practice together on this device.' },
      code: { href: MODE === 'student' ? '#/student' : '#/student/code', t: 'I have a code', p: 'Students: type the code from your teacher or parent.' }
    }[k];
    return '<a class="who-pick who-' + k + '" href="' + c.href + '"><span class="who-txt"><strong>' + c.t + '</strong><span>' + c.p + '</span></span>' + ICON.arrow + '</a>';
  }
  function viewHome() {
    return '<div class="page">' +
      '<section class="hero solo">' +
        '<div class="hero-copy"><p class="eyebrow">' + ICON.ripple + ' BUILD CONFIDENCE FOR REAL-LIFE CHOICES</p>' +
          '<h1>Practice what to do in real-life situations, <span class="accent">before or after they happen.</span></h1>' +
          '<p class="lede">ChoiceLabs helps students practice real-life situations, think through their choices, and learn what they can do next. Parents and teachers can assign practice and follow their progress.</p>' +
          '<div class="who3">' + whoCard('teacher') + whoCard('parent') + whoCard('code') + '</div>' +
          (MODE === 'guest' ? '<p class="who3-login">Already have an account? <a href="#/login">Log in</a></p>' : '') + '</div>' +
      '</section>' +

      runnerEntry() +
      '<section class="block"><div class="block-head"><h2>Preview a practice</h2><p>No sign-in needed. Nothing is saved while you preview.</p></div>' +
        '<div class="pgrid' + (D.featured.length === 2 ? ' two' : '') + '">' + D.featured.map(previewCard).join('') + '</div></section>' +

      '<div class="block-head how-head"><h2>See how it works</h2><p>Every practice has five short steps.</p></div>' +
      '<section class="steps3 five" aria-label="How a practice works">' +
        '<div class="step3"><span class="num">1</span><div><h3>Situation</h3><p>A short real-life moment with a picture. Listen reads it aloud.</p></div></div>' +
        '<div class="step3"><span class="num">2</span><div><h3>Your choice</h3><p>Three honest options, each with a picture of what it looks like.</p></div></div>' +
        '<div class="step3"><span class="num">3</span><div><h3>What could happen</h3><p>See how your choice could affect you and the people around you.</p></div></div>' +
        '<div class="step3"><span class="num">4</span><div><h3>Reflect</h3><p>Write why you chose it and what you’d do next time, in 10 words or more.</p></div></div>' +
        '<div class="step3"><span class="num">5</span><div><h3>Complete</h3><p>A message for that choice, Courage Credits, and the next practice.</p></div></div>' +
      '</section>' +

      '<section class="panel libcta"><div><h2>' + D.scenarios.length + ' scenarios across ' + D.topics.length + ' topics</h2>' +
        '<p>Students see only the practices assigned to them, plus any optional ones a parent or teacher makes available. Parents and teachers can browse everything.</p>' +
        D.groups.map(function (g) {
          var ts = D.topics.filter(function (t) { return t.group === g.id; });
          return '<p class="libcta-g"><strong>' + esc(g.name) + '</strong> · ' + D.scenarios.filter(function (s) { return D.topic(s.topic).group === g.id; }).length + ' scenarios</p><div class="row-tags">' + ts.slice(0, 8).map(function (t) { return chip(t.id); }).join('') + (ts.length > 8 ? '<span class="more-tag">and ' + (ts.length - 8) + ' more topics</span>' : '') + '</div>';
        }).join('') + '</div>' +
        '<a class="btn ghost" href="#/library">Browse the full library ' + ICON.arrow + '</a></section>' +
    '</div>';
  }

  /* ───────── LIBRARY (parents and teachers) ───────── */
  function levelTabs(act, cur) {
    return '<div class="filter ltabs" role="group" aria-label="Choose a grade level">' + D.levels.map(function (l) {
      return '<button type="button" class="fchip' + (cur === l.id ? ' is-on' : '') + '" data-act="' + act + '" data-level="' + l.id + '" aria-pressed="' + (cur === l.id) + '">' + l.name + ' · ' + l.grades + '</button>';
    }).join('') + '</div>';
  }
  /* High school and Adult wording exists for the faith-based collection only */
  function levelNote(lv) {
    return D.level(lv).faithOnly ? '<p class="hint lvl-note">' + D.level(lv).name + ' wording is written for the faith-based collection. Everyday scenarios use the Grades 6–8 wording at this level.</p>' : '';
  }
  /* the grade level, chosen in plain view where practice is assigned: for one student, or for everyone in a class */
  function levelPick(sts, forWho) {
    if (!sts.length) return '';
    var same = sts.every(function (x) { return levelOf(x) === levelOf(sts[0]); }) ? levelOf(sts[0]) : '';
    var ids = sts.map(function (x) { return x.id; }).join(',');
    return '<div class="lvl-assign"><p class="pick-type">Grade level for ' + forWho + '</p>' +
      '<div class="filter ltabs" role="group" aria-label="Choose a grade level">' + D.levels.map(function (l) {
        return '<button type="button" class="fchip' + (same === l.id ? ' is-on' : '') + '" data-act="assign-level" data-sids="' + ids + '" data-level="' + l.id + '" aria-pressed="' + (same === l.id) + '">' + l.name + ' · ' + l.grades + '</button>';
      }).join('') + '</div>' +
      '<p class="hint">' + (same ? '' : 'These students are at different levels right now. Each keeps their own unless you pick one for all of them. ') +
        'The grade level sets the reading level, wording and reflection questions of every practice ' + (sts.length > 1 ? 'they open' : 'this student opens') + '.</p>' +
      (same ? levelNote(same) : '') + '</div>';
  }
  function viewLibrary() {
    var topics = D.topics.filter(function (t) { return libGroup === 'all' || t.group === libGroup; });
    return '<div class="page">' +
      '<div class="ptop">' + backBtn(lastRole === 'parent' ? '#/parent' : lastRole === 'teacher' ? '#/teacher' : '#/') + '</div>' +
      '<section class="phead"><p class="eyebrow">For parents and teachers</p><h1>Scenario library</h1>' +
        '<p class="lede">' + D.scenarios.length + ' scenarios across ' + D.topics.length + ' topics, each written at three grade levels. The faith-based collection also has High school and Adult wording. ' +
          (LOCKED ? 'Browse them all here. Opening one needs a plan' + (trialFor('family-monthly') ? ', and you can start with a ' + trialFor('family-monthly') + '-day free trial' : '') + '. <a href="#/pricing">See plans</a>.' : 'Preview any of them here.') +
          ' To assign one, open a student’s profile or a class and use “Assign practice.”</p></section>' +
      groupTabs('lib-group', libGroup, true) +
      '<p class="pick-type lvl-label">Grade level to preview</p>' + levelTabs('lib-level', previewLevel) + levelNote(previewLevel) +
      '<div class="lib-find"><label for="libFind">Find a scenario</label><input id="libFind" type="search" autocomplete="off" enterkeyhint="search" placeholder="Try “homework”, “sister” or “sorry”" value="' + esc(libFind) + '"></div>' +
      '<div id="libFound">' + libFound() + '</div>' +
      '<p class="pick-type lib-count">' + topics.length + ' topics' + (topics.length > 12 ? '. Open one to see its scenarios.' : '') + '</p>' +
      topics.map(function (t) {
        var open = libOpen[t.id] == null ? topics.length <= 12 : libOpen[t.id];   /* a small library starts open */
        return '<details class="topic-fold lib-topic" data-lib="' + t.id + '"' + (open ? ' open' : '') + '><summary><span class="tf-dot" style="--chip-bg:' + t.bg + ';--chip-ink:' + t.ink + '"></span>' +
          '<span class="tf-name"><strong>' + esc(t.name) + '</strong><span>' + esc(D.group(t.group).name) + '</span></span>' + topicCount(t) + '<span class="chev" aria-hidden="true"></span></summary>' +
          '<div class="rows tf-body">' + (open ? libRows(t) : '') + '</div></details>';
      }).join('') +
    '</div>';
  }
  function inTopic(id) { return D.scenarios.filter(function (s) { return s.topic === id; }); }
  function topicCount(t) { var n = inTopic(t.id).length; return '<span class="tf-n">' + n + (n === 1 ? ' scenario' : ' scenarios') + '</span>'; }
  function libRow(s) {
    var open = canPreview(s.id);
    return '<article class="row' + (open ? '' : ' is-locked') + '"' + (open ? '' : ' data-act="locked"') + '>' + art(s.id, 'art-thumb') + '<div class="row-main">' + chip(s.topic) + '<h3>' + esc(s.title) + '</h3><p class="place">' + ICON.pin + esc(s.place) + '</p>' + verseLink(s) + '</div>' +
      (open ? '<a class="btn small ghost" href="#/preview/' + s.id + '">Preview</a>'
        : '<a class="btn small primary lockbtn" data-act="locked" href="#/pricing">' + ICON.lock + ' Unlock</a>') + '</article>';
  }
  function libRows(t) { return inTopic(t.id).map(libRow).join(''); }
  /* the search box on the library page: titles, places, questions and topic names */
  function libFound() {
    var q = libFind.replace(/\s+/g, ' ').trim().toLowerCase();
    if (q.length < 2) return '';
    var hits = D.scenarios.filter(function (s) {
      var t = D.topic(s.topic);
      return (libGroup === 'all' || t.group === libGroup) && (s.title + ' ' + s.place + ' ' + s.ask + ' ' + t.name).toLowerCase().indexOf(q) >= 0;
    });
    return '<section class="block lib-found"><div class="block-head"><h2>' + (hits.length ? hits.length + (hits.length === 1 ? ' scenario' : ' scenarios') + ' for' : 'Nothing found for') + ' “' + esc(libFind.trim()) + '”</h2>' +
      '<p>' + (hits.length > 24 ? 'Showing the first 24. Add a word to narrow it down.' : hits.length ? 'Searching titles, places, questions and topic names.' : 'Try one word, like a place or a feeling.') + '</p></div>' +
      '<div class="rows">' + hits.slice(0, 24).map(libRow).join('') + '</div></section>';
  }
  /* the assign list used on a student's profile and on a class page: pick a section, then topics */  /* the assign list used on a student's profile and on a class page: pick a section, then topics */
  function assignList(rowBtns) {
    var g = D.group(assignGroup) || D.groups[0];
    var ts = D.topics.filter(function (t) { return t.group === g.id; });
    assignBtns = rowBtns;
    return '<p class="pick-type">Type of practice</p>' + groupTabs('assign-group', g.id) + '<p class="hint gblurb"><strong>' + esc(g.name) + '.</strong> ' + esc(g.blurb) + (ts.length > 8 ? ' ' + ts.length + ' topics: open one to see its scenarios.' : '') + '</p><div class="agroups">' + ts.map(function (t) {
      var open = assignOpen[t.id] == null ? ts.length <= 8 : assignOpen[t.id];
      return '<details class="agroup topic-fold" data-atopic="' + t.id + '"' + (open ? ' open' : '') + '><summary>' + chip(t.id) + topicCount(t) + '<span class="chev" aria-hidden="true"></span></summary>' +
        '<ul class="tf-body">' + (open ? assignRows(t, rowBtns) : '') + '</ul></details>';
    }).join('') + '</div>';
  }
  function assignRows(t, rowBtns) {
    return inTopic(t.id).map(function (s) {
      return '<li class="arow">' + art(s.id, 'art-tiny') + '<span class="arow-main"><strong>' + esc(s.title) + '</strong><span>' + esc(s.ask) + (canPreview(s.id) ? ' <a href="#/preview/' + s.id + '">Preview</a>' : '') + '</span></span>' + rowBtns(s) + '</li>';
    }).join('');
  }
  /* a section adults can open when they want the detail; it remembers whether it is open while they stay on the page */
  function fold(key, title, sub, body, def) {
    var open = folds[key] == null ? !!def : folds[key];
    return '<section class="panel foldp" id="fold-' + key + '"><details class="fold' + (key === 'assign' ? ' assign' : '') + '" data-fold="' + key + '"' + (open ? ' open' : '') + '>' +
      '<summary><div><h2>' + title + '</h2><p class="hint">' + sub + '</p></div><span class="fold-cue"><span class="fold-word" aria-hidden="true"></span><span class="chev" aria-hidden="true"></span></span></summary>' +
      '<div class="fold-body">' + body + '</div></details></section>';
  }
  /* ask before anything that removes a student, a group or saved progress */
  function ask(o) {
    var d = document.createElement('dialog');
    d.className = 'ask';
    d.setAttribute('aria-labelledby', 'askTitle');
    d.innerHTML = '<h2 id="askTitle">' + esc(o.title) + '</h2><p>' + esc(o.body) + '</p><div class="actions">' +
      '<button type="button" class="btn ghost" data-no>Cancel</button><button type="button" class="btn danger" data-yes>' + esc(o.ok) + '</button></div>';
    if (!d.showModal) { if (window.confirm(o.title + '\n\n' + o.body)) o.then(); return; }
    document.body.appendChild(d);
    d.querySelector('[data-no]').onclick = function () { d.close(); };
    d.querySelector('[data-yes]').onclick = function () { d.close('yes'); };
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { var yes = d.returnValue === 'yes'; d.remove(); if (yes) o.then(); });
    d.showModal();
    d.querySelector('[data-no]').focus();
  }
  /* who a practice is from, as the adult looking at it should read it */
  function whoLabel(sid, id, role) {
    var e = assignEntry(sid, id);
    return !e ? '' : (e.by === role ? (e.opt ? 'Offered by you' : 'Assigned by you') : (e.by === 'teacher' ? 'From ' + esc(state.teacher.name) : 'From a parent') + (e.opt ? ' · optional' : ''));
  }
  /* the Assign / Optional buttons beside each scenario when the list is for one student */
  function studentRowBtns(sid, role) {
    return function (s) {
      var d = isDone(sid, s.id), e = assignEntry(sid, s.id), mine = !!e && e.by === role, viaGroup = mine && e.g && group(e.g);
      return d ? '<span class="status done">' + ICON.check + ' Completed</span>'
        : viaGroup ? '<span class="status assigned">' + ICON.check + ' ' + (e.opt ? 'Optional for' : 'Assigned to') + ' everyone in ' + esc(viaGroup.name) + '</span>'
        : e && !mine ? '<span class="status assigned">' + whoLabel(sid, s.id, role) + '</span>'
        : pairBtns('assign', ' data-by="' + role + '" data-sid="' + sid + '" data-id="' + s.id + '"', mine ? (e.opt ? 'optional' : 'assigned') : '');
    };
  }
  function pairBtns(act, attrs, on) {
    var b = function (opt, isOn, label) {
      return '<button type="button" class="btn small ' + (isOn ? 'on' : 'ghost') + '" data-act="' + act + '"' + attrs + (opt ? ' data-opt="1"' : '') + ' aria-pressed="' + isOn + '">' + (isOn ? ICON.check + ' ' : '') + label + '</button>';
    };
    return '<span class="pair">' + b(0, on === 'assigned', on === 'assigned' ? 'Assigned' : 'Assign') + b(1, on === 'optional', 'Optional') + '</span>';
  }

  /* ───────── STUDENT ───────── */
  function viewStudentPicker() {
    return '<div class="page narrow"><section class="panel center">' +
      '<p class="eyebrow">Student practice</p><h1>Who’s practicing?</h1><p class="lede">Pick your profile. Your progress is saved to it, and the adults who support you see the same profile.</p>' +
      '<div class="who">' + state.students.map(function (s) {
        var n = doneList(s.id).length;
        return '<button type="button" class="who-card" data-act="pick-student" data-id="' + s.id + '">' + avatar(s, 'lg') + '<strong>' + esc(s.name) + '</strong><span>' + gradeText(s) + ' · ' + plural(n, 'practice') + ' done</span></button>';
      }).join('') + '</div>' +
      '<p class="hint"><a href="#/student/code">Have a class code? Type it here.</a></p>' +
      '<p class="hint">Not on the list? A parent or teacher can add you from their view. To change who is practicing on this device, a parent or teacher opens that student’s profile and taps “Open practice.”</p>' +
    '</section></div>';
  }
  /* "I have a code": a class code (5 letters and numbers) and a first name, or a student's own access code (6) and PIN */
  function codeKind(v) { var n = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').length; return n === 5 ? 'class' : n === 6 ? 'pin' : ''; }
  function viewStudentSignIn() {
    var kind = codeKind(joinCode);
    return '<div class="page narrow"><section class="panel center signin">' +
      '<p class="eyebrow">Students</p><h1>Type your code</h1>' +
      '<p class="lede">Your teacher or parent gave you a code. Type it here. You don’t need an email address.</p>' +
      (MODE === 'adult' ? '<p class="hint warn-note">You’re logged in as ' + esc(first(WHO.name)) + ' on this device. Joining with a code logs you out here. To look around as a student, use “See what students see” on your class page.</p>' : '') +
      '<form id="signInForm" class="signin-form" novalidate>' +
        '<label class="field"><span>Code</span><input name="code" id="codeIn" class="codein code-big" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" value="' + esc(joinCode) + '"></label>' +
        '<label class="field" id="nameBox"' + (kind === 'class' ? '' : ' hidden') + '><span>Your first name</span><input name="name" maxlength="30" autocomplete="off" autocapitalize="words" spellcheck="false"></label>' +
        '<label class="field" id="pinBox"' + (kind === 'pin' ? '' : ' hidden') + '><span>PIN</span><input name="pin" class="codein" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="4 digits"></label>' +
        '<p id="signInMsg" class="voice-status" role="alert"></p>' +
        '<button class="btn primary big block" type="submit" id="codeGo">Open my practice ' + ICON.arrow + '</button></form>' +
      '<p class="hint">Enter your first name with a 5-character code or your 4-digit PIN with a 6-character code.</p>' +
      '<p class="hint">No code, or forgot your PIN? Ask your teacher or parent.</p>' +
      (MODE === 'guest' ? '<p class="hint">Just looking? <a href="#/demo">Try the demo</a> with sample students.</p>' : '') +
    '</section></div>';
  }
  function viewCode() {
    if (MODE === 'student' || PEEK) { location.replace('#/student'); return null; }
    return viewStudentSignIn();
  }
  /* ───────── a student in a demo class, on their own device ─────────
     Their practice is kept in this browser, like the rest of the demo, and sent to the class with the
     key the server gave this device, so the teacher sees it. */
  var demoT = 0;
  function joinedDemo() { return MODE === 'demo' && state && state.demoJoin ? state.demoJoin : null; }
  function demoJoined(j) {
    var s = emptyState(), c = j.class || {}, by = c.family ? 'parent' : 'teacher';
    s.students.push({ id: 'me', name: j.name, level: c.level || 'middle', voice: '', look: A.preset(rnd(12)), joined: new Date().toISOString() });
    s.groups.push({ id: 'g1', name: c.name || 'My class', kind: c.family ? 'Family' : 'Class', family: !!c.family, students: ['me'], assigned: c.assigned || [], optional: c.optional || [] });
    s.nextId = 1; s.nextGroup = 2; s.active = 'me';
    (c.assigned || []).forEach(function (id) { addAssign(s, 'me', id, by, 'g1'); });
    (c.optional || []).forEach(function (id) { addAssign(s, 'me', id, by, 'g1', true); });
    s.demoJoin = { code: j.code, sid: j.sid, key: j.key, name: j.name };
    try { localStorage.setItem(KEY, JSON.stringify(s)); localStorage.setItem(DEMO_KEY, '1'); } catch (e) { /* no storage */ }

    leave('#/student');
  }
  function demoPush(now) {
    clearTimeout(demoT);
    demoT = setTimeout(function () {
      var dj = joinedDemo();
      if (!dj || !HAS_DB || PEEK) return;
      api('POST', '/api/demo/join/' + encodeURIComponent(dj.code), { sid: dj.sid, key: dj.key, progress: state.progress.me || {} }).then(function (j) {
        if (j.status === 200 && j.class) applyDemoClass(j.class);
      }, function () { /* tries again on the next save */ });
    }, now ? 0 : 1200);
  }
  /* the teacher may have changed what the class practices */
  function applyDemoClass(c) {
    var g = group('g1');
    if (!g) return;
    var before = JSON.stringify([g.name, g.assigned, g.optional, state.assigned.me || []]);
    var by = g.family ? 'parent' : 'teacher';
    g.name = c.name || g.name; g.assigned = c.assigned || []; g.optional = c.optional || [];
    state.assigned.me = (state.assigned.me || []).filter(function (a) { return a.g !== 'g1' || g.assigned.indexOf(a.id) >= 0 || g.optional.indexOf(a.id) >= 0 || isDone('me', a.id); });
    g.assigned.forEach(function (id) { addAssign(state, 'me', id, by, 'g1'); });
    g.optional.forEach(function (id) { addAssign(state, 'me', id, by, 'g1', true); });
    if (JSON.stringify([g.name, g.assigned, g.optional, state.assigned.me]) === before) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* no storage */ }
    paintAccount(); softRender();
  }
  /* joining a class with its code and a first name */
  function classJoin(f, code) {
    var msg = function (t) { var m = document.getElementById('signInMsg'); if (m) m.textContent = t; };
    var name = String(f.elements.name.value || '').replace(/\s+/g, ' ').trim().slice(0, 30);
    if (!/[A-Za-z\u00C0-\uFFFF]/.test(name)) { msg('Type your first name.'); f.elements.name.focus(); return; }
    name = name.replace(/(^|[\s-])(\S)/g, function (m, a, b) { return a + b.toUpperCase(); });
    /* a class in this browser's demo joins here; any other code goes to the server */
    var g = MODE === 'static' || MODE === 'demo' ? state.groups.filter(function (x) { return x.join === code; })[0] : null;
    if (!g && HAS_DB) {
      formBusy(f, true, 'signInMsg', '');
      api('POST', '/api/join', { code: code, name: name }).then(function (j) {
        if (j.status === 200 && j.demo) { demoJoined(j); return; }
        if (j.status === 200) { try { localStorage.removeItem(DEMO_KEY); } catch (e) { /* no storage */ } leave('#/student'); return; }
        formBusy(f, false, 'signInMsg', j.error || 'That didn’t work. Try again.');
        (j.taken ? f.elements.name : f.elements.code).focus();
      }, function () { formBusy(f, false, 'signInMsg', 'ChoiceLabs can’t be reached. Check your internet connection.'); });
      return;
    }
    if (!g) { msg('That class code doesn’t work. Check it with your teacher and try again.'); f.elements.code.focus(); return; }
    if (groupStudents(g).some(function (x) { return x.name.trim().toLowerCase() === name.toLowerCase(); })) {
      msg('Someone in this class already joined as ' + name + '. If that’s you, ask your teacher for your access code and PIN. If it’s someone else, add the first letter of your last name, like “' + name + ' R.”');
      f.elements.name.focus(); return;
    }
    var id = newStudent(name, classLevelOf(g));
    g.students.push(id);
    g.assigned.forEach(function (x) { addAssign(state, id, x, 'teacher', g.id); });
    g.optional.forEach(function (x) { addAssign(state, id, x, 'teacher', g.id, true); });
    state.active = id; joinCode = ''; sessionDone = []; save(); go('#/student');
  }
  function scenarioRow(st, s) {
    var done = isDone(st.id, s.id), e = assignEntry(st.id, s.id), started = isStarted(st.id, s.id);
    var lock = openOne(st.id), locked = lock && lock !== s.id;
    var status = (e ? '<span class="status assigned">' + esc(fromLabel(st.id, s.id)) + (e.opt ? ' · optional' : '') + '</span>' : '') +
      (done ? '<span class="status done">' + ICON.check + ' Done</span>' : started ? '<span class="status started">Started</span>' : '<span class="status todo">Not started</span>');
    return '<article class="row' + (done ? ' is-done' : '') + (locked ? ' is-locked' : '') + '">' + art(s.id, 'art-thumb') +
      '<div class="row-main"><div class="row-tags">' + chip(s.topic) + status + '</div><h3>' + esc(s.title) + '</h3><p class="place">' + ICON.pin + esc(s.place) + '</p></div>' +
      (locked ? '<span class="lockmsg">' + ICON.lock + ' Finish “' + esc(D.scenario(lock).title) + '” first</span>'
        : '<a class="btn small ' + (done ? 'ghost' : 'primary') + '" href="#/practice/' + s.id + '">' + (done ? 'Practice again' : started ? 'Keep going' : 'Start') + '</a>') + '</article>';
  }
  function runnerEntry() {
    const demo = (MODE === 'guest' || MODE === 'demo') && !joinedDemo() && !PEEK;
    return '<section class="run-card"><img class="rush-cover" src="/img/campus-rush.png" alt="Runner collecting gold coins on a tree-lined road"><div><small>ChoiceLabs Runner</small><h2>Campus Rush</h2><p>' +
      (demo ? 'Play as Alex with one sample reflection already finished.' : 'Finish a scenario and its reflection to earn one run.') +
      '</p></div><a class="btn sun" href="#/runner">' + (demo ? 'Try runner demo' : 'Go to runner') + '</a></section>';
  }
  function runnerState(st) {
    const p = prog(st.id), data = p._runner || {};
    const saved=data.checkpoint;
    let resume;
    try{
      if(saved?.token && !data.pass)resume=JSON.parse(sessionStorage.getItem('rush:'+saved.token));
    }catch{}
    // Earlier clients could spend a run without rendering or saving a result.
    // Only the newest completed reflection can qualify, never an ended run.
    let id=data.pass || (resume && saved.id);
    if(!id && !('checkpoint' in data) && !data.review && !openOne(st.id)){
      const last=data.recent?.[0]?.at || '';
      id=Object.keys(p).filter(k=>p[k]?.finishedAt>last && p[k]?.tries?.at(-1)?.note && D.scenario(k))
        .sort((a,b)=>p[b].finishedAt.localeCompare(p[a].finishedAt))[0];
    }
    const level=levelOf(st);
    const library=D.scenariosForLevel(level);
    const scenario=id && library.find(s=>s.id===id);
    const ready=scenario && isDone(st.id,scenario.id) && p[scenario.id].tries.at(-1)?.note;
    // The original reflection authorizes the run. Only the gate content rotates.
    const pool=ready ? RushRules.topicPool(library,scenario,level,D.hasLevel) : [];
    const review=data.review && D.scenario(data.review);
    const reason=st.runLimit===0?'Runner is turned off.':review?'Finish your review and reflection.':
      !ready?'Finish a scenario and reflection for one run.':
      !pool.length?'No questions available for this grade yet.':'';
    const target=st.runLimit!==0 && reason && (openOne(st.id) || queue(st.id)[0]);
    return {data,resume,target,level,scenario,pool,left:reason?0:1,reason,total:credits(st.id)};
  }
  function runnerCard(st, compact=false) {
    const r = runnerState(st);
    if(compact && r.left)return '<section class="run-card quick-run"><img src="/img/campus-rush.png" alt=""><div><small>Optional · 1 run</small><h2>Campus Rush</h2><button class="btn" id="runOpen"><span aria-hidden="true">▶</span> '+(r.resume?'Resume run':'Play game')+'</button></div></section>';
    return '<section class="run-card"><img class="rush-cover" src="/img/campus-rush.png" alt="Runner collecting gold coins on a tree-lined road"><div><small>' + (st.runnerSample ? 'Runner demo · Sample progress' : 'ChoiceLabs Runner') +
      '</small><h2>Campus Rush' + (r.left ? ' unlocked!' : '') + '</h2>' +
      (r.reason || (r.resume?'Run in progress · ':'1 run · ') + esc(D.topic(r.scenario.topic).name)) +
      '</div>' + (r.target ? '<a class="btn sun" href="#/practice/' + esc(r.target) + '">' +
        (r.data.review ? 'Start review' : 'Continue practice') + '</a>' :
        '<button class="btn sun" id="runOpen" ' + (r.reason ? 'disabled>Locked' : r.resume?'>Resume run':'>Play Campus Rush') + '</button>') +
        (!r.left && st.runLimit!==0?'<button class="btn small ghost" id="gearShop">Runner shop</button>':'') + '</section>';
  }
  function runnerReport(st) {
    const r = runnerState(st), d = r.data;
    return fold('runner', 'Campus Rush · review only',
      d.review ? 'Reflection due · ' + esc(D.scenario(d.review)?.title || 'Practice') : 'One review run per completed scenario and reflection.',
      '<label>Review runs <select id="runLimit" data-sid="' + esc(st.id) + '">' +
      '<option value="1">On</option><option value="0"' + (st.runLimit===0?' selected':'') + '>Off</option></select></label>' +
      (Array.isArray(d.recent) && d.recent.length ? '<h3>Recent review runs</h3><ol class="run-log">' + d.recent.slice(0,5).filter(run => Array.isArray(run?.topics)).map(run => {
        const topics = [...new Set(run.topics.map(id => D.scenario(id)).filter(Boolean).map(s => D.topic(s.topic).name))];
        return '<li><strong>' + esc(new Date(run.at).toLocaleDateString()) + '</strong> · ' + esc(topics.join(', ') || 'No gates reached') +
          (run.review ? '<br>Reflection requested · ' + esc(D.scenario(run.review)?.title || 'Practice') : '') + '</li>';
      }).join('') + '</ol>' : ''));
  }
  document.addEventListener('change', e => {
    if (e.target.id !== 'runLimit' || MODE === 'student') return;
    student(e.target.dataset.sid).runLimit = Number(e.target.value);
    save();
  });
  async function claimRun(sid,id,token){
    if(!live() || PEEK)return;
    const finishedAt=rec(sid,id)?.finishedAt;
    flush();
    for(let i=0;i<100 && sync.busy;i++)await new Promise(resolve=>setTimeout(resolve,50));
    if(sync.busy || sync.timer)throw Error('Still saving');
    const result=await api('POST','/api/runner/start',{sid,id,finishedAt,token});
    if(result.status===409){
      const current=await api('GET','/api/state');
      if(current.status===200)state=fromServer(current);
      return result.error;
    }
    if(!result.ok)throw Error('Could not confirm reflection');
  }
  document.addEventListener('click', e => {
    if (e.target.id !== 'runOpen' && e.target.id !== 'gearShop') return;
    const st = activeStudent();
    let played=false;
    CRRunner.open(() => runnerState(student(st.id)), patch => {
      const p = prog(st.id);
      if (patch.review && !assignEntry(st.id,patch.review)) patch.extraReview=patch.review;
      p._runner = Object.assign({}, p._runner, patch);
      if (patch.count || patch.recent) played=true;
      save();
      if(live())flush();
    }, () => {
      if(!played || activeStudent()?.id!==st.id || !['student','practice','done'].includes(route().name))return render(true);
      play=null;
      const next=openOne(st.id)||queue(st.id)[0];
      go(next?'#/practice/'+next:'#/student');
    }, (id,token)=>claimRun(st.id,id,token), e.target.id==='gearShop');
  });
  function viewStudent() {
    var st = activeStudent();
    if (!st) return MODE === 'guest' || (ACCESS && !live()) ? viewStudentSignIn() : viewStudentPicker();
    var done = doneList(st.id), w = waiting(st.id), o = optional(st.id), total = scopeCount(st.id), going = openOne(st.id), nextId = going || w[0] || o[0];
    var nxOpt = nextId && o.indexOf(nextId) >= 0;
    var pct = total ? Math.round(done.length / total * 100) : 0;
    var nx = nextId && D.scenario(nextId);
    var rows = function (ids) { return '<div class="rows">' + ids.map(function (id) { return scenarioRow(st, D.scenario(id)); }).join('') + '</div>'; };
    var up = nx
      ? '<section class="upnext">' + rings('', 8) + '<div class="upnext-main">' + art(nx.id, 'art-card') + '<div><p class="eyebrow">' + (going ? 'Finish this one first' : 'Start here') + (assignEntry(st.id, nx.id) ? ' · ' + esc(fromLabel(st.id, nx.id)) : '') + (nxOpt ? ' · optional' : '') + '</p><h2>' + esc(nx.title) + '</h2><div class="row-tags">' + chip(nx.topic) + '<span class="place">' + ICON.pin + esc(nx.place) + '</span></div></div></div>' +
        '<a class="btn sun big" href="#/practice/' + nx.id + '">' + (going ? 'Keep going ' : 'Start practice ') + ICON.arrow + '</a></section>'
      : '<section class="upnext all-done">' + rings('', 8) + '<div><p class="eyebrow">' + (done.length ? 'All caught up' : 'Nothing assigned yet') + '</p><h2>' + (done.length ? 'You’ve finished everything assigned to you.' : 'Your practices will show up here.') + '</h2><p>' + (done.length ? 'You can practice one again below to try a different choice.' : 'Ask your parent or teacher to assign your first practice.') + '</p></div></section>';
    return '<div class="page">' +
      '<section class="me">' + ringAvatar(st, 'xl', pct, done.length + ' of ' + total + ' practices done') +
        '<div class="me-main"><p class="eyebrow">' + gradeText(st) + '</p><h1>' + lets('Let’s practice, ' + esc(first(st.name)) + '.') + '</h1>' +
          '<p class="me-stats"><strong>' + done.length + '</strong> of ' + total + ' practices done' + (w.length ? ' · <strong>' + w.length + '</strong> assigned and waiting' : '') + ' · <strong>' + credits(st.id) + '</strong> Courage Credits</p></div>' +
        '<div class="me-actions"><a class="btn small ghost" href="#/student/profile">Edit my character</a>' + (MODE === 'student' || (ACCESS && !live()) ? '<button type="button" class="btn small quiet" data-act="switch-student">Sign out</button>'
          : MODE === 'adult' && !PEEK ? '<button type="button" class="btn small quiet" data-act="switch-student">Back to the ' + (WHO.role === 'teacher' ? 'teacher' : 'parent') + ' view</button>' : '') + '</div>' +
      '</section>' + achievements(st) + (runnerState(st).left ? runnerCard(st)+up : up+runnerCard(st)) + milesCard(lifetime(st.id)) + (gameOn() ? CRGame.stats(prog(st.id)._game) : '') +
      (w.length ? '<section class="block"><div class="block-head"><h2>Up next</h2><p>' + plural(w.length, 'practice') + ' assigned to you. Finish each one before you start the next.</p></div>' + rows(w) + '</section>' : '') +
      (o.length ? '<section class="block"><div class="block-head"><h2>Optional practices</h2><p>Extra practices you can try if you want to.</p></div>' + rows(o) + '</section>' : '') +
      (done.length ? '<section class="block"><div class="block-head"><h2>Finished</h2><p>Practice one again to try a different choice.</p></div>' + rows(done.map(function (s) { return s.id; })) + '</section>' : '') +
    '</div>';
  }

  /* the character maker: every part is a choice, and the picture updates as you pick */
  function swatches(name, list, cur, label) {
    return '<fieldset class="field"><legend>' + label + '</legend><div class="swatches">' + list.map(function (v, i) {
      return '<label class="sw"><input type="radio" name="' + name + '" value="' + v + '"' + (v === cur ? ' checked' : '') + ' aria-label="' + label + ' ' + (i + 1) + '"><span style="--sw:' + (name === 'skin' ? A.options.skinHex[v] : v) + '"></span></label>';
    }).join('') + '</div></fieldset>';
  }
  function viewProfileEdit() {
    var st = activeStudent();
    if (!st) { go('#/student'); return null; }
    if (!draft) draft = { name: st.name, look: Object.assign({}, st.look) };
    var O = {...A.options}, L = draft.look;
    const paid=prog(st.id)._runner?.paid || {};
    const extras=colors.map(([field,value,name,cost],i)=>{
      const owned=paid['color'+i];
      if(owned)O[field]=O[field].concat(value);
      return '<button class="btn small ghost" type="button" data-act="buy-color" data-color="'+i+'" '+(owned||credits(st.id)<cost?'disabled':'')+'><i style="background:'+value+'"></i>'+name+' · '+(field==='tc'?'Shirt':'Background')+' · '+(owned?'Owned':'★ '+cost)+'</button>';
    }).join('');
    var presets = '';
    for (var i = 0; i < A.avatarCount; i++) presets += '<button type="button" class="preset" data-act="preset" data-i="' + i + '" aria-label="Start from character ' + (i + 1) + '"><span class="avatar md">' + A.avatar(i, '') + '</span></button>';
    return '<div class="page"><a class="back" href="#/student">' + ICON.back + ' Back to my practice</a>' +
      '<form class="panel maker" id="profileForm">' +
        /* the preview follows you down the options; it sticks inside its own column, never over the buttons */
        '<div class="maker-side"><div class="maker-stick"><p class="eyebrow">My character</p><h1>Make it look like you.</h1>' +
          '<div class="maker-preview" id="lookPreview">' + A.portrait(L, 'Your character') + '</div>' +
          '<p class="hint">This is who you’ll see in your scenarios and in the picture for each choice. Your parent and teacher see the same character on your progress page.</p>' +
        '</div></div>' +
        '<div class="maker-opts">' +
          '<div class="maker-about one"><label class="field"><span>Name</span><input name="name" maxlength="40" required value="' + esc(draft.name) + '" autocomplete="off"></label></div>' +
          '<fieldset class="field"><legend>Quick start</legend><div class="presets">' + presets + '</div></fieldset>' +
          swatches('skin', O.skin, L.skin, 'Skin tone') +
          '<fieldset class="field"><legend>Hair or head covering</legend><div class="hairs">' + O.hair.map(function (h) {
            return '<label class="hairpick"><input type="radio" name="hair" value="' + h[0] + '"' + (h[0] === L.hair ? ' checked' : '') + '><span class="avatar md" data-hair="' + h[0] + '">' + A.avatar(Object.assign({}, L, { hair: h[0] }), '') + '</span><em>' + h[1] + '</em></label>';
          }).join('') + '</div></fieldset>' +
          swatches('hc', O.hc, L.hc, 'Hair or covering colour') +
          '<fieldset class="field"><legend>Top</legend><div class="optchips">' + O.top.map(function (t) {
            return '<label class="optchip"><input type="radio" name="top" value="' + t[0] + '"' + (t[0] === L.top ? ' checked' : '') + '><span>' + t[1] + '</span></label>';
          }).join('') + '</div></fieldset>' +
          swatches('tc', O.tc, L.tc, 'Top colour') +
          '<fieldset class="field"><legend>Glasses</legend><div class="optchips"><label class="optchip"><input type="checkbox" name="glasses"' + (L.glasses ? ' checked' : '') + '><span>I wear glasses</span></label></div></fieldset>' +
          swatches('bg', O.bg, L.bg || O.bg[0], 'Background') +
          '<fieldset class="field color-shop"><legend>Extra colors · ★ '+credits(st.id)+' available</legend>'+extras+'</fieldset>' +
        '</div>' +
        '<div class="actions maker-actions"><button class="btn primary" type="submit">Save my character</button><a class="btn ghost" href="#/student">Cancel</a></div>' +
      '</form></div>';
  }
  function readMaker(f) {
    var g = function (n) { var el = f.querySelector('input[name=' + n + ']:checked'); return el ? el.value : draft.look[n]; };
    draft.name = f.elements.name.value;
    draft.look = { skin: g('skin'), hair: g('hair'), hc: g('hc'), top: g('top'), tc: g('tc'), bg: g('bg'), glasses: f.elements.glasses.checked ? 1 : 0 };
  }
  function paintMaker() {
    var p = document.getElementById('lookPreview'); if (p) p.innerHTML = A.portrait(draft.look, 'Your character');
    Array.prototype.forEach.call(document.querySelectorAll('[data-hair]'), function (el) { el.innerHTML = A.avatar(Object.assign({}, draft.look, { hair: el.getAttribute('data-hair') }), ''); });
  }

  /* ───────── PLAY: situation → your choice → what could happen → reflect → complete ───────── */
  var STEPS = ['Situation', 'Your choice', 'What could happen', 'Reflect', 'Complete'];
  function stepper(n) {
    return '<ol class="stepper' + (n > 5 ? ' all' : '') + '" aria-label="' + (n > 5 ? 'All 5 steps done' : 'Step ' + n + ' of 5') + '">' + STEPS.map(function (l, i) {
      return '<li class="' + (i + 1 < n ? 'was' : i + 1 === n ? 'now' : '') + '"' + (i + 1 === n ? ' aria-current="step"' : '') + '><span>' + (i + 1 < n ? ICON.check : i + 1) + '</span>' + l + '</li>';
    }).join('') + '</ol>';
  }
  var restoredStep=!['practice','preview'].includes(route().name);
  function viewPlay(id, mode) {
    var s = D.scenario(id), st = activeStudent();
    if (!s) { go(mode === 'practice' ? '#/student' : '#/'); return null; }
    if (mode === 'practice' && (!st || !canSee(st.id, id))) { go('#/student'); return null; }
    if (mode === 'practice') { var lock = openOne(st.id); if (lock && lock !== id) { go('#/student'); return null; } }
    if (mode === 'preview' && !canPreview(id)) { lockNote = true; go('#/pricing'); return null; }
    if (!play || play.id !== id || play.mode !== mode) {
      play = { id: id, mode: mode, step: 1, sel: null, note: '', value: null, first: mode === 'practice' && !isDone(st.id, id), shot: null };
      if (mode === 'practice' && isStarted(st.id, id)) {
        var lt = rec(st.id, id).tries, lc = lt[lt.length - 1].c;
        /* coming back to a started practice: they have seen this outcome, so the game is not replayed */
        if (choiceOf(s, lc)) { play.sel = lc; play.step = 3; play.shot = { skipped: true }; }
      }
    }
    if (reloading && !restoredStep) {
      restoredStep=true;
      try {
        const saved=JSON.parse(sessionStorage.getItem(DRAFT));
        sessionStorage.removeItem(DRAFT);
        const owner=[MODE, WHO?.email, st?.code, st?.joined, st?.id].join('|');
        if (saved && saved.owner===owner && saved.mode===mode && saved.id===id &&
            saved.step>=1 && saved.step<=5 && (!saved.sel || choiceOf(s,saved.sel)) &&
            (mode==='preview' || saved.step<3 || rec(st.id,id)?.tries?.at(-1)?.c===saved.sel)) {
          Object.assign(play,{step:saved.step,sel:saved.sel,note:saved.note,value:saved.value,first:saved.first});
        }
      } catch {}
    }
    if (play.step > 2 && !play.sel) play.step = 2;
    return [playSituation, playChoose, playOutcome, playReflect, playComplete][play.step - 1](s);
  }
  function backLink(mode) {
    return mode === 'practice' ? '<a class="back" href="#/student">' + ICON.back + ' My practice</a>' : backBtn(lastPage);
  }
  function playTop(mode, n) {
    return '<div class="play-top' + (n > 5 ? ' done' : '') + '">' + (n > 5 ? '<p class="cmp-step"><span' + rd('complete') + '>Scenario complete</span> (5/5)</p>' : backLink(mode)) + stepper(n) + '</div>' +
      (mode === 'preview' && n < 5 ? '<p class="banner lvl-banner"><span>You’re previewing. Nothing is saved.</span><label class="lvl-pick"><span>Grade level</span><select id="previewLevel">' + levelOptions(previewLevel) + '</select></label></p>' : '');
  }
  function scnHead(s) {
    return '<header class="scn-head">' + art(s.id, 'art-play') +
      '<div class="scn-meta">' + chip(s.topic) + '<h1 class="scn-title step-title" tabindex="-1"' + rd('scenario') + '>' + esc(s.title) + '</h1><p class="place">' + ICON.pin + esc(s.place) + '</p>' + verseLink(s) + '</div></header>';
  }
  /* 1 · Situation */
  /* what to do on this page, in big bold words, so nobody has to guess */
  var DOWN = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 4v15m0 0l-6.500-6.500M12 19l6.500-6.500" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function doThis(big, rest) { return '<p class="do-this"><span class="do-ico" aria-hidden="true">' + DOWN + '</span><span><b>' + big + '</b>' + rest + '</span></p>'; }
  function playSituation(s) {
    var mode = play.mode;
    return '<div class="page play">' + playTop(mode, 1) +
      (s.note ? '<p class="banner note"><strong>Heads up:</strong> <span' + rd('scenario') + '>' + esc(s.note) + '</span> <a href="' + (mode === 'practice' ? '#/student' : esc(lastPage)) + '">Skip this one</a></p>' : '') +
      scnHead(s) +
      doThis('Read the scenario', 'Read it yourself, or tap Listen to hear it. Then tap Next.') +
      '<section class="scn-card readbox" aria-label="The situation"><div class="scn-card-top"><h2>The situation</h2>' + speakBtn('scenario', 'Listen') + '</div>' +
        '<p class="scn-text"' + rd('scenario') + '>' + said(s.text) + '</p></section>' +
      '<p id="voiceStatus" class="voice-status" role="status" aria-live="polite"></p>' +
      '<div class="action-bar"><button type="button" class="btn primary big" data-act="step" data-to="2">Next: your choice ' + ICON.arrow + '</button></div>' +
    '</div>';
  }
  /* 2 · Your choice */
  function playChoose(s) {
    var mode = play.mode;
    return '<div class="page play">' + playTop(mode, 2) +
      '<section class="recap">' + art(s.id, 'art-mini') + '<div><p class="eyebrow">' + esc(s.title) + '</p><p>' + said(s.text) + '</p></div></section>' +
      '<form id="choiceForm" class="choose" novalidate>' +
        '<section class="readbox choose-box" aria-label="The question and your choices">' +
        '<div class="ask-row"><h1 class="scn-ask step-title" id="askTitle" tabindex="-1"' + rd('choices') + '>' + esc(s.ask) + '</h1>' + speakBtn('choices', 'Hear the choices') + '</div>' +
        doThis('Choose below', 'Tap the choice closest to what you would really do.') +
        '<div class="choices" role="radiogroup" aria-labelledby="askTitle">' + s.choices.map(function (c, i) {
          var on = play.sel === c.id;
          return '<label class="choice' + (on ? ' is-selected' : '') + '"><input type="radio" name="choice" value="' + c.id + '"' + (on ? ' checked' : '') + '>' +
            choiceArt(s, c, 'art-choice') +
            '<span class="choice-main"><span class="key" aria-hidden="true">' + 'ABC'[i] + '</span><span class="choice-text"' + rd('choices', 'Choice ' + 'ABC'[i] + '.') + '>' + esc(c.label) + '</span></span><span class="tick" aria-hidden="true">' + ICON.check + '</span></label>';
        }).join('') + '</div></section>' +
        '<p id="voiceStatus" class="voice-status" role="status" aria-live="polite"></p>' +
        '<p id="pickStatus" class="pick-status" role="status" aria-live="polite">' + pickText(s) + '</p>' +
        '<div class="retry-row"><button type="button" class="btn ghost block" data-act="step" data-to="1">Back to the situation</button></div>' +
        '<div class="action-bar two"><button type="button" class="btn ghost" data-act="step" data-to="1">Back to the situation</button>' +
          '<button type="submit" class="btn primary big" id="continueBtn"' + (play.sel ? '' : ' disabled') + '>See what could happen ' + ICON.arrow + '</button></div>' +
      '</form></div>';
  }
  function pickText(s) {
    if (!play.sel) return 'You need to choose one to continue.';
    var i = s.choices.map(function (c) { return c.id; }).indexOf(play.sel);
    return '<strong>Choice ' + 'ABC'[i] + ' selected.</strong> Tap the button to see what could happen.';
  }
  function nextTarget(s) {
    if (play.mode === 'practice') {
      var st = activeStudent(), q = queue(st.id).filter(function (id) { return id !== s.id; });
      return q.length ? { href: '#/practice/' + q[0], label: 'Continue to next scenario', sub: D.scenario(q[0]).title } : { href: '#/done', label: 'Finish practice', sub: 'See how you did' };
    }
    var ids = D.scenarios.map(function (x) { return x.id; }).filter(canPreview), order = D.featured.concat(ids.filter(function (x) { return D.featured.indexOf(x) < 0; }));
    var n = order[(order.indexOf(s.id) + 1) % order.length];
    return { href: '#/preview/' + n, label: 'Try another scenario', sub: D.scenario(n).title };
  }
  function choseCard(s, c) {
    return '<section class="chose">' + choiceArt(s, c, 'art-mini') +
      '<div class="chose-main"><p class="eyebrow">Your choice</p><p class="chose-label">' + esc(c.label) + '</p>' + tone(c.kind, true) + '</div></section>';
  }
  /* 3 · first, one quick shot, kick or throw (js/game.js). It has to be aimed, so it can go in or miss;
     either way the outcome is shown afterwards, whatever the choice was, once per practice. Trying a
     different choice afterwards shows the new outcome straight away. Each one made counts toward a
     trophy (five); playing counts toward a day streak, made or missed. */
  var gameNow = null;
  function gameOn() { return CFG.sportsGame !== false && !!window.CRGame; }
  function dayKey(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function sportNow() {
    var list = CRGame.sports, st = activeStudent(), pick = '';
    if (play.mode === 'practice' && st) { var g = prog(st.id)._game || {}; pick = g.sport || list[(g.shots || 0) % list.length]; }
    else {
      try { pick = localStorage.getItem('choiceLab.sport') || ''; } catch (e) { /* no storage */ }
      if (list.indexOf(pick) < 0) pick = list[Math.max(0, D.scenarios.map(function (x) { return x.id; }).indexOf(play.id)) % list.length];
    }
    return list.indexOf(pick) >= 0 ? pick : list[0];
  }
  function playShot(s, c) {
    var mode = play.mode, st = activeStudent();
    return '<div class="page play reflect outcome shot">' + playTop(mode, 3) +
      '<div class="reflect-head"><div><p class="eyebrow">What could happen</p><h1 class="reflect-title step-title" id="reflectTitle" tabindex="-1">Ready to find out?</h1></div></div>' +
      '<section class="chose">' + choiceArt(s, c, 'art-mini') + '<div class="chose-main"><p class="eyebrow">Your choice</p><p class="chose-label">' + esc(c.label) + '</p></div></section>' +
      CRGame.html((function (g) { return { sport: sportNow(), count: g.shots || 0, hot: g.hot || 0, skin: CRGame.skinFor(g) }; })(mode === 'practice' && st ? prog(st.id)._game || {} : {})) +
      '<p class="shot-other"><button type="button" class="linklike" data-act="shot-skip">Skip the game and show me</button><button type="button" class="linklike" data-act="retry">Try a different choice</button></p>' +
    '</div>';
  }
  function mountGame() {
    var el = document.getElementById('sportsGame');
    if (!el || !play || !window.CRGame) return;
    gameNow = CRGame.mount(el, {
      onSport: function (sp) {
        var st = activeStudent();
        if (play && play.mode === 'practice' && st) { var p = prog(st.id); (p._game || (p._game = { shots: 0, streak: 0, day: '' })).sport = sp; save(); }
        else { try { localStorage.setItem('choiceLab.sport', sp); } catch (e) { /* no storage */ } }
      },
      onDone: shotDone
    });
  }
  /* bring the whole game into view, so the picture and the big button are both on screen */
  function gameIntoView() {
    var el = document.getElementById('sportsGame');
    if (!el) return;
    var box = el.getBoundingClientRect(), vh = window.innerHeight || 0;
    if (vh && box.bottom > vh - 8) window.scrollBy(0, Math.max(0, Math.min(box.top - 76, box.bottom - vh + 16)));
  }
  function shotDone(res) {
    if (!play || play.step !== 3 || play.shot) return;
    var made = res.made !== false;
    var out = { sport: res.sport, cheer: res.cheer, perfect: !!res.perfect, made: made, kind: res.kind, fresh: true }, st = activeStudent();
    if (play.mode === 'practice' && st) {
      var p = prog(st.id), g = p._game || (p._game = { shots: 0, streak: 0, day: '' });
      var today = dayKey(new Date()), yesterday = dayKey(new Date(Date.now() - DAY));
      if (made) g.shots = (g.shots || 0) + 1;
      if (res.perfect) g.perfect = (g.perfect || 0) + 1;
      /* perfect ones in a row: the ball catches fire while the run lasts */
      g.hot = res.perfect ? (g.hot || 0) + 1 : 0;
      if (g.hot > (g.bestHot || 0)) g.bestHot = g.hot;
      out.hot = g.hot; out.skin = CRGame.skinFor(g);
      g.streak = g.day === today ? (g.streak || 1) : g.day === yesterday ? (g.streak || 0) + 1 : 1;
      g.day = today;
      out.shots = g.shots || 0; out.streak = g.streak;
      save();
    } else out.sample = true;
    play.shot = out;
    render(); focusTitle();
  }
  /* 3 · What could happen: the choice (cause) beside its likely outcome (effect) */
  function playOutcome(s) {
    var c = choiceOf(s, play.sel), K = D.kind[c.kind], mode = play.mode;
    if (gameOn() && !play.shot) return playShot(s, c);
    var fresh = !!(play.shot && play.shot.fresh), won = play.shot && play.shot.cheer ? CRGame.reward(play.shot) : '';
    if (play.shot) play.shot.fresh = false;
    /* two labelled cards to read, not buttons: the choice first, then an arrow to what could happen */
    return '<div class="page play reflect outcome kind-' + c.kind + (fresh ? ' is-fresh' : '') + '">' + playTop(mode, 3) + won +
      '<div class="reflect-head"><div><h1 class="reflect-title step-title" id="reflectTitle" tabindex="-1"' + rd('outcome') + '>Here’s what could happen</h1>' +
        '<p class="reflect-sub"' + rd('outcome') + '>One possible outcome of your choice.</p></div>' + speakBtn('outcome', 'Listen') + '</div>' +
      '<section class="cause" aria-label="Your choice and what could happen">' +
        '<div class="cause-fig"><p class="cause-tag">Your choice</p><div class="cause-body">' + choiceArt(s, c, 'art-cause') +
          '<p class="cause-text"' + rd('outcome', 'You chose:') + '>' + esc(c.label) + '</p></div></div>' +
        '<span class="cause-arrow" aria-hidden="true">' + ICON.arrow + '</span>' +
        '<div class="cause-fig effect"><p class="cause-tag">What could happen</p><div class="cause-body">' + effectArt(s, c, 'art-cause') +
          '<div class="cause-text">' + tone(c.kind, true) + '<p' + rd('outcome') + '>' + lets(esc(K.heading)) + '</p></div></div></div>' +
      '</section>' +
      '<section class="rcard impact readbox"><h2' + rd('outcome') + '>Why that could happen</h2><p' + rd('outcome') + '>' + said(c.impact) + '</p></section>' +
      (s.resource ? '<p class="resource">Learn more with a trusted adult: <a href="' + esc(s.resource.url) + '" target="_blank" rel="noopener">' + esc(s.resource.label) + '</a></p>' : '') +
      (s.verse ? '<p class="verse-row">Scripture for this moment ' + verseLink(s) + '</p>' : '') +
      '<p id="voiceStatus" class="voice-status" role="status" aria-live="polite"></p>' +
      '<div class="retry-row"><button type="button" class="btn ghost block" data-act="retry">Try a different choice</button></div>' +
      '<div class="action-bar two"><button type="button" class="btn ghost" data-act="retry">Try a different choice</button>' +
        '<button type="button" class="btn primary big" data-act="step" data-to="4">Next: reflect ' + ICON.arrow + '</button></div>' +
    '</div>';
  }
  /* 4 · Reflect: the student chooses what mattered most and writes at least ten words before they can finish.
     Order on the page: the word buttons, then their own words, then the next step to try. */
  var VALUE_ASK = { middle: 'What mattered most to you in that moment?', upper: 'What mattered most to you?', early: 'What was most important to you?' };
  var STARTER = { middle: 'I chose that because… Next time I could…', upper: 'I picked that because… Next time I could…', early: 'I picked that because… Next time I can…' };
  function countText(n) {
    return n >= MIN_WORDS ? '<strong>' + n + ' words.</strong> That’s enough.'
      : '<b class="wc-num">' + n + '/' + MIN_WORDS + ' words.</b> ' + (n ? 'Keep going.' : 'Write at least ' + MIN_WORDS + ' words.');
  }
  /* the same rule in a practice and in a preview: ten words and one word chosen before "Finish" works.
     A preview has its own, clearly labelled way past ("Skip the reflection"), so nothing is skipped by accident. */
  function reflectReady() { return words(play.note) >= MIN_WORDS && !!play.value; }
  function valueNeed() { return play.value ? ICON.check + ' Chosen' : 'Choose one to finish'; }
  function needText() {
    var left = MIN_WORDS - words(play.note), bits = [];
    if (left > 0) bits.push('write ' + left + ' more ' + (left === 1 ? 'word' : 'words'));
    if (!play.value) bits.push('choose one word for what mattered most');
    return bits.length ? '<b class="need">To finish:</b> ' + bits.join(', and ') + '.' : '<strong>You’re ready.</strong> Tap “Finish scenario.”';
  }
  /* keep the word count, the “Choose one” tag and the Finish button in step with what the student has done */
  function paintReflect() {
    var n = words(play.note), wc = document.getElementById('wordCount'), b = document.getElementById('finishBtn');
    var need = document.getElementById('finishNeed'), vn = document.getElementById('valueNeed'), vb = document.getElementById('valuesBox');
    if (wc) { wc.innerHTML = countText(n); wc.classList.toggle('is-ready', n >= MIN_WORDS); }
    if (b) b.disabled = !reflectReady();
    if (need) need.innerHTML = needText();
    if (vn) vn.innerHTML = valueNeed();
    if (vb) vb.classList.toggle('is-chosen', !!play.value);
    Array.prototype.forEach.call(document.querySelectorAll('.pill'), function (p) {
      var on = p.getAttribute('data-value') === play.value;
      p.classList.toggle('is-on', on); p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function playReflect(s) {
    var c = choiceOf(s, play.sel), K = D.kind[c.kind], mode = play.mode, n = words(play.note), must = mode === 'practice', lv = D.level().id;
    var values = '<section class="values' + (play.value ? ' is-chosen' : '') + '" id="valuesBox"><div class="values-head"><h2><span class="num" aria-hidden="true">1</span><span' + rd('reflect') + '>' + (VALUE_ASK[lv] || VALUE_ASK.middle) + '</span></h2>' +
      '<span class="must" id="valueNeed">' + valueNeed() + '</span></div><p class="values-hint">Choose one that fits how you felt.</p>' +
      '<div class="pills" role="group" aria-label="Choose one">' + D.values.map(function (v, i) {
        var on = play.value === v;
        return '<button type="button" class="pill' + (on ? ' is-on' : '') + '" data-act="value" data-value="' + esc(v) + '" aria-pressed="' + on + '"' + rd('reflect', i ? '' : 'Choose one.') + '>' + esc(v) + '</button>';
      }).join('') + '</div></section>';
    return '<div class="page play reflect think kind-' + c.kind + '">' + playTop(mode, 4) +
      '<div class="reflect-head"><div><h1 class="reflect-title step-title" tabindex="-1"' + rd('reflect') + '>' + lets('Let’s think about your choice') + '</h1>' +
        '<p class="reflect-sub"' + rd('reflect') + '>There’s no perfect answer. What mattered to you?</p></div>' + speakBtn('reflect', 'Listen') + '</div>' +
      choseCard(s, c) +
      '<form id="reflectForm" class="rform" novalidate>' +
        values +
        '<section class="write"><h2><span class="num" aria-hidden="true">2</span><label for="reflectText"' + rd('reflect') + '>Finish the thought</label></h2>' +
        '<p class="hint" id="reflectHint"' + rd('reflect') + '>Use your own words. Write at least ' + MIN_WORDS + ' words. There are no wrong answers.</p>' +
        '<textarea id="reflectText" name="note" rows="4" maxlength="600" aria-describedby="reflectHint wordCount" placeholder="' + (STARTER[lv] || STARTER.middle) + '">' + esc(play.note) + '</textarea>' + talkRow() +
        '<p id="wordCount" class="wordcount' + (n >= MIN_WORDS ? ' is-ready' : '') + '" role="status" aria-live="polite">' + countText(n) + '</p></section>' +
        '<section class="rcard next readbox"><h2' + rd('reflect') + '>' + K.nextLabel + '</h2><p' + rd('reflect') + '>' + said(c.next) + '</p></section>' +
        '<p id="voiceStatus" class="voice-status" role="status" aria-live="polite"></p>' +
        '<p id="finishNeed" class="pick-status need-line" role="status" aria-live="polite">' + needText() + '</p>' +
        (must ? '' : '<p class="preview-skip"><span>You’re previewing, so nothing here is saved.</span> <button type="button" class="linklike" data-act="reflect-skip">Skip the reflection</button></p>') +
        '<div class="retry-row"><button type="button" class="btn ghost block" data-act="step" data-to="3">Back to what could happen</button></div>' +
        '<div class="action-bar two"><button type="button" class="btn ghost" data-act="step" data-to="3">Back</button>' +
          '<button type="submit" class="btn primary big" id="finishBtn"' + (reflectReady() ? '' : ' disabled') + '>Finish scenario ' + ICON.arrow + '</button></div>' +
      '</form></div>';
  }
  /* 5 · Complete: a message for this scenario and this choice, credit, and the student's own words */
  function wrapUp(s) {
    var c = choiceOf(s, play.sel), mode = play.mode, st = activeStudent();
    var again = mode === 'practice' && !(play.first && doneList(st.id).length < 2);
    var w = { c: c, value: play.value, note: play.note, total: mode === 'practice' ? credits(st.id) : null,
      title: ['You made it through ' + (again ? 'another' : 'a'), 'real-life moment.'], sum: wrapLine(c.kind),
      foot: 'Credits celebrate practice, not perfect answers.' };
    if (mode === 'preview') { w.amount = '+' + CREDIT + ' Courage Credits'; w.why = 'What a student earns for each finished practice. Nothing is saved in a preview.'; }
    else if (play.first) { w.amount = '+' + CREDIT + ' Courage Credits'; w.why = 'Earned for practicing a thoughtful next step.'; }
    else { w.amount = 'Practice complete'; w.why = 'You earned these the first time. Trying it again is practice too.'; }
    return w;
  }
  function playComplete(s) {
    var w = wrapUp(s), c = w.c, mode = play.mode, nx = nextTarget(s);
    /* a badge the credits from this practice just reached, or how far the next one is */
    var earned = w.total != null ? lifetime(activeStudent().id) : null, ms = earned != null ? milestone(earned) : null, hit = !!(ms && play.first && ms.badge && earned - CREDIT < ms.at);
    /* the last picture is a helpful outcome with the student in it: their own choice when it helps, otherwise the stronger step */
    var best = c.kind === 'strong' ? c : s.choices.filter(function (x) { return x.kind === 'strong'; })[0] || c;
    var cap = best === c ? 'What your choice can lead to' : 'Next time you could: ' + esc(best.label);
    var away = mode === 'practice' ? '<a class="btn ghost" href="#/student">Return to assignments</a>' : '<a class="btn ghost" data-act="back" href="' + esc(lastPage) + '">Back to where you were</a>';
    if(mode==='practice'){
      const st=activeStudent();
      return '<div class="page play complete receipt kind-'+c.kind+'">'+
        '<header class="cmp-head"><p'+rd('complete')+'>'+esc(s.title)+' · 5/5</p><h1 class="step-title" id="completeTitle" tabindex="-1"'+rd('complete')+'>'+ICON.burst+' Practice complete!</h1></header>'+
        '<div class="receipt-stack"><section class="reward-strip"><h2'+rd('complete')+'><span aria-hidden="true">★</span> '+(play.first?'+':'')+CREDIT+' Courage Credits</h2>'+
        '<p>'+(play.first?'Earned for your reflection.':'Already earned on your first try.')+' <b>Balance '+w.total+'</b></p>'+
        '<p>'+(hit?'Badge earned · '+ms.badge:ms.next?earned+' / '+ms.next[0]+' to <b>'+ms.next[1]+'</b>':'All badges earned')+'</p>'+
        '<progress aria-label="Badge progress" max="'+(ms.next?.[0]||earned)+'" value="'+earned+'"></progress></section>'+
        (st.runLimit===0?'':runnerCard(st,true))+'</div>'+
        '<section class="reflection-strip"><div><h2>Your reflection</h2>'+speakBtn('complete','Listen')+'</div>'+
        '<p'+rd('complete')+'>You chose <b>'+esc(c.label)+'</b></p>'+
        (w.value?'<p'+rd('complete')+'>What mattered · <b>'+esc(w.value)+'</b></p>':'')+
        '<details><summary>Read your reflection</summary><p>'+esc(w.note)+'</p></details>'+
        '<details><summary>See possible outcome</summary><p'+rd('complete')+'>'+w.sum+' '+(c.kind==='strong'?'':D.kind[c.kind].nextLabel+' '+said(c.next)+' ')+said(c.close)+'</p>'+
        (s.verse?verseLink(s):'')+'<figure class="cmp-fig"><span class="art art-hero">'+A.effectPic(s,best,lookNow,'Possible outcome')+'</span><figcaption>'+cap+'</figcaption></figure></details>'+
        '<p id="voiceStatus" class="voice-status" role="status"></p></section>'+
        achievements(st)+'<div class="receipt-actions"><a class="btn primary" href="'+nx.href+'">'+nx.label+' '+ICON.arrow+'</a>'+away+'</div></div>';
    }
    return '<div class="page play complete kind-' + c.kind + '">' + playTop(mode, 6) +
      '<header class="cmp-head"><p class="eyebrow">' + esc(s.title) + '</p><h1 class="cmp-title step-title" id="completeTitle" tabindex="-1"' + rd('complete') + '>' + ICON.burst + w.title[0] + ' <em>' + w.title[1] + '</em></h1></header>' +
      (mode === 'practice' ? runnerCard(activeStudent()) + achievements(activeStudent()) : '<p class="hint">Previews don’t unlock runs. <a href="#/student">Go to student practice</a></p>') +
      '<div class="readbox cmp-box"><p class="cmp-sum"><span class="cmp-chose"' + rd('complete') + '>You chose: <strong>' + esc(c.label) + '</strong>' + (/[.!?”’"]$/.test(c.label) ? '' : '.') + '</span>' +
        (c.kind === 'strong' ? '<span' + rd('complete') + '>' + w.sum + ' ' + said(c.close) + '</span>'
          : '<span' + rd('complete') + '>' + w.sum + '</span><span class="cmp-better"><b' + rd('complete') + '>' + D.kind[c.kind].nextLabel + '</b><span' + rd('complete') + '>' + said(c.next) + '</span></span><span class="cmp-close"' + rd('complete') + '>' + said(c.close) + '</span>') +
        '</p></div>' + (s.verse ? '<p class="verse-row">Scripture for this moment ' + verseLink(s) + '</p>' : '') +
      '<p class="cmp-listen">' + speakBtn('complete', 'Listen') + '</p>' +
      '<figure class="cmp-fig"><span class="art art-hero">' + A.effectPic(s, best, lookNow, 'Picture: ' + (best === c ? 'what your choice can lead to' : 'what a stronger step can lead to')) + '</span><figcaption>' + cap + '</figcaption></figure>' +
      '<section class="credit" aria-label="Courage Credits"><span class="sparks" aria-hidden="true">' + ICON.sparks + '</span><span class="sparks r" aria-hidden="true">' + ICON.sparks + '</span>' +
        '<p class="credit-amt"' + rd('complete') + '>' + w.amount + '</p><p class="credit-why"' + rd('complete') + '>' + w.why + '</p>' +
        (w.total != null ? '<p class="credit-total"' + rd('complete') + '>Your total: ' + w.total + '</p>' : '') +
        (hit ? '<p class="credit-badge"><span aria-hidden="true">' + BADGE + '</span><span' + rd('complete') + '>Badge earned: <strong>' + ms.badge + '</strong>!</span></p>'
          : ms && ms.next ? '<p class="credit-next">' + ms.left + ' more to earn the <b>' + ms.next[1] + '</b> badge.</p>' : '') + '</section>' +
      '<section class="yours">' + ICON.bubble + '<div class="yours-main"><h2' + rd('complete') + '>Your reflection</h2>' +
        (w.note ? '<p class="yours-text"' + rd('complete') + '>' + esc(w.note) + '</p>' : '<p class="yours-text muted">Students see their own written reflection here.</p>') +
        (w.value ? '<p class="yours-value"' + rd('complete') + '>What mattered most to you: <strong>' + esc(w.value) + '</strong></p>' : '') + '</div></section>' +
      '<p id="voiceStatus" class="voice-status" role="status" aria-live="polite"></p>' +
      '<div class="cmp-actions"><a class="btn primary big" href="' + nx.href + '"><span>' + nx.label + '<small>' + esc(nx.sub) + '</small></span>' + ICON.arrow + '</a>' + away + '</div>' +
      '<p class="cmp-foot"><span' + rd('complete') + '>' + w.foot + '</span></p>' +
      (mode === 'preview' ? '<p class="after-note">Like it? <a href="#/student">Start practicing as a student</a> to save progress.</p>' : '') +
    '</div>';
  }
  function commitChoice() {
    var s = D.scenario(play.id);
    if (!play.sel || !s) return;
    if (play.mode === 'practice') {
      var st = activeStudent(), p = prog(st.id), r = p[s.id] || (p[s.id] = { tries: [], open: true });
      // Starting another decision gives up any unused run.
      if(p._runner){p._runner.pass=null;p._runner.checkpoint=null;}
      r.tries.push({ c: play.sel, at: new Date().toISOString() });
      save();
      if (live()) flush();
    }
    play.step = 3;
    render(); focusTitle();
  }
  function finishReflect(f) {
    var text = f.elements.note.value.replace(/\s+/g, ' ').trim().slice(0, 600);
    if (words(text) < MIN_WORDS) { f.elements.note.focus(); return; }
    if (!play.value) { var vb = document.getElementById('valuesBox'); if (vb) vb.scrollIntoView({ block: 'center' }); return; }
    if (play.mode === 'practice') {
      var st = activeStudent(), r = rec(st.id, play.id);
      if (!r || !r.tries.length || r.tries.at(-1).note) return;
      r.tries[r.tries.length - 1].note = text;
      r.value = play.value;
      clockAdd();
      var secs = (r.t || 0) + Math.round((play.ms || 0) / 1000);
      play.ms = 0; delete r.t;
      if (secs > 0) { r.tries[r.tries.length - 1].secs = secs; if (r.took == null) r.took = secs; }
      delete r.open;
      r.finishedAt = new Date().toISOString();
      const runner = prog(st.id)._runner ||= {};
      runner.pass=play.id;delete runner.checkpoint;
      r.tries.at(-1).reflectedAt=r.finishedAt;
      if (runner?.review === play.id) { delete runner.review; delete runner.extraReview; }
      if (sessionDone.indexOf(play.id) < 0) sessionDone.push(play.id);
      save();
      if (live()) flush();
    }
    play.note = text; play.step = 5;
    doneSound();
    render(); focusTitle();
  }
  function viewDone() {
    var st = activeStudent();
    if (!st) { go('#/student'); return null; }
    var done = doneList(st.id).length, left = queue(st.id);
    var all = sessionDone.map(D.scenario).filter(Boolean), today = all.slice(-4).reverse(), more = all.length - today.length;
    return '<div class="page narrow"><section class="panel center done">' + rings('', 9) +
      '<span class="done-mark">' + ICON.ripple + '</span>' +
      '<p class="eyebrow">Practice complete</p><h1>Nice work, ' + esc(first(st.name)) + '.</h1>' +
      '<p class="lede">' + (left.length ? 'You’ve finished <strong>' + plural(done, 'practice') + '</strong>, with ' + left.length + ' more waiting.' : 'You’ve finished everything picked for you: <strong>' + plural(done, 'practice') + '</strong>. That’s a lot of real moments thought through.') + ' You have <strong>' + credits(st.id) + '</strong> Courage Credits.</p>' +
      runnerCard(st) +
      (today.length ? '<ul class="done-list">' + today.map(function (s) {
        var r = rec(st.id, s.id), c = r && choiceOf(s, r.tries[r.tries.length - 1].c);
        return '<li>' + art(s.id, 'art-mini') + '<div><strong>' + esc(s.title) + '</strong><span>' + (c ? esc(c.close) : '') + '</span></div></li>';
      }).join('') + '</ul>' + (more > 0 ? '<p class="hint">Plus ' + plural(more, 'more practice') + ' this session.</p>' : '') : '') +
      '<div class="actions center">' + (left.length ? '<a class="btn primary" href="#/practice/' + left[0] + '">Keep practicing ' + ICON.arrow + '</a>' : '') +
        '<a class="btn ' + (left.length ? 'ghost' : 'primary') + '" href="#/student">Back to my practice</a></div>' +
    '</section></div>';
  }

  /* ───────── PARENT ───────── */
  function lastPracticed(sid) {
    var d = doneList(sid);
    if (!d.length) return 'Hasn’t practiced yet';
    var t = rec(sid, d[0].id).tries;
    return 'Last practiced ' + fmtDate(t[t.length - 1].at).toLowerCase();
  }
  function viewParent() {
    var kids = family(), ja = justAdded && student(justAdded), jn = ja ? esc(first(ja.name)) : '';
    var addForm = planLock() ? lockedAdd('panel add', 'h2') : '<form class="panel add' + (kids.length ? '' : ' first-add') + '" id="addStudentForm"><h2>' + (kids.length ? 'Add a student' : 'Add your child to get started') + '</h2><p class="hint">' +
        (kids.length ? 'Creates a profile for your student.' : 'Type their name and pick how they read. Then choose which practices to assign.') +
        ' The grade level sets the reading level, wording, choices and reflection questions of every practice. The voice is the one that reads to them. You can change both later on their profile; they make their own character.</p>' +
        '<div class="add-grid"><label class="field"><span>First and last name</span><input name="name" maxlength="40" required autocomplete="off" placeholder="e.g. Sam Rivera"></label>' +
        '<label class="field"><span>Grade level</span><select name="level">' + levelOptions('middle') + '</select></label></div>' +
        voiceField('newVoice', '') +
        '<div class="actions"><button class="btn primary" type="submit">Add ' + (kids.length ? 'student' : 'my child') + '</button></div></form>';
    return '<div class="page">' +
      '<div class="ptop">' + backBtn('#/') + '<a class="btn small ghost" href="#/library">Browse the full library</a></div>' +
      '<section class="phead"><p class="eyebrow">Parent view</p><h1>' + (kids.length ? 'Your students' : 'Welcome') + '</h1><p class="lede">' + (kids.length ? 'Tap “Start” to practice on this device, assign practice, or open a profile to see what they’ve practiced, what they chose, and what they wrote.' : 'Add your child, then choose their first practice.') + '</p></section>' +
      (planLock() ? planPanel('add students, assign Labs and see their progress') : '') +
      (ja ? '<section class="panel ready">' + avatar(ja, 'xl') + '<div class="ready-main"><h2>' + jn + ' is ready to practice</h2>' +
        '<p>' + (assignedTo(ja.id).length ? 'We added ' + plural(assignedTo(ja.id).length, 'starter practice') + '. You can change them any time on ' + jn + '’s profile.' : 'Assign a practice on ' + jn + '’s profile, then start.') + '</p>' +
        '<button type="button" class="btn sun big" data-act="open-as" data-sid="' + ja.id + '">Start as ' + jn + ' ' + ICON.arrow + '</button>' +
        (ACCESS || MODE === 'adult' ? '<p class="hint">Practicing on another device? ' + jn + '’s own code and PIN are on <a href="#/parent/' + ja.id + '">' + jn + '’s profile</a>.</p>'
          : MODE === 'demo' && HAS_DB ? '<p class="hint">Practicing on ' + jn + '’s own device? <a href="#/parent/' + ja.id + '">' + jn + '’s code is on their profile</a>.</p>' : '') + '</div></section>' : '') +
      (kids.length ? '' : addForm) +
      '<div class="kids">' + kids.map(function (s) {
        var done = doneList(s.id).length, w = waiting(s.id).length, total = scopeCount(s.id), pct = total ? Math.round(done / total * 100) : 0;
        return '<article class="kid">' + ringAvatar(s, 'xl', pct, done + ' of ' + total + ' practices done') +
          '<div class="kid-main"><h2><a href="#/parent/' + s.id + '">' + esc(s.name) + '</a></h2><p class="kid-grade">' + gradeText(s) + '</p>' +
            '<p class="kid-stats"><strong>' + done + '</strong> ' + (done === 1 ? 'practice' : 'practices') + ' done' + (w ? ' · ' + w + ' assigned and waiting' : '') + '</p>' +
            '<p class="kid-last">' + lastPracticed(s.id) + '</p></div>' +
          '<div class="kid-acts"><button type="button" class="btn small primary" data-act="open-as" data-sid="' + s.id + '">Start as ' + esc(first(s.name)) + ' ' + ICON.arrow + '</button>' +
            (planLock() ? '' : '<a class="btn small ghost" data-act="assign-for" href="#/parent/' + s.id + '" aria-label="Assign practice to ' + esc(s.name) + '">' + ICON.plus + ' Assign practice</a>') +
            '<a class="btn small ghost" href="#/parent/' + s.id + '" aria-label="Open ' + esc(s.name) + '’s profile' + (HAS_DB || ACCESS ? ' and code' : '') + '">' + (HAS_DB || ACCESS ? 'Profile &amp; code' : 'Open profile') + '</a></div></article>';
      }).join('') + '</div>' +
      (kids.length ? addForm : '') +
    '</div>';
  }
  function historyItem(st, s, tag) {
    var r = rec(st.id, s.id), t = r.tries, f = choiceOf(s, t[0].c), l = choiceOf(s, t[t.length - 1].c), changed = t.length > 1 && f && l && f.id !== l.id;
    if (!f || !l) return '';
    var note = t.map(function (x) { return x.note; }).filter(Boolean).pop();
    var again = t.filter(function (x) { return x.secs; }).pop();
    var time = r.took ? '<p class="hist-time">' + ICON.clock + ' Time to finish: <strong>' + fmtDur(r.took) + '</strong>' +
      (again && t.filter(function (x) { return x.secs; }).length > 1 ? ' · latest time through: <strong>' + fmtDur(again.secs) + '</strong>' : '') +
      '<span> From opening the situation to finishing the reflection.</span></p>' : '';
    return '<details class="hist"><summary>' + art(s.id, 'art-thumb') +
      '<span class="hist-main"><span class="row-tags">' + chip(s.topic) + (tag || '') + '<span class="when">' + fmtDate(t[t.length - 1].at) + '</span>' + (r.took ? '<span class="when took">' + ICON.clock + fmtDur(r.took) + '</span>' : '') + '</span><strong>' + esc(s.title) + '</strong>' +
        '<span class="hist-choice">' + (changed ? '<b>First chose:</b> ' + esc(f.label) + ' <b>Then:</b> ' + esc(l.label) : '<b>Chose:</b> ' + esc(l.label)) + '</span></span>' +
      '<span class="hist-tone">' + tone(l.kind) + '<span class="chev" aria-hidden="true"></span></span></summary>' +
      '<div class="hist-body">' +
        '<p class="hist-sit"><strong>The situation:</strong> ' + esc(s.text) + '</p>' +
        '<div class="hist-grid">' +
          (changed ? '<div class="hbox"><h4>First choice ' + tone(f.kind) + '</h4><p class="q">' + esc(f.label) + '</p><p>' + esc(f.impact) + '</p></div>' : '') +
          '<div class="hbox"><h4>' + (changed ? 'Final choice ' : 'Their choice ') + tone(l.kind) + '</h4><p class="q">' + esc(l.label) + '</p><p>' + esc(l.impact) + '</p></div>' +
          '<div class="hbox"><h4>What ' + esc(first(st.name)) + ' read next</h4><p>' + esc(l.next) + '</p><p class="q">' + esc(l.close) + '</p></div>' +
          '<div class="hbox wrote"><h4>What ' + esc(first(st.name)) + ' wrote</h4>' + (note ? '<p class="q">“' + esc(note) + '”</p>' : '<p>No written reflection was saved for this practice.</p>') + '</div>' +
        '</div>' +
        (r.value ? '<p class="hist-value">What mattered most to ' + esc(first(st.name)) + ': <strong>' + esc(r.value) + '</strong></p>' : '') +
        time + (s.verse ? '<p class="verse-row">Scripture for this scenario ' + verseLink(s) + '</p>' : '') +
        '<p class="talk"><strong>Talk about it:</strong> ' + esc(s.talk) + '</p>' +
      '</div></details>';
  }
  function viewParentStudent(sid) {
    var st = student(sid), fam = family();
    if (!st || state.family.indexOf(sid) < 0) { go('#/parent'); return null; }
    var tabs = fam.length > 1 ? '<nav class="kidtabs" aria-label="Switch student">' + fam.map(function (s) {
      return '<a href="#/parent/' + s.id + '" class="' + (s.id === sid ? 'is-on' : '') + '"' + (s.id === sid ? ' aria-current="page"' : '') + '>' + avatar(s, 'sm') + esc(first(s.name)) + '</a>';
    }).join('') + '</nav>' : '';
    return studentReport(st, { role: 'parent', top: backBtn('#/parent') + tabs });
  }
  function avgTime(sid, done) {
    var ts = done.map(function (x) { return rec(sid, x.id).took; }).filter(Boolean);
    return ts.length ? ' Average time: <strong>' + fmtDur(ts.reduce(function (a, b) { return a + b; }, 0) / ts.length) + '</strong> a practice.' : '';
  }
  /* one student's own profile and progress — shared by the parent and teacher views */
  function studentReport(st, ctx) {
    var sid = st.id, L = planLock();
    function who(id) { return whoLabel(sid, id, ctx.role); }
    var done = doneList(sid), w = waiting(sid), opts = optional(sid), total = scopeCount(sid), pct = total ? Math.round(done.length / total * 100) : 0, fn = esc(first(st.name));
    var topicsTouched = D.topics.filter(function (t) { return done.some(function (s) { return s.topic === t.id; }); }).length;
    var second = done.filter(function (s) { var t = rec(sid, s.id).tries; return t.length > 1; }).length;
    var counts = { strong: 0, mixed: 0, risky: 0 };
    done.forEach(function (s) { var c = choiceOf(s, rec(sid, s.id).tries[0].c); if (c) counts[c.kind]++; });
    var talkable = done.filter(function (s) { var c = choiceOf(s, rec(sid, s.id).tries[0].c); return c && c.kind !== 'strong'; }).slice(0, 3);
    var worth = talkable.length ? '<h3 class="worth-h">Worth talking about</h3><ul class="worth">' + talkable.map(function (s) {
      return '<li>' + art(s.id, 'art-tiny') + '<span class="arow-main"><strong>' + esc(s.title) + '</strong><span>' + esc(s.talk) + '</span></span></li>';
    }).join('') + '</ul>' : '';
    var snap = done.length
      ? '<div class="snap"><div class="snapbar" role="img" aria-label="First choices: ' + counts.strong + ' helpful, ' + counts.mixed + ' partly helpful, ' + counts.risky + ' that make it harder">' +
          ['strong', 'mixed', 'risky'].map(function (k) { return counts[k] ? '<i class="tone-' + k + '" style="flex:' + counts[k] + '"></i>' : ''; }).join('') + '</div>' +
        '<ul class="legend">' + ['strong', 'mixed', 'risky'].map(function (k) { return '<li><i class="dot tone-' + k + '"></i>' + counts[k] + ' ' + D.kind[k].tag.toLowerCase() + '</li>'; }).join('') + '</ul>' +
        '<p class="hint">This counts ' + fn + '’s <em>first</em> pick in each scenario. Less helpful first picks are part of practicing: they’re the moments most worth talking through.</p>' + worth + '</div>'
      : '<p class="empty">Choices will show up here after ' + fn + ' finishes a practice.</p>';
    var byTopic = D.topics.map(function (t) {
      var all = D.scenarios.filter(function (s) { return s.topic === t.id; }), d = all.filter(function (s) { return isDone(sid, s.id); }).length;
      return !d || !all.length ? '' : '<li><span class="tname">' + esc(t.short || t.name) + '</span><span class="tbar" style="--chip-bg:' + t.bg + ';--chip-ink:' + t.ink + '"><i style="width:' + (d / all.length * 100) + '%"></i></span><span class="tnum">' + d + '/' + all.length + '</span></li>';
    }).join('');
    byTopic += '<li class="tmore">' + (topicsTouched ? (D.topics.length - topicsTouched) + ' more topics not started yet.' : 'No topic started yet. There are ' + D.topics.length + ' to choose from.') + '</li>';
    var assign = levelPick([st], esc(first(st.name))) + assignList(studentRowBtns(sid, ctx.role));
    var whoChip = function (id) { var t = who(id); return t ? '<span class="status assigned">' + t + '</span>' : ''; };
    var queued = w.concat(opts), startedN = queued.filter(function (id) { return isStarted(sid, id); }).length;
    var lastTry = done.length ? rec(sid, done[0].id).tries : null;
    var waitRows = queued.map(function (id) {
      var s = D.scenario(id);
      return '<li>' + art(id, 'art-tiny') + '<span class="arow-main"><strong>' + esc(s.title) + '</strong><span>' + esc(D.topic(s.topic).name) + '</span></span>' +
        '<span class="wl-tags">' + whoChip(id) + progressChip(sid, id) + '</span>' +
        (ctx.role==='parent' && assignEntry(sid,id)?.by==='parent' ?
          '<button type="button" class="btn small ghost" data-act="remove-practice" data-id="'+esc(id)+'" data-sid="'+esc(sid)+'" aria-label="Remove '+esc(s.title)+'">Remove</button>' : '') + '</li>';
    }).join('');
    return '<div class="page">' +
      '<div class="ptop">' + ctx.top + '</div>' +
      '<section class="profile">' + avatar(st, 'xxl') +
        '<div class="profile-main"><p class="eyebrow">Student profile</p><h1>' + esc(st.name) + '</h1>' +
          studentAccessCard(st, fn) +
          '<p class="profile-meta">' + gradeText(st) + ' · Practicing since ' + new Date(st.joined).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }) + ' · ' + lastPracticed(sid) + ' · ' + credits(sid) + ' Courage Credits</p>' +
          '<p class="profile-note">' + fn + ' sees only the practices assigned or offered here, with the same name and character.</p>' +
          '<div class="profile-actions">' + (L ? '' : '<button type="button" class="btn primary" data-act="jump-assign">' + ICON.plus + ' Assign practice to ' + fn + '</button>') +
            (ACCESS && MODE !== 'adult' ? '' : '<button type="button" class="btn ghost" data-act="open-as" data-sid="' + sid + '">Open ' + fn + '’s practice ' + ICON.arrow + '</button>') + '</div></div></section>' +
      (L ? planPanel('see ' + fn + '’s progress and assign Labs') : '<section class="stats">' +
        '<div class="stat lead"><strong>' + done.length + '<small>/' + total + '</small></strong><span>Practices completed</span><span class="donut" style="--p:' + pct + '" aria-hidden="true"></span></div>' +
        '<div class="stat"><strong>' + w.length + '</strong><span>Assigned and waiting' + (startedN ? ' · ' + startedN + ' started' : '') + (opts.length ? ' · ' + opts.length + ' optional' : '') + '</span></div>' +
        '<div class="stat ring"><strong>' + topicsTouched + '<small>/' + D.topics.length + '</small></strong><span>Topics practiced</span><span class="donut soft" style="--p:' + Math.round(topicsTouched / D.topics.length * 100) + '" aria-hidden="true"></span></div>' +
        '<div class="stat"><strong>' + second + '</strong><span>Went back to try a different choice</span></div>' +
      '</section>' +
      '<section class="panel"><div class="block-head"><h2>Assigned and waiting</h2><p>' + (queued.length ? 'Everything in ' + fn + '’s “Up next”: who assigned it, and whether ' + fn + ' has started it. Optional ones come last.' : 'Nothing is waiting right now.') + '</p></div>' +
        (queued.length ? '<ul class="waitlist">' + waitRows + '</ul>' : '<p class="empty">' + (done.length ? fn + ' has finished everything assigned. ' : '') + 'Use “Assign practice to ' + fn + '” to add a practice.</p>') + '</section>' +
      fold('topics', 'Progress by topic', '<strong>' + topicsTouched + ' of ' + D.topics.length + '</strong> topics practiced so far.', '<ul class="tlist">' + byTopic + '</ul>') +
      fold('done', 'Completed practices',
        done.length ? '<strong>' + plural(done.length, 'practice') + '</strong> finished · last one ' + fmtDate(lastTry[lastTry.length - 1].at).toLowerCase() + '. Open to see each choice, what ' + fn + ' read, what ' + fn + ' wrote, and how long it took.' + avgTime(sid, done) : 'Nothing completed yet.',
        done.length ? '<div class="hists">' + done.map(function (s) { return historyItem(st, s, whoChip(s.id)); }).join('') + '</div>' : '<p class="empty">When ' + fn + ' finishes a practice, it appears here with the choice they made.</p>') +
      fold('choosing', 'How ' + fn + ' is choosing',
        done.length ? 'First picks: <strong>' + counts.strong + '</strong> “' + D.kind.strong.tag + '” · <strong>' + counts.mixed + '</strong> “' + D.kind.mixed.tag + '” · <strong>' + counts.risky + '</strong> “' + D.kind.risky.tag + '.” Open for what’s worth talking about.' : 'Shows up after ' + fn + ' finishes a practice.',
        snap) +
      fold('assign', 'Assign practice to ' + fn, '<strong>Assign</strong> puts a practice in ' + fn + '’s “Up next.” <strong>Optional</strong> makes it available without requiring it. Tap again to remove.', assign, done.length + queued.length === 0)) +
      runnerReport(st) +
      fold('settings', 'Grade level and voice', '<strong>' + gradeText(st) + '</strong> · Read-aloud voice: ' + esc(Voice.label(st.voice)) + '.',
        '<div class="set-grid"><label class="field"><span>Grade level</span><select id="setLevel" data-sid="' + sid + '">' + levelOptions(levelOf(st)) + '</select></label></div>' +
        '<p class="hint">Sets the reading level, wording, choices and reflection questions of every practice ' + fn + ' opens. Pick the level that fits how ' + fn + ' reads, even if it isn’t their school grade.</p>' +
        voiceField('setVoice', st.voice, ' data-sid="' + sid + '"') +
        '<p class="hint">' + fn + ' can’t change the grade level or the voice.</p>') +
      (ctx.role==='parent' && !joinedDemo() ? '<section class="panel profile-remove"><button class="btn danger" data-act="remove-profile" data-sid="'+esc(sid)+'">Remove profile</button></section>' : '') +
    '</div>';
  }

  // Demo invitations use a five-character code and name. Account codes need a separate PIN.
  function studentAccessCard(st, fn) {
    const demo = MODE === 'demo' && HAS_DB && !joinedDemo();
    if (PEEK || joinedDemo() || (MODE !== 'adult' && !demo && !ACCESS)) return '';
    const code = demo ? famCode(st) : st.code;
    const sid = esc(st.id);
    const title = '<p class="eyebrow">' + (demo ? 'Demo play code' : 'Student access code') + '</p>';
    if (!code) return '<section class="student-access" id="famPanel">' + title +
      (demo && classCodes['?f'+st.id] === 'failed' ?
        '<p>Couldn’t create a code. <button class="linklike" data-act="retry-invite" data-sid="'+sid+'">Try again</button></p>' :
        '<p role="status">Getting the code…</p>') + '</section>';
    const link = joinLink(code);
    const pin = MODE === 'adult' ? freshPins[st.id] : st.pin;
    const shown = !!pin && showPin === st.id;
    const pinControls = demo ? '' :
      '<div class="invite-pin">' +
        (pin ? '<strong>PIN &nbsp;'+(shown ? esc(pin) : '••••')+'</strong><button type="button" class="linklike" data-act="pin-show" data-sid="'+sid+'" aria-pressed="'+shown+'">'+(shown?'Hide PIN':'Show PIN')+'</button>' : '') +
        '<button type="button" class="linklike" data-act="pin-reset" data-sid="'+sid+'">'+(pin?'Reset PIN':'Make a new PIN')+'</button></div>' +
        '<p class="hint">'+(pin ? 'Save the PIN before closing ChoiceLabs and give it separately. The link only includes the code.' : 'If you forgot the PIN, make a new one. The previous PIN will stop working.')+'</p>';
    return '<section class="student-access" id="famPanel">' + title +
      '<div class="invite-tools"><strong class="play-code">'+esc(code)+'</strong>' +
        '<button class="btn small primary" type="button" data-act="copy-invite" data-copy="'+esc(code)+'">Copy code</button>' +
        '<button class="btn small ghost" type="button" data-act="copy-invite" data-copy="'+esc(link)+'">Copy sign-in link</button></div>' +
      '<p class="invite-feedback" role="status"></p>' +
      '<p>Send '+fn+' the link, or choose <strong>I have a code</strong> at '+esc(siteHost())+' and enter this code with '+(demo?'a first name.':'the 4-digit PIN.')+'</p>' +
      pinControls +
      '<details class="invite-qr"><summary>Show QR code</summary>'+CRQR.svg(link,{label:'Student sign-in QR code'})+'</details></section>';
  }
  async function copyInvite(button) {
    const feedback=button.closest('.student-access').querySelector('.invite-feedback');
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      feedback.textContent=button.dataset.copy.includes('#/') ? 'Sign-in link copied.' : 'Code copied.';
    } catch {
      const field=document.createElement('input');
      field.readOnly=true;
      field.value=button.dataset.copy;
      field.setAttribute('aria-label','Select and copy');
      feedback.replaceChildren('Select and copy this text:', field);
      field.focus(); field.select();
    }
  }

  function viewAccount(kind, role) {
    var up = kind === 'signup', who = role === 'teacher' ? 'teacher' : role === 'parent' ? 'parent' : '';
    var help = MAIL ? ' <a href="#/forgot">Reset it by email</a>.'
      : CFG.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CFG.contactEmail) ? ' <a href="mailto:' + esc(CFG.contactEmail) + '">Email ChoiceLabs</a> and we’ll reset it.' : ' Contact ChoiceLabs and we’ll reset it.';
    return '<div class="page narrow"><section class="panel center signin acct-page">' +
      '<p class="eyebrow">' + (who === 'teacher' ? 'Teachers' : who === 'parent' ? 'Parents' : 'Parents and teachers') + '</p>' +
      '<h1>' + (up ? 'Create your account' : 'Log in') + '</h1>' +
      '<p class="lede">' + (up ? (who === 'teacher' ? 'Your class is ready as soon as you sign up, with a class code. Students type the code and their first name to join. They don’t need an email address.'
          : who === 'parent' ? 'Add your child’s name, then start practicing together on this device. Your child doesn’t need an email address.'
          : 'Add your students, assign practice and follow their progress from any device. Students sign in with an access code and PIN you give them. They don’t need an email address.')
        : 'Log in to see your students and classes, on any device.') + '</p>' +
      (function () {
        var wp = wantPlan();
        if (!wp || PAY.indexOf(wp) < 0) return '';
        return '<div class="paynext"><p class="eyebrow">Your plan</p><p><strong>' + PLAN_INFO[wp].name + '</strong></p><p>' + payTerms(wp) + '</p>' +
          '<p class="hint">After you ' + (up ? 'create your account' : 'log in') + ', you’ll check these details once more, then add a card on Stripe’s secure page.' +
          (trialFor(wp) && !up ? ' The free trial is for accounts that haven’t had one before.' : '') + '</p></div>';
      })() +
      '<form id="' + (up ? 'signupForm' : 'loginForm') + '" class="signin-form acct-form" novalidate>' +
        (up ? '<label class="field"><span>Your name</span><input name="name" maxlength="60" required autocomplete="name"></label>' +
          '<fieldset class="field"><legend>I’m a</legend><div class="optchips">' + ['parent', 'teacher'].map(function (k) {
            return '<label class="optchip"><input type="radio" name="role" value="' + k + '"' + ((who || 'parent') === k ? ' checked' : '') + '><span>' + (k === 'parent' ? 'Parent' : 'Teacher') + '</span></label>';
          }).join('') + '</div></fieldset>' : '') +
        '<label class="field"><span>Email</span><input name="email" type="email" maxlength="200" required autocomplete="email" spellcheck="false" autocapitalize="off"></label>' +
        '<label class="field"><span>Password</span><input name="password" type="password" maxlength="200" required autocomplete="' + (up ? 'new-password' : 'current-password') + '"></label>' +
        (up ? '<p class="hint">At least 8 characters.</p>' : '') +
        '<p id="acctMsg" class="voice-status" role="alert"></p>' +
        '<button class="btn primary big block" type="submit">' + (up ? 'Create account ' : 'Log in ') + ICON.arrow + '</button></form>' +
      '<p class="hint">' + (up ? 'Already have an account? <a href="#/login">Log in</a>' : 'New to ChoiceLabs? <a href="#/signup' + (who ? '/' + who : '') + '">Create an account</a>') + '</p>' +
      (up ? '' : '<p class="hint">Forgot your password?' + help + '</p>') +
      '<div class="demo-box"><h2>Just looking?</h2><p>Try the demo: sample students, a sample class and every scenario. No account needed. It’s saved only in this browser.</p>' +
        (MODE === 'demo' ? '<a class="btn ghost" href="#/">Back to the demo</a>' : '<a class="btn ghost" href="#/demo">Try the demo</a>') + '</div>' +
    '</section></div>';
  }

  /* ───────── TEACHER ───────── */
  function gStats(g) {
    var sts = groupStudents(g), ids = g.assigned.filter(D.scenario), total = sts.length * ids.length, done = 0, notStarted = 0;
    sts.forEach(function (st) {
      var d = ids.filter(function (id) { return isDone(st.id, id); }).length;
      done += d; if (ids.length && !d && !ids.some(function (id) { return isStarted(st.id, id); })) notStarted++;
    });
    return { students: sts, ids: ids, total: total, done: done, pct: total ? Math.round(done / total * 100) : 0, notStarted: notStarted };
  }
  function viewTeacher() {
    var t = state.teacher, roles = ['Teacher', 'Counselor', 'Dean', 'Assistant principal'], kinds = ['Class', 'Small group', 'ISS / detention group'];
    return '<div class="page">' +
      '<div class="ptop">' + backBtn('#/') + '<a class="btn small ghost" href="#/library">Browse the full library</a></div>' +
      (planLock() ? planPanel('add students, assign Labs and see their progress') : '') +
      '<section class="phead"><p class="eyebrow">' + esc(t.role) + ' view · ' + esc(t.name) + '</p><h1>Your classes and groups</h1><p class="lede">Assign practice to a whole class, a small group, or one student. Then see how they’re choosing and where a conversation would help.</p></section>' +
      (state.groups.length ? '<div class="kids">' + state.groups.map(function (g) {
        var k = gStats(g);
        return '<article class="kid gcard"><div class="kid-main"><p class="eyebrow">' + esc(g.kind) + '</p><h2><a href="#/teacher/g/' + g.id + '">' + esc(g.name) + '</a></h2>' +
          '<div class="stack">' + k.students.slice(0, 6).map(function (s) { return avatar(s, 'md'); }).join('') + '<span>' + plural(k.students.length, 'student') + '</span></div>' +
          '<div class="meter" role="img" aria-label="' + k.done + ' of ' + k.total + ' assigned practices done"><i style="width:' + k.pct + '%"></i></div>' +
          '<p class="kid-stats">' + (k.ids.length ? '<strong>' + k.done + '</strong> of ' + k.total + ' assigned practices done' : 'Nothing assigned yet') + '</p>' +
          '<p class="kid-code">Class code <strong>' + (classCode(g) || '…') + '</strong> · <a href="#/teacher/board/' + g.id + '">Show on board</a></p></div>' +
          '<div class="kid-acts">' + (planLock() ? '' : '<a class="btn small primary" data-act="assign-for" href="#/teacher/g/' + g.id + '" aria-label="Assign practice to everyone in ' + esc(g.name) + '">' + ICON.plus + ' Assign practice</a>') +
            '<a class="btn small ghost" href="#/teacher/g/' + g.id + '" aria-label="Open ' + esc(g.name) + '">Open ' + ICON.arrow + '</a></div></article>';
      }).join('') + '</div>' : '<p class="empty">No classes or groups yet. Add one below to get started.</p>') +
      '<div class="pcols">' +
        '<form class="panel add" id="addGroupForm"><h2>Add a class or group</h2><p class="hint">Then add students and assign practice to all of them at once.</p>' +
          '<label class="field"><span>Name</span><input name="name" maxlength="40" required autocomplete="off" placeholder="e.g. Grade 6 · Period 2"></label>' +
          '<label class="field"><span>Type</span><select name="kind">' + kinds.map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label>' +
          '<div class="actions"><button class="btn primary" type="submit">Add</button></div></form>' +
        '<form class="panel add" id="teacherForm"><h2>How students see you</h2><p class="hint">Practice you assign shows up for students as “From ' + esc(t.name) + '.”</p>' +
          '<label class="field"><span>Your name</span><input name="name" maxlength="30" required autocomplete="off" value="' + esc(t.name) + '"></label>' +
          '<label class="field"><span>Your role</span><select name="role">' + roles.map(function (r) { return '<option' + (r === t.role ? ' selected' : '') + '>' + r + '</option>'; }).join('') + '</select></label>' +
          '<div class="actions"><button class="btn ghost" type="submit">Save</button><span id="teacherSaved" class="hint" role="status" aria-live="polite"></span></div></form>' +
      '</div>' +
    '</div>';
  }
  function insight(s, sts) {
    var doneSts = sts.filter(function (st) { return isDone(st.id, s.id); }), n = doneSts.length, retried = 0, counts = {};
    s.choices.forEach(function (c) { counts[c.id] = 0; });
    var timed = [];
    doneSts.forEach(function (st) { var q = rec(st.id, s.id), t = q.tries; if (counts[t[0].c] != null) counts[t[0].c]++; if (t.length > 1) retried++; if (q.took) timed.push(q.took); });
    var avg = timed.length ? timed.reduce(function (a, b) { return a + b; }, 0) / timed.length : 0;
    return '<article class="insight"><header>' + art(s.id, 'art-thumb') +
      '<div class="row-main">' + chip(s.topic) + '<h3>' + esc(s.title) + '</h3><p class="place">' + n + ' of ' + sts.length + ' done' + (retried ? ' · ' + retried + ' went back to try a different choice' : '') +
        (avg ? ' · ' + (timed.length > 1 ? 'average time ' : 'time ') + fmtDur(avg) : '') + '</p></div>' +
      (canPreview(s.id) ? '<a class="btn small ghost" href="#/preview/' + s.id + '">Preview</a>' : '') + '</header>' +
      (n ? '<ul class="cbars">' + s.choices.map(function (c) {
        var k = counts[c.id];
        return '<li><div class="cbar-top"><span>' + esc(c.label) + '</span>' + tone(c.kind) + '</div><div class="cbar"><i class="tone-' + c.kind + '" style="width:' + (k / n * 100) + '%"></i></div><span class="cbar-n">' + plural(k, 'student') + '</span></li>';
      }).join('') + '</ul><p class="talk"><strong>Discuss as a class:</strong> ' + esc(s.talk) + '</p>' : '<p class="empty">No one has finished this one yet.</p>') +
    '</article>';
  }
  /* ───────── class codes: students join with a code and their first name ───────── */
  function classCode(g) {
    if (MODE === 'adult') {
      if (classCodes[g.id]) return classCodes[g.id];
      if (!classCodes['?' + g.id]) {
        var cid = g.id;
        classCodes['?' + cid] = 1;
        var ask = function (n) {
          if (n > 80) { delete classCodes['?' + cid]; return; }
          /* a new class is asked for once it has reached the server */
          if (sync.timer || sync.busy) { setTimeout(function () { ask(n + 1); }, 300); return; }
          api('POST', '/api/classes/' + encodeURIComponent(cid) + '/code', {}).then(function (j) {
            if (j.status === 200 && j.code) { classCodes[cid] = j.code; delete classCodes['?' + cid]; codeReady(); return; }
            if (j.status === 404 && !group(cid)) { delete classCodes['?' + cid]; return; }
            setTimeout(function () { ask(n + 4); }, 1200);
          }, function () { setTimeout(function () { ask(n + 8); }, 3000); });
        };
        flush();
        ask(0);
      }
      return '';
    }
    /* the demo on the server: the server keeps a copy of the class, so its code works on students' own devices */
    if (MODE === 'demo' && HAS_DB) {
      if (joinedDemo()) return joinedDemo().code; /* a student's device: the class they joined */
      if (g.join && g.joinToken) return g.join;
      if (!classCodes['?' + g.id]) {
        var gid = g.id;
        classCodes['?' + gid] = 1;
        api('POST', '/api/demo/classes', Object.assign({ want: g.join || '' }, demoSet(g))).then(function (j) {
          var gg = group(gid);
          if (j.status === 200 && j.code && gg) { gg.join = j.code; gg.joinToken = j.token; delete classCodes['?' + gid]; save(); codeReady(); return; }
          setTimeout(function () { delete classCodes['?' + gid]; }, 5000);
        }, function () { setTimeout(function () { delete classCodes['?' + gid]; }, 5000); });
      }
      return '';
    }
    if (!g.join) { g.join = newClassCode(state); save(); }
    return g.join;
  }
  function demoSet(g) { return { name: g.name, level: classLevelOf(g), assigned: g.assigned, optional: g.optional }; }
  /* a code just arrived: draw it, without redrawing a box someone is typing in */
  function codeReady() {
    var ae = document.activeElement, r = route();
    var p = document.getElementById('joinPanel'), g = r.name === 'teacher' && r.a === 'g' && group(r.b);
    if (p && g && !(ae && p.contains(ae))) { p.outerHTML = codePanel(g); return; }
    var fp = document.getElementById('famPanel'), st = student(r.name === 'parent' ? r.a : r.b);
    if (fp && st && !(ae && fp.contains(ae))) { fp.outerHTML = studentAccessCard(st, esc(first(st.name))); return; }
    softRender();
  }

  /* ───────── a child's own code, in the demo on the server ─────────
     Like a demo class with one child: the child types the code and their first name on their own
     device, and what they practice there shows up on this device. */
  function famSet(st) {
    var list = state.assigned[st.id] || [];
    return { name: st.name, level: levelOf(st), family: true,
      assigned: list.filter(function (a) { return !a.opt; }).map(function (a) { return a.id; }),
      optional: list.filter(function (a) { return a.opt; }).map(function (a) { return a.id; }) };
  }
  function famCode(st) {
    if (MODE !== 'demo' || !HAS_DB) return '';
    if (st.fam && st.famToken) return st.fam;
    var k = '?f' + st.id, sid = st.id;
    if (!classCodes[k]) {
      classCodes[k] = 1;
      api('POST', '/api/demo/classes', Object.assign({ want: st.fam || '' }, famSet(st))).then(function (j) {
        var ss = student(sid);
        if (ss !== st) {
          delete classCodes[k];
          if(!ss && j.code && j.token)api('POST','/api/demo/classes/'+encodeURIComponent(j.code)+'/remove-family',{token:j.token}).catch(()=>{});
          return;
        }
        if (j.status === 200 && j.code && ss) { ss.fam = j.code; ss.famToken = j.token; delete classCodes[k]; save(); codeReady(); return; }
        classCodes[k]='failed'; codeReady();
      }, function () { classCodes[k]='failed'; codeReady(); });
    }
    return '';
  }
  /* what a child practiced on their own device: theirs wins when it has more tries, or the same tries and is newer */
  function mergeFam(st, list) {
    var mine = state.progress[st.id] || (state.progress[st.id] = {}), changed = false;
    list.forEach(function (x) {
      var p = x.progress || {};
      if(p._runner && JSON.stringify(p._runner)!==JSON.stringify(mine._runner)){mine._runner=p._runner;changed=true;}
      Object.keys(p).forEach(function (id) {
        var a = mine[id], b = p[id];
        if (!b || !(b.tries || []).length) return;
        var na = a ? (a.tries || []).length : 0, nb = b.tries.length, last = function (x) { return String(((x.tries || [])[(x.tries || []).length - 1] || {}).at || ''); };
        if (!a || nb > na || (nb === na && last(b) >= last(a) && JSON.stringify(a) !== JSON.stringify(b))) { mine[id] = b; changed = true; }
      });
    });
    return changed;
  }
  function famPoll() {
    pollTimer = setTimeout(function () {
      var kids = state.students.filter(function (x) { return x.fam && x.famToken; });
      if (!kids.length || document.visibilityState === 'hidden') { pollClass(route()); return; }
      var left = kids.length, changed = false;
      kids.forEach(function (st) {
        api('POST', '/api/demo/classes/' + encodeURIComponent(st.fam) + '/sync', Object.assign({ token: st.famToken }, famSet(st))).then(function (j) {
          if (j.status === 404) { st.famToken = ''; changed = true; }
          else if (j.status === 200 && mergeFam(st, j.students || [])) changed = true;
          end();
        }, end);
      });
      function end() { if (--left) return; if (changed) { save(); softRender(); } pollClass(route()); }
    }, 3500);
  }
  /* students who joined a demo class from their own devices: add them to the class, with their practice */
  function mergeDemo(g, list) {
    var changed = false, lvl = classLevelOf(g);
    list.forEach(function (x) {
      var id = 'd' + g.join + x.id, st = student(id), p = x.progress || {};
      if (!st) {
        state.students.push({ id: id, name: x.name, level: lvl, voice: '', look: A.preset(state.students.length + 1), joined: x.joined || new Date().toISOString(), code: newCode(state), pin: newPin(), joinedWithCode: true });
        g.students.push(id);
        g.assigned.forEach(function (a) { addAssign(state, id, a, 'teacher', g.id); });
        g.optional.forEach(function (a) { addAssign(state, id, a, 'teacher', g.id, true); });
        changed = true;
      }
      if (JSON.stringify(state.progress[id] || {}) !== JSON.stringify(p)) { state.progress[id] = p; changed = true; }
    });
    return changed;
  }
  function demoPoll(r) {
    var g = group(r.b);
    if (!HAS_DB || !g || !g.joinToken) return;
    pollTimer = setTimeout(function () {
      var gg = group(g.id);
      if (!gg || !gg.joinToken || document.visibilityState === 'hidden') { pollClass(route()); return; }
      api('POST', '/api/demo/classes/' + encodeURIComponent(gg.join) + '/sync', Object.assign({ token: gg.joinToken }, demoSet(gg))).then(function (j) {
        if (j.status === 404) { gg.joinToken = ''; save(); softRender(); return; } /* the demo class ended: make it again */
        if (j.status === 200 && mergeDemo(gg, j.students || [])) { save(); softRender(); }
        pollClass(route());
      }, function () { pollClass(route()); });
    }, 3000);
  }
  /* draw the page again, unless someone is typing on it or in a practice */
  function softRender() {
    var ae = document.activeElement;
    if (play || (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))) return;
    render(true);
  }
  function siteHost() { return location.host || 'ChoiceLabs'; }
  function joinLink(c) { return location.href.split('#')[0].split('?')[0] + '#/join/' + c; }
  function codeBoxes(c, cls) { return '<p class="join-code' + (cls || '') + '" aria-label="Class code ' + c.split('').join(' ') + '">' + c.split('').map(function (ch) { return '<b>' + ch + '</b>'; }).join('') + '</p>'; }
  /* the grade level students who join a class start at: the class's own setting, else what most of the class uses */
  function classLevelOf(g) {
    if (g.level && D.levels.some(function (l) { return l.id === g.level; })) return g.level;
    var n = {}, best = 'middle', top = 0;
    groupStudents(g).forEach(function (s) { var l = levelOf(s); n[l] = (n[l] || 0) + 1; if (n[l] > top) { top = n[l]; best = l; } });
    return best;
  }
  function joinedList(g) {
    var sts = groupStudents(g).slice().sort(function (a, b) { return String(b.joined || '').localeCompare(String(a.joined || '')); });
    if (!sts.length) return '<p class="joined-none">No one has joined yet. Names show up here as students join.</p>';
    var fresh = Date.now() - 15 * 60000;
    return '<ul class="joined">' + sts.map(function (s) { return '<li' + (Date.parse(s.joined) > fresh ? ' class="is-new"' : '') + '>' + avatar(s, 'sm') + '<span>' + esc(s.name) + '</span></li>'; }).join('') + '</ul>';
  }
  function codePanel(g) {
    var c = classCode(g), n = g.students.length, cls = g.kind === 'Class' ? 'class' : 'group';
    return '<section class="panel joinpanel" id="joinPanel"><div class="join-main">' +
        '<p class="eyebrow">Students join with a code</p>' +
        '<h2>' + (n ? 'Class code' : 'Get your students in') + '</h2>' +
        (c ? codeBoxes(c) : '<p class="join-code is-wait">Making your class code…</p>') +
        '<ol class="join-steps"><li>Students go to <strong>' + esc(siteHost()) + '</strong></li><li>They tap <strong>I have a code</strong></li><li>They type <strong>' + (c || 'the code') + '</strong> and their first name. No email, no password.</li></ol>' +
        '<div class="actions"><a class="btn primary" href="#/teacher/board/' + g.id + '">Show on board</a>' +
          '<a class="btn ghost" href="#/teacher/board/' + g.id + '/print">Print</a>' +
          '<a class="btn ghost" href="#/peek/' + g.id + '" target="_blank" rel="noopener">See what students see</a></div>' +
        '<label class="field join-level"><span>Students who join start at</span><select id="classLevel" data-g="' + g.id + '">' + levelOptions(classLevelOf(g)) + '</select></label>' +
      '</div>' +
      (c ? '<div class="join-qr">' + CRQR.svg(joinLink(c), { label: 'QR code to join ' + g.name }) + '<p>Or scan to join</p></div>' : '') +
      '<div class="join-who"><h3>' + (n ? plural(n, 'student') + ' in this ' + cls : 'Who has joined') + '</h3>' + joinedList(g) + '</div>' +
    '</section>';
  }
  /* the class code, large enough to read from the back of the room, and the names as students join */
  function viewBoard(gid) {
    var g = group(gid);
    if (!g) { go('#/teacher'); return null; }
    var c = classCode(g), t = state.teacher && state.teacher.name;
    return '<div class="page board">' +
      '<div class="ptop no-print">' + backBtn('#/teacher/g/' + g.id, 'Back to ' + esc(g.name)) + '<button type="button" class="btn small ghost" data-act="print">Print</button></div>' +
      '<section class="board-card"><p class="board-kicker">Join ' + esc(g.name) + (t ? ' · ' + esc(t) : '') + '</p>' +
        '<div class="board-grid"><div class="board-main">' +
          '<ol class="board-steps"><li>Go to <strong>' + esc(siteHost()) + '</strong></li><li>Tap <strong>I have a code</strong></li><li>Type this code and your first name</li></ol>' +
          (c ? codeBoxes(c, ' huge') : '<p class="join-code is-wait">Making your class code…</p>') +
        '</div>' +
        (c ? '<div class="board-qr">' + CRQR.svg(joinLink(c), { label: 'QR code to join ' + g.name }) + '<p>Or scan with a tablet or phone camera</p></div>' : '') +
      '</div></section>' +
      '<section class="board-joined no-print"><h2>' + plural(g.students.length, 'student') + ' joined</h2>' + joinedList(g) + '</section>' +
    '</div>';
  }
  /* while a class page or its board is open, students who join show up within a few seconds */
  // Student responses omit the adult workspace version. Compare the fields students see.
  function sameAssignments(j) {
    if (MODE!=='student') return j.version===sync.version;
    return JSON.stringify(j.progress?.[WHO.sid]?._runner)===JSON.stringify(prog(WHO.sid)._runner) && j.doc?.students?.[0]?.runLimit===activeStudent()?.runLimit &&
      JSON.stringify(j.doc?.assigned?.[WHO.sid] || [])===JSON.stringify(assignedTo(WHO.sid));
  }
  function pollClass(r) {
    clearTimeout(pollTimer); pollTimer = 0;
    if (!PEEK && MODE === 'demo' && HAS_DB && !joinedDemo() && (r.name === 'parent' || (r.name === 'teacher' && r.a === 's'))) { famPoll(); return; }
    const studentDashboard=MODE==='student' && r.name==='student' && (!r.a || r.a==='runner');
    if (!studentDashboard && (PEEK || r.name !== 'teacher' || (r.a !== 'g' && r.a !== 'board'))) return;
    if (MODE === 'demo') { demoPoll(r); return; }
    if (!studentDashboard && MODE !== 'adult') return;
    pollTimer = setTimeout(function () {
      if (document.visibilityState === 'hidden' || sync.busy || sync.timer || document.querySelector('.runner')) { pollClass(route()); return; }
      api('GET', '/api/state').then(function (j) {
        var now = route(), ae = document.activeElement;
        if (studentDashboard && (now.name!=='student' || now.a!==r.a || document.querySelector('.runner'))) { pollClass(now); return; }
        if (j.status !== 200 || document.querySelector('.runner') || sync.busy || sync.timer || sameAssignments(j) || (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))) { pollClass(now); return; }
        state = fromServer(j);
        if(studentDashboard) sync.me=JSON.stringify(meOf());
        render(true);
      }, function () { pollClass(route()); });
    }, 4000);
  }
  /* "See what students see" opens this page in a new tab: a student in that class, with what the class
     has assigned. Nothing in that tab is saved. */
  function startPeek() {
    var gid = '';
    try { gid = sessionStorage.getItem('choiceLab.peek') || ''; } catch (e) { /* no storage */ }
    var g = gid && state && MODE !== 'student' && MODE !== 'guest' ? group(gid) : null;
    if (!g) return;
    PEEK = g;
    state.students.push({ id: 'peek', name: 'Student', level: classLevelOf(g), look: A.preset(3), joined: new Date().toISOString() });
    state.assigned.peek = g.assigned.map(function (id) { return { id: id, by: 'teacher', g: g.id }; })
      .concat(g.optional.map(function (id) { return { id: id, by: 'teacher', g: g.id, opt: true }; }));
    state.progress.peek = {};
    state.active = 'peek';
  }
  function viewTeacherGroup(gid) {
    var g = group(gid);
    if (!g) { go('#/teacher'); return null; }
    var k = gStats(g), sts = k.students;
    var others = state.students.filter(function (s) { return g.students.indexOf(s.id) < 0; });
    var roster = sts.map(function (st) {
      var d = k.ids.filter(function (id) { return isDone(st.id, id); }).length, stN = k.ids.filter(function (id) { return isStarted(st.id, id); }).length;
      return '<li class="rrow">' + avatar(st) +
        '<a class="rrow-main" href="#/teacher/s/' + st.id + '"><strong>' + esc(st.name) + '</strong><span>' + gradeText(st) + ' · ' + lastPracticed(st.id) + '</span></a>' +
        '<span class="rrow-prog">' + (k.ids.length ? '<span class="meter"><i style="width:' + (d / k.ids.length * 100) + '%"></i></span><span>' + d + ' of ' + k.ids.length + ' assigned done' + (stN ? ' · ' + stN + ' started' : d ? '' : ' · not started') + '</span>' : '<span>' + plural(doneList(st.id).length, 'practice') + ' done</span>') + '</span>' +
        '<span class="rrow-actions"><a class="btn small ghost" href="#/teacher/s/' + st.id + '">View progress</a>' +
        '<button type="button" class="btn small quiet" data-act="roster-remove" data-g="' + g.id + '" data-sid="' + st.id + '" aria-label="Remove ' + esc(st.name) + ' from ' + esc(g.name) + '">Remove</button></span></li>';
    }).join('');
    var toWho = assignWho[g.id], one = toWho && g.students.indexOf(toWho) >= 0 ? student(toWho) : null;
    var whoPick = sts.length ? '<label class="field who-pick"><span>Assign to</span><select id="assignWho" data-g="' + g.id + '">' +
      '<option value="all">Everyone in ' + esc(g.name) + ' (' + plural(sts.length, 'student') + ')</option>' +
      sts.map(function (st) { return '<option value="' + st.id + '"' + (one && one.id === st.id ? ' selected' : '') + '>Only ' + esc(st.name) + '</option>'; }).join('') + '</select></label>' : '';
    var assign = whoPick + levelPick(one ? [one] : sts, one ? esc(first(one.name)) : 'everyone in ' + esc(g.name)) + assignList(one ? studentRowBtns(one.id, 'teacher') : function (s) {
      return pairBtns('gassign', ' data-g="' + g.id + '" data-id="' + s.id + '"', g.assigned.indexOf(s.id) >= 0 ? 'assigned' : g.optional.indexOf(s.id) >= 0 ? 'optional' : '');
    });
    var cls = g.kind === 'Class' ? 'class' : 'group', optIds = g.optional.filter(D.scenario);
    var arow = function (id, opt) {
      var sc = D.scenario(id), dn = 0, sn = 0;
      sts.forEach(function (st) { if (isDone(st.id, id)) dn++; else if (isStarted(st.id, id)) sn++; });
      return '<li>' + art(id, 'art-tiny') + '<span class="arow-main"><strong>' + esc(sc.title) + '</strong><span>' + esc(D.topic(sc.topic).name) + (canPreview(id) ? ' · <a href="#/preview/' + id + '">Preview</a>' : '') + '</span></span>' +
        '<span class="wl-tags"><span class="status ' + (opt ? 'todo' : 'assigned') + '">' + (opt ? 'Optional for everyone' : ICON.check + ' Assigned to everyone') + '</span>' +
          (sts.length ? '<span class="tally"><b>' + dn + '</b> done · <b>' + sn + '</b> started · <b>' + (sts.length - dn - sn) + '</b> not started</span>' : '') + '</span>' +
        '<button type="button" class="btn small quiet" data-act="gremove" data-g="' + g.id + '" data-id="' + id + '"' + (opt ? ' data-opt="1"' : '') + ' aria-label="Remove ' + esc(sc.title) + ' from ' + esc(g.name) + '">Remove</button></li>';
    };
    var assignedRows = k.ids.map(function (id) { return arow(id, false); }).concat(optIds.map(function (id) { return arow(id, true); })).join('');
    var L = planLock();
    return '<div class="page">' +
      '<div class="ptop">' + backBtn('#/teacher') + '</div>' +
      '<section class="profile"><div class="profile-main"><p class="eyebrow">' + esc(g.kind) + '</p><h1>' + esc(g.name) + '</h1>' +
        '<p class="profile-meta">' + plural(sts.length, 'student') + ' · ' + plural(k.ids.length, 'practice') + ' assigned to everyone' + (optIds.length ? ' · ' + optIds.length + ' optional' : '') + '</p>' +
        (L ? '' : '<div class="profile-actions"><button type="button" class="btn primary" data-act="jump-assign">' + ICON.plus + ' Assign practice to everyone</button></div>') + '</div>' +
        '<div class="stack big">' + sts.slice(0, 7).map(function (s) { return avatar(s, 'lg'); }).join('') + '</div></section>' +
      codePanel(g) +
      (L ? planPanel('add students to ' + esc(g.name) + ', assign Labs and see how the ' + cls + ' is choosing') : '<section class="stats three">' +
        '<div class="stat lead"><strong>' + k.done + '<small>/' + k.total + '</small></strong><span>Assigned practices completed</span><span class="donut" style="--p:' + k.pct + '" aria-hidden="true"></span></div>' +
        '<div class="stat"><strong>' + k.ids.length + '</strong><span>Scenarios assigned to this ' + cls + '</span></div>' +
        '<div class="stat"><strong>' + k.notStarted + '</strong><span>' + (k.notStarted === 1 ? 'Student hasn’t' : 'Students haven’t') + ' started the assigned practice</span></div>' +
      '</section>' +
      '<section class="panel"><div class="block-head"><h2>Assigned and waiting</h2><p>' + (assignedRows ? 'Assigned to everyone in ' + esc(g.name) + '. Each row shows how far the ' + cls + ' has got.' : 'Nothing is assigned to this ' + cls + ' yet.') + '</p></div>' +
        (assignedRows ? '<ul class="waitlist">' + assignedRows + '</ul>' : '<p class="empty">Use “Assign practice to everyone” to pick the first scenario.</p>') + '</section>' +
      fold('assign', one ? 'Assign practice to ' + esc(first(one.name)) : 'Assign practice to everyone',
        '<strong>Assign</strong> puts a practice in “Up next” for ' + (one ? esc(first(one.name)) + ' only' : 'each student in ' + esc(g.name)) + '. <strong>Optional</strong> makes it available without requiring it. Tap again to remove.', assign, !assignedRows)) +
      '<section class="panel"><div class="block-head"><h2>Students</h2><p>Open a student to see their own profile, choices, and reflections.</p></div>' +
        (sts.length ? '<ul class="roster">' + roster + '</ul>' : '<p class="empty">No students yet. Add one below.</p>') +
        (L ? lockedAdd('roster-add', 'h3') : '<form class="roster-add" id="rosterForm" data-g="' + g.id + '"><h3>Add a student</h3><div class="add-row">' +
          '<label class="field"><span>Existing profile</span><select name="existing"><option value="">Choose a student…</option>' + others.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + ' · ' + D.level(levelOf(s)).grades + '</option>'; }).join('') + '</select></label>' +
          '<label class="field"><span>Or a new student’s name</span><input name="name" maxlength="40" autocomplete="off" placeholder="e.g. Sam Rivera"></label>' +
          '<label class="field"><span>New student’s grade level</span><select name="level">' + levelOptions(sts.length ? levelOf(sts[0]) : 'middle') + '</select></label>' +
          '<button class="btn primary" type="submit">Add student</button></div></form>') + '</section>' +
      (L ? '' : '<section class="panel"><div class="block-head"><h2>How the ' + cls + ' is choosing</h2><p>' + (k.ids.length ? 'Bars count each student’s <em>first</em> pick. Open a student to see who chose what.' : 'Assign a scenario and results will show up here.') + '</p></div>' +
        (k.ids.length ? '<div class="insights">' + k.ids.map(function (id) { return insight(D.scenario(id), sts); }).join('') + '</div>' : '<p class="empty">Nothing is assigned to this ' + cls + ' yet.</p>') + '</section>') +
      (MODE === 'adult' && WHO && WHO.sample ? '<p class="page-end sample-tools"><button type="button" class="btn small ghost" data-act="sample-fill" data-g="' + g.id + '">Fill with 30 sample students</button>' +
        (state.students.some(function (s) { return s.sample; }) ? ' <button type="button" class="btn small quiet" data-act="sample-clear">Remove sample students</button>' : '') + '</p>' : '') +
      '<p class="page-end"><button type="button" class="linklike danger" data-act="gdelete" data-g="' + g.id + '">Delete ' + esc(g.name) + '</button></p>' +
    '</div>';
  }
  function viewTeacherStudent(sid) {
    var st = student(sid), mine = state.groups.filter(function (g) { return g.students.indexOf(sid) >= 0; });
    if (!st || !mine.length) { go('#/teacher'); return null; }
    var m = lastPage.match(/^#\/teacher\/g\/(\w+)/), from = (m && mine.filter(function (g) { return g.id === m[1]; })[0]) || mine[0];
    return studentReport(st, {
      role: 'teacher',
      top: backBtn('#/teacher/g/' + from.id) +
        '<span class="row-tags">' + mine.map(function (g) { return '<span class="status assigned">' + esc(g.name) + '</span>'; }).join('') + '</span>'
    });
  }

  /* ───────── PRICING ───────── */
  function viewPricing(sub, arg) {
    if (sub === 'thanks') {
      if (MODE !== 'adult') { location.replace('#/pricing'); return null; }
      setTimeout(function () { confirmCheckout(String(arg || '')); }, 0);
      return '<div class="page narrow"><section class="panel center"><h1>Finishing up…</h1><p class="lede">Checking your sign-up with Stripe.</p></section></div>';
    }
    var mail = String(CFG.contactEmail || '').trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail);
    var contact = function (subject, label, cls) { return '<a class="' + cls + '" href="mailto:' + esc(mail) + '?subject=' + encodeURIComponent(subject) + '">' + label + '</a>'; };
    var tick = function (t) { return '<li>' + ICON.check + '<span>' + t + '</span></li>'; };
    var note = lockNote; lockNote = false;
    var bn = billNote; billNote = '';
    var b = billingOf(), has = !!b.paid, cur = has ? b.plan : '';
    var anyPay = PAY.length > 0 && (visitor() || MODE === 'adult');
    var btn = function (plan, label, cls) { return '<button type="button" class="btn ' + cls + '" data-act="subscribe" data-plan="' + plan + '">' + label + '</button>'; };
    var soon = '<p class="hint plan-soon">Sign-up opens when ChoiceLabs launches.</p>';
    var manage = b.manage ? '<button type="button" class="btn ghost" data-act="billing-portal">Manage billing</button>' : '';
    var switchNote = manage ? '<p class="hint plan-soon">To change plans, use Manage billing above.</p>' : '';
    /* the plan this account has now */
    var mine = '';
    if (MODE === 'adult' && (has || b.manage || b.byHand)) {
      var i = PLAN_INFO[b.plan], when = b.renews ? longDate(b.renews) : '', msg;
      if (b.byHand && !i) msg = 'Your account has full membership.';
      else if (!i) msg = 'You don’t have a plan right now.';
      else if (b.status === 'trialing') msg = b.ending ? 'Your free trial of the ' + i.name + ' ends on <strong>' + when + '</strong>. It won’t renew, so you won’t be charged.'
        : 'You’re on a free trial of the ' + i.name + '. Your card will be charged <strong>' + i.price + ' on ' + when + '</strong>, then every ' + i.per + '. Cancel before then and you pay nothing.';
      else if (b.status === 'active') msg = b.ending ? 'You’re on the ' + i.name + ' until <strong>' + when + '</strong>. It won’t renew, so you won’t be charged again.'
        : 'You’re on the ' + i.name + '. It renews on <strong>' + when + '</strong> for ' + i.price + '.';
      else if (b.status === 'past_due') msg = 'Your last payment for the ' + i.name + ' didn’t go through. Stripe will try again. Update your card in Manage billing to keep your plan.';
      else if (b.status === 'incomplete') msg = 'Your sign-up for the ' + i.name + ' wasn’t finished, so no plan is active yet.';
      else msg = 'Your ' + i.name + ' isn’t active. Manage billing shows why.';
      mine = '<section class="panel yourplan"><div><p class="eyebrow">Your plan</p><p>' + msg + '</p>' + (b.limit ? '<p class="hint">Covers up to ' + b.limit + ' students.</p>' : '') + '</div>' + manage + '</section>';
    }
    /* came back from signing up with a plan already chosen */
    var next = '';
    if (sub === 'go' && MODE === 'adult' && !has && payOpen(arg)) {
      next = '<section class="panel paynext big"><p class="eyebrow">One more step</p><h2>' + PLAN_INFO[arg].name + '</h2><p>' + payTerms(arg) + '</p>' +
        btn(arg, trialFor(arg) ? 'Continue to start your free trial' : 'Continue to payment', 'primary big') +
        '<p class="hint">You’ll add a card on Stripe’s secure page. ChoiceLabs never sees your card number.</p></section>';
    }
    var banner = bn === 'thanks' ? '<p class="banner">' + ICON.check + ' You’re all set. Thank you for joining ChoiceLabs!</p>'
      : bn === 'pending' ? '<p class="banner note">Stripe is still finishing your sign-up. Refresh this page in a minute to see your plan.</p>'
      : bn.indexOf('error:') === 0 ? '<p class="banner note">' + esc(bn.slice(6)) + '</p>' : '';
    /* Family Plan: a free trial, then monthly or yearly */
    var fam = ['family-monthly', 'family-yearly'].filter(payOpen), famEnd;
    if (cur === 'family-monthly' || cur === 'family-yearly') famEnd = '<p class="plan-mine">' + ICON.check + ' Your plan</p>';
    else if (has) famEnd = switchNote;
    else if (fam.length) famEnd = '<div class="payopts">' + fam.map(function (pl) {
      var t = trialFor(pl);
      return '<div class="payopt"><p class="payopt-head">' + (PLAN_INFO[pl].per === 'month' ? 'Monthly' : 'Yearly') + '</p><p class="payopt-terms">' + payTerms(pl) + '</p>' +
        btn(pl, t ? 'Start ' + t + '-day free trial' : 'Subscribe', 'primary block') + '</div>';
    }).join('') + '</div>';
    else famEnd = ok ? contact('ChoiceLabs Family Plan', 'Contact us to get started', 'btn primary block') : soon;
    /* School Plan: by enquiry, while school pricing is being worked out */
    var schEnd = cur === 'school-25' || cur === 'school-50' ? '<p class="plan-mine">' + ICON.check + ' Your plan</p>'
      : HAS_DB ? '<a class="btn primary block" href="#/enquire">Enquire about the School Plan ' + ICON.arrow + '</a>'
      : ok ? contact('ChoiceLabs School Plan', 'Enquire about the School Plan', 'btn primary block') : soon;
    return '<div class="page">' +
      '<div class="ptop">' + backBtn('#/') + '</div>' +
      '<section class="phead"><p class="eyebrow">ChoiceLabs</p><h1>Pricing</h1><p class="lede">One plan for families and one for schools.</p></section>' +
      banner +
      (note ? '<p class="banner">' + ICON.lock + ' Opening the scenarios in the library needs a plan. ' + (has ? '' : trialFor('family-monthly') ? 'Start your ' + trialFor('family-monthly') + '-day free trial below. ' : 'Choose a plan below. ') + 'Two free previews are on the <a href="#/">home page</a>.</p>' : '') +
      '<p id="payMsg" class="voice-status" role="alert"></p>' +
      next + mine +
      '<div class="plans">' +
        '<article class="plan"><p class="eyebrow">For families</p><h2>Family Plan</h2>' +
          '<p class="price"><span class="amt"><strong>$4.99</strong>/month</span><em>or</em><span class="amt"><strong>$49.99</strong>/year</span></p>' +
          (fam.length && trialFor('family-monthly') && !has ? '<p class="plan-trial">Try it free for ' + trialFor('family-monthly') + ' days: add students, assign Labs and follow their progress.</p>' : '') +
          '<ul class="plan-list">' + tick('7-day free trial') + tick('Access to all ' + D.scenarios.length + ' practice scenarios across ' + D.topics.length + ' topics') +
            tick('Everyday scenarios plus an optional faith-based collection') + tick('Age and grade-level selection') + tick('Child profiles') +
            tick('Outcomes and reflection prompts tied to your child’s choices') + tick('Parent progress tracking') + tick('Your child’s progress over time') +
            tick('New scenarios added regularly') + '</ul>' +
          famEnd + '</article>' +
        '<article class="plan school"><p class="eyebrow">For schools</p><h2>School Plan <span class="plan-tag">Founding Pilot</span></h2>' +
          '<p class="price"><span class="amt"><strong>Enquire</strong></span></p>' +
          '<p class="plan-sub">For classes, small groups and whole schools. Tell us about your school and we’ll get back to you with pricing.</p>' +
          '<ul class="plan-list">' + tick('Teacher view with classes and groups') + tick('Assign to a class, a group or one student') + tick('See how the class is choosing') + tick('Student sign-in with access codes and PINs') + '</ul>' +
          schEnd + '</article>' +
      '</div>' +
      '<p class="hint plan-foot">' + (anyPay ? 'Payments are handled by Stripe. ChoiceLabs never sees your card number. Prices are in US dollars.' + (visitor() ? ' You’ll create a free ChoiceLabs account first.' : '') + ' The School Plan is by enquiry; nothing is charged for it here.'
        : 'ChoiceLabs is still a prototype. Nothing can be bought here yet and no payment is taken.') + '</p>' +
    '</div>';
  }

  /* "Forgot your password?" and the page the emailed link opens */
  var forgotSent = '', resetToken = '';
  function viewForgot() {
    var sent = forgotSent; forgotSent = '';
    return '<div class="page narrow"><section class="panel center signin acct-page">' +
      '<p class="eyebrow">Parents and teachers</p>' +
      (sent ? '<h1>Check your email</h1><p class="lede">If there’s a ChoiceLabs account for <strong>' + esc(sent) + '</strong>, we’ve sent it a link to choose a new password. The link works for 1 hour.</p>' +
          '<p class="hint">Nothing there after a few minutes? Check your spam or junk folder, or <a href="#/forgot">try again</a>.</p><p><a class="btn ghost" href="#/login">Back to Log in</a></p>'
        : '<h1>Forgot your password?</h1>' +
          (MAIL ? '<p class="lede">Type the email you use for ChoiceLabs. We’ll send you a link to choose a new password.</p>' +
            '<form id="forgotForm" class="signin-form acct-form" novalidate>' +
              '<label class="field"><span>Email</span><input name="email" type="email" maxlength="200" required autocomplete="email" spellcheck="false" autocapitalize="off"></label>' +
              '<p id="forgotMsg" class="voice-status" role="alert"></p>' +
              '<button class="btn primary big block" type="submit">Send me a link ' + ICON.arrow + '</button></form>'
            : '<p class="lede">Contact ChoiceLabs and we’ll reset it for you.</p>') +
          '<p class="hint"><a href="#/login">Back to Log in</a></p>') +
    '</section></div>';
  }
  function getResetToken() { try { return sessionStorage.getItem('choiceLab.reset') || resetToken; } catch (e) { return resetToken; } }
  function viewReset() {
    if (!getResetToken()) {
      return '<div class="page narrow"><section class="panel center signin acct-page"><h1>This link has expired</h1>' +
        '<p class="lede">Reset links work once, for 1 hour. Ask for a new one.</p><p><a class="btn primary" href="#/forgot">Send me a new link</a></p></section></div>';
    }
    return '<div class="page narrow"><section class="panel center signin acct-page">' +
      '<p class="eyebrow">Parents and teachers</p><h1>Choose a new password</h1><p class="lede">You’ll be logged in straight after, and signed out on your other devices.</p>' +
      '<form id="resetForm" class="signin-form acct-form" novalidate>' +
        '<label class="field"><span>New password</span><input name="password" type="password" maxlength="200" required autocomplete="new-password"></label>' +
        '<label class="field"><span>Type it again</span><input name="again" type="password" maxlength="200" required autocomplete="new-password"></label>' +
        '<p class="hint">At least 8 characters.</p>' +
        '<p id="resetMsg" class="voice-status" role="alert"></p>' +
        '<button class="btn primary big block" type="submit">Save and log in ' + ICON.arrow + '</button></form>' +
    '</section></div>';
  }
  function sendForgot(f) {
    var email = f.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { formBusy(f, false, 'forgotMsg', 'Please type a valid email address.'); f.elements.email.focus(); return; }
    formBusy(f, true, 'forgotMsg', '');
    api('POST', '/api/password/forgot', { email: email }).then(function (j) {
      if (j.status === 200) { forgotSent = email; render(); return; }
      formBusy(f, false, 'forgotMsg', j.error || 'That didn’t work. Try again.');
    }, function () { formBusy(f, false, 'forgotMsg', 'ChoiceLabs can’t be reached. Check your internet connection.'); });
  }
  function sendReset(f) {
    var pw = f.elements.password.value, again = f.elements.again.value;
    if (pw.length < 8) { formBusy(f, false, 'resetMsg', 'Your password needs at least 8 characters.'); f.elements.password.focus(); return; }
    if (pw !== again) { formBusy(f, false, 'resetMsg', 'The two passwords don’t match. Type them again.'); f.elements.again.value = ''; f.elements.again.focus(); return; }
    formBusy(f, true, 'resetMsg', '');
    api('POST', '/api/password/reset', { token: getResetToken(), password: pw }).then(function (j) {
      if (j.status === 200) {
        try { sessionStorage.removeItem('choiceLab.reset'); localStorage.removeItem(DEMO_KEY); } catch (e) { /* no storage */ }
        resetToken = '';
        leave(j.role === 'teacher' ? '#/teacher' : '#/parent');
        return;
      }
      if (j.status === 400 && /expired|used/.test(j.error || '')) { try { sessionStorage.removeItem('choiceLab.reset'); } catch (e) { /* no storage */ } resetToken = ''; render(); return; }
      formBusy(f, false, 'resetMsg', j.error || 'That didn’t work. Try again.');
    }, function () { formBusy(f, false, 'resetMsg', 'ChoiceLabs can’t be reached. Check your internet connection.'); });
  }

  /* School Plan enquiries: saved on the server for ChoiceLabs to answer */
  var enquirySent = '';
  function viewEnquire() {
    if (!HAS_DB) { location.replace('#/pricing'); return null; }
    var sent = enquirySent; enquirySent = '';
    var me = MODE === 'adult' && WHO ? WHO : {};
    var opt = function (list) { return list.map(function (x) { return '<option>' + x + '</option>'; }).join(''); };
    return '<div class="page narrow"><div class="ptop">' + backBtn('#/pricing') + '</div><section class="panel acct-page enquire">' +
      '<p class="eyebrow">School Plan</p>' +
      (sent ? '<h1>Thank you!</h1><p class="lede">We’ve got your enquiry and will reply to <strong>' + esc(sent) + '</strong>.</p><p><a class="btn ghost" href="#/pricing">Back to Pricing</a></p>'
      : '<h1>Enquire about the School Plan</h1><p class="lede">Tell us a little about your school. We’ll reply by email with pricing and how to get started.</p>' +
        '<form id="enquiryForm" class="signin-form acct-form" novalidate>' +
          '<label class="field"><span>Your name</span><input name="name" maxlength="80" required autocomplete="name" value="' + esc(me.name || '') + '"></label>' +
          '<label class="field"><span>Email</span><input name="email" type="email" maxlength="200" required autocomplete="email" spellcheck="false" autocapitalize="off" value="' + esc(me.email || '') + '"></label>' +
          '<label class="field"><span>School or organization</span><input name="school" maxlength="120" required autocomplete="organization"></label>' +
          '<label class="field"><span>Your role</span><select name="role">' + opt(['Teacher', 'Counselor', 'Principal or administrator', 'District staff', 'Other']) + '</select></label>' +
          '<label class="field"><span>About how many students?</span><select name="students">' + opt(['Fewer than 25', '25 to 50', '51 to 100', '101 to 500', 'More than 500']) + '</select></label>' +
          '<label class="field"><span>Anything else? <em>(optional)</em></span><textarea name="message" maxlength="2000" rows="4"></textarea></label>' +
          '<label class="hp" aria-hidden="true">Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label>' +
          '<p id="enqMsg" class="voice-status" role="alert"></p>' +
          '<button class="btn primary big block" type="submit">Send enquiry ' + ICON.arrow + '</button>' +
          '<p class="hint">We use these details only to reply to you.</p>' +
        '</form>') +
    '</section></div>';
  }
  function sendEnquiry(f) {
    var el = f.elements, body = {};
    ['name', 'email', 'school', 'role', 'students', 'message', 'website'].forEach(function (k) { body[k] = el[k].value.trim(); });
    if (!body.name) { el.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) { formBusy(f, false, 'enqMsg', 'Please type a valid email address.'); el.email.focus(); return; }
    if (!body.school) { el.school.focus(); return; }
    formBusy(f, true, 'enqMsg', '');
    api('POST', '/api/enquiries', body).then(function (j) {
      if (j.status === 200) { enquirySent = body.email; render(); return; }
      formBusy(f, false, 'enqMsg', j.error || 'That didn’t send. Try again.');
    }, function () { formBusy(f, false, 'enqMsg', 'ChoiceLabs can’t be reached. Check your internet connection.'); });
  }

  /* ───────── light and dark view ───────── */
  function paintTheme() {
    var light = document.documentElement.getAttribute('data-theme') === 'light', b = document.getElementById('themeBtn');
    if (b) { b.setAttribute('aria-label', light ? 'Switch to dark view' : 'Switch to light view'); b.setAttribute('title', light ? 'Switch to dark view' : 'Switch to light view'); }
    var lab = document.getElementById('themeLabel'); if (lab) lab.textContent = light ? 'Dark view' : 'Light view';
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', light ? '#f1f3fb' : '#090d1e');
    var cs = document.querySelector('meta[name="color-scheme"]'); if (cs) cs.setAttribute('content', light ? 'light' : 'dark');
  }

  /* ───────── events ───────── */
  function keepPlace(el, selector, key) {
    var before = el.getBoundingClientRect().top;
    folds[key || 'assign'] = true;
    render(true);
    var again = document.querySelector(selector);
    if (again) { window.scrollBy(0, again.getBoundingClientRect().top - before); again.focus({ preventScroll: true }); }
  }
  /* assign a scenario to a whole class or group, make it optional, or take it away again */
  function groupToggle(g, scid, opt) {
    var list = opt ? g.optional : g.assigned, other = opt ? g.assigned : g.optional, at = list.indexOf(scid);
    g.students.forEach(function (x) { dropGroupAssign(x, g.id, scid); });
    if (other.indexOf(scid) >= 0) other.splice(other.indexOf(scid), 1);
    if (at >= 0) list.splice(at, 1);
    else { list.push(scid); g.students.forEach(function (x) { addAssign(state, x, scid, 'teacher', g.id, opt); }); }
    save();
  }
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || !d.hasAttribute) return;
    if (d.hasAttribute('data-fold')) folds[d.getAttribute('data-fold')] = d.open;
    var lib = d.getAttribute('data-lib'), at = d.getAttribute('data-atopic'), body = (lib || at) && d.querySelector('.tf-body');
    if (lib) { libOpen[lib] = d.open; if (d.open && body && !body.firstChild) body.innerHTML = libRows(D.topic(lib)); }
    if (at) { assignOpen[at] = d.open; if (d.open && body && !body.firstChild && assignBtns) body.innerHTML = assignRows(D.topic(at), assignBtns); }
  }, true);
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act'), s, st, c, K;
    switch (act) {
      case 'back':
        if (trail.length > 1) { e.preventDefault(); history.back(); }
        break;
      case 'speed':
        speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
        try { localStorage.setItem('choiceLab.speed', String(speed)); } catch (err) { /* for this visit only */ }
        Voice.setSpeed();
        break;
      case 'talk':
        if (Talk.on) Talk.stop(); else Talk.start();
        break;
      case 'speak':
        Talk.halt();
        var key = el.getAttribute('data-speak'), items = [];
        Array.prototype.forEach.call(document.querySelectorAll('[data-read="' + key + '"]'), function (x) {
          if (x.getAttribute('data-say')) items.push(x.getAttribute('data-say'));
          items.push(x);
        });
        Voice.toggle(key, items);
        break;
      case 'theme':
        var lt = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', lt);
        try { localStorage.setItem('choiceLab.theme', lt); } catch (err) { /* stays for this visit only */ }
        paintTheme();
        break;
      case 'lib-level': previewLevel = el.getAttribute('data-level'); render(true); break;
      case 'locked':
        /* the library can be browsed by anyone; opening a scenario needs a plan (its scripture link still opens) */
        if (e.target.closest('a.verse')) return;
        e.preventDefault();
        lockNote = true; go('#/pricing');
        break;
      case 'ball-skin':
        /* the trophy case: choose one of the balls earned so far */
        st = activeStudent();
        if (!st || !window.CRGame) return;
        var bg = prog(st.id)._game;
        if (!bg) return;
        bg.skin = el.getAttribute('data-skin');
        save();
        keepPlace(el, '[data-act="ball-skin"][data-skin="' + bg.skin + '"]', 'none');
        break;
      case 'shot-skip':
        if (!play || play.step !== 3) return;
        play.shot = { skipped: true }; render(); focusTitle();
        break;
      case 'assign-level':
        var lvTo = el.getAttribute('data-level'), lvSts = (el.getAttribute('data-sids') || '').split(',').map(student).filter(Boolean);
        if (!lvSts.length || !D.levels.some(function (l) { return l.id === lvTo; })) return;
        var setLv = function () {
          lvSts.forEach(function (x) { x.level = lvTo; });
          save();
          keepPlace(el, '[data-act="assign-level"][data-level="' + lvTo + '"]');
        };
        if (lvSts.length > 1) {
          ask({ title: 'Set ' + D.level(lvTo).name + ' for all ' + lvSts.length + ' students?', body: 'Every practice they open will use the ' + D.level(lvTo).name + ' (' + D.level(lvTo).grades + ') wording. You can change one student back on their profile.', ok: 'Set grade level', then: setLv });
        } else setLv();
        break;
      case 'open-as':
        if (!student(el.getAttribute('data-sid'))) return;
        state.active = el.getAttribute('data-sid'); save(); sessionDone = []; go('#/student');
        break;
      case 'step':
        /* forward only when the current step is complete; going back is always allowed */
        if (!play) return;
        var to = Number(el.getAttribute('data-to')), ta = document.getElementById('reflectText');
        if (ta) play.note = ta.value;
        if (to < play.step || (to === 2 && play.step === 1) || (to === 4 && play.step === 3 && play.sel)) { play.step = to; render(); focusTitle(); }
        break;
      case 'reflect-skip':
        /* only in a preview: go on to the last page without writing a reflection */
        if (!play || play.mode !== 'preview' || play.step !== 4) return;
        var rt = document.getElementById('reflectText');
        play.note = rt ? rt.value.replace(/\s+/g, ' ').trim().slice(0, 600) : '';
        play.step = 5; render(); focusTitle();
        break;
      case 'retry':
        if (!play) return;
        play.step = 2; play.sel = null; render(); focusTitle();
        break;
      case 'value':
        if (!play) return;
        var v = el.getAttribute('data-value');
        play.value = play.value === v ? null : v; rememberPractice();
        paintReflect();
        break;
      case 'pick-student':
        state.active = el.getAttribute('data-id'); save(); sessionDone = []; render();
        break;
      case 'assign-for':
        e.preventDefault();
        pendingAssign = true;
        go(el.getAttribute('href'));
        break;
      case 'copy-invite': copyInvite(el); break;
      case 'retry-invite':
        delete classCodes['?f'+el.dataset.sid];render(true);break;
      case 'pin-show':
        showPin = showPin === el.getAttribute('data-sid') ? null : el.getAttribute('data-sid');
        render(true);
        break;
      case 'pin-reset':
        var ps = student(el.getAttribute('data-sid'));
        if (!ps) return;
        ask({
          title: 'Reset the PIN for ' + ps.name + '?',
          body: 'The old PIN stops working straight away. ' + first(ps.name) + ' will need the new one to open their practice.',
          ok: 'Reset PIN',
          then: function () {
            if (MODE !== 'adult') { ps.pin = newPin(); showPin = ps.id; save(); render(true); return; }
            api('POST', '/api/students/' + encodeURIComponent(ps.id) + '/pin', {}).then(function (j) {
              if (j.status !== 200) { syncNote('error', j.error); return; }
              freshPins[ps.id] = j.pin; showPin = ps.id; render(true);
            }, function () { syncNote('offline'); });
          }
        });
        break;
      case 'logout': logout(); break;
      case 'subscribe':
        var sp = el.getAttribute('data-plan');
        if (!PLAN_INFO[sp]) return;
        if (visitor()) { wantPlan(sp); go('#/signup'); break; }
        if (MODE === 'adult') payGo('/api/billing/checkout', { plan: sp }, el);
        break;
      case 'billing-portal': payGo('/api/billing/portal', {}, el); break;
      case 'demo-exit': exitDemo(); break;
      case 'switch-student':
        if (MODE === 'student') { logout(); break; }
        state.active = null; save(); sessionDone = [];
        if (MODE === 'adult') go(WHO.role === 'teacher' ? '#/teacher' : '#/parent'); else render();
        break;
      case 'print': window.print(); break;
      case 'peek-exit':
        try { sessionStorage.removeItem('choiceLab.peek'); } catch (e) { /* no storage */ }
        leave(PEEK ? '#/teacher/g/' + PEEK.id : '#/teacher');
        break;
      case 'sample-fill':
        if (sync.busy || sync.timer) { syncNote('saving'); return; }
        el.disabled = true;
        api('POST', '/api/classes/' + encodeURIComponent(el.getAttribute('data-g')) + '/sample', { n: 30 }).then(function (j) {
          if (j.status !== 200) { el.disabled = false; syncNote('error', j.error); return; }
          state = fromServer(j); render(true); syncNote('saved');
        }, function () { el.disabled = false; syncNote('offline'); });
        break;
      case 'sample-clear':
        var gone = state.students.filter(function (x) { return x.sample; }).map(function (x) { return x.id; });
        if (!gone.length) return;
        ask({
          title: 'Remove the ' + gone.length + ' sample students?', body: 'Their sample practice goes with them. Real students stay.', ok: 'Remove',
          then: function () {
            state.students = state.students.filter(function (x) { return !x.sample; });
            state.groups.forEach(function (g) { g.students = g.students.filter(function (id) { return gone.indexOf(id) < 0; }); });
            state.family = state.family.filter(function (id) { return gone.indexOf(id) < 0; });
            gone.forEach(function (id) { delete state.assigned[id]; delete state.progress[id]; });
            save(); render(true);
          }
        });
        break;
      case 'remove-profile': {
        const id=el.dataset.sid, child=student(id);
        if(!child || !state.family.includes(id) || MODE==='student' || PEEK || joinedDemo())break;
        ask({title:'Remove '+child.name+'?',body:'This permanently deletes this profile, assignments, reflections, credits and progress. It also removes the student from your classes and cancels their access code. This cannot be undone.',ok:'Delete profile',then:async()=>{
          if(student(id)!==child)return;
          if(MODE==='demo' && child.famToken){
            const result=await api('POST','/api/demo/classes/'+encodeURIComponent(child.fam)+'/remove-family',{token:child.famToken}).catch(()=>null);
            if(!result?.ok){alert('Could not remove the demo code. Please reconnect and try again.');return;}
          }
          state.students=state.students.filter(s=>s.id!==id);
          state.family=state.family.filter(sid=>sid!==id);
          state.groups.forEach(g=>{g.students=g.students.filter(sid=>sid!==id);});
          delete state.progress[id];delete state.assigned[id];delete freshPins[id];
          if(state.active===id){state.active=null;play=null;sessionDone=[];}
          justAdded=null;showPin=null;pendingAssign=null;
          save();if(live())flush();go('#/parent');
        }});
        break;
      }
      case 'buy-color': {
        const st=activeStudent(),i=Number(el.dataset.color);
        const [field,value,name,cost]=colors[i];
        readMaker(document.getElementById('profileForm'));
        ask({title:'Unlock '+name+'?',body:'Spend '+cost+' of your '+credits(st.id)+' credits. You can use this color any time.',ok:'Buy for '+cost,then(){
          const account=prog(st.id)._runner ||= {};
          const paid=account.paid ||= {};
          if(!draft || activeStudent()!==st || paid['color'+i] || credits(st.id)<cost)return;
          paid['color'+i]=cost;
          draft.look[field]=value;
          save();render(true);
        }});
        break;
      }
      case 'preset':
        var pf = document.getElementById('profileForm'); if (!pf || !draft) return;
        readMaker(pf);
        var pl = A.preset(Number(el.getAttribute('data-i')));
        draft.look = { skin: pl.skin, hair: pl.hair, hc: pl.hc, top: pl.top, tc: pl.tc, bg: pl.bg, glasses: pl.glasses ? 1 : 0 };
        render(true);
        break;
      case 'voice-test':
        var vp = document.getElementById(el.getAttribute('data-for'));
        Voice.key = null;
        Voice.toggle('test', VOICE_TEST, { voice: vp ? vp.value : '' });
        break;
      case 'lib-group': libGroup = el.getAttribute('data-group'); render(true); break;
      case 'assign-group':
        assignGroup = el.getAttribute('data-group');
        keepPlace(el, '[data-act="assign-group"][data-group="' + assignGroup + '"]');
        break;
      case 'remove-practice': {
        const sid=el.dataset.sid,id=el.dataset.id, entry=assignEntry(sid,id);
        if (MODE==='student' || !state.family.includes(sid) || entry?.by!=='parent') return;
        state.assigned[sid]=assignedTo(sid).filter(a=>a!==entry);
        save();render(true);
        break;
      }
      case 'assign':
        if (planLock()) { go('#/pricing'); return; }
        var sid = el.getAttribute('data-sid'), id = el.getAttribute('data-id'), by = el.getAttribute('data-by') || 'parent', opt = el.hasAttribute('data-opt'), mine = assignEntry(sid, id);
        if (mine && mine.by !== by) return;
        if (mine && !!mine.opt === opt) state.assigned[sid] = assignedTo(sid).filter(function (a) { return a !== mine; });
        else if (mine) { mine.assignedAt=new Date().toISOString(); if (opt) mine.opt = true; else delete mine.opt; }
        else addAssign(state, sid, id, by, null, opt);
        save();
        keepPlace(el, '[data-act="assign"][data-id="' + id + '"]' + (opt ? '[data-opt]' : ':not([data-opt])'));
        break;
      case 'gassign':
        if (planLock()) { go('#/pricing'); return; }
        var g = group(el.getAttribute('data-g')), scid = el.getAttribute('data-id'), gopt = el.hasAttribute('data-opt');
        if (!g) return;
        groupToggle(g, scid, gopt);
        keepPlace(el, '.fold [data-act="gassign"][data-id="' + scid + '"]' + (gopt ? '[data-opt]' : ':not([data-opt])'));
        break;
      case 'gremove':
        var xg = group(el.getAttribute('data-g')), xid = el.getAttribute('data-id'), xopt = el.hasAttribute('data-opt');
        if (!xg || (xopt ? xg.optional : xg.assigned).indexOf(xid) < 0) return;
        groupToggle(xg, xid, xopt);
        render(true);
        break;
      case 'jump-assign':
        folds.assign = true;
        render(true);
        var fa = document.getElementById('fold-assign');
        if (fa) {
          fa.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
          var fs = fa.querySelector('summary'); if (fs) fs.focus({ preventScroll: true });
        }
        break;
      case 'roster-remove':
        var rg = group(el.getAttribute('data-g')), rs = el.getAttribute('data-sid'), rst = student(rs);
        if (!rg || !rst) return;
        ask({
          title: 'Remove ' + rst.name + ' from ' + rg.name + '?',
          body: first(rst.name) + ' keeps their profile and everything they have completed. Practice assigned through ' + rg.name + ' that isn’t finished comes off their list.',
          ok: 'Remove student',
          then: function () {
            rg.students = rg.students.filter(function (x) { return x !== rs; });
            dropGroupAssign(rs, rg.id);
            save(); render(true);
          }
        });
        break;
      case 'gdelete':
        var dg = group(el.getAttribute('data-g'));
        if (!dg) return;
        ask({
          title: 'Delete ' + dg.name + '?',
          body: 'Students keep their profiles and completed practices. Practice assigned through ' + dg.name + ' that isn’t finished comes off their lists. This can’t be undone.',
          ok: 'Delete ' + (dg.kind === 'Class' ? 'class' : 'group'),
          then: function () {
            dg.students.forEach(function (x) { dropGroupAssign(x, dg.id); });
            state.groups = state.groups.filter(function (x) { return x !== dg; });
            save(); go('#/teacher');
          }
        });
        break;
      case 'reset':
        if (live() || MODE === 'guest') return;
        ask({
          title: 'Reset ChoiceLabs to the sample data?',
          body: 'This clears every profile, class and all progress saved in this browser.',
          ok: 'Reset',
          then: function () { state = migrate(seed()); save(); play = null; sessionDone = []; go('#/'); }
        });
        break;
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'previewLevel') { previewLevel = t.value; render(true); return; }
    if (t.id === 'classLevel') { var clg = group(t.getAttribute('data-g')); if (clg) { clg.level = t.value; save(); } return; }
    if (t.id === 'setLevel') {
      var ls = student(t.getAttribute('data-sid'));
      if (ls) { ls.level = t.value; save(); keepPlace(t, '#setLevel', 'settings'); }
      return;
    }
    if (t.classList && t.classList.contains('voice-pick')) {
      var vs = t.getAttribute('data-sid') && student(t.getAttribute('data-sid'));
      if (vs) { vs.voice = t.value; save(); }
      var tip = t.closest('.voice-field').querySelector('.voice-tip'); if (tip) tip.textContent = Voice.tip(t.value);
      return;
    }
    if (t.id === 'assignWho') {
      assignWho[t.getAttribute('data-g')] = t.value;
      keepPlace(t, '#assignWho');
      return;
    }
    if (t.name === 'choice' && play) {
      play.sel = t.value; rememberPractice();
      var s = D.scenario(play.id);
      Array.prototype.forEach.call(document.querySelectorAll('.choice'), function (l) { l.classList.toggle('is-selected', l.querySelector('input').checked); });
      var b = document.getElementById('continueBtn'); if (b) b.disabled = false;
      var p = document.getElementById('pickStatus'); if (p) p.innerHTML = pickText(s);
      return;
    }
    var f = t.form;
    if (f && f.id === 'profileForm' && draft) {
      readMaker(f);
      if (t.name !== 'name') paintMaker();
    }
  });
  /* the reflection: count words as the student types, and unlock Finish at ten */
  document.addEventListener('input', function (e) {
    if (e.target.id === 'codeIn') {
      /* the code page asks for a first name (class code) or a PIN (a student's own code) as soon as it can tell which */
      joinCode = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      var ck = codeKind(joinCode), nb = document.getElementById('nameBox'), pb = document.getElementById('pinBox');
      if (nb) nb.hidden = ck !== 'class';
      if (pb) pb.hidden = ck !== 'pin';
      return;
    }
    if (e.target.id === 'libFind') { libFind = e.target.value.slice(0, 60); var lf = document.getElementById('libFound'); if (lf) lf.innerHTML = libFound(); return; }
    if (e.target.id !== 'reflectText' || !play) return;
    play.note = e.target.value; rememberPractice();
    paintReflect();
    if (!Talk.on) Talk.paint();
  });
  document.addEventListener('submit', function (e) {
    var f = e.target;
    e.preventDefault();
    if (f.id === 'signInForm') {
      var ck = codeKind(f.elements.code.value);
      if (!ck) { document.getElementById('signInMsg').textContent = 'Check your code: a class code has 5 letters and numbers, and a code just for you has 6.'; f.elements.code.focus(); return; }
      if (ck === 'class') { classJoin(f, f.elements.code.value.toUpperCase().replace(/[^A-Z0-9]/g, '')); return; }
    }
    if (f.id === 'signInForm' && HAS_DB) { studentLogin(f); return; }
    if (f.id === 'loginForm' || f.id === 'signupForm') { adultLogin(f); return; }
    if (f.id === 'signInForm') {
      var code = f.elements.code.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), pin = f.elements.pin.value.trim();
      var hit = state.students.filter(function (x) { return x.code === code && x.pin === pin; })[0];
      if (!hit) {
        /* one message for a wrong code or a wrong PIN, so it never confirms that a code exists */
        document.getElementById('signInMsg').textContent = 'That code and PIN don’t match. Check them and try again, or ask your parent or teacher.';
        f.elements.pin.value = ''; f.elements.pin.focus();
        return;
      }
      state.active = hit.id; joinCode = ''; sessionDone = []; save(); render();
      return;
    }
    if (f.id === 'choiceForm') { if (play && play.sel) commitChoice(); return; }
    if (f.id === 'reflectForm') { if (play && play.sel) finishReflect(f); return; }
    if (f.id === 'profileForm') {
      var st = activeStudent(); if (!st || !draft) return;
      readMaker(f);
      var name = draft.name.trim(); if (!name) { f.elements.name.focus(); return; }
      st.name = name; st.look = draft.look;
      draft = null;
      save(); go('#/student'); return;
    }
    if (f.id === 'enquiryForm') { sendEnquiry(f); return; }
    if (f.id === 'forgotForm') { sendForgot(f); return; }
    if (f.id === 'resetForm') { sendReset(f); return; }
    if ((f.id === 'addStudentForm' || f.id === 'rosterForm') && planLock()) { go('#/pricing'); return; }
    if (f.id === 'addStudentForm') {
      var nm = f.elements.name.value.trim(); if (!nm) { f.elements.name.focus(); return; }
      var id = newStudent(nm, f.elements.level.value, f.elements.voice.value);
      state.family.push(id);
      state.assigned[id]=[];
      justAdded = id;
      save(); go('#/parent'); return;
    }
    if (f.id === 'teacherForm') {
      var tn = f.elements.name.value.trim(); if (!tn) { f.elements.name.focus(); return; }
      state.teacher = { name: tn, role: f.elements.role.value };
      save(); render(true);
      var ok = document.getElementById('teacherSaved'); if (ok) ok.textContent = 'Saved.';
      return;
    }
    if (f.id === 'addGroupForm') {
      var gn = f.elements.name.value.trim(); if (!gn) { f.elements.name.focus(); return; }
      var gid = 'g' + (state.nextGroup++);
      state.groups.push({ id: gid, name: gn, kind: f.elements.kind.value, students: [], assigned: [], optional: [] });
      save(); go('#/teacher/g/' + gid); return;
    }
    if (f.id === 'rosterForm') {
      var rg = group(f.getAttribute('data-g')); if (!rg) return;
      var pick = f.elements.existing.value, typed = f.elements.name.value.trim(), add = pick;
      if (!add && typed) add = newStudent(typed, f.elements.level.value);
      if (!add) { f.elements.name.focus(); return; }
      if (rg.students.indexOf(add) < 0) {
        rg.students.push(add);
        rg.assigned.forEach(function (x) { addAssign(state, add, x, 'teacher', rg.id); });
        rg.optional.forEach(function (x) { addAssign(state, add, x, 'teacher', rg.id, true); });
      }
      save(); render(true);
    }
  });
  window.addEventListener('hashchange', function () { render(); });
  /* the practice clock stops while the page is hidden */
  document.addEventListener('visibilitychange', function () {
    if (!play || play.mode !== 'practice') return;
    if (document.visibilityState === 'hidden') { clockAdd(); play.at = 0; } else play.at = Date.now();
  });
  window.addEventListener('beforeunload', function () { if (Voice.ok) window.speechSynthesis.cancel(); if (live() && (sync.timer || sync.busy)) flush(true); });
  /* save before the page is hidden; when it comes back, pick up changes made on other devices */
  document.addEventListener('visibilitychange', function () {
    if (joinedDemo() && document.visibilityState === 'visible' && !play) { demoPush(true); return; }
    if (!live() || PEEK) return;
    if (document.visibilityState === 'hidden') { flush(true); return; }
    if (sync.busy || sync.timer || play) return;
    var ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
    api('GET', '/api/state').then(function (j) {
      if (j.status !== 200 || sync.busy || sync.timer || play) return;
      var mine = {}; Object.keys(state.progress).forEach(function (k) { mine[k] = state.progress[k] || {}; });
      if (sameAssignments(j) && JSON.stringify(j.progress || {}) === JSON.stringify(mine)) return;
      state = fromServer(j);
      if (MODE === 'student') sync.me = JSON.stringify(meOf());
      render(true);
    }, function () { /* offline: keep what is on screen */ });
  });

  /* index.html?lines lists every sentence the app reads aloud, at every grade level, for
     tools/record-voice.js. Save it as audio/lines.json after changing any wording. */
  function voiceLines() {
    var seen = {}, out = [], keep = play, lv0 = D.level().id;
    function add(seg) { var t = seg.text.replace(/\s+/g, ' ').trim(), k = lineKey(t); if (t && !seen[k]) { seen[k] = 1; out.push([k, t]); } }
    function grab(html) {
      var box = document.createElement('div');
      box.innerHTML = html;
      Array.prototype.forEach.call(box.querySelectorAll('[data-read]'), function (x) {
        var items = [];
        if (x.getAttribute('data-say')) items.push(x.getAttribute('data-say'));
        items.push(x);
        Voice.segments(items).forEach(add);
      });
    }
    Voice.segments(VOICE_TEST).forEach(add);
    D.levels.forEach(function (L) {
      D.setLevel(L.id);
      D.scenarios.forEach(function (sc) {
        ['preview', 'practice'].forEach(function (mode) {
          play = { id: sc.id, mode: mode, step: 1, sel: null, note: '', value: null, first: true, shot: { skipped: true } };
          grab(playSituation(sc)); grab(playChoose(sc));
          sc.choices.forEach(function (c) {
            play.sel = c.id;
            grab(playOutcome(sc)); grab(playReflect(sc));
            if (mode === 'preview') grab(playComplete(sc));
          });
        });
      });
    });
    /* what only a signed-in student sees on the last page (their credit total and own words are left to the device) */
    var extra = ['You made it through another <em>real-life moment.</em>', '+' + CREDIT + ' Courage Credits', 'Earned for practicing a thoughtful next step.',
      CREDIT + ' Courage Credits kept', 'You earned these the first time. Trying it again is practice too.'];
    D.values.forEach(function (v) { extra.push('What mattered most to you: <strong>' + esc(v) + '</strong>'); });
    MILESTONES.forEach(function (m) { extra.push('Badge earned: <strong>' + m[1] + '</strong>!'); });
    grab(extra.map(function (h) { return '<p data-read="x">' + h + '</p>'; }).join(''));
    play = keep; D.setLevel(lv0);
    return out;
  }
  if (/[?&]lines\b/.test(location.search)) {
    /* this page is made before anyone is signed in: it only needs an empty set of profiles */
    if (!state) state = emptyState();
    var vl = voiceLines(), json ='[\n' + vl.map(function (x) { return JSON.stringify(x); }).join(',\n') + '\n]\n';
    var chars = vl.reduce(function (a, x) { return a + x[1].length; }, 0);
    app.innerHTML = '<div class="page"><h1>Every sentence read aloud</h1><p>' + vl.length + ' sentences, ' + chars.toLocaleString() + ' characters. Save this as <strong>audio/lines.json</strong>, then run tools/record-voice.js.</p>' +
      '<p><a class="btn primary" download="lines.json" href="data:application/json;charset=utf-8,' + encodeURIComponent(json) + '">Download lines.json</a></p><pre id="voiceLines" style="white-space:pre-wrap">' + esc(json) + '</pre></div>';
    return;
  }
  /* start: find out whether ChoiceLabs is running on its server, and who is signed in */
  function boot() {
    var started = false, demo = false;
    var pk = /^#\/peek\/(\w+)/.exec(location.hash);
    if (pk) {
      try { sessionStorage.setItem('choiceLab.peek', pk[1]); } catch (e) { /* no storage */ }
      history.replaceState(null, '', location.pathname + location.search + '#/student');
    }
    let sample=null, returningSample=false;
    try {
      const kept=JSON.parse(localStorage.getItem(KEY) || 'null');
      demo=!!(kept?.demoJoin && localStorage.getItem(DEMO_KEY)==='1');
      returningSample=!!sessionStorage.getItem(DEMO_TAB) || localStorage.getItem(DEMO_KEY)==='1';
      if (!demo && reloading && ['practice','student','done'].includes(route().name))
        sample=JSON.parse(sessionStorage.getItem(DEMO_TAB) || 'null');
      sessionStorage.removeItem(DEMO_TAB);
    } catch {}
    function begin(mode) {
      if (started) return;
      started = true;
      if (mode==='guest' && sample) mode='demo';
      MODE = mode;
      if (WHO && WHO.paid) LOCKED = false;
      if (!live()) state = mode === 'guest' ? migrate(emptyState()) : mode==='demo' && sample ? migrate(sample) : load();
      if (mode==='guest' && ['parent','teacher'].includes(route().name) && returningSample) history.replaceState(null,'','#/');
      if (mode === 'static' || mode === 'demo') save(); /* keeps freshly made access codes and PINs the same on the next visit */
      if (MODE === 'student') sync.me = JSON.stringify(meOf());
      startPeek();
      paintAccount(); paintTheme(); render();
      if (joinedDemo()) demoPush(true); /* picks up anything the teacher changed */
    }
    if (location.protocol === 'file:' || !window.fetch) { begin('static'); return; }
    var wait = setTimeout(function () { begin(demo ? 'demo' : 'static'); }, 6000);
    api('GET', '/api/me').then(function (j) {
      clearTimeout(wait);
      if (j.status !== 200 || !j.db) { begin('static'); return; }
      HAS_DB = true;
      PAY = j.pay || []; TRIAL = j.trialDays || 0; PLAN_REQ = !!j.planRequired; MAIL = !!j.mail;
      if (!j.who) { begin(demo ? 'demo' : 'guest'); return; }
      WHO = j.who; MODE = j.who.type;
      api('GET', '/api/state').then(function (s) {
        if (s.status !== 200) { WHO = null; MODE = 'static'; begin(demo ? 'demo' : 'guest'); return; }
        state = fromServer(s);
        begin(j.who.type);
      }, function () { WHO = null; MODE = 'static'; begin('static'); });
    }, function () { clearTimeout(wait); begin('static'); });
  }
  boot();
})();
