import React from 'react';

const Footer = () => {
  return (
    // FIX: Content must be wrapped in a single root element.
    // We use the 'footer' class defined in your CSS for proper styling.
    <footer className="footer">
      <div className="container" style={{ padding: '0' }}> 
        
        <p style={{ margin: '0.5rem 0 0.25rem 0', fontSize: '1rem' }}>
          &copy; 2025 **LifeFlow** - Blood Donation Platform
        </p>
        
        <p style={{ margin: '0.25rem 0 0.5rem 0', fontSize: '0.9rem', opacity: 0.8 }}>
          Saving lives, one donation at a time 🩸
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;