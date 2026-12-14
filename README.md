# Job Application Tracker

A Kanban board for tracking job applications, built with Next.js 16, MongoDB (Mongoose), Better Auth, Tailwind and shadcn/ui.

**Live demo:** _add link after deploying_

## Features

- Sign up and sign in with email and password
- Drag applications between columns (Wish List, Applied, Interviewing, Offer, Rejected)
- **Fill from posting:** paste a job posting into the Add Job dialog and Claude fills in company, role, location, salary, skills and a short summary, using structured outputs

## Run locally

```bash
cp .env.example .env.local   # then fill in the values
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See `.env.example`. `ANTHROPIC_API_KEY` is only needed for Fill from posting, and `CRON_SECRET` only for the daily health check on Vercel.

## Deploy

Deployed on Vercel. A daily cron (`vercel.json`) calls `/api/health`, which pings the database so the MongoDB Atlas free cluster isn't paused for inactivity.

