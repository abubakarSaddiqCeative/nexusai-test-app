# Project Context — NexusAI

## Project Overview
NexusAI ek full-stack AI Model Marketplace hai jahan users 525+ AI models discover, compare, aur deploy kar sakte hain.
Reference site: https://nexusai-db.netlify.app/

## Current Status
- Phase: Initial setup — `.claude` configuration complete, actual codebase not yet built
- Started: 2026-04-01

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend Framework | Next.js 14 (App Router) |
| Backend Framework | NestJS (separate service, port 3001) |
| Language | TypeScript (strict mode, both frontend + backend) |
| UI Library | Material UI v5 — NO Tailwind, NO plain CSS |
| Database | MongoDB + Mongoose (sirf auth ke liye — User collection only) |
| Auth | NestJS JWT (register/login → returns JWT token) |
| Data | Static JSON files in `/backend/src/data/*.json`, served via NestJS API |
| Frontend API calls | fetch wrappers in `/frontend/lib/api.ts` calling `http://localhost:3001` |

## Folder Structure (Monorepo)
```
/frontend                     → Next.js 14 App
  /app
    (auth)/                   → signin, signup pages — no navbar
    (main)/                   → all other pages — with navbar/footer
  /components
    shared/                   → ModelBadge, StarRating, TagChip, PriceDisplay
    marketplace/              → ModelCard, FilterSidebar, ModelGrid
    layout/                   → Navbar, Footer
    homepage/                 → HeroSection, FeaturedModels, UseCases
  /lib
    api.ts                    → fetch wrappers for NestJS API
    auth.ts                   → token helpers (store/read JWT)
  /types                      → index.ts (all TypeScript interfaces)
  /theme                      → MUI custom theme config

/backend                      → NestJS Service (port 3001)
  /src
    /auth                     → register, login, JWT, guards
    /users                    → User schema + service (MongoDB)
    /models                   → GET /api/models
    /labs                     → GET /api/labs
    /agents                   → GET /api/agents
    /research                 → GET /api/research
    /data                     → All static JSON files

/.claude                      → AI assistant config
```

## Route Map
| Route | Page | Auth Required |
|-------|------|---------------|
| `/` | Homepage | No |
| `/marketplace` | Browse all models | No |
| `/marketplace/[id]` | Model detail | No |
| `/labs` | AI Labs listing | No |
| `/labs/[id]` | Lab detail | No |
| `/agents` | Agent templates | No |
| `/research` | Research articles | No |
| `/compare` | Model comparison | No |
| `/signin` | Sign In | No (redirect if authed) |
| `/signup` | Sign Up | No (redirect if authed) |
| `/dashboard` | User dashboard | Yes |

## Data Files (Static JSON)
| File | Purpose | Min Records |
|------|---------|-------------|
| `models.json` | All AI models | 20 |
| `labs.json` | AI labs/providers | 11 |
| `agents.json` | Agent templates | 6 |
| `research.json` | Research articles | 6 |
| `comparison.json` | Comparison table rows | 12 |
| `use-cases.json` | Use case cards | 8 |

## Core Rules Summary
- TypeScript strict — NO `any`, all props typed
- MUI only for UI — no Tailwind, no plain CSS
- All product data from `/data/*.json` — never hardcoded in JSX
- Absolute imports with `@/` alias always
- `'use client'` only when hooks/events needed
- Passwords: bcrypt saltRounds 12, never returned in API responses

## Key Design Tokens
- Primary color: `#C45C26` (orange)
- Background: `#F5F0EB` (warm off-white)
- Card bg: `#FFFFFF`
- Dark sections: `#1A1A1A`
- Border radius: 12px on cards
- Navbar height: 64px, sticky, z-index 1100
