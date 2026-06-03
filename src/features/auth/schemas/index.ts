import { z } from 'zod'

export const CredentialsSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
export type Credentials = z.infer<typeof CredentialsSchema>

export const AuthUserSchema = z.object({
  id: z.union([z.string(), z.number()]).transform((v) => String(v)),
  name: z.string().min(1),
  email: z.string().email(),
})
export type AuthUser = z.infer<typeof AuthUserSchema>

export const LoginResponseSchema = z.object({
  token: z.string().min(1),
  user: AuthUserSchema,
})
export type LoginResponse = z.infer<typeof LoginResponseSchema>
