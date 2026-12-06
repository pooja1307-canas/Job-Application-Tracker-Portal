# Job Application Tracker Portal

A full-stack starter project for tracking job and internship applications.

## Features
- Register and login with JWT authentication
- Add, edit, delete and search applications
- Track stages: Saved, Applied, Online Assessment, Interview, Offer, Rejected
- Add tasks and due dates to applications
- Dashboard KPIs and application-stage funnel
- Store company, role, location, job URL, source and notes

## Tech stack
- Frontend: Next.js + React + Tailwind CSS
- Backend: NestJS + Prisma
- Database: PostgreSQL
- Authentication: JWT + bcrypt

> This ZIP contains a working core MVP. Redis reminders, file uploads/object storage, CSV import and the optional FastAPI keyword-extraction service are documented as next enhancements, rather than falsely presented as implemented.

## Requirements
- Node.js 20+
- npm
- Docker Desktop (recommended for PostgreSQL)
- VS Code

## Run the project

### 1. Start PostgreSQL
From the project root:
```powershell
docker compose up -d db
```

### 2. Configure the API
```powershell
cd apps/api
Copy-Item .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```
The API runs at `http://localhost:3001`.

### 3. Configure the web app
Open a second VS Code terminal:
```powershell
cd apps/web
Copy-Item .env.example .env.local
npm install
npm run dev
```
Open `http://localhost:3000`.

## First use
Create an account from the Register screen, then log in and add applications.

## API overview
- `POST /auth/register`
- `POST /auth/login`
- `GET /applications`
- `POST /applications`
- `GET /applications/:id`
- `PATCH /applications/:id`
- `PATCH /applications/:id/stage`
- `DELETE /applications/:id`
- `GET /tasks`
- `POST /tasks`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`
- `GET /reports/summary`

All application/task routes require `Authorization: Bearer <token>`.

## Project structure
```text
apps/
  api/   NestJS REST API, Prisma schema and PostgreSQL
  web/   Next.js dashboard and application management UI
```

## Notes
- Change `JWT_SECRET` in `apps/api/.env` before using outside local development.
- This is an educational portfolio project. Do not upload real passwords, private resumes, or confidential employer data to a public repository.
- The included seed script adds sample applications to the database for the currently registered user only when run with a user email argument.
