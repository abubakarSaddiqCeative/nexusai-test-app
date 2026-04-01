# API Contracts — NexusAI

> Backend: NestJS running on `http://localhost:3001`
> Frontend communicates via fetch wrappers in `/frontend/lib/api.ts`
> Header for protected routes: `Authorization: Bearer <jwt_token>`

---

## Auth API (NestJS — MongoDB backed)

### POST /auth/register
**Purpose:** Naya user account create karna

**Request Body:**
```typescript
{
  name: string      // min 2, max 50 chars (class-validator)
  email: string     // valid email
  password: string  // min 8 chars
}
```

**Success Response — 201:**
```typescript
{
  token: string,    // JWT token
  user: {
    id: string,
    name: string,
    email: string
  }
}
```

**Error Responses:**
```typescript
// 400 — Validation failed
{ statusCode: 400, message: ["password must be longer than or equal to 8 characters"], error: "Bad Request" }

// 409 — Email already exists
{ statusCode: 409, message: "Email already registered", error: "Conflict" }
```

---

### POST /auth/login
**Purpose:** Existing user login

**Request Body:**
```typescript
{
  email: string
  password: string
}
```

**Success Response — 200:**
```typescript
{
  token: string,    // JWT token
  user: {
    id: string,
    name: string,
    email: string
  }
}
```

**Error Responses:**
```typescript
// 401 — Wrong credentials
{ statusCode: 401, message: "Invalid credentials", error: "Unauthorized" }
```

---

### GET /auth/me
**Purpose:** Current user info (JWT protected)
**Header:** `Authorization: Bearer <token>`

**Success Response — 200:**
```typescript
{
  userId: string,
  email: string,
  name: string
}
```

**Error — 401:** No token or invalid token

---

## Data API (NestJS — JSON files served)

---

## Data Contracts (JSON Files — NOT API)

> Yeh API endpoints nahi hain. Yeh static JSON file structures hain.
> Future mein inhe API se replace kiya ja sakta hai. (Ref: data-agent.md)

### models.json — AIModel
```typescript
interface AIModel {
  id: string
  name: string
  provider: string
  labId: string           // must match labs.json id
  category: string        // e.g., "Language", "Vision", "Audio"
  description: string
  tags: string[]
  badge?: "Hot" | "New" | "Featured"
  speed?: "Fastest" | "Fast" | "Moderate"
  rating: number          // 0–5
  reviewCount: number
  pricing: {
    type: "Free" | "Freemium" | "Paid"
    startingAt?: number   // USD per month or per call
    unit?: string         // e.g., "per 1M tokens"
  }
  useCases: string[]
  contextWindow?: number  // tokens
  languages?: string[]
  imageUrl?: string
  featured?: boolean
}
```

### labs.json — AILab
```typescript
interface AILab {
  id: string
  name: string
  description: string
  country: string
  founded: number         // year
  modelCount: number
  website?: string
  logoUrl?: string
  tags: string[]
  featured?: boolean
}
```

### agents.json — AgentTemplate
```typescript
interface AgentTemplate {
  id: string
  name: string
  description: string
  category: string
  modelId: string         // references models.json id
  useCases: string[]
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  tags: string[]
  imageUrl?: string
}
```

### research.json — ResearchArticle
```typescript
interface ResearchArticle {
  id: string
  title: string
  summary: string
  author: string
  labId: string           // references labs.json id
  publishedAt: string     // ISO date string
  tags: string[]
  readTimeMinutes: number
  imageUrl?: string
  featured?: boolean
}
```

### comparison.json — ComparisonRow
```typescript
interface ComparisonRow {
  id: string
  modelId: string         // references models.json id
  modelName: string
  provider: string
  speed: string
  contextWindow: number
  pricing: string
  rating: number
  strengths: string[]
  weaknesses: string[]
}
```

### use-cases.json — UseCase
```typescript
interface UseCase {
  id: string
  title: string
  description: string
  icon: string            // MUI icon name or emoji
  category: string
  exampleModelIds: string[]  // references models.json ids
}
```

---

## MongoDB Schema

### User Model (`/models/User.ts`)
```typescript
{
  _id: ObjectId           // auto-generated
  name: string            // required, min 2, max 50
  email: string           // required, unique, lowercase
  password: string        // required, bcrypt hashed, select: false
  createdAt: Date         // auto (timestamps: true)
  updatedAt: Date         // auto (timestamps: true)
}
```

**Rules:**
- `password` field has `select: false` — query mein explicitly `.select('+password')` chahiye
- `email` unique index hona chahiye
- Timestamps Mongoose se auto-managed

---

## Session Token Shape (JWT)
```typescript
// JWT token payload
{
  id: string      // user MongoDB _id
  name: string
  email: string
  iat: number     // issued at
  exp: number     // expires at
}

// session.user shape (via callbacks)
{
  id: string
  name: string
  email: string
}
```

---

## Zod Schemas (`/lib/validations.ts`)
```typescript
export const signUpSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(8),
})

export const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})
```
