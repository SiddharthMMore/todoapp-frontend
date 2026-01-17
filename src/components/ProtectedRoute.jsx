import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spinner, Typography } from '@material-tailwind/react'
import { useAuth } from '../contexts/AuthContext'

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Spinner color="blue" className="h-12 w-12" />
          <Typography color="gray">Checking authentication...</Typography>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    // Redirect to login page, but save the attempted location
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}
