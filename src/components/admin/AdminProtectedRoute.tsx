import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { adminAuthService } from '../../services/adminAuthService'
import { useAdminStore } from '../../store/adminStore'

export function AdminProtectedRoute() {
  const { isAuthenticated, isLoading, setAdminUser, setLoading } = useAdminStore()
  const location = useLocation()

  useEffect(() => {
    setLoading(true)
    const unsubscribe = adminAuthService.onAuthStateChanged((user) => {
      setAdminUser(user)
    })
    return () => unsubscribe()
  }, [setAdminUser, setLoading])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--admin-bg)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--admin-primary)]" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
