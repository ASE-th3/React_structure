import { AlertCircle, Hash, Mail, RefreshCw, User } from 'lucide-react'
import { useUser, useUsers } from '../queries'
import { useUsersUI } from '../store'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function UsersPage() {
  const { data: users, isPending, isError, error, refetch } = useUsers()
  const selectedId = useUsersUI((s) => s.selectedId)
  const select = useUsersUI((s) => s.select)
  const { data: selected } = useUser(selectedId)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
        <p className="text-muted-foreground">
          Fetched via TanStack Query with AbortSignal cancellation and a
          Zod-validated response. Selection is tracked in Zustand.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Directory</CardTitle>
            <CardDescription>
              {users ? `${users.length} users` : 'Loading directory…'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isPending && (
              <ul className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-md border p-3"
                  >
                    <span className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-muted" />
                    <div className="w-full space-y-2">
                      <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
                      <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {isError && (
              <div className="space-y-3 rounded-md bg-destructive/10 p-4 text-destructive">
                <div className="flex items-start gap-2 text-sm">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{(error as Error).message}</span>
                </div>
                <Button size="sm" variant="outline" onClick={() => refetch()}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Retry
                </Button>
              </div>
            )}

            {users && (
              <ul className="space-y-2">
                {users.map((u) => {
                  const isActive = selectedId === u.id
                  return (
                    <li key={u.id}>
                      <button
                        onClick={() => select(u.id)}
                        aria-pressed={isActive}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-md border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                          isActive
                            ? 'border-primary bg-accent'
                            : 'hover:bg-accent',
                        )}
                      >
                        <span
                          className={cn(
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                            isActive
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground',
                          )}
                        >
                          {initials(u.name)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-medium">
                            {u.name}
                          </span>
                          <span className="block truncate text-sm text-muted-foreground">
                            {u.email}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Selected user</CardTitle>
            <CardDescription>Zustand-tracked UI selection.</CardDescription>
          </CardHeader>
          <CardContent>
            {!selectedId && (
              <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
                <User className="h-7 w-7" />
                <p className="text-sm">Pick a user on the left.</p>
              </div>
            )}
            {selected && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                    {initials(selected.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-semibold">
                      {selected.name}
                    </div>
                    <div className="truncate text-sm text-muted-foreground">
                      {selected.email}
                    </div>
                  </div>
                </div>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Hash className="h-4 w-4 text-muted-foreground" />
                    <dt className="sr-only">ID</dt>
                    <dd>{selected.id}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <dt className="sr-only">Email</dt>
                    <dd className="truncate">{selected.email}</dd>
                  </div>
                </dl>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
