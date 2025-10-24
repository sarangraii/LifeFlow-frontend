import React, { useState, useEffect } from 'react';
import { donorAPI } from '../services/api';

const DonorProfile = () => {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    bloodGroup: '',
    city: '',
    state: '',
    age: '',
    weight: '',
    lastDonationDate: '',
    medicalConditions: 'None'
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await donorAPI.getProfile();
      setProfile(response.data);
      setFormData({
        bloodGroup: response.data.bloodGroup,
        city: response.data.city,
        state: response.data.state,
        age: response.data.age,
        weight: response.data.weight,
        lastDonationDate: response.data.lastDonationDate ? response.data.lastDonationDate.split('T')[0] : '',
        medicalConditions: response.data.medicalConditions || 'None'
      });
      setIsEditing(false);
    } catch (error) {
      if (error.response?.status === 404) {
        // Profile not found, start in editing mode to allow creation
        setIsEditing(true); 
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (profile) {
        await donorAPI.updateProfile(formData);
        setMessage('Profile updated successfully! ✅');
      } else {
        await donorAPI.createProfile(formData);
        setMessage('Profile created successfully! Please wait for admin approval. 🔔');
      }
      fetchProfile();
    } catch (error) {
      setMessage(`Operation failed: ${error.response?.data?.message || 'Server error'} ❌`);
    }
  };

  const toggleAvailability = async () => {
    try {
      await donorAPI.toggleAvailability();
      fetchProfile();
      setMessage('Availability status updated! 🔄');
    } catch (error) {
      setMessage('Failed to update availability ❌');
    }
  };

  // FIX: Replaced empty return with the loading spinner JSX
  if (loading) {
    return (
      <div className="loading container">
        <div className="spinner"></div>
        <p style={{ marginTop: '1rem', color: '#dc2626' }}>Loading donor profile...</p>
      </div>
    );
  }

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  
  return (
    // FIX: Wrapped everything in a single root element with the 'container' class
    <div className="container" style={{ maxWidth: '800px' }}>
      
      <div className="card">
        {/* Card Header and Edit Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 className="card-header" style={{ margin: '0' }}>
            Donor Profile
          </h2>
          {profile && !isEditing && (
            // FIX: Restored button element
            <button onClick={() => setIsEditing(true)} className="btn btn-secondary">
              Edit Profile ✏️
            </button>
          )}
        </div>
        

        {/* Status Messages */}
        {message && (
          // FIX: Restored alert element
          <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        {profile && !profile.userId.isApproved && (
          // FIX: Restored alert element
          <div className="alert alert-info">
            Your profile is **pending admin approval**. You'll be able to receive donation requests once approved.
          </div>
        )}

        {/* View Mode */}
        {!isEditing && profile ? (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              
              <div>
                <p><strong>Name:</strong> {profile.userId.name}</p>
                <p><strong>Email:</strong> {profile.userId.email}</p>
                <p><strong>Phone:</strong> {profile.userId.phone}</p>
                <p><strong>Blood Group:</strong> <span className="blood-group-badge" style={{ padding: '0.25rem 0.5rem', fontSize: '1rem' }}>{profile.bloodGroup}</span></p>
              </div>
              
              <div>
                <p><strong>City:</strong> {profile.city}</p>
                <p><strong>State:</strong> {profile.state}</p>
                <p><strong>Age:</strong> {profile.age} years</p>
                <p><strong>Weight:</strong> {profile.weight} kg</p>
              </div>
            </div>

            <hr style={{ margin: '1.5rem 0' }} />
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <p>
                <strong>Last Donation Date:</strong> {profile.lastDonationDate ? new Date(profile.lastDonationDate).toLocaleDateString() : 'Never'}
              </p>
              <p>
                <strong>Medical Conditions:</strong> {profile.medicalConditions}
              </p>
              
              <p>
                <strong>Availability:</strong>{' '}
                <span className={`availability-badge ${profile.availableForDonation ? 'available' : 'unavailable'}`}>
                  {profile.availableForDonation ? 'Available' : 'Not Available'}
                </span>
              </p>
              
            </div>
            
            <button 
              onClick={toggleAvailability} 
              className={`btn ${profile.availableForDonation ? 'btn-danger' : 'btn-success'}`} 
              style={{ marginTop: '2rem' }}
            >
              Mark as {profile.availableForDonation ? 'Unavailable 🚫' : 'Available ✅'}
            </button>
            
          </>
        ) : (
          /* Edit/Create Form Mode */
          // FIX: Restored the form and input structure with correct class names
          <form onSubmit={handleSubmit}>
            <div className="donors-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              
              {/* Blood Group */}
              <div className="form-group">
                <label htmlFor="bloodGroup">Blood Group *</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  className="form-control"
                  required
                >
                  <option value="">Select Blood Group</option>
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              

              {/* City */}
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              

              {/* State */}
              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              

              {/* Age */}
              <div className="form-group">
                <label htmlFor="age">Age *</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              

              {/* Weight */}
              <div className="form-group">
                <label htmlFor="weight">Weight (kg) *</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              

              {/* Last Donation Date */}
              <div className="form-group">
                <label htmlFor="lastDonationDate">Last Donation Date</label>
                <input
                  type="date"
                  name="lastDonationDate"
                  value={formData.lastDonationDate}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              

              {/* Medical Conditions */}
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label htmlFor="medicalConditions">Medical Conditions</label>
                <textarea
                  name="medicalConditions"
                  value={formData.medicalConditions}
                  onChange={handleChange}
                  className="form-control"
                  rows="3"
                ></textarea>
              </div>
              
            </div>

            {/* Form Actions */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              
              <button type="submit" className="btn btn-primary">
                {profile ? 'Update Profile 💾' : 'Create Profile ✨'}
              </button>
              
              {profile && (
                <button 
                  type="button" 
                  onClick={() => setIsEditing(false)} 
                  className="btn btn-secondary"
                >
                  Cancel ✖️
                </button>
              )}
              
            </div>
            
          </form>
        )}
      </div>
      
    </div>
  );
};

export default DonorProfile;