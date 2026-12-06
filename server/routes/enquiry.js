'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const config = require('../config');
const { validateEnquiry } = require('../lib/validate');
const mailer = require('../lib/mailer');

const router = express.Router();

const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  limit: config.rateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many enquiries from this address. Please try again later.' },
});

router.post('/', limiter, express.json({ limit: '20kb' }), async (req, res) => {
  // Honeypot: bots that fill a hidden "website" field get a silent success.
  if (req.body && typeof req.body.website === 'string' && req.body.website.trim()) {
    return res.status(200).json({ ok: true });
  }

  const result = validateEnquiry(req.body);
  if (!result.ok) return res.status(400).json({ error: result.error });

  try {
    await mailer.saveEnquiry(result.data, { ip: req.ip });
    const emailed = await mailer.sendEnquiry(result.data);
    return res.status(200).json({ ok: true, emailed });
  } catch (err) {
    console.error('[enquiry] failed:', err.message);
    return res.status(500).json({ error: 'We could not send your enquiry right now.' });
  }
});

module.exports = router;
