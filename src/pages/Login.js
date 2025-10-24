import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Assuming login returns user data including a 'role'
      const userData = await login(formData.email, formData.password);
      
      // Navigate based on user role
      if (userData.role === 'admin') {
        navigate('/admin');
      } else if (userData.role === 'donor') {
        navigate('/donor-profile');
      } else {
        // Default for recipient/general user
        navigate('/blood-requests'); 
      }
    } catch (err) {
      // Handle login failure
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    // FIX: Wrapped everything in the container div and centered the card
    <div className="container" style={{ display: 'flex', justifyContent: 'center', minHeight: '80vh', alignItems: 'center' }}>
      
      <div className="card" style={{ maxWidth: '450px', width: '100%' }}>
        <h2 className="card-header" style={{ textAlign: 'center' }}>Login to LifeFlow</h2>
        
        {/* Error Alert */}
        {/* FIX: Corrected JSX error: {error && {error}} must be {error && <div>{error}</div>} */}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          
          {/* Email Input */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="you@example.com"
            />
          </div>
          

          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="********"
            />
          </div>
          

          {/* Submit Button */}
          <div className="form-group">
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
            >
              {loading && <div className="spinner" style={{ width: '16px', height: '16px', border: '2px solid #fff', borderTop: '2px solid rgba(255,255,255,0.2)' }}></div>}
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </div>
          
        </form>

        {/* Link to Register */}
        <p style={{ textAlign: 'center', marginTop: '1rem', color: '#6b7280' }}>
          Don't have an account? <Link to="/register" style={{ color: '#dc2626', fontWeight: 'bold' }}>Register here</Link>
        </p>
        
      </div>
      
    </div>
  );
};

export default Login;