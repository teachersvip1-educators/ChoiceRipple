ChoiceLabs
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
js/data.js          Sections, the first 12 topics, the grade levels, and the
                    first 32 Everyday Life scenarios
js/data-faith.js    The 16 Faith and Spiritual Growth scenarios, each with its
                    scripture (verse: the reference, and the link code)
js/levels-1.js to   The same 48 scenarios reworded for Grades 3-5 and for K-2
js/levels-4.js      (the wording in data.js and data-faith.js is Grades 6-8)
js/levels-5.js      High school (Grades 9-12) wording for the 16 faith scenarios
js/levels-6.js      Adult wording for the 16 faith scenarios
js/topics-more.js   The 50 topics added after the first twelve
js/packs/<topic>.js One file for each of those topics: its 10 scenarios,
                    each with the wording for every grade level
tools/check-packs.js  Checks the packs (see "Editing content")
js/game.js          The quick sports action on step 3 (see "The step 3 game")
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
server/billing.js   Payments with Stripe (see "Payments (Stripe)" below)
server/email.js     Email through Resend (see "Email (Resend)" below)
img/                The ChoiceLabs logo: the header logo (logo-header-dark.png
                    in the dark view, logo-header-light.png in the light view),
                    browser icons, the picture shown when a link to the site is
                    shared, and transparent versions for other uses:
                      choicelabs-logo-transparent.png          on dark backgrounds
                      choicelabs-logo-transparent-light-bg.png on light backgrounds
                      choicelabs-mark-transparent(-light-bg).png  the mark alone
server/test.js      npm test
railway.json        How Railway starts and checks the server

The library: 568 scenarios in 63 topics
----------------------------------------
Everyday Life (302 scenarios, 34 topics)
  The first eight topics, 4 scenarios each:
    Bullying and exclusion · Conflict and anger ·
    Friendship and peer pressure · Digital choices and social media ·
    Honesty and integrity · Emotions and self-control ·
    Communication and respect · Safety and asking for help
  25 more topics, 10 scenarios each:
    Family and siblings · Responsibility and chores ·
    Schoolwork and study habits · Teamwork and group projects ·
    Sportsmanship and competition · Kindness and helping others ·
    Differences and belonging · Mistakes and making things right ·
    Worry and nervous feelings · Changes and new beginnings ·
    Confidence and self-talk · Hard things and not giving up ·
    Boundaries and saying no · Money and smart choices ·
    Healthy habits · Screen time and gaming · Rules and fair play ·
    Gratitude and jealousy · Speaking up and leading ·
    Neighbors and community · Loss and disappointment ·
    Rumors and secrets · Teachers, coaches and other adults ·
    Time and keeping promises · Sharing and borrowing
  Peer pressure and risky choices, 10 scenarios: dares, sneaking off,
    groups that recruit kids, fights, stealing and scams.
  Friendship, Conflict, Honesty, Digital and Safety also have 2 more
    scenarios each on those subjects.
Faith and Spiritual Growth (266 scenarios, 29 topics)
  The first four topics, 4 scenarios each:
    Fear and trusting God · Prayer and patience ·
    Forgiveness and grace · Identity, purpose, and doing what is right
  25 more topics, 10 scenarios each, every one with its scripture:
    Gratitude and contentment · Generosity and giving · Serving others ·
    Loving your neighbor · Truth and integrity ·
    Temptation and self-control · Anger and peacemaking ·
    Hard times and hope · Grief and comfort · Doubt and big questions ·
    Worship and rest · Wisdom and decisions · Humility and pride ·
    Jealousy and comparison · Sharing your faith ·
    Church family and belonging · Family and honoring parents ·
    Words that build up · Stewardship and responsibility ·
    Work and doing your best · Justice and compassion ·
    Guarding your heart · Standing firm under pressure ·
    Confession and making it right · Loving difficult people

