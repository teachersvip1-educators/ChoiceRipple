/* Email through Resend (resend.com), used for password reset links and School Plan enquiries.

   Railway variables (set by you in Railway, never in the code):
     RESEND_API_KEY    re_… from Resend -> API Keys (sending access is enough)
     EMAIL_FROM        who the emails come from, on a domain verified in Resend,
                       for example: ChoiceLabs <hello@yourdomain.com>
     EMAIL_TO          your inbox, where new School Plan enquiries are sent
   Optional:
     EMAIL_REPLY_TO    where replies go, if not to EMAIL_FROM

   Without RESEND_API_KEY and EMAIL_FROM nothing is emailed: "Forgot your password?" says to
   contact ChoiceLabs (the admin tool can still reset a password), and enquiries are only saved. */
'use strict';

function on() { return !!((process.env.RESEND_API_KEY || '').trim() && (process.env.EMAIL_FROM || '').trim()); }

/* the real sender: Resend's API. Tests swap in a pretend one. */
async function resend(msg) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY.trim(), 'Content-Type': 'application/json' },
    body: JSON.stringify(msg),
    signal: AbortSignal.timeout(15000)
  });
  if (!r.ok) {
    let why = ''; try { why = (await r.json()).message || ''; } catch (e) { /* not json */ }
    throw new Error('Resend ' + r.status + (why ? ': ' + why : ''));
  }
  return r.json();
}
let sender = resend;
function useSender(fn) { sender = fn; }

const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oneLine = v => String(v || '').replace(/[\r\n]+/g, ' ').trim();

/* a plain, readable email: paragraphs, and an optional button */
function layout(paras, button) {
  const html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1d1b2e;max-width:520px">' +
    paras.map(p => '<p style="margin:0 0 14px">' + p.html + '</p>').join('') +
    (button ? '<p style="margin:22px 0"><a href="' + esc(button.url) + '" style="background:#6d4aff;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:bold;display:inline-block">' + esc(button.label) + '</a></p>' +
      '<p style="margin:0 0 14px;font-size:13px;color:#5c5a70">If the button doesn’t work, copy this link into your browser:<br>' + esc(button.url) + '</p>' : '') +
    '<p style="margin:22px 0 0;font-size:13px;color:#5c5a70">ChoiceLabs</p></div>';
  const text = paras.map(p => p.text).join('\n\n') + (button ? '\n\n' + button.label + ': ' + button.url : '') + '\n\nChoiceLabs\n';
  return { html, text };
}
const para = (text, html) => ({ text, html: html || esc(text) });

/* send one email; returns true if sent. Never throws: a failed email must not break the page. */
async function send(to, subject, body, replyTo) {
  if (!on() || !to) return false;
  const msg = { from: process.env.EMAIL_FROM.trim(), to: [to], subject: oneLine(subject).slice(0, 200), html: body.html, text: body.text };
  const rt = replyTo || (process.env.EMAIL_REPLY_TO || '').trim();
  if (rt) msg.reply_to = rt;
  try { await sender(msg); return true; } catch (e) { console.error('Email not sent (' + oneLine(subject) + '):', e.message); return false; }
}

function resetLink(to, name, url) {
  return send(to, 'Reset your ChoiceLabs password', layout([
    para('Hi ' + (name || 'there') + ','),
    para('Someone asked to reset the password for your ChoiceLabs account. If it was you, choose a new password with the button below. The link works for 1 hour and only once.'),
    para('If it wasn’t you, you can ignore this email. Your password stays the same.')
  ], { label: 'Choose a new password', url }));
}
function passwordChanged(to, name) {
  return send(to, 'Your ChoiceLabs password was changed', layout([
    para('Hi ' + (name || 'there') + ','),
    para('The password for your ChoiceLabs account was just changed, and any other devices were signed out.'),
    para('If you didn’t do this, reset your password again straight away, and reply to this email so we can help.')
  ]));
}
function enquiryAlert(e) {
  return send((process.env.EMAIL_TO || '').trim(), 'New School Plan enquiry: ' + e.school, layout([
    para('A new School Plan enquiry came in.'),
    para('Name: ' + e.name, '<strong>Name:</strong> ' + esc(e.name)),
    para('Email: ' + e.email, '<strong>Email:</strong> <a href="mailto:' + esc(e.email) + '">' + esc(e.email) + '</a>'),
    para('School: ' + e.school, '<strong>School:</strong> ' + esc(e.school)),
    para('Role: ' + (e.role || '-') + ' · Students: ' + (e.students || '-'), '<strong>Role:</strong> ' + esc(e.role || '-') + ' · <strong>Students:</strong> ' + esc(e.students || '-')),
    para('Message: ' + (e.message || '(none)'), '<strong>Message:</strong> ' + (e.message ? esc(e.message).replace(/\n/g, '<br>') : '(none)')),
    para('Reply to this email to answer them directly. Then mark it answered with: npm run admin -- answered ' + e.id)
  ]), e.email);
}
function enquiryThanks(e) {
  return send(e.email, 'We’ve got your ChoiceLabs School Plan enquiry', layout([
    para('Hi ' + e.name + ','),
    para('Thank you for asking about the ChoiceLabs School Plan for ' + e.school + '. We’ll reply to this address with pricing and how to get started.'),
    para('If you have anything to add in the meantime, just reply to this email.')
  ]));
}

module.exports = { on, send, useSender, resetLink, passwordChanged, enquiryAlert, enquiryThanks };
