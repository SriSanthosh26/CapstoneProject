import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = ({ userType, onLogout }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCurrentUser();
    if (userType === 'admin') {
      fetchAllUsers();
    }
  }, [userType]);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data);
    } catch (err) {
      setError('Failed to fetch user data');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data.users);
    } catch (err) {
      console.error('Failed to fetch users');
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const deactivateUser = async (userId) => {
    if (!window.confirm('Are you sure you want to deactivate this user?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAllUsers();
      alert('User deactivated successfully');
    } catch (err) {
      alert('Failed to deactivate user');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div>
      <div className="navbar">
        <h1>DoConnect</h1>
        <div>
          <span style={{ marginRight: '20px' }}>Welcome, {user?.username}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="container">
        {error && <div className="error">{error}</div>}

        <div className="dashboard">
          <div className="sidebar">
            <h3>Menu</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href={`/profile/${user?.id}`}>My Profile</a></li>
              {userType === 'user' && (
                <>
                  <li><a href="#questions">Ask Question</a></li>
                  <li><a href="#answers">My Answers</a></li>
                  <li><a href="#messages">Messages</a></li>
                </>
              )}
              {userType === 'admin' && (
                <>
                  <li><a href="#users">Manage Users</a></li>
                  <li><a href="#questions">Manage Questions</a></li>
                  <li><a href="#answers">Manage Answers</a></li>
                  <li><a href="#logs">Admin Logs</a></li>
                </>
              )}
            </ul>
          </div>

          <div className="content-area">
            {userType === 'user' && (
              <>
                <h2>Welcome to DoConnect!</h2>
                <p>This is your user dashboard. Here you can ask questions, answer questions, chat with other users, and manage your profile.</p>
              </>
            )}

            {userType === 'admin' && (
              <>
                <h2>Admin Dashboard</h2>
                <p>Welcome Admin! Manage users and content below.</p>

                <div style={{ marginTop: '30px' }}>
                  <h3>User Management</h3>
                  {users.length > 0 ? (
                    <table style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      marginTop: '15px'
                    }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f0f0f0' }}>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>ID</th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Username</th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Type</th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
                          <th style={{ padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map(u => (
                          <tr key={u.id} style={{ borderBottom: '1px solid #ddd' }}>
                            <td style={{ padding: '10px' }}>{u.id}</td>
                            <td style={{ padding: '10px' }}>{u.username}</td>
                            <td style={{ padding: '10px' }}>{u.email}</td>
                            <td style={{ padding: '10px' }}>
                              <span className={`badge badge-${u.user_type}`}>
                                {u.user_type}
                              </span>
                            </td>
                            <td style={{ padding: '10px' }}>
                              {u.is_active ? 'Active' : 'Inactive'}
                            </td>
                            <td style={{ padding: '10px' }}>
                              {u.is_active && (
                                <button
                                  style={{
                                    padding: '5px 10px',
                                    backgroundColor: '#e74c3c',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                  }}
                                  onClick={() => deactivateUser(u.id)}
                                >
                                  Deactivate
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p>No users found</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
