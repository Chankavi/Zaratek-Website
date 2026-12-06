# Zaratek Website

Company website for **Zaratek** — *Intelligent solutions that matter.*

A static, single-page frontend served by a small Node.js + Express backend that receives
enquiries from the "Start a Conversation" form and emails them to the team.

## Project structure

```
zaratek-website/
├── public/                 # Frontend (served as static files)
│   ├── index.html          # Page markup
│   ├── css/styles.css      # All styles
│   ├── js/main.js          # Page behaviour, animations, theme toggle, enquiry form
│   └── assets/             # Logos and favicon (PNG)
├── server/                 # Backend
│   ├── server.js           # Entry point (starts the HTTP server)
│   ├── app.js              # Express app: security headers, static files, API routes
│   ├── config.js           # Reads settings from environment variables / .env
│   ├── routes/enquiry.js   # POST /api/enquiry
│   └── lib/
│       ├── validate.js     # Input validation and sanitising
│       └── mailer.js       # SMTP email + local JSON-lines backup
├── test/api.test.js        # API tests (node:test + supertest)
├── .env.example            # Template for environment variables
└── package.json
```

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
cp .env.example .env        # on Windows: copy .env.example .env
npm run dev                 # restarts on file changes
# or
npm start
```

Open http://localhost:3000.

Without SMTP settings, enquiries are saved to `data/enquiries.jsonl` only. To have them emailed,
fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `MAIL_FROM` in `.env`
(any SMTP provider works, e.g. Google Workspace, Microsoft 365, SendGrid, Mailgun, Amazon SES).

## API

| Method | Path            | Description                         |
| ------ | --------------- | ----------------------------------- |
| GET    | `/api/health`   | Health check → `{ "status": "ok" }` |
| POST   | `/api/enquiry`  | Submit an enquiry (JSON)            |

`POST /api/enquiry` body:

```json
{
  "name": "Jane Doe",
  "email": "jane@company.com",
  "company": "Company Ltd",
  "lookingFor": "Web Application",
  "message": "Tell us about your project"
}
```

Responses: `200` sent, `400` validation error, `429` too many requests (default 5 per IP per 15 minutes), `500` server error.

## How the form works

The form posts to `/api/enquiry`. If the backend is unreachable (for example when `public/` is
hosted on its own as a static site such as GitHub Pages), it falls back to the original behaviour
and opens the visitor's email app with the enquiry pre-filled to contact@zaratek.com.

## Tests

```bash
npm test
```

## Deployment

Any Node.js host works (Render, Railway, Fly.io, Azure App Service, a VPS with PM2, etc.):

1. Set the environment variables from `.env.example` in the host's dashboard.
2. Build command: `npm install` — Start command: `npm start`.
3. Set `TRUST_PROXY=true` when behind the host's proxy so rate limiting sees real client IPs.

Static-only option: publish the `public/` folder (e.g. GitHub Pages). The form then uses the email-app fallback.

## Security

- Security headers and a Content Security Policy via `helmet`
- Rate limiting on the enquiry endpoint, 20 KB request body limit
- Input validation and email header-injection protection
- Secrets live only in `.env`, which is git-ignored
