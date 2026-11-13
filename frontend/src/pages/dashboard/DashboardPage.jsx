import React from 'react'
import Layout from '../../components/Layout.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { analyticsService } from '../../services/analyticsService.js'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Users, Calendar, Gift, FileText, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { data: summary, loading } = useFetch(analyticsService.getSummary)
  const navigate = useNavigate()

  const stats = summary ? [
    { label: 'Active Requisitions', value: summary.activeRequisitions ?? 0, icon: Briefcase, color: '#3b82f6', bg: '#dbeafe', path: '/requisitions' },
    { label: 'Total Candidates', value: summary.totalCandidates ?? 0, icon: Users, color: '#8b5cf6', bg: '#f3e8ff', path: '/candidates' },
    { label: 'Applications', value: summary.totalApplications ?? 0, icon: FileText, color: '#f59e0b', bg: '#fef9c3', path: '/applications' },
    { label: 'Interviews Scheduled', value: summary.scheduledInterviews ?? 0, icon: Calendar, color: '#06b6d4', bg: '#ccfbf1', path: '/interviews' },
    { label: 'Pending Offers', value: summary.pendingOffers ?? 0, icon: Gift, color: '#22c55e', bg: '#dcfce7', path: '/offers' },
    { label: 'Hired This Month', value: summary.hiredThisMonth ?? 0, icon: TrendingUp, color: '#ef4444', bg: '#fee2e2', path: '/analytics' },
  ] : []

  return (
    <Layout title="Dashboard">
      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <>
          <div className="stats-grid">
            {stats.map(s => {
              const Icon = s.icon
              return (
                <div key={s.label} className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate(s.path)}>
                  <div className="stat-icon" style={{ background: s.bg }}>
                    <Icon size={20} color={s.color} />
                  </div>
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              )
            })}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <QuickActions navigate={navigate} />
            <RecentInfo summary={summary} />
          </div>
        </>
      )}
    </Layout>
  )
}

function QuickActions({ navigate }) {
  const actions = [
    { label: 'New Requisition', path: '/requisitions', color: 'var(--primary)' },
    { label: 'Add Candidate', path: '/candidates', color: '#8b5cf6' },
    { label: 'Schedule Interview', path: '/interviews', color: '#06b6d4' },
    { label: 'Create Offer', path: '/offers', color: '#22c55e' },
  ]
  return (
    <div className="card">
      <div className="card-header"><h3 className="card-title">Quick Actions</h3></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {actions.map(a => (
          <button key={a.label} className="btn btn-secondary w-full" style={{ justifyContent: 'flex-start' }} onClick={() => navigate(a.path)}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: a.color, flexShrink: 0 }} />
            {a.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function RecentInfo({ summary }) {
  return (
    <div className="card">
      <div className="card-header"><h3 className="card-title">Pipeline Overview</h3></div>
      {summary?.stageCounts ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {Object.entries(summary.stageCounts).map(([stage, count]) => (
            <div key={stage} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13 }}>{stage}</span>
              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{count}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No pipeline data available</p>
      )}
    </div>
  )
}
