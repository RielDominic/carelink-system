import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Seniors from './pages/Seniors'
import Caregivers from './pages/Caregivers'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/seniors" element={<Seniors />} />
          <Route path="/caregivers" element={<Caregivers />} />
      </Routes>
    </Router>
  )
}

export default App
