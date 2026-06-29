
import { Outlet, useNavigate } from 'react-router-dom';

export default function ProtectedRoute() {
  const navigate = useNavigate();

  const isAuthenticated = sessionStorage.getItem('adminAuth') === 'true';

  if (!isAuthenticated) {
    navigate('/admin/login', { replace: true });
    return null;
  }

  return <Outlet />;
}

