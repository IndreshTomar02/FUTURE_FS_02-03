import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Customer pages
import Home from './pages/Home';
import Cart from './pages/Cart';

// Admin pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Inventory from './pages/admin/Inventory';
import Orders from './pages/admin/Orders';
import Leads from './pages/admin/Leads';
import Suggestions from './pages/admin/Suggestions';
import Announcements from './pages/admin/Announcements';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Customer Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="/admin/inventory" element={
              <ProtectedRoute><Inventory /></ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute><Orders /></ProtectedRoute>
            } />
            <Route path="/admin/leads" element={
              <ProtectedRoute><Leads /></ProtectedRoute>
            } />
            <Route path="/admin/suggestions" element={
              <ProtectedRoute><Suggestions /></ProtectedRoute>
            } />
            <Route path="/admin/announcements" element={
              <ProtectedRoute><Announcements /></ProtectedRoute>
            } />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
