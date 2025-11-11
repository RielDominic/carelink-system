import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Dashboard.css'

function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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
    return <div className="dashboard-container"><p>Loading...</p></div>
  }

  if (error) {
    return <div className="dashboard-container"><p className="error">{error}</p></div>
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.firstName}!</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <div className="dashboard-content">
        <div className="user-card">
          <h2>User Information</h2>
          <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> <span className={`role-badge role-${user?.role}`}>{user?.role}</span></p>
          <p><strong>Account Status:</strong> <span className="status-badge active">Active</span></p>
          <p><strong>Member Since:</strong> {new Date(user?.createdAt).toLocaleDateString()}</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <h3>👤 Profile</h3>
            <p>Manage your profile settings</p>
          </div>
          <div className="feature-card">
            <h3>📋 Monitoring</h3>
            <p>View senior care monitoring</p>
          </div>
          <div className="feature-card">
            <h3>📊 Reports</h3>
            <p>Access care reports and analytics</p>
          </div>
          <div className="feature-card">
            <h3>⚙️ Settings</h3>
            <p>Configure your preferences</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
