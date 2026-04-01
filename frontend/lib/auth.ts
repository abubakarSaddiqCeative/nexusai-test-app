"use client"

import { getToken, removeToken, getStoredUser, setToken, setStoredUser } from "./api"
import type { AuthUser } from "@/types"

export function isAuthenticated(): boolean {
  return !!getToken()
}

export function getCurrentUser(): AuthUser | null {
  return getStoredUser()
}

export function logout(): void {
  removeToken()
  window.location.href = "/"
}

export function saveAuth(token: string, user: AuthUser): void {
  setToken(token)
  setStoredUser(user)
}
