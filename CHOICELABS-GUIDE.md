# ChoiceLabs: the complete guide

> One document that explains ChoiceLabs end to end: what it is, who it is for, how every part is built,
> how it runs in production, how far it scales today and what to change as it grows, what is planned next,
> and the rules any developer or AI agent must follow when working on it.
>
> Last written: 13 December 2026, at commit `b506f51`. Counts and sizes below were measured from the code
> on that day. When the code and this guide disagree, the code wins: update this guide.

---

## Contents

1. [What ChoiceLabs is](#1-what-choicelabs-is)
2. [Who uses it, and what each person sees](#2-who-uses-it-and-what-each-person-sees)
3. [A practice, step by step](#3-a-practice-step-by-step)
4. [The content library](#4-the-content-library)
5. [Architecture at a glance](#5-architecture-at-a-glance)
6. [Repository map](#6-repository-map)
7. [The front end in depth](#7-the-front-end-in-depth)
8. [The server in depth](#8-the-server-in-depth)
9. [Data model](#9-data-model)
10. [Switches and environment variables](#10-switches-and-environment-variables)
11. [Running, testing and deploying](#11-running-testing-and-deploying)
12. [Scale: what it handles today and how to grow it](#12-scale-what-it-handles-today-and-how-to-grow-it)
13. [Security, privacy and children's data](#13-security-privacy-and-childrens-data)
14. [Recorded voices and their cost](#14-recorded-voices-and-their-cost)
15. [Future plan](#15-future-plan)
16. [Things agents must know](#16-things-agents-must-know)
17. [Known gaps and stale spots](#17-known-gaps-and-stale-spots)
18. [Glossary](#18-glossary)

---

## 1. What ChoiceLabs is

ChoiceLabs is a web app where **students practice real-life situations before (or after) they happen**.
Each practice ("scenario", sometimes called a "Lab") shows a short, illustrated moment from a student's
life: a joke at someone's expense, a dare, a friend asking for backup in a fight, a scam message, a
first day at a new school. The student:

1. reads (or listens to) the situation,
2. picks one of three honest responses,
3. sees what could realistically happen because of that exact choice,
4. writes a short reflection on why they chose it and what they could do next time,
5. finishes with a message for that choice and Courage Credits.

**Parents and teachers** create student profiles, assign practices, and follow progress: which choices
a student made, what they wrote, how long it took, and how a whole class is choosing on each scenario.

- **Product name:** ChoiceLabs (with the s). The visitor homepage opens with **Practice for real life**.
- **Live site:** <https://mychoicelabs.com>, hosted on Railway.
- **Repository:** GitHub `ano4l/ChoiceRipple`. GitHub reports it moved to `teachersvip1-educators/ChoiceRipple`, and pushes to the old address still work. All work happens on `main`.
- **Local folder:** `ChoiceLab\ChoiceRipple`. The folder, the repository and the browser storage key still use the older working names (ChoiceRipple, ChoiceLab) on purpose, so existing links and saved progress keep working. Do not rename them.
- **Audience:** elementary and middle school students (K–8) for everyday life, plus high school and adults for the faith-based collection. The adults who support them are parents, teachers, counselors, ISS and detention staff, and church leaders.
- **Partner:** the project is run with TeachersVIP. Teachers test on their phones and send feedback as screenshots.

### What makes it different

- **Every choice has its own outcome.** No generic "good job" or "try again". Each of the three choices carries its own *impact* (what could happen), *next* (a supportive next step) and *close* (a line to keep).
- **Practice, not grades.** Courage Credits are the same for every choice (20). The app celebrates thinking it through, not picking the "right" answer.
- **Written for each reading level.** Every scenario is written separately for K–2, Grades 3–5 and Grades 6–8. The faith-based scenarios also have high school and adult wording. The pictures, the people and which choice helps stay the same, so a class can discuss one scenario together.
- **The student is in the picture.** Students build a character that looks like them, and that character is drawn into every scene, every choice picture and every outcome.
- **Read-aloud everywhere,** with each word highlighted as it is spoken.
- **No accounts for children.** Students join with a class code and their first name, or sign in with a 6-letter access code and a 4-digit PIN. No email, no password.

---

## 2. Who uses it, and what each person sees

### Visitors (signed out)

The front page (`viewHome` in `js/app.js`) shows, in order:

1. **Practice for real life** introduces three ways to get started.
   - **I'm a teacher:** make a class, and students join with a code.
   - **I'm a parent:** add your child, then practice together on this device.
   - **I have a code:** for students with a code from a teacher or parent.

   Student sign-in and pricing links appear below these cards. Log in is available in the header.
2. **Explore ChoiceLabs** offers two independent demos without an account. **Try Scenario Demo** opens the five-step Everyday Life preview. **Try Game Demo** opens Campus Rush as Alex with a completed sample reflection. Each game visit starts fresh and uses sample credits only.
   A separate link opens the free faith-based scenario preview. Both scenario previews finish with a stacked summary and a link to the game demo.
3. **See how it works:** the five steps of a practice.
4. **Library teaser:** "568 scenarios across 63 topics", topic chips by section, and **Browse the full library**.

The footer always carries crisis help: "Tell a trusted adult… call or text 988."

**Pricing** is in the top menu. The Family Plan costs $4.99 a month or $49.99 a year with a 7-day free trial. The School Plan (Founding Pilot) is by enquiry. Payments are currently **switched off** (see §10).

### Students

A student reaches their own page (`#/student`) in one of these ways:

| How | What the student types | Where it works |
|---|---|---|
| **Class code** | 5-character class code + first name | Any device. They are signed in on that device and appear on the teacher's class page within seconds. |
| **Access code + PIN** | 6-character personal code + 4-digit PIN | Any device. Made by the server when an adult adds the student. |
| **Sign-in link or QR** | Nothing (the code is in the link `#/join/CODE`) | Opens the code page with the code filled in. |
| **Shared device** | Nothing | A parent or teacher taps "Open *name*'s practice" on the student's profile. |
| **Demo child code** | 5-character code + first name | In the demo, a parent's "*name*'s own code" lets a child practice on their own device, and it shows up on the parent's device. |

On their page a student sees **Up next** (assigned practices, each showing who assigned it and whether it is
Not started, Started or Done), optional practices, their credits, badge progress, Campus Rush, and **Edit my character**. Students cannot switch to another student, change their grade
level or change the voice. While a practice is open, the Student, Parent and Teacher tabs are hidden.

**One practice at a time:** once a student makes a choice, that practice shows "Started" and the others
lock until its reflection is finished. Coming back later resumes at step 3.

### Parents

`#/parent`:
- **Add a student:** name, grade level, and the read-aloud voice (with "Hear it").
- Student cards with **Assign practice**.
- The student profile (`#/parent/<sid>`) is short on purpose. It shows the numbers and **Assigned and waiting**, then fold-away sections:
  - Completed practices (the choice, what the student read and wrote, a question to talk about, time taken)
  - How *name* is choosing
  - Progress by topic
  - Assign practice
  - Grade level and voice
  - Student sign-in (access code and PIN, "Make a new PIN")
  - *name*'s own code (demo only)
- After adding a child, the parent page offers **Start as *name*** on the same device.

### Teachers

`#/teacher`:
- **Classes and groups.** A group can be a Class, a Small group, or an ISS / detention group. That label and the group's name are shown only in the teacher view, never to students or parents.
- A new teacher account starts with one class, "My class", which already has its class code and the two starter practices assigned.
- The **class page** (`#/teacher/g/<gid>`) has:
  - the join panel: the big class code, the steps, a QR code, **Show on board** (full screen, readable from the back of the room), **Print**, **See what students see** (a student view in a new tab where nothing is saved), and the "Students who join start at" grade level;
  - **Assign practice to everyone** at the top, or "Assign to" one student;
  - "Assigned to this class", with done, started and not-started counts per scenario and a Remove button;
  - the roster;
  - how the class is choosing on each scenario, with a discussion question;
  - the class's average time per scenario.
- Removing a student or deleting a group always asks for confirmation.
- Opening a student (`#/teacher/s/<sid>`) shows the same profile a parent sees.

Every account has **both** the Parent and Teacher views. The `role` chosen at sign-up only decides where
the account lands after logging in, and whether it starts with a class.

### Admin (the owner)

There is no admin web page. Admin work is done from a terminal on Railway (`railway ssh`) with
`npm run admin -- <command>`, described in §8.

---

## 3. A practice, step by step

`STEPS = ['Situation', 'Your choice', 'What could happen', 'Reflect', 'Complete']` (`js/app.js`).
Each step must be finished before the next opens. The part to read sits inside an outlined box, and
**Listen** reads it aloud with word highlighting. A **1×** button beside Listen cycles the reading speed
(1, 1.25, 1.5, 2, 0.75), and the choice is remembered on the device.

| Step | What the student sees | Function |
|---|---|---|
| 1 Situation | "READ THE SCENARIO", the scene picture, the text, the place, and a scripture link for faith scenarios | `playSituation` |
| 2 Your choice | "CHOOSE BELOW" and three options, each with a picture of what it looks like | `playChoose` |
| 3 What could happen | Two labelled cards, YOUR CHOICE → WHAT COULD HAPPEN ("You helped", "You partly helped" or "You made it harder"), and "Why that could happen" | `playOutcome` |
| 4 Reflect | (1) one word for what mattered most (`D.values`: Staying safe, Being fair, Kindness, Courage, Honesty, Staying calm, Fitting in). (2) "Finish the thought" in at least **10 words** (`MIN_WORDS`). The counter stays red until 10. Then the next step they could try. Optional **Talk instead of typing**. | `playReflect` |
| 5 Complete | "Scenario complete (5/5)", the closing message for that choice, a picture of a helpful outcome with the student in it, +20 Courage Credits, their own reflection, a badge if one was earned, and "Continue to next scenario" or "Return to assignments" | `playComplete` |

### Choice kinds

Every scenario has exactly three choices: one `strong`, one `mixed` and one `risky` (`D.kind`):

| kind | Students see | Adults see | Heading |
|---|---|---|---|
| strong | You helped | Helps | That choice helps. |
| mixed | You partly helped | Partly helps | A fair start. Let's build on it. |
| risky | You made it harder | Makes it harder | Let's look at that choice. |

The order of the three choices on screen is set per scenario, so the strong one is not always first.

### Campus Rush

The student dashboard and completion screen show Campus Rush. Each completed scenario and reflection unlocks one run when the runner is enabled.

- Swipe sideways to change lanes, up to jump over gaps and low obstacles, or down to slide under striped bars. Use the arrow keys or WASD on desktop. Space also jumps. Steer around tall crates and moving carts.
- One shield absorbs the first obstacle crash. A second crash ends the run. Resuming keeps the same shield status. A rough choice at a decision gate ends the run and queues a reflection even with a shield.
- The student's grade level sets the starting speed and spacing. Speed builds with distance, with occasional 10-second bursts. Gates come closer together on average. Obstacle clears and crashes adjust the pace during play and inform the next start.
- Gates rotate through situations in the reflected topic at the student's grade level. After seeing every situation, students evaluate suggested responses. The center lane waits for a choice. An incorrect answer queues the specific situation for review.
- A run earns up to three Courage Credits. Visit Shop from the runner menu or results to buy or equip gear.
- The runner uses a 2D course if 3D is unavailable. Step 3 shows the outcome immediately.
- Parents can remove their own pending practices from the child's profile without deleting reflection history.
- Refreshing a practice restores the step and draft in the same tab. Use `#/runner/demo` to open the independent visitor demo. The original `#/runner` link opens the student runner dashboard.

### Credits and badges

- `CREDIT = 20` per finished practice, the same for every choice. Repeating a practice keeps the credits ("You earned these the first time").
- `MILESTONES`: Brave Starter 60, Steady Thinker 140, Kind Helper 240, Courage Builder 400, Wise Chooser 600, ChoiceLabs Champion 960. That is 3, 7, 12, 20, 30 and 48 finished practices.

### Time taken

Time runs from opening the situation to finishing the reflection. A pause longer than 5 minutes
(`GAP_MAX`) counts as 5 minutes, and time with the page hidden is not counted. It is stored as `secs`
on each try and `took` on the practice. Adults see it per practice and as an average. Teachers see the
class average per scenario.

---

## 4. The content library

### Size (measured 13 Dec 2026)

| Section | Topics | Scenarios |
|---|---|---|
| Everyday Life | 34 | 302 |
| Faith and Spiritual Growth | 29 | 266 |
| **Total** | **63** | **568** |

- **The first 12 topics** (8 Everyday Life and 4 Faith) started with 4 scenarios each (48), in `js/data.js` and `js/data-faith.js`. Five of the everyday topics (Friendship, Conflict, Honesty, Digital, Safety) now have 2 more each, from packs: peer pressure, gang recruitment, fighting, stealing and scams, added 11 Dec 2026.
- **The other 51 topics** (26 Everyday Life and 25 Faith) have 10 scenarios each, one pack file per topic in `js/packs/`. The newest is Peer pressure and risky choices (`risky`, added 13 Dec 2026).

### Grade levels (`D.levels`)

| id | Name | Grades | Notes |
|---|---|---|---|
| early | Early elementary | K–2 | Sentences of at most 12 words, simple words |
| upper | Upper elementary | Grades 3–5 | |
| middle | Middle school | Grades 6–8 | **The main text** of every scenario is written at this level |
| high | High school | Grades 9–12 | Faith scenarios only (`faithOnly`) |
| adult | Adult | Ages 18+ | Faith scenarios only. The adult-life version of the same moment (a new job instead of a new school) |

An Everyday Life scenario opened at high or adult level uses the middle school wording, and the app says
so where the level is chosen. A student's level is set by the adult who created them, and the student
cannot change it. Adults can switch levels in the library and in previews to read each version.

### Where the words live

| File | Holds |
|---|---|
| `js/data.js` | `GROUPS`, the first 12 `TOPICS`, the first 32 everyday scenarios, `KIND`, `VALUES`, `LEVELS`, the `CRData` API |
| `js/data-faith.js` | The first 16 faith scenarios, each with `verse: { ref, usfm }` |
| `js/levels-1.js` … `levels-4.js` | The upper and early wording for those 48, keyed by scenario id and choice id |
| `js/levels-5.js`, `levels-6.js` | High school and adult wording for the 16 faith scenarios |
| `js/topics-more.js` | The 51 later topics (`CRData.addTopics([...])`) |
| `js/packs/<topic>.js` | `CRData.pack({ "topic": ..., "scenarios": [...] })`: plain JSON, each scenario carrying its own `levels` |

### Scenario shape (a pack scenario)

```json
{
  "id": "digital-coins",                 // "<topic>-word", unique across the library
  "title": "Free coins, just log in",    // 6–36 chars
  "place": "Home · gaming after dinner", // 8–46 chars
  "text": "A message pops up…",          // the situation (middle school wording)
  "ask": "The timer is counting down. What do you do?",
  "alt": "At home, you hold a game controller…", // picture description for screen readers, 55–170 chars
  "talk": "What are some signs a message is trying to trick you?…", // discussion question for adults
  "adult": "dad",                         // optional: which adult appears in "tell"/"ask" pictures
  "scene": { "bg": "home", "me": ["confused", "hold", "controller"], "extra": "!" },
  "verse": { "ref": "Psalm 46:10", "usfm": "PSA.46.10" },   // faith scenarios only
  "choices": [
    { "id": "login", "kind": "risky",  "act": "giveIn", "label": "…", "impact": "…", "next": "…", "close": "…" },
    { "id": "tell",  "kind": "strong", "act": "tell",   "label": "…", "impact": "…", "next": "…", "close": "…" },
    { "id": "shut",  "kind": "mixed",  "act": "ignore", "label": "…", "impact": "…", "next": "…", "close": "…", "to": "solo" }
  ],
  "levels": {
    "upper": { "text": "…", "ask": "…", "talk": "…", "choices": { "login": { "label": "…", "impact": "…", "next": "…", "close": "…" } } },
    "early": { "…": "…" }
    // faith packs also have "high" and "adult", which may also change "title" and "place"
  }
}
```

(The comments above are for explanation only: pack files are strict JSON.)

### Pictures (`js/art.js`)

All art is **SVG drawn in code**: there are no image files for scenes. It is anime-style, with
expressions, poses, hair and skin tones, items, backgrounds and extras.

- **`scene`** describes a pack scenario's picture:
  - `bg` is one of: hall, classroom, cafe, field, brick, gate, room, lab, library, dusk, home, church, bus, plain.
  - `me` is the student's `[expression, pose, item]`.
  - `them` is up to two other people, each `["k1".."k12" or an adult role, expression, pose, item]`.
  - `extra` is one of: ha, ?, !, dots, table, heart, storm, light, chat.
- **The first 24 scenarios** have hand-drawn scenes instead: the function with the same id in `SCENES`.
- **`act`** on each choice picks the choice picture: calm, yell, ask, kind, refuse, honest, lie, tell, joke, walk, silent, ignore, hide, giveIn, help, breathe, think, phone, post, block, pray, write, worry, grab, share or read. **`to`** says who shares it: 0 or 1 (a person in `them`), `adult`, or `solo`.
- **Adult roles:** teacher, coach, mom, dad, grandma, pastor, leader, counselor.
- **The cast k1–k12** are preset children:
  - k2 (spiky hair, the same as the default student look), k4 (glasses) and k5 (short hair) read as boys.
  - k3, k6 (hijab), k7 (puffs), k8, k9, k10 (long hair) and k12 read as girls.
  - **Casting rule:** when the text names a boy, use k4 or k5, not k2. `npc()` swaps a preset that matches the student's own skin and hair to `preset(i+5)`, which turns k2 into k7, a girl. Always check that the drawing matches the pronouns in the text, at every level.
- **The student's character** (`look`: skin, hair or head covering, colours, top, glasses) is drawn as "you" everywhere.

### Scripture

Each faith scenario has `verse.ref` (shown) and `verse.usfm` (the link code). It links to bible.com in a
new tab: NIrV for K–5 and NIV for older levels, or the version set in `bibleVersion` (`BIBLE` map in
`app.js`). The checker validates book codes, chapter counts and that `ref` matches `usfm`.

### Writing rules (enforced by `tools/check-packs.js`)

- Exactly 3 choices: one strong, one mixed, one risky. Every choice has label, impact, next and close at every level.
- Only picture words the artist knows (the lists at the top of the checker must stay in step with `art.js`).
- Length limits per field and per level, and K–2 sentences of at most 12 words.
- Typography: curly quotes and apostrophes (“ ” ’) only, with no straight quotes. No long dashes (— or --), semicolons or ellipses: write two sentences instead. Every sentence ends with a full stop, ! or ?.
- Unique ids and titles. Ids look like `<topic>-word`.
- Lines starting with "check" are warnings (words worth a second look), not errors. There are 49 old warnings about the word "died" in grief topics, and they are expected.
- Run `node tools/check-packs.js` (all packs), `node tools/check-packs.js digital` (one), or `--quiet` (errors only). It exits 1 on any error.

### Adding content

- **A new topic:**
  1. Add it to `js/topics-more.js`.
  2. Create `js/packs/<id>.js`.
  3. Add its `<script>` tag to `index.html` between `<!-- packs -->` and `<!-- /packs -->`.
  4. Run the checker.
- **More scenarios for one of the first 12 topics:** create `js/packs/<that topic id>.js`. The checker allows fewer than 10 scenarios for those topics (`topic.first`).
- **Risky-choice scenarios** (peer pressure, gangs, fights, stealing, scams): the first 10 sit inside Friendship, Conflict, Honesty, Digital and Safety by main skill, as the partner asked. A second batch of 10 filled a topic of its own, Peer pressure and risky choices (`js/packs/risky.js`), inside Everyday Life. New ones can go in either place.
- After any wording change, **regenerate the voice list** (`index.html?lines`, see §14).

### The `CRData` API (browser global, from `data.js`)

`groups`, `allTopics`, `topics` (only topics that have scenarios), `scenarios` (at the current level),
`scenario(id)`, `topic(id)`, `group(id)`, `kind`, `values`, `levels`, `level(id)`, `setLevel(lv)`,
`hasLevel(id, lv)`, `featured`, `add(list)`, `addTopics(list)`, `pack(p)`, `addLevels(o)`, and
`load(list, wording)` (used by the server's `/content.js`). Leveled copies are cached per level, and the
cache resets when content is added.

---

## 5. Architecture at a glance

```
                       ┌────────────────────────────── Browser ──────────────────────────────┐
                       │ index.html                                                          │
                       │  config.js → art.js → data.js → topics-more.js → (content.js from   │
                       │  the DB, or data-faith/levels/packs from files) → audio/voices.js → │
                       │  rush-rules.js → runner.js → qr.js → app.js                           │
                       │                                                                     │
                       │  app.js: hash router, views as HTML strings, one state object,      │
                       │  read-aloud, talk-to-answer, sync to server (or localStorage)       │
                       └───────────────┬─────────────────────────────────────────────────────┘
                                       │ fetch (same origin, cookie cl_session, header X-ChoiceLab: 1)
                       ┌───────────────▼─────────────────────────────────────────────────────┐
                       │ Node 20 + Express (server/index.js), one process on Railway         │
                       │  /api/*  accounts, sessions, workspace + progress, classes, demo,   │
                       │          billing (Stripe), email (Resend), enquiries                │
                       │  /content.js  every scenario from the DB (brotli/gzip, ETag)        │
                       │  /css /js /img /audio  static, fingerprinted ?v=, compressed        │
                       └───────────────┬─────────────────────────────────────────────────────┘
                                       │ pg pool (PG_POOL, default 10)
                       ┌───────────────▼──────────────┐     ┌──────────┐   ┌──────────┐
                       │ Postgres (Railway)           │     │ Stripe   │   │ Resend   │
                       │ PGlite on a dev machine      │     │ checkout │   │ email    │
                       └──────────────────────────────┘     └──────────┘   └──────────┘
```

**Design choices, and why:**
- **No build step, no framework.** Plain ES5 JavaScript in IIFEs that attach globals (`CRData`, `CRArt`, `CRConfig`, `CRGame`, `CRQR`, `CRAudio`). `index.html` works when opened straight from disk with no server, which matters for demos, offline use and simple editing.
- **Views are functions that return HTML strings.** `render()` sets `app.innerHTML`, and events are handled by delegation on `data-act` attributes.
- **One JSON workspace per adult account** (students, classes, assignments), plus one row per student for their progress and sign-in. This keeps the server simple and lets the front end use the same state shape offline and online.
- **Content lives in files and is mirrored into the database.** The files are the source of truth, and they are reviewable in git and checked by a script. The database copy lets the server send the whole library in one compressed, cached response, and allows emergency edits in the database (`edited = true`).
- **Postgres everywhere.** Production uses Railway Postgres. Development and tests use PGlite (Postgres compiled to WebAssembly, in-process), so the SQL is identical and there is nothing to install.

### Run modes (`MODE` in `app.js`)

| MODE | When | Where data is saved |
|---|---|---|
| `static` | Opened from `file://`, or a server without a database, or `/api/me` failed | localStorage (`choiceRipple.v1`), with sample data (the Okafor family and Ms. Rivera's class) |
| `demo` | On the real server after "Try the demo" (`#/demo`) | Sample data resets on a new demo visit. A same-tab refresh can resume practice. Students connected by a demo code keep their link until they disconnect. |
| `guest` | On the real server, signed out | Nothing (an empty state) |
| `adult` | Parent or teacher logged in | The server (`PUT /api/state`) |
| `student` | Student signed in (code + PIN, or class code) | The server (`PUT /api/me`): only their own progress, name and character |
| *(peek)* | "See what students see" tab (`PEEK`) | Nothing is saved |

Start-up (`boot()`): `file:` means `static`. Otherwise it calls `GET /api/me` with a 6-second fallback.
With no database it uses `static`. With no user it uses `demo` (if the demo flag is set) or `guest`. A
signed-in user leads to `GET /api/state`, then `adult` or `student`.

---

## 6. Repository map

| Path | Lines | What it is |
|---|---|---|
| `index.html` | 139 | App shell: header, nav (Home, Student, Parent, Teacher, Pricing), `#acct`, `#modeBar`, `<main id="app">`, crisis footer, script tags in load order |
| `css/styles.css` | 1,622 | All styling. Phone-first, dark (default) and light views, ripple rings, the board and print views |
| `js/config.js` | 66 | Switches (§10) |
| `js/app.js` | 3,066 | Everything the user interacts with: state, sync, routing, views, read-aloud, talk-to-answer, practice flow, parent, teacher, pricing, events, `?lines` |
| `js/data.js` | 861 | Groups, the first 12 topics, the first 32 everyday scenarios, the `CRData` API |
| `js/data-faith.js` | 400 | The first 16 faith scenarios |
| `js/levels-1..6.js` | ~2,900 | Wording for the other levels for the first 48 |
| `js/topics-more.js` | 57 | The 51 later topics |
| `js/packs/*.js` | 56 files, 4.2 MB | One topic per file (51 later topics + 5 extensions of the first topics) |
| `js/art.js` | 943 | SVG characters, scenes, choice and outcome pictures, presets, the character maker |
| `js/rush-rules.js`, `js/runner.js`, `js/course.mjs` | — | Campus Rush gameplay and course rendering |
| `js/qr.js` | 175 | QR code generator (ISO 18004, byte mode, level M, versions 1–10), no dependencies |
| `audio/voices.js` | 9 | `CRAudio`: recorded voices list (empty until one is recorded) |
| `audio/lines.json` | ~60k | Every sentence read aloud, `[key, text]` pairs, for the recorder |
| `server/index.js` | 687 | Express app, all non-billing API routes, static serving, start-up |
| `server/db.js` | 183 | Schema (`SCHEMA`), Postgres pool or PGlite, `tx()` |
| `server/auth.js` | 65 | scrypt hashing, codes, PINs, session tokens, cookies, in-memory rate limiters |
| `server/classes.js` | 123 | Class codes, joining, enrolment, the sample-class generator |
| `server/content.js` | 74 | Reads content files in a VM, seeds the `scenarios` table, builds `/content.js` |
| `server/billing.js` | 272 | Stripe: plans, checkout, portal, webhook, self-check |
| `server/email.js` | 91 | Resend: reset link, password changed, enquiry alert and thanks |
| `server/admin.js` | 76 | Terminal admin commands |
| `server/test.js` | 471 | `npm test`: 129 checks against an in-memory database with fake Stripe and email |
| `tools/check-packs.js` | 240 | Content checker |
| `tools/record-voice.js` | 187 | ElevenLabs recorder |
| `railway.json` | 10 | Start command, health check `/api/health`, restart policy |
| `README.txt` | 669 | The owner-facing manual (plain text, written for a non-developer) |
| `img/` | | Logos (dark and light header), icons, share image, transparent marks |

Ignored by git: `node_modules/`, `.data/` (the local PGlite database), `.env`, `screenshots/` and
`tools/elevenlabs-key.txt`.

Sibling folders outside the repo: `ChoiceLab_Prototype_Download` (the first prototype, untouched) and
`ChoiceRipple_before_redesign` (a snapshot).

---

## 7. The front end in depth

### Script order matters

`config.js` → `art.js` → `data.js` → `topics-more.js` → `data-faith.js` → `levels-1..6.js` → packs →
`audio/voices.js` → `rush-rules.js` → `runner.js` → `qr.js` → `app.js`.

**When the server has a database**, `indexHtml()` rewrites the page before sending it. It removes
`data-faith.js`, the `levels-*.js` files and every pack tag, and inserts `<script src="content.js">`
before `audio/voices.js`. `content.js` calls `CRData.load(list, wording)`, which replaces everything
`data.js` loaded with the database copy. So on the live site the library comes from the database; from
`file://` it comes from the files.

### State

One object, `state`:

```js
{
  v: 1,
  active: 'sid' | null,     // who is practicing on this device (not saved to the server)
  nextId: 3, nextGroup: 3,
  family: ['s1', 's2'],     // the parent's own children
  students: [ { id, name, level, voice, look, avatar, joined, code, pin /*demo only*/, joinedWithCode, sample, fam, famToken } ],
  groups:   [ { id: 'g1', name, kind: 'Class' | 'Small group' | 'ISS / detention group', students: [sid], assigned: [scenarioId], optional: [scenarioId], level, join, joinToken } ],
  assigned: { sid: [ { id: scenarioId, by: 'parent' | 'teacher', g: gid, opt: true } ] },
  teacher:  { name, role: 'Teacher' },
  progress: { sid: { scenarioId: { tries: [ { c: choiceId, at: ISO, note, secs } ], value, took, open } } }
}
```

- `migrate()` brings older saved shapes up to date: string assignments, a missing `family`, a missing `look`, and grade strings turned into levels.
- `load()` and `save()` use localStorage in `static` and `demo` modes. In `adult` and `student` modes, `save()` queues a server sync.

### Sync with the server

- `queueSync()` debounces for 400 ms, then `flush()`.
- **Adults:** `PUT /api/state` sends `{ version, doc (only if it changed), progress (only students whose progress changed) }`. The client keeps JSON snapshots (`sync.doc`, `sync.prog`) to diff.
  - **409** means the workspace was changed on another device. The client loads the server's version and shows "Updated with changes from another device".
  - **403** with `plan` or `limit` means the change was blocked by a plan rule. The client loads the server's version and shows why.
  - Network failures retry with backoff (up to 30 s), and the top-right note says "Not saved yet. Trying again…".
  - New students get their `code` (and a one-time `pin`, kept in `freshPins` and shown until the adult closes the app) from the response.
- **Students:** `PUT /api/me` sends `{ progress, name, look }` when it changed.
- On page close, the last save uses `keepalive`.

### Routing

Hash routes, parsed by `route()` into `{ name, a, b, c }`, and drawn by `render()`:

| Route | View |
|---|---|
| `#/` | `viewHome` |
| `#/library` | `viewLibrary` (one bar per topic, search box, level switcher) |
| `#/runner/demo` | Opens Campus Rush with Alex’s sample reflection and temporary progress. |
| `#/preview/<id>` | `viewPlay(id, 'preview')`: practice without saving. Gated by `membersOnlyPreviews` except the featured two. |
| `#/student` | `viewStudent` (or the picker or sign-in, depending on mode and switches) |
| `#/student/code` | `viewCode`: "I have a code" (5 characters asks for a first name, 6 asks for a PIN) |
| `#/student/profile` | `viewProfileEdit`: the character maker |
| `#/practice/<id>` | `viewPlay(id, 'practice')`: a saved practice |
| `#/done` | `viewDone` |
| `#/parent`, `#/parent/<sid>` | `viewParent`, `viewParentStudent` |
| `#/teacher`, `#/teacher/g/<gid>`, `#/teacher/s/<sid>`, `#/teacher/board/<gid>[/print]` | `viewTeacher`, `viewTeacherGroup`, `viewTeacherStudent`, `viewBoard` |
| `#/pricing[/go/<plan>]`, `#/enquire` | `viewPricing`, `viewEnquire` |
| `#/login`, `#/signup[/<role>]`, `#/forgot`, `#/reset/<token>` | `viewAccount`, `viewForgot`, `viewReset` (the token moves to sessionStorage, out of the address bar) |
| `#/join/<code>` | Puts the code in the code page |
| `#/peek/<gid>` | Starts the "See what students see" tab |
| `#/demo` | Enters the demo |

`render()` also:
- sets the grade level for the page (`D.setLevel`) and the voice;
- keeps a `trail` for Back buttons;
- resets fold-open state per page;
- mounts the game;
- starts class polling (every 4 s on a real class page, 3 s in the demo; skipped while the tab is hidden or the user is typing);
- toggles nav highlighting;
- scrolls to the top.

`softRender()` redraws only when nobody is typing and no practice is open.

### Read-aloud (`Voice`)

- **Device voices:** uses `speechSynthesis`, picking the most natural English voice on the device (Edge "Natural", Google voices in Chrome, enhanced Apple voices) unless an adult chose one for the student. It reads sentence by sentence and highlights each word using boundary events, or estimated timing when those are missing.
- **Recorded voices:** `audio/voices.js` lists them, and each voice's `audio/<voice>/clips.js` maps sentence keys to files and word timings. The clips script is loaded on demand (`Voice.need`).
- **Sentence key:** `lineKey(text)` is two 32-bit FNV-1a hashes of the whitespace-normalized sentence, as 16 hex characters. The same key names the recorded file, so **changing a single character of a sentence makes it a new sentence** that needs recording.
- **Fallback:** anything without a recording (the student's own reflection, their credit total) uses the device voice.
- **Speed:** `SPEEDS`, stored as `choiceLab.speed`.

### Talk instead of typing (`Talk`)

- Uses the Web Speech API's `SpeechRecognition` (Chrome, Edge, Safari), and only when `talkToAnswer` is on. The spoken words go into the reflection box, where the student can fix them.
- Chrome and Edge send audio to Google or Microsoft. Safari uses Apple's dictation. Browsers without it on phones get a tip to use the keyboard's microphone.

### Other front-end pieces

- **Theme:** dark by default. The light view is stored as `choiceLab.theme` and applied before first paint by an inline script in `index.html`.
- **Fonts:** Bricolage Grotesque (headings) and Atkinson Hyperlegible Next (text) from Google Fonts. System fonts are used offline.
- **`?lines`:** `index.html?lines` builds the full list of sentences read aloud (every level × preview and practice × every choice's outcome, reflection and complete page, plus app lines and badges) and offers "Download lines.json".
- **Query switches for viewing without editing config:** `?access=on`, `?members=on`.
- **localStorage keys:**

  | Key | Holds |
  |---|---|
  | `choiceRipple.v1` | Demo and static state |
  | `choiceLab.demo` | Demo flag |
  | `choiceLab.demoSeen` | Last use, for the 3-hour demo timeout |
  | `choiceLab.active.<email>` | Who is practicing on this device |
  | `choiceLab.theme` | Light or dark view |
  | `choiceLab.speed` | Reading speed |
  | (game keys) | Mute, ball, trophies |

  sessionStorage holds `choiceLab.peek` and `choiceLab.reset`.

---

## 8. The server in depth

### Start-up (`start()` in `server/index.js`)

1. `DB.open()` picks the database:
   - `DATABASE_URL` set: Postgres.
   - On Railway without it: no database (demo only, with a loud warning in the log).
   - Locally: PGlite in `.data/pglite`. `LOCAL_DB=memory` gives a throwaway database, and `LOCAL_DB=off` gives none.
   - It retries the connection up to 20 times, 3 s apart.
2. `DB.migrate()` runs `SCHEMA`: every table is `create table if not exists` and every new column is `add column if not exists`. **Migrations are additive and idempotent.** Never write a destructive migration into `SCHEMA`.
3. `content.seed()` (unless `SEED_SCENARIOS=off`) upserts every scenario from the files and logs "Scenarios in the database: N (a added, u updated…)".
4. The server listens on `PORT` (default 8080). Locally, `node server/index.js --port 8780 --memory` works too.
5. `billing.selfCheck()` checks the Stripe keys and prices, and logs any problems.

Unhandled rejections and exceptions are logged, not fatal.

### Middleware and protections

- `trust proxy` is on (Railway terminates TLS), so cookies are `Secure` on https.
- Headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin`, `X-Frame-Options: DENY`, and `x-powered-by` off.
- **CSRF guard:** every non-GET `/api` request must carry `X-ChoiceLab: 1`. A cross-site form cannot add that header. The cookie is also `SameSite=Lax` and `HttpOnly`.
- JSON body limit is 3 MB. Stripe's webhook uses the raw body and is mounted before `express.json`.
- `h()` wraps async handlers, and the error handler returns friendly 400 or 500 messages.

### API reference

| Method + path | Who | What |
|---|---|---|
| GET `/api/health` | anyone | `{ ok, db }`: Railway's health check |
| GET `/api/me` | anyone | Server abilities (`db`, `pay`, `trialDays`, `planRequired`, `mail`) and `who` (adult or student or null) |
| POST `/api/signup` | anyone | `{ name, email, password ≥8, role }` creates an account and workspace, a teacher's first class and its code, and a session |
| POST `/api/login` | anyone | Email and password |
| POST `/api/student/login` | anyone | `{ code, pin }` |
| POST `/api/logout` | anyone | Ends the session |
| GET `/api/state` | signed in | Adult: `{ version, doc, progress }`. Student: only their own slice. |
| PUT `/api/state` | adult | Save the workspace and/or progress (optimistic `version`). Makes codes and PINs for new students, removes deleted students' rows and sessions, removes class codes of deleted classes, and enforces plan and limit rules. |
| PUT `/api/me` | student | Save their own progress, name and character (`look` is validated) |
| POST `/api/password/forgot` | anyone | Emails a one-time link (1 hour). The answer is the same whether or not the account exists, with at most 3 links an hour per account. |
| POST `/api/password/reset` | anyone | `{ token, password }` sets the password, ends adult sessions, and signs in |
| POST `/api/enquiries` | anyone | School Plan enquiry (with a honeypot `website` field) |
| POST `/api/students/:sid/pin` | adult | New PIN. The old one and that student's sessions end. |
| POST `/api/classes/:gid/code` | adult | Get or make the class code |
| POST `/api/join` | anyone | `{ code (5), name }` joins a real class or falls through to a demo class |
| POST `/api/demo/classes` | anyone | A demo browser asks for a real code for its class or child, and gets `{ code, token }` |
| POST `/api/demo/classes/:code/sync` | token holder | Sends class settings, and receives the students who joined and their progress |
| POST `/api/demo/join/:code` | student key holder | A demo student saves their progress and receives the class's practices |
| POST `/api/classes/:gid/sample` | adult in `SAMPLE_STUDENTS` | Adds up to 40 sample students with realistic progress |
| POST `/api/billing/checkout` | adult | Stripe Checkout session (with a trial if eligible) |
| POST `/api/billing/confirm` | adult | After returning from Checkout |
| POST `/api/billing/portal` | adult | Stripe customer portal ("Manage billing") |
| POST `/api/stripe/webhook` | Stripe | Signed events: checkout.session.completed and customer.subscription.created, updated and deleted, customer.deleted |
| GET `/content.js` | anyone | The whole library from the database. Rebuilt at most once a minute, ETag, brotli or gzip, `304` when unchanged. |
| GET `/`, `/index.html` | anyone | The shell, rewritten (see §7) and fingerprinted |
| `/css`, `/js`, `/img`, `/audio` | anyone | Static. js, css, json and svg files over 1 KB are compressed and cached in memory per file. img and audio files are cached for 7 days. |

### Sessions and sign-in (`server/auth.js`)

- **Passwords and PINs** are hashed with scrypt (N=16384, r=8, p=1, 32 bytes), stored as `scrypt$N$r$p$salt$hash`, and compared in constant time. A missing account still runs a dummy verify, so timing doesn't reveal which emails exist.
- **Sessions:** 32 random bytes in the `cl_session` cookie. The database stores only the SHA-256. Adults stay signed in for 30 days and students for 7. Expired sessions are cleaned up as new ones are created.
- **Codes:** the alphabet `ABCDEFGHJKMNPQRSTUVWXYZ23456789` has no 0/O or 1/I/L. Student access codes have 6 characters, class codes 5, so the code page knows which one it is from the length.
- **Lockouts (in the database):** 5 wrong PINs lock that code for 15 minutes, and 10 wrong passwords lock that account for 15 minutes.
- **Rate limits (in memory, per IP):**

  | Action | Limit |
  |---|---|
  | Login | 30 per 15 min |
  | Sign-up | 10 per hour |
  | PIN tries | 120 per 15 min (a whole classroom shares one IP) |
  | Class join | 120 per 15 min |
  | Enquiries | 5 per hour |
  | Forgot password | 10 per hour |
  | Password reset | 30 per 15 min |
  | New demo classes | 60 per 15 min |

### Classes (`server/classes.js`)

- **Joining with a class code:**
  1. Find the class code. If it isn't a real class, try the demo classes.
  2. Check the plan rule.
  3. Lock the workspace row (`for update`).
  4. Reject a duplicate first name in that class (the error suggests adding a last initial).
  5. Check the student limits (the plan limit, and 600 per account).
  6. Add the student at the class's level (the class setting, or the most common level in the class, or middle) and enrol them in everything the class has assigned.
  7. Create their students row (access code and PIN).
  8. Bump the workspace version, start a 7-day student session, and return the class name.
- **`STARTERS = ['joke', 'newschool']`:** a new class starts with these assigned.
- **Demo classes** (`demo_classes` table): a class made in the demo lives in the teacher's browser, but the server keeps a small copy (name, level, practices, joined students and their progress), so students' own devices can join. Only the browser holding the token can read it, and each student device holds its own key. Up to 60 students. Rows are removed 30 days after last use. The parent's "child's own code" in the demo uses the same mechanism with `family: true`.

### Content (`server/content.js`)

- `readFiles()` runs the content files inside a Node `vm` exactly as the browser would. It collects every scenario at middle level plus its `wording` for the other levels, and hashes each.
- `seed()` upserts by id. It updates only when the hash or position changed, never touches rows marked `edited`, and marks scenarios missing from the files `active = false` (never deletes them).
- `script()` emits `CRData.load([...], {...})` for active rows, ordered by position.

### Billing (`server/billing.js`)

- `PLANS`:

  | Plan | Price | Students | Trial |
  |---|---|---|---|
  | family-monthly | $4.99 a month | no limit | yes |
  | family-yearly | $49.99 a year | no limit | yes |
  | school-25 | $249 a year | 25 | no (not offered on the page for now) |
  | school-50 | $499 a year | 50 | no (not offered on the page for now) |

  A plan is offered only if its `STRIPE_PRICE_*` variable is set.
- **Paid** means the `billing_status` is active, trialing or past_due, or the account has `plan = 'member'` (set by hand), or its email is in `MEMBER_EMAILS`.
- One free trial per account (`trial_used`). The card is taken at checkout and first charged when the trial ends.
- **Master switch:** `payments` in config or `PAYMENTS=on|off`. While it is off, nothing can be bought and `requirePlan` is ignored.
- Card data never touches ChoiceLabs: Stripe hosts Checkout and the portal.

### Email (`server/email.js`)

Resend, over plain `fetch` with a 15 s timeout. It sends a reset link, a password-changed notice, the
enquiry alert (to `EMAIL_TO`, with reply-to set to the school) and an enquiry thank-you. It is off
unless `RESEND_API_KEY` and `EMAIL_FROM` are set. Without it, the Log in page says to contact
ChoiceLabs.

### Admin CLI (`npm run admin -- …`)

| Command | Does |
|---|---|
| `list` | Accounts and their students |
| `reset-password <email>` | Prints a temporary password |
| `set-plan <email> member` | Full access without paying (how schools get access today) |
| `enquiries` / `enquiries all` | School Plan enquiries waiting for a reply (or every one) |
| `answered <n>` | Marks enquiry #n answered |
| `stripe-check` | Runs the Stripe self-check |
| `seed` | Re-copies scenarios from the files now |
| `sample-class <email> [n]` | Fills that teacher's first class with n sample students (30 by default) |

---

## 9. Data model

```
accounts ─┬─< workspaces (1:1, account_id PK)         doc jsonb, version int
          ├─< students (account_id, sid) PK            code unique, pin_hash, progress jsonb, failed_pins, locked_until
          ├─< sessions (token_hash PK)                 sid null = adult session, sid set = student session
          ├─< password_resets (token_hash PK)
          ├─< class_codes (code PK, unique(account_id, gid))
          └─< enquiries (account_id nullable)
demo_classes (code PK)   token_hash, data jsonb, 30-day expiry
scenarios (id PK)        position, topic, data jsonb, wording jsonb, source_hash, active, edited
```

- **`accounts`** columns: id, email (unique, lowercased), name, role (parent or teacher), password_hash, plan (`free` or `member`), failed_logins, locked_until, created_at, last_login_at, and the Stripe fields (stripe_customer_id, stripe_subscription_id, billing_plan, billing_status, billing_renews_at, billing_cancel_at_end, billing_updated_at, trial_used).
- **`workspaces.doc`** is the `state` shape from §7 without `progress`, `active` or PINs (`cleanDoc`). It is validated by `badDoc`:
  - at most 600 students and 300 groups;
  - at most 2.5 MB;
  - student ids match `^[A-Za-z0-9_-]{1,24}$`;
  - names are 1–80 characters.
- **`students.progress`** is one student's `{ scenarioId: { tries, value, took, open } }`, at most 400 KB.
- **The student id** (`sid`) is unique only within an account (`s1`, `s2`, … made by `nextSid`). Sample students are `s…` too. In the demo, joined students are `d<code><jN>`.
- **Cascade:** deleting an account deletes its workspace, students, sessions, resets and class codes. Enquiries keep the row, with `account_id` set to null.

---

## 10. Switches and environment variables

### `js/config.js` (read by the browser, and by the server for `payments` and `requirePlan`)

| Switch | Default | Meaning |
|---|---|---|
| `studentAccess` | false | Demo and no-server only. When true, students type a code and PIN instead of picking from a list. The real site always uses codes. Preview it with `?access=on`. |
| `membersOnlyPreviews` | **true** | Only the two featured previews open for visitors. Others show "Unlock" and lead to Pricing. Paid and member accounts open everything. Preview it with `?members=on`. |
| `paidMember` | false | Unlocks everything for everyone (for a local copy) |
| `payments` | false | Stripe master switch (overridden by `PAYMENTS`) |
| `requirePlan` | false | When true, adults need a plan or trial to add students, assign practices and see reports (overridden by `REQUIRE_PLAN`, and only works while payments are on) |
| `sportsGame` | true | The step 3 game |
| `talkToAnswer` | true | The "Talk instead of typing" button |
| `bibleVersion` | '' | '' is automatic (NIrV for K–5, NIV otherwise). Otherwise one of NIV, NIRV, KJV, NKJV, ESV, NLT. |
| `contactEmail` | '' | Where Pricing's "Contact us" buttons write to |

**House rule:** new features that are "for later" ship as switches here, **off by default**, with a
comment explaining what true and false do.

### Railway variables (set by the owner in Railway, never in code)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}`. Without it the site is demo only. |
| `PGSSL=require` | Only when connecting through Railway's public database address |
| `PG_POOL` | Connection pool size (default 10) |
| `SEED_SCENARIOS=off` | Don't copy scenarios on start |
| `PAYMENTS=on/off` | Overrides `payments` |
| `REQUIRE_PLAN=on/off` | Overrides `requirePlan` |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe keys |
| `STRIPE_PRICE_FAMILY_MONTHLY`, `STRIPE_PRICE_FAMILY_YEARLY` | Stripe price ids for the Family Plan |
| `STRIPE_PRICE_SCHOOL_25`, `STRIPE_PRICE_SCHOOL_50` | Not used on the page yet |
| `STRIPE_TAX=on` | Stripe Tax at checkout |
| `FAMILY_TRIAL_DAYS` | Default 7, and 0 turns the trial off |
| `PUBLIC_URL` | The return address for Stripe and email links, if different |
| `MEMBER_EMAILS` | Comma-separated emails that get everything without paying |
| `SAMPLE_STUDENTS` | Comma-separated emails that see "Add 30 sample students" |
| `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_TO`, `EMAIL_REPLY_TO` | Email |
| `PORT` | Set by Railway |

---

## 11. Running, testing and deploying

### Locally (Node 20+)

```powershell
npm install
npm start                                   # http://localhost:8080, data in .data/pglite
node server/index.js --port 8780 --memory   # throwaway in-memory database
npm test                                    # 129 checks, in-memory PGlite, fake Stripe and Resend
node tools/check-packs.js                   # content checker
node --check js/app.js                      # quick syntax check after editing
```

- Opening `index.html` directly from disk runs the no-server demo (`static` mode).
- The Claude desktop app has preview configurations in `ChoiceLab\.claude\launch.json`:
  - `choicelab-server` runs the real server with an in-memory database on port 8780;
  - `choice-ripple` is the static demo on port 8765.
- **The server fingerprints static files once per process**, so restart the preview server after editing js or css, or the browser keeps the old file.

### What `npm test` covers (`server/test.js`)

Content served from the database (`/content.js`, compression, `304` for repeat visits), server code
not being served, the `X-ChoiceLab` header guard, sign-up and login, wrong-password and wrong-PIN
lockouts (an unknown code gets the same message as a wrong PIN), saving workspaces and progress,
version conflicts, access codes and PINs (made, never stored in the workspace, reset, old sessions
ended), one account never seeing another's students, students saving only their own data, the
payments switch, plan rules with a fake Stripe (checkout, one trial per account, webhook updates,
cancelling, member and `MEMBER_EMAILS` access), School Plan student limits, `requirePlan` on and off,
a teacher's first class and class codes, joining (duplicate names), the sample-class tool, demo
classes and demo child codes, enquiries, and password reset by email (one use, 1 hour, at most 3 an
hour, other sign-ins ended, and the message when Resend isn't set up).

### Deploying

1. Get the owner's explicit go-ahead to deploy (see §16).
2. `git add` only the files you changed, commit with a clear message, and end it with the Co-Authored-By trailer.
3. `git push origin main`. Railway builds and restarts in about 30–70 seconds. The health check is `/api/health` with a 120 s timeout, and the server restarts on failure up to 5 times.
4. Verify on the live site **without signing in**: fetch `https://mychoicelabs.com/` and the served `js/app.js` and look for your change, or check `/content.js`'s header comment ("from the database (N)").
5. Phones that already have the page open need a refresh.

There is no staging environment. The live site is production, with real teachers testing on it.

---

## 12. Scale: what it handles today and how to grow it

### How it is already built for scale

- **The server is stateless apart from small caches.** Sessions are in Postgres, not memory, so any process can serve any request.
- **Content is served once and cached:** an in-memory copy is rebuilt at most once a minute, precompressed (brotli or gzip) and cached per encoding, with ETag and `304` responses. Static js and css are compressed once per file version. Every asset URL carries a content fingerprint (`?v=`), so deploys never mix old and new files.
- **Writes are small and isolated.** Progress is one row per student, so a class of students finishing practices writes to different rows. Only roster or assignment changes rewrite the workspace document.
- **Optimistic concurrency** (`version`) avoids lost updates without long locks. Joins and saves take a short `for update` lock on one workspace row.
- **Postgres from day one,** with indexes on every lookup path: primary keys, unique `students.code`, `class_codes.code`, `sessions.token_hash` and `sessions_expires`.
- **Hard caps** stop runaway documents: 600 students and 300 groups per account, a 2.5 MB workspace, 400 KB of progress per student, 60 students per demo class, and a 3 MB request body.
- **Clean failure modes:** the database retries on start, Stripe has timeouts and retries, email failures are logged and never block the request, and the site still serves the demo with no database.

### What one instance can handle (rough guide)

These are estimates from the design, not load-test results. **No load test has been run yet.**

- **Reads:** most traffic is static files, cached and compressed. One Railway instance (Node, single thread) can comfortably serve hundreds of concurrent classroom users.
- **Writes:** a busy class of 30 sends about 30 small progress writes per few minutes. Thousands of active students per instance is realistic.
- **The heaviest thing per visitor is the library:** **3.85 MB of JavaScript (about 720 KB brotli, 1.09 MB gzip)** sent to every device on first visit, including students who only need their assigned practices. Repeat visits get a `304`.

### Bottlenecks, in the order they will bite

| # | Bottleneck | Why | Fix |
|---|---|---|---|
| 1 | **The whole library goes to every device** | 720 KB compressed is heavy for school Wi-Fi and older Chromebooks, and it grows with every pack (about 7 KB compressed per scenario) | Split `/content.js` by level, and load a topic only when it is opened. Students get only their assigned scenarios plus metadata, and the library loads topic text on demand. |
| 2 | **The class page polls the full state every 4 s** | `GET /api/state` returns the whole workspace **and every student's progress** for the account. A teacher with 150 students and a projector open all day sends large responses many times a minute. | A lightweight `GET /api/classes/:gid/changes?since=version` (or a `updated_at` check that returns `304`), Server-Sent Events, or longer polling intervals when nothing changes |
| 3 | **In-memory rate limiters** | They reset on restart and are not shared between instances, so they don't protect a multi-instance deploy | A Postgres table (or Redis) keyed by IP and action, before adding a second instance |
| 4 | **The workspace is one JSON document** | Every roster or assignment change rewrites it in full, and two adults saving at once get conflicts. A school with many teachers can't share students. | Normalize into tables (`classes`, `enrolments`, `assignments`), keeping the document as a cached view. Needed anyway for schools and shared students (§15). |
| 5 | **Audio served from the app** | Each voice is about 60,000 sound files. Committing them bloats the repo and every deploy, and the Node process serves them. | Put recorded audio in object storage (Cloudflare R2, S3 or Azure Blob) behind a CDN, and point `clips.js` at it |
| 6 | **Seeding on every start** | 568 upserts in one transaction is fine now, but slows start-up as the library grows | Skip rows by comparing a single overall hash first, or seed only on deploy (`SEED_SCENARIOS=off`, plus `npm run admin -- seed`) |
| 7 | **The `who()` query on every API call** | It joins sessions and accounts, plus a student-exists check | Fine to thousands of requests a second on Postgres. Cache per request (already done) and add a short in-memory cache if needed. |
| 8 | **Single process** | There is no horizontal scaling configured | After #3, Railway replicas work, because sessions are in the database and caches are per process |

### Growth plan by stage

- **Up to about 50 schools (now to pilot):** current design. Add uptime monitoring on `/api/health`, Postgres backups (Railway snapshots), and error logging. Do the first load test (k6 or Artillery) with a 30-student join and practice run.
- **Up to about 500 schools:** fixes #1, #2 and #3. Audio on a CDN (#5). Two or more replicas. Database connection pooling sized to the replicas (`PG_POOL` × replicas below the Postgres limit).
- **Districts:** normalized school data (#4), with school, district and roles (teacher, counselor, admin); single sign-on (Google and Microsoft for Education, Clever, ClassLink); rostering import (OneRoster CSV or API); data export and deletion tools; audit logs; and a data processing agreement and regional hosting.

---

## 13. Security, privacy and children's data

- **No child email or password anywhere.** Children are identified by an adult-chosen name, a code and a PIN (hashed).
- **Codes and PINs:** PINs are shown only right after they are made. Adults can make a new PIN at any time, which ends the student's sign-ins.
- **Teacher-only labels:** group names and kinds (for example "ISS / detention group") are never shown to students or parents.
- **Students write only their own data:** `PUT /api/me` writes progress, name and validated `look` only.
- **Secrets:**
  - Stripe, Resend and the database live in Railway variables.
  - The ElevenLabs key lives in `tools/elevenlabs-key.txt` (gitignored) or `ELEVENLABS_API_KEY`.
  - **Never commit a key, never paste one into code, chat or a document.**
- **Talk to answer:** Chrome and Edge send the student's speech to Google or Microsoft. This is stated in `config.js`, and the privacy policy must say it too.
- **Crisis line** in every page footer (988 in the U.S.).
- **Before real families sign up:**
  - publish a privacy policy and terms;
  - check COPPA (U.S., children under 13) and FERPA for schools, plus state student-privacy laws;
  - write a refund and cancellation policy before payments go live;
  - provide account deletion in the app (not built yet; today it is done by hand in the database);
  - sign data processing agreements with schools.

---

## 14. Recorded voices and their cost

### How recording works

1. `index.html?lines` lists every sentence read aloud, then you save it as `audio/lines.json`.
2. `node tools/record-voice.js --list-voices` shows the voices on the ElevenLabs account.
3. `node tools/record-voice.js --voice <id> --name "Name"` counts what would be recorded. **Nothing is sent and no credits are used.**
4. Add `--limit 20 --go` to try 20 sentences, then `--go` (optionally `--about "warm, calm"`) for the rest. Sentences already recorded are skipped, so it can be stopped and rerun.
5. The voice appears first in every voice list ("Recommended: Name (recorded)").

Options: `--model` (default `eleven_multilingual_v2`), `--format` (default `mp3_44100_64`). Files are
written to `audio/<voice name>/`, with `clips.js` mapping keys to files and word timings.

### How much there is to record (measured 11 Dec 2026)

- **60,938 sentences, 2,885,597 characters** for one voice, covering every scenario at every level, preview and practice, plus app lines.
- That is about 5,000 characters per scenario (3 levels × situation, 3 choices × outcome, reflection and closing).
- The saved `audio/lines.json` is from before the 20 newest scenarios (60,084 sentences, 2,849,373 characters). **Regenerate it before recording.**
- One grade level alone is roughly a third of the total.

### Cost of one voice (provider prices change, so check before buying)

| Provider | Rate | All 2.9M characters |
|---|---|---|
| ElevenLabs Multilingual v2 (tool default) | 1 credit per character | About 2.89M credits. The Pro plan (500k credits a month, $99) takes about 6 months, about $600 in total. |
| ElevenLabs Flash or Turbo | 0.5 credit per character | About 1.44M credits, about 3 months of Pro |
| Azure AI Speech, neural voices | About $15–16 per 1M characters, pay as you go (from memory, not confirmed) | **About $45–50 one-time.** The free tier gives 0.5M characters a month. HD voices cost more. |

Each extra voice costs the same again. Later wording changes cost only the new sentences: 10 new
scenarios are about 36k characters.

### Options to cut cost (not built yet)

- Record one grade level, or chosen topics, at a time: add filters to `?lines` and the recorder.
- Add Azure as a second provider in `record-voice.js`. It uses the same `lines.json` and the same `clips.js` format, and needs word-boundary timings from Azure's synthesis events.

---

## 15. Future plan

What is planned, roughly in order. None of these is promised: check with the owner before starting.

### Near term (product)

1. **A recorded voice** for natural read-aloud on every device. Decide between ElevenLabs and Azure (§14), regenerate `lines.json`, consider recording one level first, and host the audio on a CDN.
2. **A front-page demo video** (part of the onboarding plan): a short walkthrough so testers understand the concept without help.
3. **Launch payments:** test Stripe end to end in test mode, then live mode; set `PAYMENTS=on`; decide on `REQUIRE_PLAN`; publish terms, refund policy and privacy policy; set `contactEmail`.
4. **School Plan:** currently by enquiry, with access given by `set-plan member`. Later, self-serve School Plan checkout (the code exists, the page buttons don't), and seat limits.
5. **More scenarios:** keep adding packs. When there are enough risky-situation scenarios, add a **Peer Pressure & Risky Choices** topic inside Everyday Life (the partner's instruction: not a separate "Outside Influences" section).
6. **Onboarding polish:** a QR scan test on real phones, the sample-class switch (`SAMPLE_STUDENTS`) for sales demos, and keeping all three front-page doors obvious.

### Not built yet (from README and feedback)

- Deleting an account from the app.
- **One student shared** between a parent's account and a teacher's account. Today each account has its own students, which needs the normalized model (§12 #4).
- Teacher co-owners of a class, and school admins.
- Student-facing history of past reflections (beyond the complete page).
- Translations: the content is English only, and the voice list filters to English voices.
- Notifications: email to parents when an assignment is done, and weekly summaries.

### Platform and scale work (see §12)

Content split by level and topic, a lightweight class-change endpoint, a shared rate limiter, a CDN for
audio, uptime monitoring, backups, error tracking, load tests, and later SSO and rostering for districts.

### How requests arrive

- The owner relays feedback from the partner (TeachersVIP) as screenshots and short messages.
- The owner keeps a running change list in a Google Doc ("ChoiceLabs Revisions"). New items go at the top, and many items repeat ones already built.
- Testers use the live site on phones, often with their own children ("tested on nephews").

---

## 16. Things agents must know

These rules come from the owner and from experience on this codebase. Follow them every session.

### Working with the owner

- **Commit and push only when the owner explicitly says so** ("deploy", "yes, deploy", "commit and push"). Approval for one deploy does not carry over to the next change. Ask each time.
- **Never deploy to test.** There is no staging, so test locally.
- **Never create accounts or sign in on the live site.** For local tests, use `example.test` emails and generated passwords on localhost only.
- **Check lists against what is built.** Owner and partner lists often repeat finished items. Build only the gaps, and say which items were already there.
- **Future features go behind switches** in `js/config.js`, off by default, with a comment.
- **Anything a child must do must be visually obvious.** No quiet hints, small grey links or hover-only cues. Use big buttons, bold labels like "READ THE SCENARIO" and "CHOOSE BELOW", and outlined boxes.
- **No "test mode", "beta" or "demo signage" wording** in the product (the demo's own Leave link is fine).
- **The owner may follow along remotely** on a phone. Keep messages self-contained, with the question and choices in plain text.

### Secrets and privacy

- Never type, print, commit or repeat API keys, passwords or card numbers. The owner sets Railway variables.
- The ElevenLabs key file is gitignored. Never `git add -A` without checking `git status` first.
- Don't put personal data (emails, names of real children) in code, commits, docs or test fixtures.

### Editing on this machine (Windows)

- **Bash heredocs that contain quote marks fail** in this shell. For multi-line or quote-heavy edits, write a small Python patch script in the scratchpad that asserts each `old` string occurs exactly once, then writes the file. Run it with `python -I script.py <file>`.
- `js/app.js` and `css/styles.css` have **very long lines**. Exact-match replacements are more reliable than line-based edits. Re-read before editing after a script touched the file.
- When a patch inserts JavaScript with backslash sequences (`\b`), check that no control characters slipped in (`grep -c $'\x08'`).
- After an edit: `node --check js/app.js`, `npm test`, and `node tools/check-packs.js` for content changes.
- Line endings: git warns that LF will be replaced by CRLF. That is harmless.

### Previewing and verifying

- Use the `choicelab-server` preview (in-memory database, port 8780) for anything involving accounts, and `choice-ripple` (port 8765) for the static demo.
- **Restart the preview server after editing js or css** (fingerprints are computed once per process).
- Entrance animations make screenshots look blank, so inject a no-animation style first. The browser pane is often hidden, so `requestAnimationFrame` barely runs. To test the game, stub `requestAnimationFrame` with a manual queue and dispatch `PointerEvent`s on `.sg-stage`.
- `#/preview/<id>` redirects to Pricing for non-featured scenarios while `membersOnlyPreviews` is on (there is no query switch that turns it off). Sign in locally as an account listed in `MEMBER_EMAILS`, set `paidMember: true` temporarily (never commit it), or draw the pictures directly with `CRArt.scene`, `choicePic` and `effectPic` on a test page.
- After testing: clear localStorage (so the sample data comes back), reset any viewport emulation, and stop the preview servers you started.
- Check phone width (375 px) for anything visible: teachers test on phones.

### Content

- Follow §4's writing rules, and run the checker until it reports 0 errors.
- Match pictures to text: named boys get k4 or k5 (not k2), and check pronouns at every level.
- Safety-sensitive scenarios (gangs, fights, scams, stealing, abuse) must always offer a strong choice that involves a trusted adult or leaving safely. Keep them age-appropriate, with no graphic detail, and never give instructions for the risky behaviour itself.
- After any change to read-aloud text, regenerate `audio/lines.json`. The `?lines` page is too large to return through browser tools, so post it from the page to a one-off local receiver that writes the file.
- Keep counts in `README.txt` and this guide in step with the library.

### Code conventions

- ES5 in the browser (`var`, `function`, no build step). Keep it working from `file://`.
- Views return HTML strings. **Escape everything user-typed** with `esc()`. Events go through `data-act` delegation.
- Comments are plain English explaining *why*, written so the owner (not a developer) can follow them. `README.txt` is written the same way, so keep that style.
- Server: `'use strict'`, parameterized SQL only (`$1, $2`), JSON as text with `::jsonb`, additive migrations in `SCHEMA` only, and every async route wrapped in `h()`.
- Don't add dependencies lightly. The server has three (express, pg, stripe), and that simplicity is deliberate.
- Keep the repo and folder names (ChoiceRipple, ChoiceLab) and the `choiceRipple.v1` storage key.

### Commit message format

A short title in plain words, a body explaining what changed for users, and this trailer:

```
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

---

## 17. Known gaps and stale spots

- **`README.txt` counts** were brought up to date on 13 Dec 2026 (568 scenarios, 63 topics). Check them again whenever scenarios are added.
- **`README.txt`'s voice estimate is stale:** it says about 214,000 characters per voice. It is now about **2.9 million**, because the library grew and every level is counted.
- **`audio/lines.json` is stale:** it lacks the 10 scenarios added on 11 Dec 2026.
- **No load test, monitoring, error tracking or documented backup routine yet** (§12).
- **No account deletion in the app** and **no published privacy policy** yet (§13).
- **The School Plan prices in `billing.js`** ($249 and $499 a year) are placeholders. The page shows "by enquiry".
- **Class polling** sends full state every 4 s (§12 #2).

---

## 18. Glossary

| Term | Meaning |
|---|---|
| Scenario, practice, Lab | One illustrated situation with three choices. "Lab" appears in some button text ("assign Labs"). |
| Pack | One file in `js/packs/` holding one topic's scenarios with all levels |
| Level | Reading level: early (K–2), upper (3–5), middle (6–8), high (9–12, faith only), adult (faith only) |
| Kind | strong (helps), mixed (partly helps), risky (makes it harder) |
| Act | Which choice picture to draw (`ACTS` in `art.js`) |
| Workspace / doc | An adult account's JSON: students, groups, assignments |
| sid | A student id inside one account (`s1`, `s2`, …) |
| gid | A group (class) id inside one account (`g1`, …) |
| Access code | A student's personal 6-character code (with a PIN) |
| Class code | A class's 5-character join code (with a first name) |
| Demo class | A class made in the demo, mirrored on the server so students' own devices can join |
| Peek | "See what students see": a read-only student view of a class |
| Featured | The two free previews: `joke` (Everyday) and `newschool` (Faith) |
| Starters | Practices a new class starts with (the same two) |
| Courage Credits | 20 per finished practice |
| Member | An account given full access by hand (`set-plan member`) or through `MEMBER_EMAILS` |
| Fingerprint | `?v=<sha1>` added to asset URLs so browsers fetch new files after a deploy |
| `?lines` | The page that lists every sentence read aloud, for voice recording |
