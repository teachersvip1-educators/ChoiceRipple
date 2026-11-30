ChoiceLab
=========
A practice app for students and the adults who support them. Students
practice real-life situations, choose how they would respond, see what could
happen, and write a short reflection. Parents and teachers assign practice
and follow each student's progress.

To open
-------
Double-click index.html (any modern browser). No install, no server.
Keep the css and js folders beside index.html.

What's inside
-------------
index.html          App shell
css/styles.css      Styling (phone-first; dark and light views, ripple rings)
js/data.js          Sections, the 12 topics, the three grade levels, and the
                    32 Everyday Life scenarios
js/data-faith.js    The 16 Faith and Spiritual Growth scenarios
js/levels-1.js to   The same 48 scenarios reworded for Grades 3-5 and for K-2
js/levels-4.js      (the wording in data.js and data-faith.js is Grades 6-8)
js/art.js           Anime-style art drawn as SVG: characters, scenes, and a
                    picture for every choice and its outcome
js/app.js           Profiles, the practice flow, parent and teacher views
js/config.js        Switches you can turn on or off (see "Switches" below)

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

studentAccess (off by default): a preview of the future sign-in.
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
  Not built yet (these need a server, so they are not in this prototype):
  parent and teacher accounts with their own sign-in, QR codes, PINs
  stored safely off the device, and a limit on wrong PIN tries. Until
  then the Parent and Teacher tabs are open to anyone using the browser,
  so the PIN is a preview of the flow, not real protection.

membersOnlyPreviews (off by default): for when the website is officially up.
  Off  Anyone can preview every scenario in the full library.
  On   Only the two free previews open (one Everyday Life, one
       Faith-based). Every other scenario in the library shows
       "Members only" and leads to the Pricing page.
  To look at it without editing the file, add ?members=on to the address
  before the #, for example  index.html?members=on#/library
  paidMember is the value a real sign-in will set once accounts and
  payment exist. Until then, turning membersOnlyPreviews on locks the
  library for everyone, including you.

contactEmail (empty by default): the address the "Contact us" buttons on
  the Pricing page write to. While it is empty, the Pricing page says
  sign-up opens when ChoiceLab launches.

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
  How natural it sounds depends on the device. A fully natural voice on
  every device needs recorded audio: every line in the app is fixed text,
  so it can be recorded once (by a person, or with a neural text-to-speech
  service) and played back as sound files instead of using device voices.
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
