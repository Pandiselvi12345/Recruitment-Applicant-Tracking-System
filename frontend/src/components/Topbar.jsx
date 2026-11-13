import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Topbar({ title }) {
  const { unreadCount, fetchNotifications } = useApp()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => { fetchNotifications() }, [])

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>{title}</h2>
      </div>
      <div className="topbar-right">
        <button className="btn-icon notif-btn" onClick={() => navigate('/notifications')}>
          <Bell size={20} />
          {unreadCount > 0 && <span className="notif-dot" />}
        </button>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          {user?.email}
        </div>
      </div>
    </header>
  )
}