With this many topics, the library and the "Assign practice" lists show
one bar per topic: open a topic to see its scenarios. The library also has
a "Find a scenario" box that searches titles, places, questions and topic
names. A student's "Progress by topic" lists the topics they have started.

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
  High school        Grades 9-12   (faith-based collection)
  Adult              Ages 18+      (faith-based collection)
High school and Adult wording is written for the 16 Faith and Spiritual
Growth scenarios. An Everyday Life scenario opened at those levels uses
the Grades 6-8 wording, and the app says so where the level is chosen.
The High school version keeps the same situation in an older voice. The
Adult version is the adult-life version of the same moment (a new job
instead of a new school, a parent's surgery, a work lunch), with its own
title and place; the pictures and the three choices stay the same, so a
few pictures still show the school-age setting.
It sets the reading level of every practice the student opens: the
situation, the three choices, what could happen, the next step, the
reflection question and the closing line are all written separately for
each level (shorter sentences and simpler words for younger students). The
people, the pictures, the three choices and which choice helps are the same
at every level, so a class can still talk about one scenario together.
A parent or teacher chooses the level in plain view while assigning: the
"Assign practice" section starts with "Grade level for <name>" (on a class
page, "for everyone in <class>", which asks before changing every
student). It can also be changed under "Grade level and voice" on the
student's profile; the student cannot change it. In the library and in any
preview, adults can switch the grade level to read each version.

Scripture
---------
Each faith-based scenario has a scripture (for example Joshua 1:9 for
"First day, new school"). It shows as a small link on the situation, the
outcome and the complete page, in the library, and in the adult's review,
and opens that passage at bible.com in a new tab. The version is NIrV for
K-5 and NIV for the older levels, or the one set in bibleVersion (see
Switches). The references are in js/data-faith.js (verse: ref and usfm).

The step 3 game
---------------
Before the outcome of a choice is shown, the student plays one quick,
first-person game: the ball is in front of them and the hoop (basketball),
the goal (soccer) or the goalposts (football) are ahead.
The shot has to be aimed, so it can go in or miss. The ball starts a
little to the left or right of the middle (straight ahead one time in
five), and it goes where it is sent:
  touch      swipe from the ball toward the target. The direction of the
             swipe is where the ball goes; dots show the line while the
             finger is down; a very short swipe falls short
  mouse      drag the ball toward the target and let go
  trackpad   a two-finger swipe over the picture
  tap, click, the "Or tap here" button, Enter or Space
             an aim mark starts sliding across the target; the second
             press shoots where the mark is
  arrow keys move the aim mark by hand, then Enter shoots
In soccer a goalie slides along the goal line: a shot straight at them is
saved, so aim to the side, or high into a top corner.
What can happen:
  Perfect  hitting the gold target: the star, or a target ring in a top
           corner in soccer ("Swish!", "Top corner!", "Right down the
           middle!")
  Made     near enough ("Off the glass and in!", "Goal!", "It's good!"),
           or lucky off the rim, the post or the upright
  Missed   off the rim, wide, short, or saved by the goalie ("So close!")
A miss costs nothing. The outcome of the choice is always shown
afterwards, made or missed, and it never depends on which choice was
picked. Only shots that go in count toward trophies; playing on
back-to-back days builds the day streak either way.
How easy it is: the numbers at the top of plan() in js/game.js (for
basketball, the shot goes in when it is aimed within about a ball and a
half of the middle of the hoop).
What makes it a game:
  - the view pushes in behind the ball as it flies, then eases back
  - a hot streak: perfect ones in a row are counted beside the score, and
    the ball leaves a fiery trail while the run lasts
  - trophies: every five made earns one, and trophies unlock new balls
    (Ice at 1, Flame at 2, Gold at 3, Galaxy at 5, Rainbow at 8)
  - a trophy case on the student's own page with their numbers and the
    balls they can choose
  - a scoreboard, a crowd that jumps, camera flashes, and sounds made in
    the browser (a mute button is remembered on the device)
After the shot the outcome appears with a short line above it ("Nice
shot!", "You made it!", or "So close! Good try!"). The game plays
once per practice: "Try a different choice" shows the new outcome straight
away. Students can change the sport or skip the game, and people who ask
their device for less motion get the result without the animation. Turn it
off with sportsGame: false (see Switches).

Time taken
----------
The app keeps how long each practice takes, from opening the situation to
finishing the reflection (a pause of more than 5 minutes counts as 5, and
time with the page hidden is not counted). Parents and teachers see it in
"Completed practices" (beside each one, with an average), and teachers see
the class's average time for each assigned scenario. Practices finished
before this was added show no time.

How it works
------------
Home     "Preview a practice" (above "See how it works") lets visitors try
         a scenario right away without saving anything.
         Two free previews: one Everyday Life, one Faith-based.
Student  Pick a profile -> Up next. Each practice has five steps, and a
         student has to finish each one before the next opens:
           1 Situation          "READ THE SCENARIO" in bold, then the
                                scenario, its picture, and Listen
           2 Your choice        "CHOOSE BELOW" in bold, then three options,
                                each with a picture
           3 What could happen  the quick game first (see "The step 3
                                game"), then "Here's what could happen /
                                One possible outcome of your choice." Two
                                labelled cards to read, not buttons: YOUR
                                CHOICE, an arrow, then WHAT COULD HAPPEN
                                ("You helped", "You partly helped" or "You
                                made it harder"), and "Why that could
                                happen" under them
           4 Reflect            "Let's think about your choice", in this
                                order: 1 one word for what mattered most
                                ("Choose one to finish"), 2 "Finish the
                                thought" in at least 10 words (the count is
                                red until there are 10), then the next step
                                they could try. Both 1 and 2 are needed to
                                finish.
           5 Complete           the last page: "Scenario complete (5/5)",
                                a message for that choice, a picture of a
                                helpful outcome with the student in it,
                                20 Courage Credits, their own reflection,
                                then "Continue to next scenario" or
                                "Return to assignments". A short happy
                                sound plays (the game's mute button turns
                                it off too).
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
         Badges: credits build toward six badges, shown with a progress
         bar on the student's own page ("60 more to earn the Steady
         Thinker badge"): Brave Starter 60, Steady Thinker 140, Kind
         Helper 240, Courage Builder 400, Wise Chooser 600, ChoiceLabs
         Champion 960 (that is 3, 7, 12, 20, 30 and 48 finished
         practices). The last page says "Badge earned" when one is
         reached. To change them: MILESTONES in js/app.js.
         The small labels: students see "You helped", "You partly helped"
         or "You made it harder"; parents and teachers see "Helps",
         "Partly helps" or "Makes it harder".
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
         $49.99/year, with a 7-day free trial. On the real site with Stripe
         set up, it is bought here (see "Payments (Stripe)"); otherwise see
         contactEmail under Switches.
         School Plan (Founding Pilot): by enquiry, no prices shown. "Enquire
         about the School Plan" opens a short form (name, email, school,
         role, about how many students, a message), saved on the server.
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

membersOnlyPreviews (on): the full library can be browsed by anyone, but
opening a scenario needs a plan.
  Off  Anyone can preview every scenario in the full library.
  On   Only the two free previews open (one Everyday Life, one
       Faith-based). Every other scenario in the library shows "Unlock"
       and leads to the Pricing page, where the free trial starts.
       Students are not affected: they open what is assigned to them.
  To look at it without editing the file, add ?members=on to the address
  before the #, for example  index.html?members=on#/library
  On the real site, an account with a paid plan (or in its free trial) can
  open every preview, and so can one given the "member" plan by hand
  (npm run admin -- set-plan <email> member) or whose email is in the
  Railway variable MEMBER_EMAILS (commas between emails): use that for
  your own account so you can open everything without paying.
  paidMember: true unlocks everything for everyone, for a copy opened on
  your own computer.

sportsGame (on): the quick swipe game on step 3 (see "The step 3 game").
  On   One swipe (a shot, kick or throw) reveals the outcome, once per practice.
  Off  The outcome is shown straight away.

bibleVersion (empty = automatic): which Bible the scripture links open.
  ''   NIrV for K-5, NIV for the older levels.
  Or 'NIV', 'NIRV', 'KJV', 'NKJV', 'ESV' or 'NLT' for every level.

payments (off by default): the master switch for Stripe.
  Off  Nothing can be bought. The Pricing page shows the plans and says
       "Sign-up opens when ChoiceLabs launches." No free trial is offered,
       and no account needs a plan (requirePlan is ignored), so every
       account can add students, assign Labs and see progress.
  On   The Family Plan can be bought on the Pricing page, with its free
       trial, as long as the Stripe variables are set on Railway.
  On Railway, the variable PAYMENTS=on or off overrides the file, without
  a new deploy. The Stripe variables can stay where they are while it is
  off: they are not used.

requirePlan (off by default): a plan is needed to use the Parent and
Teacher views. Only on the real site with accounts, and only while
payments is on.
  Off  Every account can add students, assign Labs and see progress.
  On   An account needs a paid plan or its free trial to add students,
       assign Labs and see progress reports. "Add a student" stays on the
       page, locked, with the button that starts the trial. Those places
       show "Start your 7-day free trial" (or "Your plan has ended / See
       plans" once the trial is used) and lead to Pricing. The account
       can still log in, see its students' names, codes and PINs, make a
       new PIN, change grade level and voice, remove students, and add
       classes. Its students can still sign in and finish what was already
       assigned. The server enforces this too.
  Turn it on only once Stripe is set up, or no one can get a plan.
  On Railway, the variable REQUIRE_PLAN=on (or off) overrides the file,
  so it can be switched without a new deploy.
  Accounts given the member plan by hand (npm run admin -- set-plan)
  always have access. That is how a school that enquired gets access.

contactEmail (empty by default): the address the "Contact us" buttons on
  the Pricing page write to. While it is empty, the Pricing page says
  sign-up opens when ChoiceLabs launches.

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
ChoiceLabs loads that version and says so.
Sessions last 30 days for adults and 7 days for students.
Forgot password: "Reset it by email" on the Log in page sends a link that
works once, for 1 hour (needs Resend, see "Email (Resend)"). Without
Resend, use the admin tool below.
Not built yet: deleting an account from the app, one student shared between a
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
5. Deploy. The log should say "Scenarios in the database: 548 (548 added …)"
   and "ChoiceLabs is running … with a postgres database".
On every start the server creates its tables if they are missing and
copies the 548 scenarios from the content files into the database table
`scenarios`; the app then loads them from the database. Changing a
scenario in the files updates the database on the next deploy. To protect a
scenario edited directly in the database, set its `edited` column to true.
The scenarios are sent to the browser compressed (about a quarter of their
size), and a browser that already has the current copy is not sent it
again.
Without DATABASE_URL the site still runs, as the demo only.
Optional variables: SEED_SCENARIOS=off (don't copy the scenarios on
start), PGSSL=require (only when connecting through Railway's public
database address).
Admin tools (Railway: `railway ssh` into the service, then):
  npm run admin -- list                      accounts and their students
  npm run admin -- reset-password <email>    prints a temporary password
  npm run admin -- set-plan <email> member   full access, without paying
                                             (members-only previews, and
                                             everything when requirePlan is on)
  npm run admin -- enquiries                 School Plan enquiries waiting for
                                             a reply (enquiries all: every one)
  npm run admin -- answered <number>         marks enquiry #<number> answered
  npm run admin -- seed                      copies the scenarios again now
  npm run admin -- sample-class <email> [n]  fills that teacher's first class
                                             with n sample students (30) and
                                             practice to look at
Class codes: a new teacher account starts with one class ("My class") and
its 5-letter class code. Students tap "I have a code" on the front page and
type the code and their first name: no email, no PIN. They are signed in on
that device and appear on the class page within a few seconds. For another
device, the teacher gives them their 6-letter access code and PIN as before.
"Show on board" shows the code and a QR code full screen; "Print" prints it.
"See what students see" opens the student view in a new tab (nothing saved).
The sample class: the Railway variable SAMPLE_STUDENTS (emails, commas
between) shows "Add 30 sample students" on those accounts' class pages.
Without it the button and its route are off.
School Plan enquiries: the Railway log says "New School Plan enquiry" each
time one arrives. With Resend set up, each one is also emailed to EMAIL_TO
(replying goes straight to the school) and the school gets a short
thank-you email. To give a school access, have the teacher create an account, then
set-plan their email to member.

Email (Resend)
--------------
ChoiceLabs sends four emails, through Resend (resend.com):
  - a password reset link ("Forgot your password?" on the Log in page),
    which works once, for 1 hour;
  - "Your ChoiceLabs password was changed", after a reset;
  - each School Plan enquiry, to your inbox (EMAIL_TO);
  - a short thank-you to the school that enquired.
Receipts and trial reminders come from Stripe (Stripe -> Settings ->
Billing -> Subscriptions and emails).
Setting it up:
1. In Resend: Domains -> Add domain (for example yourdomain.com). Add the
   DNS records it shows where you bought the domain, and wait until Resend
   says Verified. Until then Resend only sends to your own address.
2. Resend -> API Keys -> Create API key, with sending access. Copy it.
3. In Railway, ChoiceRipple service -> Variables (you type these yourself):
     RESEND_API_KEY   re_… from step 2
     EMAIL_FROM       ChoiceLabs <hello@yourdomain.com>  (a verified domain)
     EMAIL_TO         your inbox, for School Plan enquiries
   Optional: EMAIL_REPLY_TO, where replies go if not to EMAIL_FROM.
4. Try it: Log in -> "Reset it by email" with your own account's email.
   The link arrives within a minute (check spam the first time).
Without RESEND_API_KEY and EMAIL_FROM nothing is emailed: the Log in page
says to contact ChoiceLabs about a forgotten password, and enquiries are
only saved (npm run admin -- enquiries). If an email fails to send, the
Railway log says "Email not sent" with Resend's reason.

Payments (Stripe)
-----------------
Stripe hosts the checkout page and the "Manage billing" page, so card
numbers never reach ChoiceLabs. The server keeps only which plan each
account has, its status and its next charge date.
What people see:
  Family Plan, $4.99 a month or $49.99 a year, starts with a 7-day free
  trial (one per account). Before signing up, the Pricing page shows the
  trial, the price after it and the date of the first charge; the sign-up
  page and a last "One more step" page show them again. The card is taken
  at checkout and first charged when the trial ends. During the trial the
  parent has everything: adding students, assigning Labs, seeing progress.
  School Plan: not sold through Stripe for now. The Pricing page shows
  "Enquire about the School Plan" instead of prices (see Admin tools under
  "Running on Railway" for reading enquiries). The server can still sell
  it later: add STRIPE_PRICE_SCHOOL_25 and STRIPE_PRICE_SCHOOL_50 (yearly,
  limited to 25 and 50 students), and put buttons back on the Pricing page.
  Signed-out visitors who pick a plan create an account first, then go on
  to Stripe. After paying, the Pricing page shows "Your plan" (trial end
  or renewal date and price) and a Manage billing button (Stripe's page
  for changing plan, updating the card, receipts and cancelling).
  While the requirePlan switch is off (the default), an account without a
  plan can still use everything, and paying only matters for the
  members-only previews switch. Turn requirePlan
  on (see Switches) when a plan should be needed after the trial.

Payments are switched off until you turn them on: after the steps below,
add the Railway variable PAYMENTS=on (or set payments: true in
js/config.js). See "payments" under Switches.

Setting it up (test mode first, nothing is charged):
1. Create a Stripe account. Stay in Test mode (the switch at the top).
2. Product catalog -> + Add product:
     "ChoiceLabs Family Plan": two recurring prices, 4.99 USD monthly and
       49.99 USD yearly.
   Don't add a trial to the prices; ChoiceLabs adds the 7 days itself.
   Keep the amounts the same as on the Pricing page (js/app.js, viewPricing
   and PLAN_INFO), because the page shows its own copy of the prices.
   Copy each price's ID (it starts with price_).
3. Settings -> Billing -> Customer portal: turn it on, and allow cancelling,
   updating the payment method and switching between the plans above.
4. Developers -> Webhooks -> Add endpoint:
     URL: https://<your Railway domain>/api/stripe/webhook
     Events: checkout.session.completed, customer.subscription.created,
       customer.subscription.updated, customer.subscription.deleted,
       customer.deleted
   Copy the endpoint's signing secret (it starts with whsec_).
5. In Railway, ChoiceRipple service -> Variables, add (you type these
   yourself; never put them in the code or in a chat):
     STRIPE_SECRET_KEY            Developers -> API keys -> Secret key
     STRIPE_WEBHOOK_SECRET        from step 4
     STRIPE_PRICE_FAMILY_MONTHLY  price_… from step 2
     STRIPE_PRICE_FAMILY_YEARLY
   A plan whose price variable is missing is not offered. Without
   STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET, payments are off and the
   Pricing page says sign-up opens when ChoiceLabs launches.
   Optional: FAMILY_TRIAL_DAYS (default 7; 0 turns the trial off),
   STRIPE_TAX=on (Stripe Tax adds sales tax at checkout; set up Stripe Tax
   first), PUBLIC_URL (if Stripe should send people back to a different
   address than the one they came from).
   Then add PAYMENTS=on to turn payments on.
6. Try it: on the site, Pricing -> Start 7-day free trial, create an
   account, and on Stripe's page pay with the test card 4242 4242 4242 4242
   (any future date, any CVC). Pricing should then say "You're on a free
   trial" with the charge date, and npm run admin -- list shows the plan.
7. When it all works: switch Stripe to Live mode, repeat steps 2-4 there
   (live mode has its own products, prices, portal and webhook), and put
   the live key, webhook secret and price IDs into the Railway variables.
Before taking real money: publish terms of service, a refund and
cancellation policy and the privacy policy, and check whether you need to
collect sales tax.

Recorded voices (ElevenLabs)
----------------------------
Every sentence the app reads aloud is fixed text, so it can be recorded
once and played back as sound files. A recorded voice sounds the same on
every device, and each word still lights up as it is said. Anything typed
in (the student's own reflection) and their credit total are still read
by the device's voice.

1. On elevenlabs.io, pick a paid plan (the free plan does not allow use in
   a product). Every level together comes to about 214,000 characters per
   voice (4,797 sentences): Creator covers one voice over about three
   months; Pro covers two voices in one month. Cancel or drop to a smaller plan afterwards.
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
The topics added later are packs: js/packs/<topic id>.js holds that
topic's scenarios as plain JSON. Each scenario is written for Grades 6-8
and carries `levels`: "upper" and "early" for every pack, plus "high" and
"adult" in the faith-based packs. To change wording, edit the file, then
run
     node tools/check-packs.js <topic id>
(or with no topic, to check them all). It reports anything that would
break the app or let a reader down: a missing level or choice, a picture
word the artist does not know, K-2 sentences longer than 12 words, a
scripture reference that does not match its link code, a repeated id or
title. Lines that start with "check" are words worth a second look, not
errors. To add a topic: add it to js/topics-more.js, add its file to
js/packs/, and add its <script> line to index.html between the
"packs" comments.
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
* The first ChoiceLabs prototype is untouched in
  ..\ChoiceLab_Prototype_Download\
