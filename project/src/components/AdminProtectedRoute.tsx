import { Routes, Route, Navigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
import AdminLayout from './AdminLayout';
import AdminDashboard from '../pages/AdminDashboard';
import AdminUsers from '../pages/AdminUsers';
import AdminProducts from '../pages/AdminProducts';
import AdminOrders from '../pages/AdminOrders';

export default function AdminProtectedRoute() {
  const { isAuthenticated } = useAdmin();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <Routes>
      <Route path="dashboard" element={<AdminLayout currentPage="dashboard"><AdminDashboard /></AdminLayout>} />
      <Route path="users" element={<AdminLayout currentPage="users"><AdminUsers /></AdminLayout>} />
      <Route path="products" element={<AdminLayout currentPage="products"><AdminProducts /></AdminLayout>} />
      <Route path="orders" element={<AdminLayout currentPage="orders"><AdminOrders /></AdminLayout>} />
      <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
    </Routes>
  );
}
