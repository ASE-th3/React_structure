import axios, { AxiosError, type AxiosInstance } from 'axios'
import { env } from '@/lib/env'
import { authStorage } from '@/lib/token'

export const api: AxiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL,
  timeout: 15_000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach the bearer token to every request when signed in.
api.interceptors.request.use((config) => {
  const token = authStorage.getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => {
    if (axios.isCancel(err)) return Promise.reject(err)
    // A 401 means the token is missing/expired — clear it and let the app redirect.
    if (err.response?.status === 401) {
      authStorage.notifyUnauthorized()
    }
    // central place to log/transform errors
    if (import.meta.env.DEV) {
      console.warn('[api error]', err.response?.status, err.message)
    }
    return Promise.reject(err)
  },
)

export { axios }
