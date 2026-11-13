import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { evaluationService } from '../../services/evaluationService.js'
import { interviewService } from '../../services/interviewService.js'
import { userService } from '../../services/userService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDate } from '../../utils/formatDate.js'
import { Plus, Search } from 'lucide-react'
import toast from 'react-hot-toast'

const empty = { interviewId: '', evaluatorId: '', rating: 3, feedback: '', recommendation: 'PROCEED' }

export default function EvaluationsPage() {
  const { data: evals, loading, refetch } = useFetch(evaluationService.getAll)
  const { data: interviews } = useFetch(interviewService.getAll)
  const { data: users } = useFetch(userService.getAll)
  const { hasRole } = useAuth()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const filtered = (evals || []).filter(e => {
    const name = e.interview?.application?.candidate?.name || e.candidateName || ''
    return name.toLowerCase().includes(search.toLowerCase())
  })

  const validate = () => {
    const e = {}
    if (!form.interviewId) e.interviewId = 'Interview required'
    if (!form.feedback.trim()) e.feedback = 'Feedback required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleCreate = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      await evaluationService.create({ ...form, score: form.rating })
      toast.success('Evaluation submitted')
      setShowModal(false)
      setForm(empty)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Evaluations">
      <div className="page-header">
        <div>
          <h1 className="page-title">Evaluations</h1>
          <p className="page-subtitle">Interview feedback and ratings</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Add Evaluation</button>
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
                <tr><th>Eval ID</th><th>Interview ID</th><th>Evaluator ID</th><th>Candidate</th><th>Position</th><th>Rating</th><th>Recommendation</th><th>Feedback</th><th>Date</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={9}><div className="empty-state"><p>No evaluations found</p></div></td></tr>
                ) : filtered.map(e => (
                  <tr key={e.id}>
                    <td><span className="fw-600">#{e.id}</span></td>
                    <td><span className="fw-600">#{e.interview?.id || '-'}</span></td>
                    <td>{e.evaluator?.id || '-'}</td>
                    <td><span className="fw-600">{e.interview?.application?.candidate?.name || '-'}</span></td>
                    <td>{e.interview?.application?.requisition?.title || '-'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 2 }}>
                        {[1,2,3,4,5].map(n => <span key={n} style={{ color: n <= (e.score || e.rating) ? '#f59e0b' : '#e2e8f0', fontSize: 16 }}>★</span>)}
                      </div>
                    </td>
                    <td><StatusBadge status={e.recommendation} /></td>
                    <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.feedback}</td>
                    <td>{formatDate(e.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <Modal title="Add Evaluation" onClose={() => setShowModal(false)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleCreate} disabled={saving}>{saving ? 'Submitting...' : 'Submit'}</button>
          </>
        }>
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Interview *</label>
              <select className={`form-control ${errors.interviewId ? 'error' : ''}`} value={form.interviewId} onChange={set('interviewId')}>
                <option value="">Select interview</option>
                {(interviews || []).map(i => <option key={i.id} value={i.id}>ID:{i.id} — {i.application?.candidate?.name || '-'} — {i.round || ''} — {i.application?.requisition?.title || '-'}</option>)}
              </select>
              {errors.interviewId && <p className="form-error">{errors.interviewId}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Evaluator</label>
              <select className="form-control" value={form.evaluatorId} onChange={set('evaluatorId')}>
                <option value="">Select evaluator</option>
                {(users || []).map(u => <option key={u.id} value={u.id}>ID:{u.id} — {u.name} ({u.role})</option>)}
              </select>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Rating (1-5)</label>
                <input className="form-control" type="number" min={1} max={5} value={form.rating} onChange={set('rating')} />
              </div>
              <div className="form-group">
                <label className="form-label">Recommendation</label>
                <select className="form-control" value={form.recommendation} onChange={set('recommendation')}>
                  {['PROCEED', 'HOLD', 'REJECT'].map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Feedback *</label>
              <textarea className={`form-control ${errors.feedback ? 'error' : ''}`} rows={3} value={form.feedback} onChange={set('feedback')} placeholder="Detailed feedback..." />
              {errors.feedback && <p className="form-error">{errors.feedback}</p>}
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  )
}
