import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../../components/Layout.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { requisitionService } from '../../services/requisitionService.js'
import { applicationService } from '../../services/applicationService.js'
import { formatDate } from '../../utils/formatDate.js'
import { ArrowLeft, MapPin, Users, Calendar } from 'lucide-react'

export default function RequisitionDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: req, loading } = useFetch(() => requisitionService.getById(id), [id])
  const { data: apps } = useFetch(() => applicationService.getAll(), [])

  const reqApps = (apps || []).filter(a => a.requisitionId === Number(id) || a.jobRequisition?.id === Number(id))

  if (loading) return <Layout title="Requisition"><div className="loading-center"><div className="spinner" /></div></Layout>
  if (!req) return <Layout title="Requisition"><p>Not found</p></Layout>

  return (
    <Layout title="Requisition Detail">
      <div className="page-header">
        <div className="flex-center gap-3">
          <button className="btn-icon" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <div>
            <h1 className="page-title">{req.title}</h1>
            <p className="page-subtitle">{req.department}</p>
          </div>
        </div>
        <StatusBadge status={req.status} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20 }}>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Details</h3>
          <InfoRow icon={<MapPin size={14} />} label="Location" value={req.location} />
          <InfoRow icon={<Users size={14} />} label="Openings" value={req.openings} />
          <InfoRow icon={<Calendar size={14} />} label="Created" value={formatDate(req.createdAt)} />
          {req.description && (
            <div style={{ marginTop: 16 }}>
              <p className="form-label">Description</p>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>{req.description}</p>
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Applications ({reqApps.length})</h3>
          {reqApps.length === 0 ? (
            <div className="empty-state"><p>No applications yet</p></div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Candidate</th><th>Stage</th><th>Source</th><th>Applied</th></tr></thead>
                <tbody>
                  {reqApps.map(a => (
                    <tr key={a.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/applications/${a.id}`)}>
                      <td>{a.candidate?.name || a.candidateName || '-'}</td>
                      <td><StatusBadge status={a.stage} /></td>
                      <td>{a.source || '-'}</td>
                      <td>{formatDate(a.appliedAt || a.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
      <span style={{ color: 'var(--text-muted)' }}>{icon}</span>
      <span style={{ fontSize: 13, color: 'var(--text-muted)', width: 80 }}>{label}</span>
      <span style={{ fontSize: 14, fontWeight: 500 }}>{value}</span>
    </div>
  )
}
