import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Call the logout function from context
    logout();
    // Redirect to the login page after successful logout
    navigate('/login');
  };

  return (
    // FIX: Restored the main <nav> container with the 'navbar' class
    <nav className="navbar"> 
      <div className="navbar-content">
        
        {/* Brand/Logo */}
        <Link to="/" className="navbar-brand">
          🩸 LifeFlow
        </Link>
        
        {/* Navigation Links (FIX: Restored <ul> and <li> structure with 'navbar-links' class) */}
        <ul className="navbar-links">

          {/* Always Visible Links */}
          <li><Link to="/" className="nav-item">Home</Link></li>
          <li><Link to="/donors" className="nav-item">Search Donors</Link></li>
          <li><Link to="/requests" className="nav-item">Blood Requests</Link></li>

          {/* Conditional Rendering based on user authentication */}
          {!user ? (
            // Not Logged In Links
            <>
              <li><Link to="/login" className="nav-item">Login</Link></li>
              <li><Link to="/register" className="btn btn-primary">Register</Link></li>
            </>
          ) : (
            // Logged In Links
            <>
              
              {/* Role-based Links */}
              {user.role === 'donor' && (
                <li><Link to="/profile" className="nav-item">My Profile</Link></li>
              )}
              
              {user.role === 'recipient' && (
                <li><Link to="/request/create" className="btn btn-primary">Create Request</Link></li>
              )}
              
              {user.role === 'admin' && (
                <li><Link to="/admin" className="nav-item">Admin Panel</Link></li>
              )}
              
              {/* User Greeting and Logout */}
              {/* FIX: Wrapped greeting in a <li> or <span>/div for correct list flow */}
              <li style={{ color: 'white', fontWeight: '500', marginLeft: '1rem' }}>Welcome, **{user.name}**</li>
              
              <li>
                {/* FIX: Restored the <button> element and applied 'btn-logout' class */}
                <button 
                  onClick={handleLogout} 
                  className="btn btn-logout"
                >
                  Logout
                </button>
              </li>
              
            </>
          )}
        </ul>
        
      </div>
    </nav>
  );
};

export default Navbar;