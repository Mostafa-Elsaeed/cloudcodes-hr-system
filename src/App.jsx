import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './components/Login';
import EmployeeDashboard from './components/EmployeeDashboard';
import RequestLeave from './components/RequestLeave';
import RequestHistory from './components/RequestHistory';
import EmployeeManagement from './components/EmployeeManagement';
import AdminOverview from './components/AdminOverview';
import BottomNav from './components/BottomNav';

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  return isLoggedIn ? children : <Navigate to="/login" />;
}

// Routes where BottomNav should NOT be shown (desktop admin pages have their own nav)
const hideBottomNavRoutes = ['/admin/overview', '/admin/employees', '/login'];

function AppLayout() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const location = useLocation();
  const shouldHideBottomNav = hideBottomNavRoutes.some(r => location.pathname.startsWith(r));

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><EmployeeDashboard /></ProtectedRoute>} />
        <Route path="/request-leave" element={<ProtectedRoute><RequestLeave /></ProtectedRoute>} />
        <Route path="/request-history" element={<ProtectedRoute><RequestHistory /></ProtectedRoute>} />
        <Route path="/admin/overview" element={<ProtectedRoute><AdminOverview /></ProtectedRoute>} />
        <Route path="/admin/employees" element={<ProtectedRoute><EmployeeManagement /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
      {isLoggedIn && !shouldHideBottomNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
