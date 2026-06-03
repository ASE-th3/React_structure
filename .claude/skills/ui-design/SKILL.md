---
name: ui-design
description: >
  Design-system rules for building modern, beautiful dashboards and UI in this
  project (try_project): semantic Tailwind tokens, shadcn/ui + cva component
  patterns, lucide icons, dashboard layouts (KPI/stat cards, grids, data tables,
  sticky nav), file/folder conventions, and accessibility. Use whenever creating
  or editing React components, pages, dashboards, forms, tables, or any
  visual/styling work so the result looks polished and matches the existing
  design language and dark-mode support.
---

# UI design system

This project uses **React 19 + TypeScript + Tailwind + shadcn/ui**. Follow these
rules so new UI is visually and structurally consistent with what already exists.

## Golden rules

1. **Use semantic color tokens — never raw colors.** No `text-gray-500`,
   `bg-white`, `#fff`, or `text-[...]` colors. Use the tokens below so light/dark
   mode work automatically.
2. **Compose classes with `cn`** from `@/lib/utils` (clsx + tailwind-merge).
   Always pass an incoming `className` last so callers can override.
3. **Reuse before building.** Check `src/components/ui/` first. Extend an existing
   component or its `cva` variants rather than forking a new one.
4. **Match the code style:** no semicolons, single quotes, 2-space indent,
   `import * as React from 'react'`, `@/` path alias. Run `npm run lint` and
   `npx tsc -b --noEmit` before considering UI work done.

## Color & shape tokens

Defined in `tailwind.config.js` (HSL vars in `src/styles/globals.css`). Use the
Tailwind class, not the variable:

| Purpose            | Background            | Foreground / text                  |
| ------------------ | --------------------- | ---------------------------------- |
| Page / app         | `bg-background`       | `text-foreground`                  |
| Card / surface     | `bg-card`             | `text-card-foreground`             |
| Primary action     | `bg-primary`          | `text-primary-foreground`          |
| Secondary action   | `bg-secondary`        | `text-secondary-foreground`        |
| Muted / subtle     | `bg-muted`            | `text-muted-foreground`            |
| Hover / highlight  | `bg-accent`           | `text-accent-foreground`           |
| Destructive / error| `bg-destructive`      | `text-destructive-foreground`      |
| Popover / menu     | `bg-popover`          | `text-popover-foreground`          |

- Borders: `border` / `border-input`. Focus ring: `ring-ring` (pattern:
  `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`).
- Radius: `rounded-lg` / `rounded-md` / `rounded-sm` (driven by `--radius`).
- Subtle states use token opacity, e.g. `hover:bg-primary/90`, `bg-muted/50`,
  `text-destructive` on `bg-destructive/10`.
- **Dark mode is free** when you use tokens — never add `dark:` color overrides.

## Component pattern (shadcn + cva)

For a reusable primitive in `src/components/ui/`, follow `button.tsx`:

```tsx
import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const fooVariants = cva('base classes here', {
  variants: {
    variant: { default: '...', outline: '...' },
    size: { default: '...', sm: '...' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
})

export interface FooProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof fooVariants> {}

const Foo = React.forwardRef<HTMLDivElement, FooProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div ref={ref} className={cn(fooVariants({ variant, size, className }))} {...props} />
  ),
)
Foo.displayName = 'Foo'

export { Foo, fooVariants }
```

- Use `React.forwardRef` and set `displayName`.
- Spread `...props` so native attributes pass through.
- Add variants with `cva` instead of conditional class strings.
- For polymorphism (`asChild`), use `@radix-ui/react-slot`'s `Slot` like `button.tsx`.
- Generic data components (see `data-table.tsx`) keep styling overridable via
  `className` props per slot.

### Building blocks available

Reuse these before writing new markup:

- `Button` (variants: default, outline, secondary, ghost, link, destructive; sizes: default, sm, lg, icon)
- `Badge` (variants: default, secondary, outline, destructive, **success**, **error**) — use for statuses/tags
- `Card` family — `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`
- `Input` (supports an icon via a relative wrapper + `pl-9`, see `LoginPage`)
- `DataTable` — generic, customizable, optional clickable rows

## Icons

