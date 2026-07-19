import { Navigate } from 'react-router-dom'
import { useOptionalAuth } from '../auth/AuthContext'

export default function ProtectedRoute({ children }) {
  const { user } = useOptionalAuth() || {}
  if (!user) return <Navigate to="/login" replace />
  return children
}
