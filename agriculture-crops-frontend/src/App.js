import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout/Layout';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './pages/AdminDashboard';
import FarmerDashboard from './pages/FarmerDashboard';
import BrokerDashboard from './pages/BrokerDashboard';
import ClientDashboard from './pages/ClientDashboard';
import CropsPage from './pages/CropsPage';
import UsersPage from './pages/UsersPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';
import { AuthProvider, useAuth } from './context/AuthContext';
import './styles/globals.css';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-cyan-50">
        <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-green-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

const DashboardRouter = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case 'admin': return <AdminDashboard />;
    case 'farmer': return <FarmerDashboard />;
    case 'broker': return <BrokerDashboard />;
    default: return <ClientDashboard />;
  }
};

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <AuthProvider>
      <Router>
        <AnimatePresence mode="wait">
          <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-green-50 to-cyan-50'}`}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/" element={
                <PrivateRoute>
                  <Layout darkMode={darkMode} setDarkMode={setDarkMode} />
                </PrivateRoute>
              }>
                <Route index element={
                  <PrivateRoute>
                    <DashboardRouter />
                  </PrivateRoute>
                } />
                <Route path="crops" element={
                  <PrivateRoute allowedRoles={['admin', 'farmer', 'broker', 'client']}>
                    <CropsPage />
                  </PrivateRoute>
                } />
                <Route path="users" element={
                  <PrivateRoute allowedRoles={['admin']}>
                    <UsersPage />
                  </PrivateRoute>
                } />
                <Route path="orders" element={
                  <PrivateRoute allowedRoles={['admin', 'farmer', 'broker', 'client']}>
                    <OrdersPage />
                  </PrivateRoute>
                } />
                <Route path="profile" element={
                  <PrivateRoute>
                    <ProfilePage />
                  </PrivateRoute>
                } />
              </Route>
            </Routes>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: darkMode ? '#1f2937' : '#fff',
                  color: darkMode ? '#fff' : '#374151',
                  borderRadius: '10px',
                  border: darkMode ? '1px solid #4b5563' : '1px solid #e5e7eb',
                },
              }}
            />
          </div>
        </AnimatePresence>
      </Router>
    </AuthProvider>
  );
}

export default App;