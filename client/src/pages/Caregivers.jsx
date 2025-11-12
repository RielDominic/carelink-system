import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';
import '../pages/Caregivers.css';

const Caregivers = () => {
  const [caregivers, setCaregivers] = useState([]);
  const [stats, setStats] = useState({ total: 0, onDuty: 0, onBreak: 0, offDuty: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    shiftTime: 'Morning (6AM - 2PM)',
    seniorsAssigned: 0,
    joinDate: new Date().toISOString().split('T')[0],
    certification: '',
    qualifications: '',
  });

  // Fetch user info on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = '/';
          return;
        }

        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        setUser(response.data.user);
      } catch (error) {
        console.error('Error fetching user:', error);
        localStorage.removeItem('token');
        window.location.href = '/';
      }
    };

    fetchUser();
  }, []);

  // Fetch caregivers and stats
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [caregiversRes, statsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/caregivers'),
          axios.get('http://localhost:5000/api/caregivers/stats'),
        ]);

        setCaregivers(caregiversRes.data);
        setStats(statsRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching caregivers:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpenModal = (caregiver = null) => {
    if (caregiver) {
      setFormData(caregiver);
      setEditingId(caregiver.id);
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        shiftTime: 'Morning (6AM - 2PM)',
        seniorsAssigned: 0,
        joinDate: new Date().toISOString().split('T')[0],
        certification: '',
        qualifications: '',
      });
      setEditingId(null);
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    try {
      if (editingId) {
        // Update caregiver
        const response = await axios.put(
          `http://localhost:5000/api/caregivers/${editingId}`,
          formData,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }
        );
        setCaregivers(caregivers.map(c => c.id === editingId ? response.data.caregiver : c));
      } else {
        // Create new caregiver
        const response = await axios.post(
          'http://localhost:5000/api/caregivers',
          formData,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          }
        );
        setCaregivers([response.data.caregiver, ...caregivers]);
      }

      // Refresh stats
      const statsRes = await axios.get('http://localhost:5000/api/caregivers/stats');
      setStats(statsRes.data);

      handleCloseModal();
    } catch (error) {
      console.error('Error saving caregiver:', error);
      alert('Error saving caregiver: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this caregiver?')) return;

    const token = localStorage.getItem('token');

    try {
      await axios.delete(`http://localhost:5000/api/caregivers/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      setCaregivers(caregivers.filter(c => c.id !== id));

      // Refresh stats
      const statsRes = await axios.get('http://localhost:5000/api/caregivers/stats');
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error deleting caregiver:', error);
      alert('Error deleting caregiver');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (loading) {
    return <div className="caregivers-wrapper"><p>Loading...</p></div>;
  }

  return (
    <div className="caregivers-wrapper">
      <Sidebar onToggle={setSidebarOpen} />

      <main className={`caregivers-main ${!sidebarOpen ? 'sidebar-closed' : ''}`}>
        {/* Header */}
        <header className="caregivers-header">
          <div className="header-left">
            <h1>Welcome back, {user?.firstName}!</h1>
            <p className="date">Friday, October 10, 2025</p>
          </div>

          <div className="header-right">
            <button className="notification-btn">
              <span className="notification-icon">🔔</span>
              <span className="badge">3</span>
            </button>
            <div className="user-menu">
              <div className="user-avatar">{user?.firstName?.[0]}{user?.lastName?.[0]}</div>
              <div className="user-info">
                <span className="user-name">{user?.firstName}</span>
                <span className="user-role">{user?.role}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="caregivers-content">
          {/* Dashboard Header */}
          <section className="dashboard-header">
            <div>
              <h2>Caregiver Management</h2>
              <p>Manage caregiver staff and their assignments</p>
            </div>
            <button className="add-btn" onClick={() => handleOpenModal()}>
              + Add New Caregiver
            </button>
          </section>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Caregivers</span>
              <span className="stat-value">{stats.total}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">On Duty</span>
              <span className="stat-value" style={{ color: '#27ae60' }}>{stats.onDuty}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">On Break</span>
              <span className="stat-value" style={{ color: '#f39c12' }}>{stats.onBreak}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Off Duty</span>
              <span className="stat-value" style={{ color: '#95a5a6' }}>{stats.offDuty}</span>
            </div>
          </div>

          {/* Caregivers Table */}
          <div className="caregivers-list">
            {caregivers.length === 0 ? (
              <p className="no-data">No caregivers found. Click "Add New Caregiver" to get started.</p>
            ) : (
              caregivers.map((caregiver) => (
                <div key={caregiver.id} className="caregiver-card">
                  <div className="caregiver-avatar">{caregiver.firstName[0]}{caregiver.lastName[0]}</div>

                  <div className="caregiver-main">
                    <div className="caregiver-header">
                      <div>
                        <h3>{caregiver.firstName} {caregiver.lastName}</h3>
                        <span className={`status-badge status-${caregiver.status.replace(' ', '-').toLowerCase()}`}>
                          {caregiver.status}
                        </span>
                      </div>
                      <div className="caregiver-contact">
                        <span>✉️ {caregiver.email}</span>
                        <span>📱 {caregiver.phone}</span>
                      </div>
                    </div>

                    <div className="caregiver-details">
                      <div className="detail-item">
                        <span className="detail-label">Shift</span>
                        <span className="detail-value">{caregiver.shiftTime}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Seniors Assigned</span>
                        <span className="detail-value">{caregiver.seniorsAssigned}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Joined</span>
                        <span className="detail-value">
                          {new Date(caregiver.joinDate).toLocaleDateString('en-US', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="caregiver-actions">
                    <button
                      className="action-btn edit"
                      onClick={() => handleOpenModal(caregiver)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => handleDelete(caregiver.id)}
                      title="Delete"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="caregivers-footer">
          <button onClick={handleLogout} className="logout-btn">🔴 Logout</button>
        </footer>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit Caregiver' : 'Add New Caregiver'}</h2>
              <button className="close-btn" onClick={handleCloseModal}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Shift Time</label>
                  <select name="shiftTime" value={formData.shiftTime} onChange={handleInputChange}>
                    <option>Morning (6AM - 2PM)</option>
                    <option>Afternoon (2PM - 10PM)</option>
                    <option>Night (10PM - 6AM)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Join Date</label>
                  <input
                    type="date"
                    name="joinDate"
                    value={formData.joinDate}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Certification</label>
                  <input
                    type="text"
                    name="certification"
                    value={formData.certification}
                    onChange={handleInputChange}
                    placeholder="e.g., CNA, RN, LPN"
                  />
                </div>
                <div className="form-group">
                  <label>Seniors Assigned</label>
                  <input
                    type="number"
                    name="seniorsAssigned"
                    value={formData.seniorsAssigned}
                    onChange={handleInputChange}
                    min="0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Qualifications</label>
                <textarea
                  name="qualifications"
                  value={formData.qualifications}
                  onChange={handleInputChange}
                  placeholder="Additional qualifications or training"
                  rows="3"
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn-submit">
                  {editingId ? 'Update Caregiver' : 'Add Caregiver'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Caregivers;
