import type {
  AIModel,
  AILab,
  AgentTemplate,
  ResearchArticle,
  ComparisonRow,
  UseCase,
  BudgetTier,
  Feature,
  AuthUser,
} from "@/types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"

const TOKEN_KEY = "nexusai_token"
const USER_KEY = "nexusai_user"

export function getToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try { return JSON.parse(raw) as AuthUser } catch { return null }
}

export function setStoredUser(user: AuthUser): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Request failed" }))
    throw new Error(
      Array.isArray(err.message) ? err.message[0] : (err.message ?? "Request failed")
    )
  }

  return res.json() as Promise<T>
}

export const api = {
  // Auth
  register: (data: { name: string; email: string; password: string }) =>
    apiFetch<{ token: string; user: AuthUser }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    apiFetch<{ token: string; user: AuthUser }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  me: () => apiFetch<{ userId: string; email: string; name: string }>("/auth/me"),

  // Data
  getModels: (params?: { lab?: string; category?: string; search?: string; badge?: string }) => {
    const q = new URLSearchParams(
      Object.fromEntries(
        Object.entries(params ?? {}).filter(([, v]) => v !== undefined && v !== "")
      )
    ).toString()
    return apiFetch<AIModel[]>(`/api/models${q ? `?${q}` : ""}`)
  },

  getFeaturedModels: () => apiFetch<AIModel[]>("/api/models/featured"),
  getModel: (id: string) => apiFetch<AIModel>(`/api/models/${id}`),
  getLabs: () => apiFetch<AILab[]>("/api/labs"),
  getAgents: () => apiFetch<AgentTemplate[]>("/api/agents"),
  getResearch: () => apiFetch<ResearchArticle[]>("/api/research"),
  getComparison: () => apiFetch<ComparisonRow[]>("/api/comparison"),
  getUseCases: () => apiFetch<UseCase[]>("/api/use-cases"),
  getBudget: () => apiFetch<BudgetTier[]>("/api/budget"),
  getFeatures: () => apiFetch<Feature[]>("/api/features"),
}
