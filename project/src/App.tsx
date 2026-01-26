import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Features from './components/Features';
import MenuShowcase from './components/MenuShowcase';
import Merchandise from './components/Merchandise';
import SharedLayout from './components/SharedLayout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import AdminLogin from './pages/AdminLogin';
// AdminDashboard import removed (not used directly here)
import MerchandiseCatalog from './pages/MerchandiseCatalog';
import ProductDetails from './pages/ProductDetails';
import Menus from './pages/Menus';
import AdminMenus from './pages/AdminMenus';
import AdminAds from './pages/AdminAds';
import MerchandiseCarousel from './components/MerchandiseCarousel';
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from './context/CartContext';
import { AdminProvider } from './context/AdminContext';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import ToastProvider from './components/ToastProvider';

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Features />
      <MenuShowcase />
      <MerchandiseCarousel />
      <Merchandise />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AdminProvider>
          <CartProvider>
            <ToastProvider />
            <Routes>
              <Route element={<SharedLayout />}> 
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/catalog" element={<MerchandiseCatalog />} />
                <Route path="/menus" element={<Menus />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/orders" element={<Orders />} />
              </Route>

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/*" element={<AdminProtectedRoute />}> 
                <Route path="menus" element={<AdminMenus />} />
                <Route path="ads" element={<AdminAds />} />
              </Route>
            </Routes>
          </CartProvider>
        </AdminProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
