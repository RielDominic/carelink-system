import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './Sidebar';
import '../pages/Seniors.css';

const Seniors = () => {
  const [seniors, setSeniors] = useState([]);
  const [stats, setStats] = useState({ total: 0, allGood: 0, needsAttention: 0, urgent: 0 });
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    age: '',
    roomNumber: '',
    medicalConditions: '',
    medications: '',
    allergies: '',
    healthStatus: 'All Good',
    emergencyContact: '',
    emergencyPhone: '',
    notes: '',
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

  // Fetch seniors and stats
  useEffect(() => {
    fetchSeniors();
    fetchStats();
  }, []);

  const fetchSeniors = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/seniors');
      setSeniors(response.data.data || []);
    } catch (error) {
      console.error('Error fetching seniors:', error);
      alert('Failed to load seniors');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/seniors/stats');
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleOpenModal = (senior = null) => {
    if (senior) {
      setEditingId(senior.id);
      setFormData(senior);
    } else {
      setEditingId(null);
      setFormData({
        firstName: '',
        lastName: '',
        age: '',
        roomNumber: '',
        medicalConditions: '',
        medications: '',
        allergies: '',
        healthStatus: 'All Good',
        emergencyContact: '',
        emergencyPhone: '',
        notes: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      if (editingId) {
        await axios.put(`http://localhost:5000/api/seniors/${editingId}`, formData, config);
        alert('Senior updated successfully!');
      } else {
        await axios.post('http://localhost:5000/api/seniors', formData, config);
        alert('Senior added successfully!');
      }

      handleCloseModal();
      fetchSeniors();
      fetchStats();
    } catch (error) {
      console.error('Error saving senior:', error);
      alert('Failed to save senior');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this senior?')) {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: { Authorization: `Bearer ${token}` },
        };
        await axios.delete(`http://localhost:5000/api/seniors/${id}`, config);
        alert('Senior deleted successfully!');
        fetchSeniors();
        fetchStats();
      } catch (error) {
        console.error('Error deleting senior:', error);
        alert('Failed to delete senior');
      }
    }
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'All Good':
        return '#27ae60';
      case 'Needs Attention':
        return '#f39c12';
      case 'Urgent':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'All Good':
        return '●';
      case 'Needs Attention':
        return '⚠';
      case 'Urgent':
        return '🔴';
      default:
        return '●';
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  const filteredSeniors = statusFilter === 'All' 
    ? seniors 
    : seniors.filter(s => s.healthStatus === statusFilter);

  return (
    <div className="seniors-wrapper">
      <Sidebar onToggle={setSidebarOpen} />

      <main className={`seniors-main ${!sidebarOpen ? 'sidebar-closed' : ''}`}>
        {/* Top Header */}
        <header className="seniors-header">
          <div className="header-left">
            <h1>Seniors Under Care</h1>
            <p className="header-subtitle">Manage and monitor all seniors in your care</p>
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
        <div className="seniors-content">

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-number">{stats.total}</span>
          <span className="stat-label">Total Seniors</span>
        </div>
        <div className="stat-card">
          <span className="stat-number" style={{ color: '#27ae60' }}>{stats.allGood}</span>
          <span className="stat-label">All Good</span>
        </div>
        <div className="stat-card">
          <span className="stat-number" style={{ color: '#f39c12' }}>{stats.needsAttention}</span>
          <span className="stat-label">Needs Attention</span>
        </div>
        <div className="stat-card">
          <span className="stat-number" style={{ color: '#e74c3c' }}>{stats.urgent}</span>
          <span className="stat-label">Urgent</span>
        </div>
      </div>

      <div className="section-header">
        <h2>All Seniors</h2>
        <button className="btn-add-senior" onClick={() => handleOpenModal()}>
          + Add New Senior
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['All', 'All Good', 'Needs Attention', 'Urgent'].map(status => (
          <button
            key={status}
            className={`filter-tab ${statusFilter === status ? 'active' : ''}`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && <p className="loading">Loading seniors...</p>}

      {/* Seniors Grid */}
      {!loading && (
        <div className="seniors-grid">
          {filteredSeniors.length === 0 ? (
            <p className="no-seniors">No seniors found. Add one to get started!</p>
          ) : (
            filteredSeniors.map(senior => (
              <div key={senior.id} className="senior-card">
                <div className="senior-header">
                  <div className="senior-avatar" style={{ backgroundColor: getStatusColor(senior.healthStatus) }}>
                    {getInitials(senior.firstName, senior.lastName)}
                  </div>
                  <div className="senior-info">
                    <h3>{senior.firstName} {senior.lastName}</h3>
                    <p>Age: {senior.age} • Room {senior.roomNumber}</p>
                  </div>
                </div>

                <div className="senior-status">
                  <span className="status-badge" style={{ color: getStatusColor(senior.healthStatus) }}>
                    {getStatusIcon(senior.healthStatus)} {senior.healthStatus}
                  </span>
                </div>

                {senior.medicalConditions && (
                  <div className="senior-medical">
                    <strong>Conditions:</strong> {senior.medicalConditions}
                  </div>
                )}

                {senior.medications && (
                  <div className="senior-medical">
                    <strong>Medications:</strong> {senior.medications}
                  </div>
                )}

                {senior.allergies && (
                  <div className="senior-medical">
                    <strong>Allergies:</strong> {senior.allergies}
                  </div>
                )}

                <div className="senior-actions">
                  <button 
                    className="btn-view-profile"
                    onClick={() => handleOpenModal(senior)}
                  >
                    👁 View/Edit
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => handleDelete(senior.id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit Senior' : 'Add New Senior'}</h2>
              <button className="btn-close" onClick={handleCloseModal}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="senior-form">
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
                  <label>Age *</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Room Number *</label>
                  <input
                    type="text"
                    name="roomNumber"
                    value={formData.roomNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Health Status</label>
                <select
                  name="healthStatus"
                  value={formData.healthStatus}
                  onChange={handleInputChange}
                >
                  <option>All Good</option>
                  <option>Needs Attention</option>
                  <option>Urgent</option>
                </select>
              </div>

              <div className="form-group">
                <label>Medical Conditions</label>
                <textarea
                  name="medicalConditions"
                  value={formData.medicalConditions}
                  onChange={handleInputChange}
                  placeholder="e.g., Diabetes, Hypertension"
                />
              </div>

              <div className="form-group">
                <label>Medications</label>
                <textarea
                  name="medications"
                  value={formData.medications}
                  onChange={handleInputChange}
                  placeholder="e.g., Metformin 500mg daily"
                />
              </div>

              <div className="form-group">
                <label>Allergies</label>
                <textarea
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleInputChange}
                  placeholder="e.g., Penicillin, Shellfish"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Emergency Contact</label>
                  <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Emergency Phone</label>
                  <input
                    type="tel"
                    name="emergencyPhone"
                    value={formData.emergencyPhone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Additional Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any additional information..."
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  {editingId ? 'Update Senior' : 'Add Senior'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>

      {/* Footer */}
      <footer className="seniors-footer">
        <button onClick={handleLogout} className="logout-btn">🔴 Logout</button>
      </footer>
    </main>
  </div>
  );
};

export default Seniors;
