import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Layout from '../../components/Layout.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { candidateService } from '../../services/candidateService.js'
import { applicationService } from '../../services/applicationService.js'
import { formatDate } from '../../utils/formatDate.js'
import { ArrowLeft, Mail, Phone, Briefcase } from 'lucide-react'

export default function CandidateDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: candidate, loading } = useFetch(() => candidateService.getById(id), [id])
  const { data: apps } = useFetch(applicationService.getAll)

  const candidateApps = (apps || []).filter(a => a.candidate?.id === Number(id) || a.candidateId === Number(id))

  if (loading) return <Layout title="Candidate"><div className="loading-center"><div className="spinner" /></div></Layout>
  if (!candidate) return <Layout title="Candidate"><p>Not found</p></Layout>

  return (
    <Layout title="Candidate Detail">
      <div className="page-header">
        <div className="flex-center gap-3">
          <button className="btn-icon" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
          <div>
            <h1 className="page-title">{candidate.name}</h1>
            <p className="page-subtitle">{candidate.currentCompany || 'No current company'}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20 }}>
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div className="avatar" style={{ width: 64, height: 64, fontSize: 24, margin: '0 auto 12px' }}>
              {candidate.name?.charAt(0).toUpperCase()}
            </div>
            <h3 style={{ fontWeight: 700 }}>{candidate.name}</h3>
            <p className="text-muted">{candidate.experience ? `${candidate.experience} years exp.` : ''}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="flex-center gap-2 fs-13"><Mail size={14} color="var(--text-muted)" />{candidate.email}</div>
            {(candidate.phoneNumber || candidate.phone) && <div className="flex-center gap-2 fs-13"><Phone size={14} color="var(--text-muted)" />{candidate.phoneNumber || candidate.phone}</div>}
            {candidate.currentCompany && <div className="flex-center gap-2 fs-13"><Briefcase size={14} color="var(--text-muted)" />{candidate.currentCompany}</div>}
          </div>
          {candidate.skills && (
            <div style={{ marginTop: 16 }}>
              <p className="form-label">Skills</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {candidate.skills.split(',').map(s => (
                  <span key={s} className="badge badge-blue">{s.trim()}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: 16 }}>Application History ({candidateApps.length})</h3>
          {candidateApps.length === 0 ? (
            <div className="empty-state"><p>No applications yet</p></div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Position</th><th>Stage</th><th>Applied</th></tr></thead>
                <tbody>
                  {candidateApps.map(a => (
                    <tr key={a.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/applications/${a.id}`)}>
                      <td>{a.jobRequisition?.title || '-'}</td>
                      <td><StatusBadge status={a.stage} /></td>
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
