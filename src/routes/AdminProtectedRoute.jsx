import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

function AdminProtectedRoute() {
  const isAdminAuthenticated = useSelector(
    (state) => state.adminAuth.isAdminAuthenticated
  )

  return isAdminAuthenticated
    ? <Outlet />
    : <Navigate to="/admin/login" replace />
}

export default AdminProtectedRoute