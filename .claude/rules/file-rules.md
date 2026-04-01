# File & Folder Rules

## F1 — One Component Per File
Each `.tsx` file must export exactly one primary component.

## F2 — Index Barrel Exports
Create `index.ts` in component folders for clean imports:
```typescript
// components/shared/index.ts
export { ModelBadge } from './ModelBadge'
export { StarRating } from './StarRating'
export { TagChip } from './TagChip'
export { PriceDisplay } from './PriceDisplay'
```

## F3 — Absolute Imports
Always use `@/` path aliases, never relative `../../../`:
```typescript
// CORRECT
import { connectDB } from '@/lib/mongodb'
import type { AIModel } from '@/types'

// WRONG
import { connectDB } from '../../../lib/mongodb'
```

## F4 — JSON Files
- Location: `/data/*.json` only
- Must be valid JSON (no comments, no trailing commas)
- Each file maps to exactly one TypeScript interface array

## F5 — Environment Variables
- NEVER commit `.env.local`
- Always provide `.env.example` with placeholder values
- Access only via `process.env.VARIABLE_NAME`
- Validate at startup (throw if missing)

## F6 — No Barrel Exports for Pages
Pages must always be default exports in their `page.tsx` file.

## F7 — Component Folder Structure
```
components/
  [section]/
    [ComponentName].tsx   ← component file
    index.ts              ← barrel export
```