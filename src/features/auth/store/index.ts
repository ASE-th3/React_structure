import { create } from 'zustand'
import { authStorage } from '@/lib/token'
import type { AuthUser } from '../schemas'

interface AuthState {
  token: string | null
  user: AuthUser | null
  isAuthenticated: boolean
  setAuth: (token: string, user: AuthUser) => void
  logout: () => void
}

export const useAuth = create<AuthState>((set) => ({
  // Hydrate from localStorage so a refresh keeps the user signed in.
  token: authStorage.getToken(),
  user: authStorage.getUser<AuthUser>(),
  isAuthenticated: Boolean(authStorage.getToken()),

  setAuth: (token, user) => {
    authStorage.setToken(token)
    authStorage.setUser(user)
    set({ token, user, isAuthenticated: true })
  },

  logout: () => {
    authStorage.clear()
    set({ token: null, user: null, isAuthenticated: false })
  },
}))

// Allow the axios layer to force a logout on 401 without importing this store.
authStorage.setOnUnauthorized(() => useAuth.getState().logout())
