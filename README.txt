ChoiceLab
=========
A practice app for students and the adults who support them. Students
practice real-life situations, choose how they would respond, see what could
happen, and write a short reflection. Parents and teachers assign practice
and follow each student's progress.

Two ways to run it
------------------
1. The demo, with no server: double-click index.html (any modern
   browser). Sample students and classes, saved only in that browser.
   Keep the css, js and audio folders beside index.html.
2. The real site, with accounts (see "Running on Railway" below): parents
   and teachers create accounts with an email and password, students sign
   in with an access code and a 4-digit PIN, and everything is saved in a
   Postgres database. The demo is still one tap away ("Try the demo").

To run the real site on your own computer (needs Node 20 or newer):
  npm install
  npm start            (http://localhost:8080, data kept in .data/)
  npm test             (checks sign-up, saving, codes and PINs, lockouts)

What's inside
-------------
index.html          App shell
css/styles.css      Styling (phone-first; dark and light views, ripple rings)
js/data.js          Sections, the 12 topics, the three grade levels, and the
                    32 Everyday Life scenarios
js/data-faith.js    The 16 Faith and Spiritual Growth scenarios
js/levels-1.js to   The same 48 scenarios reworded for Grades 3-5 and for K-2
js/levels-4.js      (the wording in data.js and data-faith.js is Grades 6-8)
audio/voices.js     The recorded read-aloud voices (empty until one is recorded)
audio/lines.json    Every sentence the app reads aloud, for the recorder
tools/record-voice.js  Records those sentences with an ElevenLabs voice
js/art.js           Anime-style art drawn as SVG: characters, scenes, and a
                    picture for every choice and its outcome
js/app.js           Profiles, the practice flow, parent and teacher views
js/config.js        Switches you can turn on or off (see "Switches" below)
server/index.js     The server: accounts, sign-in, saving, the scenarios
server/db.js        The database tables (Postgres)
server/content.js   Copies the scenarios from the content files into the
                    database, and serves them to the app from there
server/auth.js      Passwords, PINs, sessions, limits on wrong tries
server/admin.js     Account tools for a terminal (see below)
server/test.js      npm test
railway.json        How Railway starts and checks the server

The library: 48 scenarios, 12 topics, 4 scenarios in each
---------------------------------------------------------
Everyday Life (32)
  Bullying and exclusion · Conflict and anger · Friendship and peer
  pressure · Digital choices and social media · Honesty and integrity ·
  Emotions and self-control · Communication and respect · Safety and
  asking for help
Faith and Spiritual Growth (16)
  Fear and trusting God · Prayer and patience · Forgiveness and grace ·
  Identity, purpose, and doing what is right

Students see only the practices assigned to them, plus any optional ones a
parent or teacher makes available. Parents and teachers can browse and
preview the whole library ("Browse the full library").

Grade levels
------------
Every student profile has a grade level, chosen by the parent or teacher
who creates it:
  Early elementary   K-2
  Upper elementary   Grades 3-5
  Middle school      Grades 6-8
It sets the reading level of every practice the student opens: the
situation, the three choices, what could happen, the next step, the
reflection question and the closing line are all written separately for
each level (shorter sentences and simpler words for younger students). The
people, the pictures, the three choices and which choice helps are the same
at every level, so a class can still talk about one scenario together.
A parent or teacher can change the level later under "Grade level and
voice" on the student's profile; the student cannot. In the library and in
any preview, adults can switch the grade level to read each version.

How it works
------------
Home     "See how it works" previews a scenario without saving anything.
         Two free previews: one Everyday Life, one Faith-based.
Student  Pick a profile -> Up next. Each practice has five steps, and a
         student has to finish each one before the next opens:
           1 Situation          the scenario, its picture, and Listen
           2 Your choice        three options, each with a picture
           3 What could happen  the choice beside its likely outcome
                                (cause and effect), kept apart from...
           4 Reflect            why they chose it and what they might do
                                next time, in at least 10 words (the count
                                is red until there are 10), and one word
                                for what mattered most ("Choose one to
                                finish"). Both are needed to finish.
           5 Complete           the last page: "Scenario complete (5/5)",
                                a message for that choice, a picture of a
                                helpful outcome with the student in it,
                                20 Courage Credits, their own reflection,
                                then "Continue to next scenario" or
                                "Return to assignments"
         Read-aloud is on every step, and each word is shaded and
         underlined as it is read.
         On each step, the part to read sits inside an outlined box.
         While a practice is open, the Student / Parent / Teacher tabs at
         the top are put away.
         Students cannot switch to another student, change the grade level
         or change the voice. To change who is practicing on a device, a
         parent or teacher opens that student's profile and taps
         "Open <name>'s practice".
         One practice at a time: once a student has made a choice, that
         practice shows "Started" and the others are locked until its
         reflection is finished. Coming back later picks it up at step 3.
         Every practice in the student's list shows who it is from and
         whether it is Not started, Started or Done.
         "Edit my character" lets a student make their character look like
         them (skin tone, hair or head covering, colours, top, glasses).
         That character is drawn as "you" in the scenes, in the picture for
         each choice, and in what could happen.
         Courage Credits: 20 for each finished practice, the same for every
         choice. They celebrate practice, not perfect answers.
Parent   "Add a student" asks for a name, a grade level and the read-aloud
         voice that suits the student (with "Hear it").
         Your students -> Open profile. The profile is short: the numbers,
         then "Assigned and waiting" (who assigned each practice and
         whether it is Not started or Started). Five sections open when
         you want the detail: Completed practices (the choice made, what
         the student read and wrote, a question to talk about), How <name>
         is choosing, Progress by topic, Assign practice, and Grade level
         and voice.
Teacher  Your classes and groups -> open one. "Assign practice to
         everyone" is the button at the top. Under the numbers,
         "Assigned to this class" lists every assigned and optional
         scenario with how many students are done, started and not
         started, and a Remove button. Then the roster, and how the class
         is choosing on each assigned scenario (with a class discussion
         question). Open a student for the same profile a parent sees.
         Groups can be a class, a small group, or an ISS / detention
         group; that label and the group's name appear only in the
         teacher view, never to students or parents.
         Removing a student from a group and deleting a group both ask for
         confirmation first.
         Adding a new student to a class asks for their grade level.
Pricing  "Pricing" in the top menu. Family Plan: $4.99/month or
         $49.99/year. School Plan (Founding Pilot): up to 25 students
         $249/year, up to 50 students $499/year, more than 50 contact us.
         Nothing can be bought yet; see contactEmail under Switches.
View     The button at the top right switches between the dark view and
         the light view. The choice is remembered in that browser.
Assign   "Assign practice" is on every student card (Parent page) and every
         class or group card (Teacher page), and again inside each
         student profile and class page. On a class page, "Assign to"
         chooses everyone in the class or just one student.
         What is assigned shows under "Up next" for the student and under
         "Assigned and waiting" for the parent or teacher.
         Pick the type of practice (Everyday Life or Faith-based), then
         "Assign" a practice (it goes into the student's Up next) or mark
         it "Optional" (available, not required). Students see who each
         practice is from.
Back     Every parent and teacher page has a Back button that returns to
         the page you came from.

Switches
--------
js/config.js holds the app's switches. Open it in Notepad, change the
value, save, and reload the page.

studentAccess (off by default): only for the demo and the no-server
version. On the real site, students always sign in with their code and PIN.
  Off  Students pick their profile from a list.
  On   Students type their own access code and 4-digit PIN to open only
       their profile, and get a "Sign out" button. Each
       student's profile in the parent and teacher views gains a
       "Student sign-in" section with the access code, the PIN (hidden
       until "Show PIN"), a "Reset PIN" button, and a sign-in link.
  To look at it without editing the file, add ?access=on to the address
  before the #, for example  index.html?access=on#/student
  Every student already has a code and PIN saved, so turning the switch
  on later needs no other change.
  In the demo the PIN is a preview of the flow, not real protection: the
  Parent and Teacher tabs are open to anyone using the browser.

membersOnlyPreviews (off by default): for when the website is officially up.
  Off  Anyone can preview every scenario in the full library.
  On   Only the two free previews open (one Everyday Life, one
       Faith-based). Every other scenario in the library shows
       "Members only" and leads to the Pricing page.
  To look at it without editing the file, add ?members=on to the address
  before the #, for example  index.html?members=on#/library
  On the real site, an account on the "member" plan can open every
  preview (npm run admin -- set-plan <email> member). There is no payment
  yet, so the plan is set by hand. paidMember: true unlocks everything for
  everyone.

contactEmail (empty by default): the address the "Contact us" buttons on
  the Pricing page write to. While it is empty, the Pricing page says
  sign-up opens when ChoiceLab launches.

Accounts and sign-in (the real site)
------------------------------------
Parents and teachers: "Log in" at the top right, or the Parent and Teacher
tabs, lead to Log in and Create an account (name, Parent or Teacher, email,
password of at least 8 characters). A new account starts empty. Each
account has both the Parent and the Teacher view; a teacher's students
show "From <name>" on their assignments.
Students: the Student tab asks for the access code and PIN. A student
signed in this way sees only their own practice; the Parent, Teacher and
Pricing tabs are hidden, and "Sign out" is at the top right.
Codes and PINs: when an adult adds a student, the server makes a code no
one else has and a 4-digit PIN, and the student's profile shows both under
"Student sign-in". The PIN is stored scrambled (hashed), so it is shown
only right after it is made; "Make a new PIN" gives a new one, ends the
student's open sign-ins, and the old PIN stops working. The sign-in link
(#/join/CODE) opens the sign-in page with the code filled in.
Wrong tries: 5 wrong PINs lock that code for 15 minutes; 10 wrong
passwords lock that account for 15 minutes; each device also has a limit.
On a shared device, adults can still tap "Open <name>'s practice" on a
profile to let a student practice while the adult is logged in.
Saving: every change is saved to the server within a second ("Saved" at
the top right). If the same account was changed on another device first,
ChoiceLab loads that version and says so.
Sessions last 30 days for adults and 7 days for students.
Not built yet: password reset by email (use the admin tool below),
payments, deleting an account from the app, one student shared between a
parent's account and a teacher's account (today each account has its own
students), QR codes.
Children's data: before real families sign up, check the rules that apply
where you operate (in the U.S., COPPA for children under 13) and publish a
privacy policy.

Running on Railway
------------------
1. In Railway: New Project -> Deploy from GitHub repo -> ano4l/ChoiceRipple.
2. In the same project: + New -> Database -> PostgreSQL.
3. Open the ChoiceRipple service -> Variables -> New Variable:
     DATABASE_URL = ${{Postgres.DATABASE_URL}}
   (Railway offers it as a reference to the Postgres service.)
4. Settings -> Networking -> Generate Domain, for the site's web address.
5. Deploy. The log should say "Scenarios in the database: 48 (48 added …)"
   and "ChoiceLab is running … with a postgres database".
On every start the server creates its tables if they are missing and
copies the 48 scenarios from the content files into the database table
`scenarios`; the app then loads them from the database. Changing a
scenario in the files updates the database on the next deploy. To protect a
scenario edited directly in the database, set its `edited` column to true.
Without DATABASE_URL the site still runs, as the demo only.
Optional variables: SEED_SCENARIOS=off (don't copy the scenarios on
start), PGSSL=require (only when connecting through Railway's public
database address).
Admin tools (Railway: `railway ssh` into the service, then):
  npm run admin -- list                      accounts and their students
  npm run admin -- reset-password <email>    prints a temporary password
  npm run admin -- set-plan <email> member   unlocks members-only previews
  npm run admin -- seed                      copies the scenarios again now

Recorded voices (ElevenLabs)
----------------------------
Every sentence the app reads aloud is fixed text, so it can be recorded
once and played back as sound files. A recorded voice sounds the same on
every device, and each word still lights up as it is said. Anything typed
in (the student's own reflection) and their credit total are still read
by the device's voice.

1. On elevenlabs.io, pick a paid plan (the free plan does not allow use in
   a product). All three grade levels come to about 162,000 characters per
   voice: Creator covers one voice over two months; Pro covers two or
   three voices in one month. Cancel or drop to a smaller plan afterwards.
2. Choose a voice (Voice Library -> add it to My Voices) and create an API
   key (Developers -> API Keys). Put the key on the first line of
   tools/elevenlabs-key.txt (git ignores that file) or in the environment
   variable ELEVENLABS_API_KEY. Never commit the key.
3. In a terminal in this folder (needs Node 18 or newer):
     node tools/record-voice.js --list-voices
     node tools/record-voice.js --voice <voice id> --name "Rachel"
       (counts what would be recorded; nothing is sent)
     node tools/record-voice.js --voice <voice id> --name "Rachel" --limit 20 --go
       (records 20 sentences to try; open "When words get heated" at K-2)
     node tools/record-voice.js --voice <voice id> --name "Rachel" --about "warm, calm" --go
       (records the rest; already-recorded sentences are skipped, so it can
       be stopped and run again, for example next month)
4. The voice then appears first in every voice list ("Recommended: Rachel
   (recorded)") and is what students hear unless an adult picks another.
   Offer two or three voices at most: each one is recorded in full.
After changing any wording, open index.html?lines, save the list as
audio/lines.json ("Download lines.json"), and run step 3 again: only the
new sentences are recorded. Each voice is about 3,960 small sound files
(roughly 100 MB) in audio/<voice name>/.

Editing content
---------------
The wording for Grades 3-5 ("upper") and K-2 ("early") is in
js/levels-1.js to js/levels-4.js, listed by scenario id and choice id.
Scenarios live in js/data.js and js/data-faith.js. Each choice carries:
  impact  what that specific choice could do (step 3)
  next    a supportive next step or better option (step 4)
  close   a short closing line (step 5)
  act     which picture shows the choice (the list is ACTS in js/art.js)
  to      optional: who shares that picture (a person in the scene,
          'adult', or 'solo')
A new scenario's picture is described by its `scene` line: the background,
the student's expression and pose, and up to two other people. The first 24
scenarios have hand-drawn scenes instead: the function with the same id in
SCENES (js/art.js).

Notes
-----
* Read-aloud uses the voices already on the device. A parent or teacher
  chooses the voice for each student (when adding the student, or under
  "Grade level and voice"); if that voice is not on the device being used,
  the app picks the most natural-sounding English one it finds (for
  example the "Natural" voices in Microsoft Edge, Google voices in Chrome,
  enhanced voices on iPhone, iPad and Mac).
  How natural it sounds depends on the device. For a fully natural voice
  on every device, record one (see "Recorded voices" below).
* Each student has to write 10 words in the reflection at every grade
  level. The number is MIN_WORDS in js/app.js.
* Fonts: Bricolage Grotesque (headings) and Atkinson Hyperlegible Next
  (text) load from Google Fonts when online. Offline, the app falls back
  to system fonts and still works.
* Prototype: profiles and progress are saved only in this browser
  (localStorage). "Reset sample data" in the footer restores the sample
  family. A live version needs real accounts and private storage.
* The sample family (Maya and Leo) and the sample class (Grade 7 - Period 3,
  plus a small Reflection room group) are demo data so the parent and
  teacher views have something to show on first open.
* The project folder, the GitHub repository and the saved-data key keep
  the earlier working name (ChoiceRipple), so existing links and saved
  progress keep working.
* The first ChoiceLab prototype is untouched in
  ..\ChoiceLab_Prototype_Download\
