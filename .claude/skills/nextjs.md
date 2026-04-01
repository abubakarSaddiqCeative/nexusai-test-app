# Skill: Next.js 14 App Router

## Version
Next.js 14+ with App Router (NOT Pages Router)

## File Conventions
- `page.tsx` — Route page component (always default export)
- `layout.tsx` — Shared layout wrapper
- `loading.tsx` — Loading UI (Suspense fallback)
- `error.tsx` — Error boundary (`'use client'` required)
- `not-found.tsx` — 404 page
- `route.ts` — API endpoint

## Server vs Client Components
```
DEFAULT → Server Component (no 'use client')
ADD 'use client' ONLY when:
  - useState / useReducer / useEffect used
  - onClick / onChange event handlers used
  - Browser APIs (window, localStorage) used
  - MUI interactive components used
```

## Data Fetching
```typescript
// Server Component — direct async/await
export default async function Page() {
  const models = await import('@/data/models.json')
  return <ModelGrid models={models.default} />
}

// NEVER use useEffect for initial data in server components
```

## Route Groups
```
(auth)  → /signin, /signup   — no main navbar
(main)  → all other pages    — with navbar/footer
```

## API Routes Pattern
```typescript
// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    // logic here
    return NextResponse.json({ success: true }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
```

## Navigation
```typescript
import Link from 'next/link'          // for links
import { useRouter } from 'next/navigation'  // for programmatic nav
import { redirect } from 'next/navigation'   // for server-side redirect
```

## Image Optimization
```typescript
import Image from 'next/image'
// Always set width + height or fill
```

## Metadata
```typescript
export const metadata: Metadata = {
  title: 'NexusAI — AI Model Marketplace',
  description: 'Discover, compare and deploy 525+ AI models',
}
```