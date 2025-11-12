import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Sidebar from './Sidebar'
import './AdminDashboard.css'

function AdminDashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token')
        
        if (!token) {
          window.location.href = '/'
          return
        }

        const response = await axios.get('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        setUser(response.data.user)
      } catch (err) {
        setError('Failed to load user data')
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/'
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  if (loading) {
    return <div className="admin-dashboard"><p>Loading...</p></div>
  }

  if (error) {
    return <div className="admin-dashboard"><p className="error">{error}</p></div>
  }

  return (
    <div className="admin-dashboard">
      <Sidebar onToggle={setSidebarOpen} />
      
      <main className={`admin-main ${!sidebarOpen ? 'sidebar-closed' : ''}`}>
        {/* Top Header */}
        <header className="admin-header">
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
              <div className="user-avatar">AD</div>
              <div className="user-info">
                <span className="user-name">{user?.firstName[0]}{user?.lastName[0]}</span>
                <span className="user-role">Admin User</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="admin-content">
          <section className="dashboard-header">
            <h2>Admin Dashboard</h2>
            <p>Complete overview of facility operations and performance</p>
          </section>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon heart">💚</div>
              <div className="stat-content">
                <div className="stat-value">48</div>
                <div className="stat-label">Total Seniors</div>
                <div className="stat-meta">↑ 3 this month</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon people">👥</div>
              <div className="stat-content">
                <div className="stat-value">12</div>
                <div className="stat-label">Active Caregivers</div>
                <div className="stat-meta">✓ All on duty</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon alert">⚠️</div>
              <div className="stat-content">
                <div className="stat-value">7</div>
                <div className="stat-label">Active Alerts</div>
                <div className="stat-meta">→ 2 urgent</div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="content-grid">
            {/* Caregiver Status */}
            <section className="card">
              <div className="card-header">
                <h3>Caregiver Status</h3>
                <a href="#" className="view-all">View All</a>
              </div>
              <div className="caregiver-list">
                <div className="caregiver-item">
                  <div className="caregiver-avatar">C1</div>
                  <div className="caregiver-info">
                    <div className="caregiver-name">Caregiver 1</div>
                    <div className="caregiver-meta">12 seniors • Morning</div>
                  </div>
                  <span className="status-badge on-duty">On Duty</span>
                </div>

                <div className="caregiver-item">
                  <div className="caregiver-avatar">C2</div>
                  <div className="caregiver-info">
                    <div className="caregiver-name">Caregiver 2</div>
                    <div className="caregiver-meta">10 seniors • Morning</div>
                  </div>
                  <span className="status-badge on-duty">On Duty</span>
                </div>

                <div className="caregiver-item">
                  <div className="caregiver-avatar">C3</div>
                  <div className="caregiver-info">
                    <div className="caregiver-name">Caregiver 3</div>
                    <div className="caregiver-meta">9 seniors • Afternoon</div>
                  </div>
                  <span className="status-badge on-break">On Break</span>
                </div>

                <div className="caregiver-item">
                  <div className="caregiver-avatar">C4</div>
                  <div className="caregiver-info">
                    <div className="caregiver-name">Caregiver 4</div>
                    <div className="caregiver-meta">11 seniors • Afternoon</div>
                  </div>
                  <span className="status-badge on-duty">On Duty</span>
                </div>

                <div className="caregiver-item">
                  <div className="caregiver-avatar">C5</div>
                  <div className="caregiver-info">
                    <div className="caregiver-name">Caregiver 5</div>
                    <div className="caregiver-meta">8 seniors • Night</div>
                  </div>
                  <span className="status-badge off-duty">Off Duty</span>
                </div>
              </div>
            </section>

            {/* Facility Occupancy */}
            <section className="card">
              <div className="card-header">
                <h3>Facility Occupancy</h3>
              </div>
              <div className="occupancy-list">
                <div className="occupancy-item">
                  <div className="occupancy-name">North Wing</div>
                  <div className="occupancy-bar">
                    <div className="occupancy-fill" style={{ width: '90%' }}></div>
                  </div>
                  <div className="occupancy-ratio">18/20</div>
                </div>

                <div className="occupancy-item">
                  <div className="occupancy-name">South Wing</div>
                  <div className="occupancy-bar">
                    <div className="occupancy-fill" style={{ width: '83%' }}></div>
                  </div>
                  <div className="occupancy-ratio">15/18</div>
                </div>

                <div className="occupancy-item">
                  <div className="occupancy-name">East Wing</div>
                  <div className="occupancy-bar">
                    <div className="occupancy-fill alert" style={{ width: '80%' }}></div>
                  </div>
                  <div className="occupancy-ratio">15/15</div>
                </div>

                <div className="occupancy-summary">
                  <strong>Total Capacity</strong>
                  <span>48/53 beds occupied</span>
                </div>
              </div>
            </section>
          </div>

          {/* Recent Activity */}
          <section className="card">
            <div className="card-header">
              <h3>Recent Activity</h3>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <div className="activity-text">New senior admitted</div>
                  <div className="activity-user">Elder 4</div>
                </div>
                <div className="activity-time">30 mins ago</div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="admin-footer">
          <button onClick={handleLogout} className="logout-btn">🔴 Logout</button>
        </footer>
      </main>
    </div>
  )
}

export default AdminDashboard
