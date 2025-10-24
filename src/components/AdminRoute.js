import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // 1. Handle Loading State
  if (loading) {
    // FIX: Must return valid JSX, using the 'loading' and 'spinner' classes.
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p style={{ marginTop: '1rem', color: '#374151' }}>Verifying user permissions...</p>
      </div>
    );
  }

  // 2. Authorization and Role Check
  // FIX: Complete the ternary operator. Redirect non-admin users to the home page.
  return user && user.role === 'admin' ? children : <Navigate to="/" replace />;
};

export default AdminRoute;