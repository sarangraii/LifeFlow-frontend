import React, { useState, useEffect } from 'react';
// Assuming donorAPI is correctly configured to handle search requests
import { donorAPI } from '../services/api'; 

const SearchDonors = () => {
  const [donors, setDonors] = useState([]);
  const [filters, setFilters] = useState({
    bloodGroup: '',
    city: '',
    state: ''
  });
  const [loading, setLoading] = useState(false);

  // NOTE: Initial search on load to populate the list
  useEffect(() => {
    searchDonors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  const searchDonors = async () => {
    setLoading(true);
    try {
      const params = {};
      // Only include filters if they have a value
      if (filters.bloodGroup) params.bloodGroup = filters.bloodGroup;
      if (filters.city) params.city = filters.city;
      if (filters.state) params.state = filters.state;

      const response = await donorAPI.searchDonors(params);
      setDonors(response.data);
    } catch (error) {
      console.error('Search failed:', error);
      setDonors([]); // Clear donors on error
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchDonors();
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    // FIX: Wrapped everything in the container div
    <div className="container"> 
      <h2 className="card-header" style={{ textAlign: 'center' }}>Search Blood Donors</h2>
      

      {/* Search Section (Form) */}
      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          
          {/* Blood Group Filter */}
          <div className="form-group">
            <label htmlFor="bloodGroup">Blood Group</label>
            <select
              id="bloodGroup"
              name="bloodGroup"
              value={filters.bloodGroup}
              onChange={handleFilterChange}
              className="form-control"
            >
              <option value="">All Blood Groups</option>
              {bloodGroups.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
          

          {/* City Filter */}
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={filters.city}
              onChange={handleFilterChange}
              className="form-control"
              placeholder="e.g., Mumbai"
            />
          </div>
          

          {/* State Filter */}
          <div className="form-group">
            <label htmlFor="state">State</label>
            <input
              type="text"
              id="state"
              name="state"
              value={filters.state}
              onChange={handleFilterChange}
              className="form-control"
              placeholder="e.g., Maharashtra"
            />
          </div>
          

          {/* Search Button */}
          <div className="form-group">
            {/* FIX: Removed unnecessary &nbsp; and ensured button occupies the grid space */}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem 1.5rem' }} disabled={loading}>
              {loading ? 'Searching...' : 'Search Donors 🔍'}
            </button>
          </div>
          
        </form>
      </div>
      

      {/* Results Section */}
      {loading ? (
        // FIX: Restored loading spinner JSX
        <div className="loading">
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem', color: '#dc2626' }}>Loading available donors...</p>
        </div>
      ) : (
        <>
          <div className="alert alert-info">
            Found **{donors.length}** approved donor(s) matching your criteria.
          </div>
          

          {donors.length === 0 ? (
            // FIX: Restored alert element
            <div className="alert alert-error">
              No donors found matching your criteria. Try adjusting your search filters.
            </div>
          ) : (
            // FIX: Restored donors-grid wrapper and corrected the donor-card structure
            <div className="donors-grid">
              {donors.map((donor) => (
                // FIX: Used donor-card class and wrapped content correctly
                <div key={donor._id} className="donor-card">
                  <div className="blood-group-badge">
                    {donor.bloodGroup}
                  </div>
                  
                  <h4 style={{ margin: '0.5rem 0', color: '#111827' }}>
                    {donor.userId.name}
                  </h4>
                  
                  <div className="donor-info">
                    <p>📍 {donor.city}, {donor.state}</p>
                    <p>📞 **{donor.userId.phone}**</p>
                    <p>✉️ {donor.userId.email}</p>
                    <p>🎂 Age: {donor.age} years, ⚖️ Weight: {donor.weight} kg</p>
                    {donor.lastDonationDate && (
                      <p>🩸 Last Donation: {new Date(donor.lastDonationDate).toLocaleDateString()}</p>
                    )}
                  </div>
                  

                  <div style={{ marginTop: '1rem' }}>
                    <span className={`availability-badge ${donor.availableForDonation ? 'available' : 'unavailable'}`}>
                      {donor.availableForDonation ? '✓ Available' : '✗ Not Available'}
                    </span>
                  </div>
                  
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div> 
  );
};

export default SearchDonors;