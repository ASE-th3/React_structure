import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Package,
  Sparkles,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const stats = [
  { label: 'Demo users', value: '10', icon: Users },
  { label: 'Demo products', value: '5', icon: Package },
  { label: 'Tools wired up', value: '7', icon: Boxes },
]

const features = [
  {
    to: '/users',
    title: 'Users',
    description:
      'TanStack Query with AbortSignal cancellation and a Zod-validated response, plus Zustand-tracked selection.',
    icon: Users,
  },
  {
    to: '/products',
    title: 'Products',
    description:
      'The reusable DataTable component: custom cells, alignment, status badges, and clickable rows.',
    icon: Package,
  },
]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <section className="overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col gap-6 p-8 sm:p-10">
          <Badge variant="success" className="w-fit gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Starter ready
          </Badge>
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight">Welcome</h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              A React + Vite + TypeScript skeleton with Tailwind, shadcn/ui,
              React Router, TanStack Query, Axios, Zustand, Zod, and Vitest
              wired up and ready to build on.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/users">
                View users
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://ui.shadcn.com" target="_blank" rel="noreferrer">
                <BookOpen className="mr-2 h-4 w-4" />
                shadcn docs
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-2xl font-bold tracking-tight">
                  {value}
                </div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Explore</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ to, title, description, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Card className="h-full transition-colors group-hover:border-primary/50 group-hover:bg-accent/40">
                <CardHeader>
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <CardTitle className="flex items-center justify-between text-lg">
                    {title}
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
