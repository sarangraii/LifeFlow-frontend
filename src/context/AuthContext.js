import React, { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../services/api'; // Ensure authAPI is correctly configured

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authAPI.login({ email, password });
    const { token, ...userData } = response.data;
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    
    return userData;
  };

  const register = async (formData) => {
    const response = await authAPI.register(formData);
    const { token, ...userData } = response.data;
    
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };
  
  const value = {
    user,
    loading,
    login,
    register,
    logout,
    setUser 
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : 
        <div style={{ textAlign: 'center', padding: '50px', fontSize: '1.2rem' }}>
            <div className="spinner" style={{ margin: '0 auto 1rem', width: '40px', height: '40px' }}></div>
            Initializing application...
        </div>
      }
    </AuthContext.Provider>
  );
};