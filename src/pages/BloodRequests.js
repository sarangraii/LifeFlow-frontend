import React, { useState, useEffect } from 'react';
import { requestAPI } from '../services/api';

const BloodRequests = () => {
  const [requests, setRequests] = useState([]);
  const [filters, setFilters] = useState({
    bloodGroup: '',
    city: '',
    status: 'Active'
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.bloodGroup) params.bloodGroup = filters.bloodGroup;
      if (filters.city) params.city = filters.city;
      if (filters.status) params.status = filters.status;

      // Assuming requestAPI.getAll takes an object of query parameters
      const response = await requestAPI.getAll(params);
      setRequests(response.data);
    } catch (error) {
      console.error('Failed to fetch requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRequests();
  };

  const getUrgencyClass = (urgency) => {
    const classes = {
      Low: 'urgency-low',
      Medium: 'urgency-medium',
      High: 'urgency-high',
      Critical: 'urgency-critical'
    };
    return classes[urgency] || 'urgency-medium';
  };

  // Define blood group options for the dropdown
  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const statuses = ['Active', 'Fulfilled', 'Cancelled'];

  return (
    // FIX: Wrapped everything in a single root element (div)
    <div className="container">
      
      {/* Page Header */}
      <h1 className="card-header" style={{ textAlign: 'center', margin: '1rem 0 2rem' }}>🩸 Blood Requests</h1>
      

      {/* Search/Filter Form Section */}
      <div className="search-section">
        <form className="search-form" onSubmit={handleSearch}>
          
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
              {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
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
          

          {/* Status Filter */}
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="form-control"
            >
              <option value="">All Status</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          

          {/* Search Button */}
          <div className="form-group">
            <label htmlFor="search">&nbsp;</label>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Search Requests
            </button>
          </div>
          
        </form>
      </div>
      

      {/* Conditional Rendering of Results */}
      {loading ? (
        // FIX: Replaced empty block with JSX for loading state
        <div className="loading card">
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem', color: '#dc2626' }}>Loading blood requests...</p>
        </div>
      ) : (
        <>
          {/* Results Summary */}
          <p className="alert alert-info">
            Found **{requests.length}** request(s) matching your criteria.
          </p>
          

          {requests.length === 0 ? (
            // No Results Found
            <div className="alert alert-info">
              No blood requests found matching your criteria.
            </div>
          ) : (
            // Display Requests Grid
            <div className="donors-grid"> 
              {requests.map((request) => (
                // FIX: Restored the wrapping element for each request card
                <div key={request.id || request._id} className="donor-card">
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    {/* Blood Group Badge */}
                    <span className="blood-group-badge">
                      {request.bloodGroup}
                    </span>
                    
                    {/* Urgency Badge */}
                    <span className={`urgency-badge ${getUrgencyClass(request.urgency)}`}>
                      {request.urgency}
                    </span>
                  </div>
                  

                  <h3 style={{ margin: '0.75rem 0', color: '#111827' }}>Patient: {request.patientName}</h3>

                  <div className="donor-info">
                    <p>🏥 **{request.hospitalName}**</p>
                    <p>📍 {request.city}, {request.state}</p>
                    <p>📞 {request.contactNumber}</p>
                    <p>🩸 Units Needed: **{request.unitsNeeded}**</p>
                    
                    {request.description && (
                      <p>📝 Description: {request.description}</p>
                    )}
                    
                    <p>📅 Posted: {new Date(request.createdAt).toLocaleDateString()}</p>
                    
                    <p>
                      Status: <span style={{ 
                        color: request.status === 'Active' ? '#059669' : '#6b7280',
                        fontWeight: 'bold'
                      }}>
                        {request.status}
                      </span>
                    </p>
                    
                  </div>

                  {request.requestedBy && (
                    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                      <p style={{ fontWeight: 'bold' }}>Contact Person:</p>
                      <p>Name: {request.requestedBy.name}</p>
                      <p>Phone: {request.requestedBy.phone}</p>
                    </div>
                  )}
                  
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BloodRequests;