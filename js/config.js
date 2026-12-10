/* ChoiceLabs switches. Change a value, save this file, and reload the page. */
window.CRConfig = {
  /* Student access codes and PINs in the demo and the no-server version.
     (On the real site, with accounts, students always sign in with their code and PIN.)
     false  Students pick their profile from a list.
     true   Students type their own access code and 4-digit PIN to open only their profile.
            Parents and teachers see each student's code on the student's profile and can reset the PIN.
     To look at it without changing this file, add ?access=on to the address, before the #. */
  studentAccess: false,

  /* Members-only previews (on): anyone can browse the full library, but opening a scenario needs a plan.
     false  Anyone can preview every scenario in the full library.
     true   Only the free previews on the home page open (one everyday, one faith-based).
            Everything else in the library shows "Unlock" and leads to the Pricing page.
            Students are not affected: they open whatever is assigned to them.
     To look at it without changing this file, add ?members=on to the address, before the #.
     On the real site, an account with a plan (or in its free trial) opens everything, and so does one
     given the "member" plan by hand (npm run admin -- set-plan) or listed in the MEMBER_EMAILS variable
     on Railway. paidMember: true opens everything for everyone (for a copy on your own computer). */
  membersOnlyPreviews: true,
  paidMember: false,

  /* Payments (Stripe): the master switch. Off until Stripe is set up and tested.
     false  Nothing can be bought. The Pricing page shows the plans and says sign-up opens when
            ChoiceLabs launches. No free trial is offered and no account needs a plan
            (requirePlan below is ignored), so every account can add students and assign Labs.
     true   The Family Plan can be bought on the Pricing page, with its free trial, as long as
            the Stripe variables are set on Railway (see "Payments (Stripe)" in README.txt).
     On Railway, the variable PAYMENTS=on or off overrides this, without a new deploy. */
  payments: false,

  /* A plan is needed to use the Parent and Teacher views: for when payments are live.
     Only on the real site with accounts (the demo and the no-server version ignore it).
     false  Every account can add students, assign Labs and see progress (how it works today).
     true   An account needs a plan or its free trial to add students, assign Labs and see
            progress reports. Without one, those places say "Start your free trial" (or "See
            plans" once the trial is used) and lead to Pricing. Students can still sign in and
            finish what was already assigned. The server enforces it too.
     It only works while payments (above) is on.
     On Railway, the variable REQUIRE_PLAN=on or off overrides this, without a new deploy.
     Accounts given the "member" plan by hand (npm run admin -- set-plan) always have access. */
  requirePlan: false,

  /* The quick sports game on step 3 of a practice ("What could happen"): the student swipes up to
     take one shot, kick or throw, and that reveals the outcome. Every swipe scores, whatever the choice was.
     true   The game is shown once per practice. Students can skip it.
     false  The outcome is shown straight away, as before. */
  sportsGame: true,

  /* Talk instead of typing: a "Talk instead of typing" button under the reflection box. The student
     speaks and their words appear in the box, where they can fix them.
     true   Shown in browsers that can turn speech into words (Chrome, Edge, Safari). Chrome and Edge
            send the recording to Google or Microsoft to do this; Safari uses Apple's dictation.
            Elsewhere, phones show a tip to use the microphone on the keyboard.
     false  No button and no tip: students type their reflection. */
  talkToAnswer: true,

  /* Which Bible the scripture links on faith-based scenarios open (at bible.com).
     ''     Automatic: NIrV (a children's version) for K–5, NIV for the older levels.
     Or one of: 'NIV', 'NIRV', 'KJV', 'NKJV', 'ESV', 'NLT'. */
  bibleVersion: '',

  /* The address the "Contact us" buttons on the Pricing page write to, for example
     'hello@yourdomain.com'. While it is empty, the Pricing page says sign-up opens at launch. */
  contactEmail: ''
};
