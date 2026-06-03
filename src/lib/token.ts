/**
 * Single source of truth for persisted auth credentials.
 *
 * Lives in `lib` (a leaf module) so the axios layer can read the token without
 * importing feature code. The auth store registers `setOnUnauthorized` so a 401
 * can trigger a logout without `lib` ever depending on `features`.
 */
const TOKEN_KEY = 'auth.token'
const USER_KEY = 'auth.user'

let onUnauthorized: (() => void) | null = null

export const authStorage = {
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string): void => localStorage.setItem(TOKEN_KEY, token),

  getUser: <T>(): T | null => {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    try {
      return JSON.parse(raw) as T
    } catch {
      return null
    }
  },
  setUser: (user: unknown): void =>
    localStorage.setItem(USER_KEY, JSON.stringify(user)),

  clear: (): void => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },

  /** Register the handler invoked when the API reports a 401. */
  setOnUnauthorized: (cb: () => void): void => {
    onUnauthorized = cb
  },
  notifyUnauthorized: (): void => onUnauthorized?.(),
}
