'use strict';
const fs = require('fs/promises');
const path = require('path');
const nodemailer = require('nodemailer');
const config = require('../config');

let transporter = null;
const smtpConfigured = () => Boolean(config.smtp.host);

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: config.smtp.host,
      port: config.smtp.port,
      secure: config.smtp.secure,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined,
    });
  }
  return transporter;
}

function formatBody(e) {
  return `Name: ${e.name}\nEmail: ${e.email}\nCompany: ${e.company}\nLooking for: ${e.lookingFor}\n\n${e.message}`;
}

/** Appends the enquiry to a local JSON-lines file (always, as a backup record). */
async function saveEnquiry(e, meta = {}) {
  const file = path.resolve(process.cwd(), config.enquiryLogFile);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.appendFile(file, JSON.stringify({ ...e, ...meta, receivedAt: new Date().toISOString() }) + '\n', 'utf8');
}

/** Sends the enquiry by email when SMTP is configured. Returns true if sent. */
async function sendEnquiry(e) {
  if (!smtpConfigured()) return false;
  await getTransporter().sendMail({
    from: config.mailFrom || config.smtp.user,
    to: config.contactTo,
    replyTo: `"${e.name.replace(/"/g, '')}" <${e.email}>`,
    subject: `Enquiry from ${e.name}`,
    text: formatBody(e),
  });
  return true;
}

module.exports = { saveEnquiry, sendEnquiry, formatBody, smtpConfigured };
