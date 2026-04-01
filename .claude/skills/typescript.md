# Skill: TypeScript Best Practices

## Strict Config (tsconfig.json)
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

## Component Props Pattern
```typescript
// Always define Props interface
interface ModelCardProps {
  model: AIModel
  onOpen: (id: string) => void
  variant?: 'compact' | 'full'
}

export function ModelCard({ model, onOpen, variant = 'full' }: ModelCardProps) {
  // ...
}
```

## API Response Types
```typescript
interface ApiSuccess<T> {
  success: true
  data: T
  message?: string
}

interface ApiError {
  success: false
  error: string
}

type ApiResponse<T> = ApiSuccess<T> | ApiError
```

## JSON Import Typing
```typescript
import modelsData from '@/data/models.json'
import type { AIModel } from '@/types'

const models = modelsData as AIModel[]
```

## Utility Types
```typescript
// Partial for update operations
type UpdateUser = Partial<Pick<IUser, 'name' | 'email'>>

// For filter state
type FilterState = {
  providers: string[]
  pricing: string[]
  maxPrice: number
  minRating: number | null
  licence: string[]
  search: string
  category: string
  labId: string | null
}
```

## NEVER use 'any'
```typescript
// BAD
const data: any = await fetch(...)

// GOOD
const data: AIModel[] = await fetch(...)
```