import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ fontSize: 80, fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>404</div>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginTop: 12 }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', marginTop: 8, marginBottom: 24 }}>The page you're looking for doesn't exist.</p>
      <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
    </div>
  )
}
