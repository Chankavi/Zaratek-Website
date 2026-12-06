'use strict';

const LOOKING_FOR = [
  'Field Operations / ERP',
  'Web Application',
  'Mobile Application',
  'AI or Automation',
  'Business Management System',
  'Other',
];

const LIMITS = { name: 120, email: 254, company: 160, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim() : '');

/** Validates an enquiry payload. Returns { ok, data } or { ok:false, error }. */
function validateEnquiry(body) {
  const b = body && typeof body === 'object' ? body : {};
  const data = {
    name: clean(b.name),
    email: clean(b.email).toLowerCase(),
    company: clean(b.company),
    lookingFor: clean(b.lookingFor),
    message: clean(b.message),
  };

  if (!data.name) return { ok: false, error: 'Please enter your name.' };
  if (!data.email || !EMAIL_RE.test(data.email)) return { ok: false, error: 'Please enter a valid work email.' };
  for (const [k, max] of Object.entries(LIMITS)) {
    if (data[k].length > max) return { ok: false, error: `The ${k} field is too long.` };
  }
  // Header-injection guard for fields that end up in email headers.
  if (/[\r\n]/.test(data.name) || /[\r\n]/.test(data.email)) return { ok: false, error: 'Invalid characters in name or email.' };
  if (data.lookingFor && !LOOKING_FOR.includes(data.lookingFor)) data.lookingFor = 'Other';

  return { ok: true, data };
}

module.exports = { validateEnquiry, LOOKING_FOR };
