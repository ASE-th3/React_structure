import {
  LoginResponseSchema,
  type Credentials,
  type LoginResponse,
} from '../schemas'

/**
 * Authenticate a user and return a token + profile.
 *
 * NOTE: the demo backend (jsonplaceholder) has no auth endpoint, so this mocks
 * the round-trip. When a real backend is available, replace the body with:
 *
 *   import { api } from '@/lib/axios'
 *   const res = await api.post('/auth/login', credentials, { signal })
 *   return LoginResponseSchema.parse(res.data)
 *
 * The response is still validated with zod, so the call sites won't change.
 */
export async function login(
  credentials: Credentials,
  signal?: AbortSignal,
): Promise<LoginResponse> {
  // Simulate network latency + cancellation support.
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 600)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })

  // Demo rule: any valid email works unless the password is literally "wrong".
  if (credentials.password === 'wrong') {
    throw new Error('Invalid email or password')
  }

  return LoginResponseSchema.parse({
    token: `demo.${btoa(credentials.email)}.${Date.now()}`,
    user: {
      id: 1,
      name: credentials.email.split('@')[0],
      email: credentials.email,
    },
  })
}
