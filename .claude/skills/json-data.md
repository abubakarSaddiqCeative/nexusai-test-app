# Skill: Static JSON Data Management

## Philosophy
All product data lives in `/data/*.json`.
These files are the SINGLE SOURCE OF TRUTH for all UI rendering.
Later, each file maps directly to an API endpoint for easy replacement.

## Import Pattern (Server Component)
```typescript
import modelsData from '@/data/models.json'
import type { AIModel } from '@/types'

const models = modelsData as AIModel[]
```

## Future API Replacement Pattern
```typescript
// NOW (static)
async function getModels(): Promise<AIModel[]> {
  const data = await import('@/data/models.json')
  return data.default as AIModel[]
}

// LATER (just swap this function)
async function getModels(): Promise<AIModel[]> {
  const res = await fetch('/api/models')
  return res.json()
}
```

## models.json Structure
```json
[
  {
    "id": "gpt-5",
    "name": "GPT-5",
    "provider": "OpenAI",
    "labId": "openai",
    "description": "OpenAI flagship. Native computer-use agents, advanced reasoning, 2M context.",
    "tags": ["Flagship", "Agents", "Multimodal", "Reasoning"],
    "badge": "Hot",
    "rating": 4.9,
    "reviewCount": 4210,
    "inputPrice": 7.50,
    "outputPrice": 15.00,
    "contextWindow": "2M",
    "maxOutput": 32768,
    "latency": "~1.2s avg",
    "inputTypes": ["Text", "Images", "Audio", "PDFs"],
    "outputTypes": ["Text", "Code", "Structured data"],
    "useCases": ["Content writing", "Code generation", "Document analysis"],
    "speed": "Fast",
    "multimodal": true,
    "bestFor": "High-precision professional tasks",
    "isOpenSource": false,
    "pricingModel": "pay-per-use"
  }
]
```

## labs.json Structure
```json
[
  {
    "id": "openai",
    "name": "OpenAI",
    "icon": "🧠",
    "modelCount": 11,
    "featuredModels": ["GPT-5.4", "Sora 2"]
  }
]
```

## Filter Utility Functions (lib/utils.ts)
```typescript
export function filterModels(models: AIModel[], filters: FilterState): AIModel[] {
  return models.filter((m) => {
    if (filters.providers.length && !filters.providers.includes(m.provider)) return false
    if (filters.maxPrice < 100 && m.inputPrice > filters.maxPrice) return false
    if (filters.minRating && m.rating < filters.minRating) return false
    if (filters.category !== 'All' && !m.tags.includes(filters.category)) return false
    if (filters.search && !m.name.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
  })
}
```