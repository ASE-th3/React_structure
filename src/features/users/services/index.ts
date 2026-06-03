import { api } from '@/lib/axios'
import { UserListSchema, UserSchema, type User } from '../schemas'

export async function fetchUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await api.get('/users', { signal })
  return UserListSchema.parse(res.data)
}

export async function fetchUser(
  id: string,
  signal?: AbortSignal,
): Promise<User> {
  const res = await api.get(`/users/${id}`, { signal })
  return UserSchema.parse(res.data)
}
