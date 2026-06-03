import { useQuery } from '@tanstack/react-query'
import { fetchUser, fetchUsers } from '../services'

export const usersKeys = {
  all: ['users'] as const,
  detail: (id: string) => ['users', id] as const,
}

export function useUsers() {
  return useQuery({
    queryKey: usersKeys.all,
    queryFn: ({ signal }) => fetchUsers(signal),
  })
}

export function useUser(id: string | null) {
  return useQuery({
    queryKey: usersKeys.detail(id ?? ''),
    queryFn: ({ signal }) => fetchUser(id as string, signal),
    enabled: !!id,
  })
}
