import { z } from 'zod'

const EnvSchema = z.object({
  VITE_API_BASE_URL: z.string().url(),
})

export type Env = z.infer<typeof EnvSchema>

const parsed = EnvSchema.safeParse(import.meta.env)

if (!parsed.success) {
  console.error(
    'Invalid environment variables:',
    parsed.error.flatten().fieldErrors,
  )
  throw new Error('Invalid environment variables — see console for details.')
}

export const env: Env = parsed.data
