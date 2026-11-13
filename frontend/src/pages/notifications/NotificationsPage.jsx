import React from 'react'
import Layout from '../../components/Layout.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { formatDateTime } from '../../utils/formatDate.js'
import { Bell, CheckCheck } from 'lucide-react'

export default function NotificationsPage() {
  const { notifications, markRead, markAllRead, unreadCount } = useApp()

  return (
    <Layout title="Notifications">
      <div className="page-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">{unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn btn-secondary" onClick={markAllRead}>
            <CheckCheck size={16} /> Mark All Read
          </button>
        )}
      </div>

      <div className="card" style={{ padding: 0 }}>
        {notifications.length === 0 ? (
          <div className="empty-state">
            <Bell size={48} />
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              onClick={() => !n.isRead && markRead(n.id)}
              style={{
                display: 'flex', alignItems: 'flex-start', gap: 14, padding: '16px 20px',
                borderBottom: '1px solid var(--border)', cursor: n.isRead ? 'default' : 'pointer',
                background: n.isRead ? '#fff' : '#eff6ff', transition: 'background 0.15s'
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.isRead ? 'transparent' : 'var(--primary)', marginTop: 6, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: n.isRead ? 400 : 600, color: 'var(--text)' }}>{n.message}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{formatDateTime(n.createdAt)}</p>
              </div>
              {!n.isRead && <span className="badge badge-blue">New</span>}
            </div>
          ))
        )}
      </div>
    </Layout>
  )
}
