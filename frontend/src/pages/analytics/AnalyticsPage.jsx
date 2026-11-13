import React from 'react'
import Layout from '../../components/Layout.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { analyticsService } from '../../services/analyticsService.js'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts'

const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#22c55e', '#ef4444', '#06b6d4', '#f97316', '#ec4899']

export default function AnalyticsPage() {
  const { data: summary, loading: l1 } = useFetch(analyticsService.getSummary)
  const { data: funnel, loading: l2 } = useFetch(analyticsService.getFunnel)
  const { data: trends, loading: l3 } = useFetch(analyticsService.getTrends)

  const loading = l1 || l2 || l3

  const funnelData = funnel ? Object.entries(funnel).map(([name, value]) => ({ name, value })) : []
  const trendsData = trends || []

  return (
    <Layout title="Analytics">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Recruitment insights and metrics</p>
        </div>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <>
          {summary && (
            <div className="stats-grid" style={{ marginBottom: 24 }}>
              {[
                { label: 'Total Applications', value: summary.totalApplications ?? 0, color: '#3b82f6' },
                { label: 'Active Requisitions', value: summary.activeRequisitions ?? 0, color: '#8b5cf6' },
                { label: 'Hired This Month', value: summary.hiredThisMonth ?? 0, color: '#22c55e' },
                { label: 'Avg. Time to Hire (days)', value: summary.avgTimeToHire ?? 0, color: '#f59e0b' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: 16 }}>Hiring Funnel</h3>
              {funnelData.length === 0 ? (
                <div className="empty-state"><p>No funnel data</p></div>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={funnelData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="card">
              <h3 className="card-title" style={{ marginBottom: 16 }}>Stage Distribution</h3>
              {funnelData.length === 0 ? (
                <div className="empty-state"><p>No data</p></div>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={funnelData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                      {funnelData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="card">
            <h3 className="card-title" style={{ marginBottom: 16 }}>Monthly Hiring Trends</h3>
            {trendsData.length === 0 ? (
              <div className="empty-state"><p>No trend data</p></div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={trendsData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="hired" stroke="#22c55e" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </>
      )}
    </Layout>
  )
}
