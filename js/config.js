/* ChoiceLab switches. Change a value, save this file, and reload the page. */
window.CRConfig = {
  /* Student access codes and PINs: an early preview of the future sign-in.
     false  Students pick their profile from a list (how the app works today).
     true   Students type their own access code and 4-digit PIN to open only their profile.
            Parents and teachers see each student's code on the student's profile and can reset the PIN.
     To look at it without changing this file, add ?access=on to the address, before the #.
     Still to come before this is real: parent and teacher accounts, QR codes, and PINs kept
     on a server instead of in this browser. */
  studentAccess: false,

  /* Members-only previews: for when the website is officially up.
     false  Anyone can preview every scenario in the full library (how the app works today).
     true   Only the free previews on the home page open (one everyday, one faith-based).
            Everything else in the library shows "Members only" and leads to the Pricing page.
     To look at it without changing this file, add ?members=on to the address, before the #.
     paidMember is what a real sign-in will set once accounts and payment exist; until then,
     turning membersOnlyPreviews on locks the library for everyone. */
  membersOnlyPreviews: false,
  paidMember: false,

  /* The address the "Contact us" buttons on the Pricing page write to, for example
     'hello@yourdomain.com'. While it is empty, the Pricing page says sign-up opens at launch. */
  contactEmail: ''
};
