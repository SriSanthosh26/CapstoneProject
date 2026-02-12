import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchUserProfile();
  }, [id]);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:5000/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data);
      setFormData(response.data);
    } catch (err) {
      setError('Failed to fetch user profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/users/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(formData);
      setIsEditing(false);
      alert('Profile updated successfully');
    } catch (err) {
      alert('Failed to update profile');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div>
      <div className="navbar">
        <h1>DoConnect</h1>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>

      <div className="container">
        {error && <div className="error">{error}</div>}

        {user && (
          <div className="form-container">
            <h2>User Profile</h2>

            <div style={{ marginBottom: '20px' }}>
              <div className="form-group">
                <strong>Username:</strong>
                <p>{user.username}</p>
              </div>

              <div className="form-group">
                <strong>Email:</strong>
                <p>{user.email}</p>
              </div>

              {isEditing ? (
                <>
                  <div className="form-group">
                    <label htmlFor="first_name">First Name</label>
                    <input
                      type="text"
                      id="first_name"
                      name="first_name"
                      value={formData.first_name || ''}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="last_name">Last Name</label>
                    <input
                      type="text"
                      id="last_name"
                      name="last_name"
                      value={formData.last_name || ''}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      id="bio"
                      name="bio"
                      value={formData.bio || ''}
                      onChange={handleChange}
                      rows="4"
                    />
                  </div>

                  <button className="btn" onClick={handleSave}>Save Changes</button>
                  <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <strong>First Name:</strong>
                    <p>{user.first_name || 'Not provided'}</p>
                  </div>

                  <div className="form-group">
                    <strong>Last Name:</strong>
                    <p>{user.last_name || 'Not provided'}</p>
                  </div>

                  <div className="form-group">
                    <strong>Bio:</strong>
                    <p>{user.bio || 'Not provided'}</p>
                  </div>

                  <button className="btn" onClick={() => setIsEditing(true)}>Edit Profile</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
