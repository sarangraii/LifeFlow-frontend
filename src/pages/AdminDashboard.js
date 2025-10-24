
import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, donorsRes, requestsRes] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getDonors(),
        adminAPI.getRequests()
      ]);
      setStats(statsRes.data);
      setDonors(donorsRes.data);
      setRequests(requestsRes.data);
    } catch (error) {
      setMessage('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveDonor = async (userId) => {
    try {
      await adminAPI.approveDonor(userId);
      setMessage('Donor approved successfully!');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to approve donor');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleDeleteDonor = async (userId) => {
    if (window.confirm('Are you sure you want to delete this donor?')) {
      try {
        await adminAPI.deleteDonor(userId);
        setMessage('Donor deleted successfully!');
        fetchData();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage('Failed to delete donor');
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  const handleDeleteRequest = async (requestId) => {
    if (window.confirm('Are you sure you want to delete this request?')) {
      try {
        await adminAPI.deleteRequest(requestId);
        setMessage('Request deleted successfully!');
        fetchData();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage('Failed to delete request');
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', margin: '2rem 0', color: '#111827' }}>
        Admin Dashboard
      </h1>

      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
          {message}
        </div>
      )}

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          className={`btn ${activeTab === 'stats' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
        <button
          className={`btn ${activeTab === 'donors' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('donors')}
        >
          Manage Donors ({donors.length})
        </button>
        <button
          className={`btn ${activeTab === 'requests' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('requests')}
        >
          Manage Requests ({requests.length})
        </button>
      </div>

      {activeTab === 'stats' && stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.totalDonors}</div>
            <div className="stat-label">Total Donors</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.activeDonors}</div>
            <div className="stat-label">Active Donors</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalRequests}</div>
            <div className="stat-label">Total Requests</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.activeRequests}</div>
            <div className="stat-label">Active Requests</div>
          </div>
          <div className="stat-card">
            <div className="stat-number" style={{ color: '#f59e0b' }}>{stats.pendingApprovals}</div>
            <div className="stat-label">Pending Approvals</div>
          </div>
        </div>
      )}

      {activeTab === 'donors' && (
        <div className="card">
          <h2 className="card-header">Manage Donors</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Blood Group</th>
                  <th>City</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {donors.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>
                      No donors found
                    </td>
                  </tr>
                ) : (
                  donors.map((donor) => (
                    <tr key={donor._id}>
                      <td>{donor.userId.name}</td>
                      <td>{donor.userId.email}</td>
                      <td>{donor.userId.phone}</td>
                      <td>
                        <span className="blood-group-badge" style={{ fontSize: '0.9rem', padding: '0.3rem 0.6rem' }}>
                          {donor.bloodGroup}
                        </span>
                      </td>
                      <td>{donor.city}</td>
                      <td>
                        <span className={`availability-badge ${donor.userId.isApproved ? 'available' : 'unavailable'}`}>
                          {donor.userId.isApproved ? 'Approved' : 'Pending'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          {!donor.userId.isApproved && (
                            <button
                              onClick={() => handleApproveDonor(donor.userId._id)}
                              className="btn btn-success"
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                            >
                              Approve
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteDonor(donor.userId._id)}
                            className="btn btn-danger"
                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="card">
          <h2 className="card-header">Manage Blood Requests</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Blood Group</th>
                  <th>Hospital</th>
                  <th>City</th>
                  <th>Urgency</th>
                  <th>Units</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', padding: '2rem' }}>
                      No requests found
                    </td>
                  </tr>
                ) : (
                  requests.map((request) => (
                    <tr key={request._id}>
                      <td>{request.patientName}</td>
                      <td>
                        <span className="blood-group-badge" style={{ fontSize: '0.9rem', padding: '0.3rem 0.6rem' }}>
                          {request.bloodGroup}
                        </span>
                      </td>
                      <td>{request.hospitalName}</td>
                      <td>{request.city}</td>
                      <td>
                        <span className={`urgency-badge urgency-${request.urgency.toLowerCase()}`}>
                          {request.urgency}
                        </span>
                      </td>
                      <td>{request.unitsNeeded}</td>
                      <td>
                        <span style={{ 
                          color: request.status === 'Active' ? '#059669' : '#6b7280',
                          fontWeight: 'bold',
                          fontSize: '0.9rem'
                        }}>
                          {request.status}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDeleteRequest(request._id)}
                          className="btn btn-danger"
                          style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;