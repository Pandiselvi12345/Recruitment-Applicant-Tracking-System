import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { applicationService } from '../../services/applicationService.js'
import { candidateService } from '../../services/candidateService.js'
import { requisitionService } from '../../services/requisitionService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate.js'
import { STAGES } from '../../utils/constants.js'
import { Plus, Search, Eye, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ApplicationsPage() {
  const { data: apps, loading, refetch } = useFetch(applicationService.getAll)
  const { data: candidates } = useFetch(candidateService.getAll)
  const { data: reqs } = useFetch(requisitionService.getAll)
  const { hasRole } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [stageFilter, setStageFilter] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [moveModal, setMoveModal] = useState(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ candidateId: '', requisitionId: '', source: 'DIRECT', resumeUrl: '' })
  const [errors, setErrors] = useState({})

  const handleCandidateChange = (e) => {
    const id = e.target.value
    setForm(f => ({ ...f, candidateId: id }))
  }

  const filtered = (apps || []).filter(a => {
    const name = a.candidate?.name || a.candidateName || ''
    const matchSearch = name.toLowerCase().includes(search.toLowerCase())
    const matchStage = !stageFilter || a.stage === stageFilter
    return matchSearch && matchStage
  })

  const validate = () => {
    const e = {}
    if (!form.candidateId) e.candidateId = 'Candidate required'
    if (!form.requisitionId) e.requisitionId = 'Requisition required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      await applicationService.create(form)
      toast.success('Application created')
      setShowModal(false)
      setForm({ candidateId: '', requisitionId: '', source: 'DIRECT', resumeUrl: '' })
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const handleMove = async () => {
    if (!moveModal.stage) return
    setSaving(true)
    try {
      await applicationService.move(moveModal.id, moveModal.stage)
      toast.success('Stage updated')
      setMoveModal(null)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Applications">
      <div className="page-header">
        <div>
          <h1 className="page-title">Applications</h1>
          <p className="page-subtitle">Track all candidate applications</p>
        </div>
        {hasRole('ADMIN', 'RECRUITER', 'HR_HEAD') && (
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> New Application</button>
        )}
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input className="form-control" placeholder="Search by candidate..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-control" style={{ width: 160 }} value={stageFilter} onChange={e => setStageFilter(e.target.value)}>
          <option value="">All Stages</option>
          {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="card">
        {loading ? <div className="loading-center"><div className="spinner" /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Candidate</th><th>Position</th><th>Stage</th><th>Source</th><th>Applied</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6}><div className="empty-state"><p>No applications found</p></div></td></tr>
                ) : filtered.map(a => (
                  <tr key={a.id}>
                    <td><span className="fw-600">{a.candidate?.name || a.candidateName || '-'}</span></td>
                    <td>{a.requisition?.title || a.jobRequisition?.title || '-'}</td>
                    <td><StatusBadge status={a.stage} /></td>
                    <td>{a.source || '-'}</td>
                    <td>{formatDate(a.appliedDate || a.appliedAt || a.createdAt)}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn-icon" title="View" onClick={() => navigate(`/applications/${a.id}`)}><Eye size={15} /></button>
                        {hasRole('ADMIN', 'RECRUITER', 'HR_HEAD', 'HIRING_MANAGER') && (
                          <button className="btn-icon" title="Move Stage" onClick={() => setMoveModal({ id: a.id, stage: a.stage })}><ArrowRight size={15} /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <Modal title="New Application" onClose={() => setShowModal(false)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleCreate} disabled={saving}>{saving ? 'Creating...' : 'Create'}</button>
          </>
        }>
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Candidate *</label>
              <select className={`form-control ${errors.candidateId ? 'error' : ''}`} value={form.candidateId} onChange={handleCandidateChange}>
                <option value="">Select candidate</option>
                {(candidates || []).map(c => <option key={c.id} value={c.id}>{c.name} - {c.email}</option>)}
              </select>
              {errors.candidateId && <p className="form-error">{errors.candidateId}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Requisition *</label>
              <select className={`form-control ${errors.requisitionId ? 'error' : ''}`} value={form.requisitionId} onChange={set('requisitionId')}>
                <option value="">Select position</option>
                {(reqs || []).filter(r => r.status !== 'CLOSED' && r.status !== 'CANCELLED').map(r => <option key={r.id} value={r.id}>{r.title} - {r.department || r.location || ''}</option>)}
              </select>
              {errors.requisitionId && <p className="form-error">{errors.requisitionId}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Source</label>
              <select className="form-control" value={form.source} onChange={set('source')}>
                {['DIRECT', 'REFERRAL', 'LINKEDIN', 'NAUKRI', 'CAMPUS', 'AGENCY'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Resume URL</label>
              <input className="form-control" placeholder="https://..." value={form.resumeUrl} onChange={set('resumeUrl')} />
            </div>
          </form>
        </Modal>
      )}

      {moveModal && (
        <Modal title="Move Stage" onClose={() => setMoveModal(null)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setMoveModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleMove} disabled={saving}>{saving ? 'Moving...' : 'Move'}</button>
          </>
        }>
          <div className="form-group">
            <label className="form-label">Select Stage</label>
            <select className="form-control" value={moveModal.stage} onChange={e => setMoveModal({ ...moveModal, stage: e.target.value })}>
              {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </Modal>
      )}
    </Layout>
  )
}
