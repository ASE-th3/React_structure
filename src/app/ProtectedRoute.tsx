import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/store'

/**
 * Route guard. Renders child routes only when authenticated; otherwise
 * redirects to /login and remembers where the user was headed.
 */
export function ProtectedRoute() {
  const isAuthenticated = useAuth((s) => s.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
