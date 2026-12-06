'use strict';
const config = require('./config');
const { createApp } = require('./app');
const { smtpConfigured } = require('./lib/mailer');

createApp().listen(config.port, () => {
  console.log(`Zaratek website running at http://localhost:${config.port}`);
  if (!smtpConfigured()) console.log('SMTP not configured: enquiries are saved to', config.enquiryLogFile, 'only.');
});
