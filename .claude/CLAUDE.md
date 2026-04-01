# CLAUDE.md — NexusAI Project

## What is this project?
NexusAI is a full-stack AI Model Marketplace.
Users can discover, compare, and deploy 525+ AI models.
Inspired by: https://nexusai-db.netlify.app/

## Quick Reference
- Frontend: Next.js 14 (App Router) + TypeScript + MUI v5
- Backend: NestJS (separate service) + MongoDB + JWT Auth
- Data: ALL product data served via NestJS API (JSON responses from static data)
- Auth: NestJS handles register/login, returns JWT token stored in frontend cookie/localStorage
- Design: Material UI only — NO Tailwind, NO plain CSS

## Folder Guide (Monorepo Structure)
### Frontend (`/frontend`)
- `/frontend/app` — Next.js pages (App Router)
- `/frontend/components` — All React components
- `/frontend/types` — TypeScript interfaces
- `/frontend/theme` — MUI custom theme
- `/frontend/lib` — API client utilities (fetch wrappers)

### Backend (`/backend`)
- `/backend/src/auth` — Auth module (register, login, JWT)
- `/backend/src/models` — NestJS models/entities
- `/backend/src/data` — Static JSON data files
- `/backend/src/modules` — Feature modules (models, labs, agents, research)
- `/backend/src/common` — Guards, interceptors, decorators

### Shared
- `/.claude` — AI assistant configuration (skills, agents, rules, memory, hooks)

## Core Commands
### Frontend
- `cd frontend && npm run dev` — Start Next.js dev server (port 3000)
- `cd frontend && npm run build` — Production build
- `cd frontend && npm run lint` — ESLint check
- `cd frontend && npm run type-check` — TypeScript check

### Backend
- `cd backend && npm run start:dev` — Start NestJS dev server (port 3001)
- `cd backend && npm run build` — Production build
- `cd backend && npm run lint` — ESLint check

## Environment Variables
### Backend (`/backend/.env`)
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/nexusai
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
PORT=3001

### Frontend (`/frontend/.env.local`)
NEXT_PUBLIC_API_URL=http://localhost:3001

## Always Read Before Coding
1. `.claude/rules/coding-rules.md`
2. `.claude/rules/design-rules.md`
3. `.claude/memory/decisions.md`
4. `.claude/memory/api-contracts.md`