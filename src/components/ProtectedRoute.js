import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // 1. Loading State Check
  if (loading) {
    // FIX: Must return valid JSX, using the 'loading' and 'spinner' classes from app.css.
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p style={{ marginTop: '1rem', color: '#374151' }}>Loading user session...</p>
      </div>
    );
  }

  // 2. Authorization Check
  // FIX: Must complete the ternary operator. Redirects unauthorized users to /login.
  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;