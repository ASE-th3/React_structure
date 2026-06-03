import { z } from 'zod'

export const UserSchema = z.object({
  id: z.union([z.string(), z.number()]).transform((v) => String(v)),
  name: z.string().min(1),
  email: z.string().email(),
})
export type User = z.infer<typeof UserSchema>

export const UserListSchema = z.array(UserSchema)
