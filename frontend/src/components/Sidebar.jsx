import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import {
  LayoutDashboard, Users, Briefcase, FileText, Calendar,
  Star, Gift, Bell, BarChart2, Settings, LogOut, UserCheck, FolderOpen
} from 'lucide-react'

const allNav = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: null },
  { section: 'Recruitment' },
  { label: 'Requisitions', icon: Briefcase, path: '/requisitions', roles: null },
  { label: 'Applications', icon: FileText, path: '/applications', roles: null },
  { label: 'Candidates', icon: Users, path: '/candidates', roles: null },
  { section: 'Process' },
  { label: 'Interviews', icon: Calendar, path: '/interviews', roles: null },
  { label: 'Evaluations', icon: Star, path: '/evaluations', roles: null },
  { label: 'Offers', icon: Gift, path: '/offers', roles: null },
  { label: 'Documents', icon: FolderOpen, path: '/documents', roles: null },
  { section: 'Insights' },
  { label: 'Analytics', icon: BarChart2, path: '/analytics', roles: ['ADMIN', 'HR_HEAD', 'RECRUITER'] },
  { label: 'Notifications', icon: Bell, path: '/notifications', roles: null },
  { section: 'Admin' },
  { label: 'Users', icon: UserCheck, path: '/admin/users', roles: ['ADMIN'] },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U'

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span>ATS</span> Recruit
      </div>
      <nav className="sidebar-nav">
        {allNav.map((item, i) => {
          if (item.section) return <div key={i} className="nav-section">{item.section}</div>
          if (item.roles && !item.roles.includes(user?.role)) return null
          const Icon = item.icon
          return (
            <div
              key={item.path}
              className={`nav-item ${pathname.startsWith(item.path) ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <Icon size={18} />
              {item.label}
            </div>
          )
        })}
      </nav>
      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div className="avatar" style={{ width: 32, height: 32, fontSize: 12 }}>{initials}</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: '#94a3b8' }}>{user?.role}</div>
          </div>
        </div>
        <button className="btn btn-secondary btn-sm w-full" onClick={logout} style={{ justifyContent: 'center' }}>
          <LogOut size={14} /> Logout
        </button>
      </div>
    </aside>
  )
}
