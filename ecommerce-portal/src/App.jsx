import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout.jsx';
import { ProtectedRoute } from './components/routing/ProtectedRoute.jsx';
import { LandingPage } from './pages/LandingPage.jsx';
import { VendorLogin } from './pages/vendor/VendorLogin.jsx';
import { VendorDashboard } from './pages/vendor/VendorDashboard.jsx';
import { VendorProducts } from './pages/vendor/VendorProducts.jsx';
import { UserLogin } from './pages/user/UserLogin.jsx';
import { UserRegister } from './pages/user/UserRegister.jsx';
import { UserCatalog } from './pages/user/UserCatalog.jsx';
import { UserCart } from './pages/user/UserCart.jsx';
import { AdminLogin } from './pages/admin/AdminLogin.jsx';
import { AdminDashboard } from './pages/admin/AdminDashboard.jsx';

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="vendor/login" element={<VendorLogin />} />
        <Route path="user/login" element={<UserLogin />} />
        <Route path="user/register" element={<UserRegister />} />
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="shop" element={<UserCatalog />} />
        <Route path="cart" element={<UserCart />} />

        <Route element={<ProtectedRoute roles={['vendor']} />}>
          <Route path="vendor/dashboard" element={<VendorDashboard />} />
          <Route path="vendor/products" element={<VendorProducts />} />
        </Route>

        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="admin/dashboard" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
