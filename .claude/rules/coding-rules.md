# Coding Rules — MUST FOLLOW ALWAYS

## R1 — TypeScript Strict Mode
- ALWAYS use TypeScript
- NEVER use `any` type
- ALL component props must have an interface
- ALL function parameters must be typed

## R2 — Component Structure
```typescript
// CORRECT structure for every component
import { ComponentProps } from 'react'
import { Box, Typography } from '@mui/material'
import type { AIModel } from '@/types'

interface MyComponentProps {
  model: AIModel
  onClick?: () => void
}

export function MyComponent({ model, onClick }: MyComponentProps) {
  return (
    <Box>
      <Typography>{model.name}</Typography>
    </Box>
  )
}
```

## R3 — Data Access
- ALWAYS import data from `/data/*.json`
- NEVER fetch product data from external URLs
- NEVER hardcode model names, prices, or descriptions in JSX

## R4 — Imports Order
```typescript
// 1. React
import { useState, useCallback } from 'react'
// 2. Next.js
import Link from 'next/link'
import Image from 'next/image'
// 3. MUI
import { Box, Typography, Button } from '@mui/material'
// 4. Internal types
import type { AIModel } from '@/types'
// 5. Internal components
import { ModelCard } from '@/components/marketplace/ModelCard'
// 6. Data
import modelsData from '@/data/models.json'
```

## R5 — Error Handling
```typescript
// API routes MUST have this pattern
export async function POST(req: NextRequest) {
  try {
    // logic
  } catch (error) {
    console.error('[API Error]:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
```

## R6 — No Magic Numbers
```typescript
// BAD
<Box sx={{ borderRadius: '12px', padding: '20px' }}>

// GOOD
<Box sx={{ borderRadius: 2, p: 2.5 }}>
// or use theme values
```

## R7 — File Naming
- Components: PascalCase (`ModelCard.tsx`)
- Utilities: camelCase (`filterModels.ts`)
- JSON data: kebab-case (`use-cases.json`)
- Pages: lowercase (`page.tsx`)