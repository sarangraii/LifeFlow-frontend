import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    // FIX: Wrapped everything in a single root element (div)
    <div> 
      
      {/* Hero Section */}
      <div className="hero">
        <h1>🩸 Welcome to LifeFlow</h1>
        <p>Connecting blood donors with those in need</p>
        {!user && (
          // FIX: Restored the wrapping div for the buttons
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            
            {/* Register Button */}
            <Link to="/register">
              <button className="btn btn-logout">
                Register as Donor
              </button>
            </Link>
            
            {/* Find Donors Button */}
            <Link to="/requests">
              <button className="btn btn-secondary">
                Find Donors
              </button>
            </Link>
            
          </div>
        )}
      </div>
      

      <div className="container">
        {/* Stats Grid */}
        <div className="stats-grid">
          
          {/* Stat Card 1 */}
          <div className="stat-card">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Registered Donors</div>
          </div>
          
          {/* Stat Card 2 */}
          <div className="stat-card">
            <div className="stat-number">5000+</div>
            <div className="stat-label">Lives Saved</div>
          </div>
          
          {/* Stat Card 3 */}
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">Cities Covered</div>
          </div>
          
          {/* Stat Card 4 */}
          <div className="stat-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Available Service</div>
          </div>
          
        </div>
        

        {/* Why Donate Section */}
        <div className="card">
          <h3 className="card-header">Why Donate Blood?</h3>
          <p>
            Blood donation is a simple act that can save lives. Every two seconds, someone needs blood. 
            A single donation can save up to three lives. By becoming a donor, you're joining a community 
            of heroes who help patients in need during emergencies, surgeries, and treatments.
          </p>
        </div>
        

        {/* How It Works Section */}
        <div className="card">
          <h3 className="card-header">How It Works</h3>
          
          <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            
            {/* Step 1 */}
            <div className="stat-card" style={{ padding: '1rem', textAlign: 'left' }}>
              <div className="stat-number" style={{ color: '#059669', fontSize: '1.8rem' }}>1. Register</div>
              <div className="stat-label" style={{ color: '#4b5563', marginTop: '0' }}>Sign up as a blood donor and complete your profile</div>
            </div>
            
            {/* Step 2 */}
            <div className="stat-card" style={{ padding: '1rem', textAlign: 'left' }}>
              <div className="stat-number" style={{ color: '#f59e0b', fontSize: '1.8rem' }}>2. Get Verified</div>
              <div className="stat-label" style={{ color: '#4b5563', marginTop: '0' }}>Admin verifies your details for safety</div>
            </div>
            
            {/* Step 3 */}
            <div className="stat-card" style={{ padding: '1rem', textAlign: 'left' }}>
              <div className="stat-number" style={{ color: '#dc2626', fontSize: '1.8rem' }}>3. Save Lives</div>
              <div className="stat-label" style={{ color: '#4b5563', marginTop: '0' }}>Recipients can find and contact you when needed</div>
            </div>
            
          </div>
        </div>
        
      </div>
      
    </div>
  );
};

export default Home;