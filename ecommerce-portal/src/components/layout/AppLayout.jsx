import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import './AppLayout.css';

export function AppLayout() {
  const { authState, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand">TechBazaar</Link>
        <nav className="nav-links">
          {!authState && (
            <>
              <Link to="/vendor/login">Vendor Login</Link>
              <Link to="/user/login">User Login</Link>
              <Link to="/user/register">Sign Up</Link>
              <Link to="/admin/login">Admin</Link>
            </>
          )}

          {authState?.role === 'vendor' && (
            <>
              <Link to="/vendor/dashboard">Dashboard</Link>
              <Link to="/vendor/products">Products</Link>
            </>
          )}

          {authState?.role === 'user' && (
            <>
              <Link to="/shop">Shop</Link>
              <Link to="/cart">Cart</Link>
            </>
          )}

          {authState?.role === 'admin' && (
            <Link to="/admin/dashboard">Admin Panel</Link>
          )}

          {authState && (
            <button type="button" className="logout-btn" onClick={logout}>
              Log out
            </button>
          )}
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">© {new Date().getFullYear()} TechBazaar</footer>
    </div>
  );
}

