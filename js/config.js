/* ChoiceLabs switches. Change a value, save this file, and reload the page. */
window.CRConfig = {
  /* Student access codes and PINs in the demo and the no-server version.
     (On the real site, with accounts, students always sign in with their code and PIN.)
     false  Students pick their profile from a list.
     true   Students type their own access code and 4-digit PIN to open only their profile.
            Parents and teachers see each student's code on the student's profile and can reset the PIN.
     To look at it without changing this file, add ?access=on to the address, before the #. */
  studentAccess: false,

  /* Members-only previews: for when the website is officially up.
     false  Anyone can preview every scenario in the full library (how the app works today).
     true   Only the free previews on the home page open (one everyday, one faith-based).
            Everything else in the library shows "Members only" and leads to the Pricing page.
     To look at it without changing this file, add ?members=on to the address, before the #.
     On the real site, accounts on the "member" plan open everything (npm run admin -- set-plan).
     paidMember: true opens everything for everyone. */
  membersOnlyPreviews: false,
  paidMember: false,

  /* A plan is needed to use the Parent and Teacher views: for when payments are live.
     Only on the real site with accounts (the demo and the no-server version ignore it).
     false  Every account can add students, assign Labs and see progress (how it works today).
     true   An account needs a plan or its free trial to add students, assign Labs and see
            progress reports. Without one, those places say "Start your free trial" (or "See
            plans" once the trial is used) and lead to Pricing. Students can still sign in and
            finish what was already assigned. The server enforces it too.
     Turn it on only once Stripe is set up, or no one can get a plan.
     On Railway, the variable REQUIRE_PLAN=on or off overrides this, without a new deploy.
     Accounts given the "member" plan by hand (npm run admin -- set-plan) always have access. */
  requirePlan: false,

  /* The address the "Contact us" buttons on the Pricing page write to, for example
     'hello@yourdomain.com'. While it is empty, the Pricing page says sign-up opens at launch. */
  contactEmail: ''
};
