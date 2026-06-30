import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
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

function App() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  return (
    <Router>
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
        {isLoggedIn && <BottomNav />}
      </div>
    </Router>
  );
}

export default App;
