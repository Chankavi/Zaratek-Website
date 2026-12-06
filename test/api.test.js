'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zt-'));
process.env.ENQUIRY_LOG_FILE = path.join(tmp, 'enquiries.jsonl');
process.env.SMTP_HOST = '';
process.env.RATE_LIMIT_MAX = '3';

const request = require('supertest');
const { createApp } = require('../server/app');
const app = createApp();

after(() => fs.rmSync(tmp, { recursive: true, force: true }));

test('serves the homepage', async () => {
  const r = await request(app).get('/');
  assert.strictEqual(r.status, 200);
  assert.match(r.text, /Intelligent solutions that matter/);
});

test('health check', async () => {
  const r = await request(app).get('/api/health');
  assert.deepStrictEqual(r.body, { status: 'ok' });
});

test('rejects an invalid enquiry', async () => {
  const r = await request(app).post('/api/enquiry').send({ name: '', email: 'nope' });
  assert.strictEqual(r.status, 400);
});

test('accepts a valid enquiry and records it', async () => {
  const r = await request(app).post('/api/enquiry').send({
    name: 'Ada', email: 'ada@example.com', company: 'X', lookingFor: 'Web Application', message: 'Hi',
  });
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.body.ok, true);
  const lines = fs.readFileSync(process.env.ENQUIRY_LOG_FILE, 'utf8').trim().split('\n');
  assert.strictEqual(JSON.parse(lines.at(-1)).email, 'ada@example.com');
});

test('rate limits repeated enquiries', async () => {
  let last;
  for (let i = 0; i < 4; i++) last = await request(app).post('/api/enquiry').send({ name: 'B', email: 'b@example.com' });
  assert.strictEqual(last.status, 429);
});
