export interface AIModel {
  id: string
  name: string
  provider: string
  labId: string
  category: string
  description: string
  tags: string[]
  badge?: "Hot" | "New" | "Featured"
  speed?: "Fastest" | "Fast" | "Moderate"
  rating: number
  reviewCount: number
  pricing: {
    type: "Free" | "Freemium" | "Paid"
    startingAt?: number
    unit?: string
  }
  useCases: string[]
  contextWindow?: number | null
  inputPrice?: number | null
  outputPrice?: number | null
  multimodal?: boolean
  featured?: boolean
  emoji?: string
}

export interface AILab {
  id: string
  name: string
  description: string
  country: string
  founded: number
  modelCount: number
  emoji?: string
  color?: string
  featuredModels?: string[]
}

export interface AgentTemplate {
  id: string
  name: string
  description: string
  category: string
  modelId: string
  tags: string[]
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  emoji?: string
}

export interface ResearchArticle {
  id: string
  title: string
  summary: string
  labId: string
  lab: string
  publishedAt: string
  tags: string[]
  tagColor?: string
  month: string
  day: number
}

export interface ComparisonRow {
  id: string
  modelId: string
  modelName: string
  provider: string
  emoji?: string
  contextWindow: string
  inputPrice: string
  outputPrice: string
  multimodal: boolean
  speed: string
  speedType: "fastest" | "fast" | "moderate"
  bestFor: string
}

export interface UseCase {
  id: string
  title: string
  description: string
  emoji: string
  cta: string
  models: string[]
}

export interface BudgetTier {
  id: string
  label: string
  priceLabel: string
  emoji: string
  color: string
  bgColor: string
  models: string[]
  description: string
  count: number
  cta: string
}

export interface Feature {
  id: string
  title: string
  description: string
  emoji: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
}

export interface AuthState {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
}