Use **`lucide-react`** for all icons (already a dependency) — never inline SVG or
emoji. Standard sizes: `h-4 w-4` inline with text, `h-5 w-5` in icon tiles,
`h-6 w-6` for empty-state illustrations. Pair an icon with a label in buttons
(`<Icon className="mr-2 h-4 w-4" />`) and nav items (`gap-2`).

## Dashboards (modern & beautiful)

This is the house style for dashboard-style pages. See `ProductsPage` (stat
cards + data table in a card) and `router.tsx` (sticky nav) for live examples.

**Page shell**

- Center content with `mx-auto max-w-3xl space-y-6` (use `max-w-5xl`/`max-w-6xl`
  for dense, multi-column dashboards).
- Page header row: title + optional action, responsive —
  `flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between`.
  Title: `text-3xl font-bold tracking-tight`; subtitle: `text-muted-foreground`.
- Sticky app header: `sticky top-0 z-40 border-b bg-background/95 backdrop-blur
  supports-[backdrop-filter]:bg-background/60`. Active `NavLink` →
  `bg-accent text-accent-foreground`, idle → `text-muted-foreground hover:bg-accent`.

**KPI / stat cards** — the signature dashboard element:

```tsx
<div className="grid gap-4 sm:grid-cols-3">
  {summary.map(({ label, value, icon: Icon }) => (
    <Card key={label}>
      <CardContent className="flex items-center gap-4 p-6">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <div className="text-2xl font-bold tracking-tight">{value}</div>
          <div className="text-sm text-muted-foreground">{label}</div>
        </div>
      </CardContent>
    </Card>
  ))}
</div>
```

- Big number = `text-2xl font-bold tracking-tight`; caption = `text-sm text-muted-foreground`.
- Icon tile = rounded square (`h-11 w-11 rounded-md bg-muted`), or tint it with a
  state token (`bg-primary/10 text-primary`, `bg-destructive/10 text-destructive`)
  to signal good/bad. Add `shrink-0` so the number never squashes the icon.
- Trend deltas: small `Badge` (`success`/`error`) with an arrow icon.

**Tables inside cards** — wrap a `DataTable` in a `Card` for a framed look:
put the title/meta in `CardHeader`, set `CardContent` to `p-0`, and pass the
table `className="rounded-none border-0 border-t"` so borders don't double up.

**Grids & rhythm**

- Responsive columns: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3` (or `-4`).
- Section spacing `space-y-6`; card inner padding `p-6` (`p-0` when a table/chart
  bleeds to the edge).

**Polish that makes it feel modern**

- Subtle elevation only — `shadow-sm` on cards; avoid heavy shadows.
- `transition-colors` on anything interactive (rows, nav, buttons).
- Status via `Badge` `success`/`error`, never bare colored text.
- Friendly empty states: centered icon (`h-6 w-6 text-muted-foreground`) + one
  line of guidance (see `ProductsPage` selected-product empty state).
- Keep it airy: generous whitespace beats dense borders. One accent (`primary`)
  per view; let `muted`/`secondary` carry everything else.

## File & folder conventions

- **Pages** live in their own folder with an `index.tsx`:
  `src/pages/<PageName>/index.tsx`, default-exported. Import as `@/pages/<PageName>`.
- **UI primitives**: `src/components/ui/<name>.tsx` (kebab-case file, named export).
- **Features** follow `schemas/ services/ queries/ store/ <FeaturePage>/` under
  `src/features/<feature>/`.
- Add new routes in `src/app/router.tsx`; guard authed pages with `ProtectedRoute`.

## Layout & spacing

- Page width: wrap content in `mx-auto max-w-2xl` / `max-w-3xl` (match the page's
  density) and use `space-y-6` for vertical rhythm.
- Group related controls with `space-y-1.5` (label + input) and `gap-3` (button rows).
- Use the shadcn `Card` family for grouped content; `Button`/`Input` for controls.

## Accessibility checklist

- Label every input (`<label htmlFor>` ↔ `id`); surface validation with
  `aria-invalid` and a `text-destructive` message.
- Interactive non-button elements need `role`, `tabIndex={0}`, and Enter/Space
  key handling (see clickable rows in `data-table.tsx`).
- Keep the standard focus-ring classes on anything focusable.
- Use `disabled:opacity-50 disabled:pointer-events-none` for disabled states.

## Before finishing

Run both and fix anything they report:

```
npx tsc -b --noEmit
npm run lint
```
