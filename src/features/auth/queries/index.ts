import { useMutation } from '@tanstack/react-query'
import { login } from '../services'
import { useAuth } from '../store'
import type { Credentials } from '../schemas'

export function useLogin() {
  const setAuth = useAuth((s) => s.setAuth)
  return useMutation({
    mutationFn: (credentials: Credentials) => login(credentials),
    onSuccess: ({ token, user }) => setAuth(token, user),
  })
}
