import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../../components/Layout.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { applicationService } from '../../services/applicationService.js'
import { formatDate } from '../../utils/formatDate.js'
import { ArrowLeft } from 'lucide-react'

function getResumeUrl(url) {
  if (!url) return null
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/)
  if (url.includes('drive.google.com') && match)
    return `https://drive.google.com/file/d/${match[1]}/view`
  return url
}

export default function ApplicationDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: app, loading } = useFetch(() => applicationService.getById(id), [id])

  if (loading) return <Layout title="Application"><div className="loading-center"><div className="spinner" /></div></Layout>
  if (!app) return <Layout title="Application"><p>Not found</p></Layout>

  return (
    <Layout title="Application Detail">
      <div className="page-header">
        <div className="flex-center gap-3">
          <button className="btn-icon" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <div>
            <h1 className="page-title">{app.candidate?.name || app.candidateName}</h1>
            <p className="page-subtitle">{app.requisition?.title || app.jobRequisition?.title}</p>
          </div>
        </div>
        <StatusBadge status={app.stage} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Application Info</h3>
          <Detail label="Stage" value={<StatusBadge status={app.stage} />} />
          <Detail label="Source" value={app.source} />
          <Detail label="Applied" value={formatDate(app.appliedDate || app.appliedAt || app.createdAt)} />
          <Detail label="Department" value={app.requisition?.department || app.jobRequisition?.department} />
          <Detail label="Resume" value={(app.candidate?.resumeUrl || app.resumeUrl) ? <button onClick={() => { const u = getResumeUrl(app.candidate?.resumeUrl || app.resumeUrl); window.open(u, '_blank') }} style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 14 }}>View Resume</button> : '-'} />
        </div>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Candidate Info</h3>
          <Detail label="Name" value={app.candidate?.name} />
          <Detail label="Email" value={app.candidate?.email} />
          <Detail label="Phone" value={app.candidate?.phoneNumber || app.candidate?.phone} />
          <Detail label="Skills" value={app.candidate?.skills} />
        </div>
      </div>
    </Layout>
  )
}

function Detail({ label, value }) {
  return (
    <div style={{ display: 'flex', padding: '8px 0', borderBottom: '1px solid var(--border)', gap: 12 }}>
      <span style={{ fontSize: 13, color: 'var(--text-muted)', width: 90, flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 14 }}>{value || '-'}</span>
    </div>
  )
}
