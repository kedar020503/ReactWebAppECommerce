import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export function ProtectedRoute({ roles }) {
  const { authState } = useAuth();

  if (!authState) {
    return <Navigate to="/" replace />;
  }

  if (roles && !roles.includes(authState.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

