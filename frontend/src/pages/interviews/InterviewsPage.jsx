import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { interviewService } from '../../services/interviewService.js'
import { applicationService } from '../../services/applicationService.js'
import { userService } from '../../services/userService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDateTime } from '../../utils/formatDate.js'
import { Plus, Search, Pencil } from 'lucide-react'
import toast from 'react-hot-toast'

const empty = { applicationId: '', interviewerId: '', scheduledAt: '', round: 'L1', mode: 'VIDEO', interviewerName: '', meetingLink: '', notes: '' }

export default function InterviewsPage() {
  const { data: interviews, loading, refetch } = useFetch(interviewService.getAll)
  const { data: apps } = useFetch(applicationService.getAll)
  const { data: users } = useFetch(userService.getAll)
  const { hasRole } = useAuth()
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const filtered = (interviews || []).filter(i => {
    const name = i.application?.candidate?.name || i.candidateName || ''
    return name.toLowerCase().includes(search.toLowerCase())
  })

  const validate = () => {
    const e = {}
    if (!form.applicationId) e.applicationId = 'Application required'
    if (!form.scheduledAt) e.scheduledAt = 'Date/time required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const openCreate = () => { setForm(empty); setErrors({}); setModal('create') }
  const openEdit = (i) => {
    setForm({ applicationId: i.application?.id || i.applicationId, interviewerId: i.interviewer?.id || i.interviewerId || '', scheduledAt: i.scheduledAt?.slice(0, 16) || '', round: i.round || 'L1', mode: i.mode || 'VIDEO', interviewerName: i.interviewerName || '', meetingLink: i.meetingLink || '', notes: i.notes || '' })
    setSelected(i); setErrors({}); setModal('edit')
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    const payload = {
      ...form,
      applicationId: Number(form.applicationId),
      interviewerId: form.interviewerId ? Number(form.interviewerId) : null,
      scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString().slice(0, 19) : null
    }
    try {
      if (modal === 'create') {
        const res = await interviewService.create(payload)
        toast.success(`Interview #${res.data?.id} scheduled`)
      } else {
        await interviewService.update(selected.id, payload)
        toast.success('Interview updated')
      }
      setModal(null)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Interviews">
      <div className="page-header">
        <div>
          <h1 className="page-title">Interviews</h1>
          <p className="page-subtitle">Schedule and manage interviews</p>
        </div>
        {hasRole('ADMIN', 'RECRUITER', 'HR_HEAD', 'HIRING_MANAGER') && (
          <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Schedule Interview</button>
        )}
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input className="form-control" placeholder="Search by candidate..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="loading-center"><div className="spinner" /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>ID</th><th>Candidate</th><th>Position</th><th>Round</th><th>Scheduled At</th><th>Mode</th><th>Interviewer</th><th>Interviewer ID</th><th>Interviewer Name</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={11}><div className="empty-state"><p>No interviews found</p></div></td></tr>
                ) : filtered.map(i => (
                  <tr key={i.id}>
                    <td><span className="fw-600">#{i.id}</span></td>
                    <td><span className="fw-600">{i.application?.candidate?.name || '-'}</span></td>
                    <td>{i.application?.requisition?.title || '-'}</td>
                    <td>{i.round || '-'}</td>
                    <td>{formatDateTime(i.scheduledAt)}</td>
                    <td>{i.mode || '-'}</td>
                    <td>{i.interviewerName || i.interviewer?.name || '-'}</td>
                    <td>{i.interviewer?.id || '-'}</td>
                    <td>{i.interviewerName || '-'}</td>
                    <td><StatusBadge status={i.status} /></td>
                    <td>
                      {hasRole('ADMIN', 'RECRUITER', 'HR_HEAD', 'HIRING_MANAGER') && (
                        <button className="btn-icon" onClick={() => openEdit(i)}><Pencil size={15} /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <Modal title={modal === 'create' ? 'Schedule Interview' : 'Update Interview'} onClose={() => setModal(null)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
          </>
        }>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Application *</label>
              <select className={`form-control ${errors.applicationId ? 'error' : ''}`} value={form.applicationId} onChange={set('applicationId')}>
                <option value="">Select application</option>
                {(apps || []).map(a => <option key={a.id} value={a.id}>{a.candidate?.name || '-'} — {a.requisition?.title || a.jobRequisition?.title || '-'} (ID:{a.id})</option>)}
              </select>
              {errors.applicationId && <p className="form-error">{errors.applicationId}</p>}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Date & Time *</label>
                <input className={`form-control ${errors.scheduledAt ? 'error' : ''}`} type="datetime-local" value={form.scheduledAt} onChange={set('scheduledAt')} />
                {errors.scheduledAt && <p className="form-error">{errors.scheduledAt}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Mode</label>
                <select className="form-control" value={form.mode} onChange={set('mode')}>
                  {['VIDEO', 'PHONE', 'IN_PERSON'].map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Round</label>
              <select className="form-control" value={form.round} onChange={set('round')}>
                {['L1','L2','HR','TECHNICAL','MANAGERIAL'].map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Interviewer</label>
              <select className="form-control" value={form.interviewerId} onChange={set('interviewerId')}>
                <option value="">Select interviewer</option>
                {(users || []).map(u => <option key={u.id} value={u.id}>{u.name} — {u.role} (ID:{u.id})</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Interviewer Name</label>
              <input className="form-control" value={form.interviewerName} onChange={set('interviewerName')} placeholder="e.g. Raji K" />
            </div>
            <div className="form-group">
              <label className="form-label">Meeting Link</label>
              <input className="form-control" value={form.meetingLink} onChange={set('meetingLink')} placeholder="https://meet.google.com/..." />
            </div>
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea className="form-control" rows={2} value={form.notes} onChange={set('notes')} placeholder="Interview notes..." />
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  )
}
