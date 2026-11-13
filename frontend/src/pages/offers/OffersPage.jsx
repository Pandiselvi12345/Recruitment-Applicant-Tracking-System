import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { offerService } from '../../services/offerService.js'
import { applicationService } from '../../services/applicationService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDate, formatCTC } from '../../utils/formatDate.js'
import { Plus, Search, CheckCircle, Send, ThumbsUp, ThumbsDown } from 'lucide-react'
import toast from 'react-hot-toast'

const empty = { applicationId: '', ctc: '', joiningDate: '', expiryDate: '', remarks: '' }

export default function OffersPage() {
  const { data: offers, loading, refetch } = useFetch(offerService.getAll)
  const { data: apps } = useFetch(applicationService.getAll)
  const { hasRole } = useAuth()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const filtered = (offers || []).filter(o => {
    const name = o.application?.candidate?.name || o.candidateName || ''
    return name.toLowerCase().includes(search.toLowerCase())
  })

  const validate = () => {
    const e = {}
    if (!form.applicationId) e.applicationId = 'Application required'
    if (!form.ctc || isNaN(form.ctc)) e.ctc = 'Valid CTC required'
    if (!form.joiningDate) e.joiningDate = 'Joining date required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleCreate = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      await offerService.create(form)
      toast.success('Offer created')
      setShowModal(false)
      setForm(empty)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const handleAction = async (action, id) => {
    try {
      if (action === 'approve') await offerService.approve(id)
      else if (action === 'send') await offerService.send(id)
      else if (action === 'accept') await offerService.respond(id, { response: 'ACCEPTED' })
      else if (action === 'decline') await offerService.respond(id, { response: 'DECLINED' })
      toast.success(`Offer ${action}d`)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Action failed')
    }
  }

  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Offers">
      <div className="page-header">
        <div>
          <h1 className="page-title">Offers</h1>
          <p className="page-subtitle">Manage job offers and responses</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Create Offer</button>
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
                <tr><th>Candidate</th><th>Position</th><th>CTC</th><th>Joining Date</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6}><div className="empty-state"><p>No offers found</p></div></td></tr>
                ) : filtered.map(o => (
                  <tr key={o.id}>
                    <td><span className="fw-600">{o.application?.candidate?.name || o.candidateName || '-'}</span></td>
                    <td>{o.application?.requisition?.title || o.application?.jobRequisition?.title || '-'}</td>
                    <td>{formatCTC(o.ctcOffered || o.ctc)}</td>
                    <td>{formatDate(o.joiningDate)}</td>
                    <td><StatusBadge status={o.status} /></td>
                    <td>
                      <div className="flex gap-2">
                        {o.status === 'DRAFTED' && (
                          <button className="btn-icon" title="Approve" style={{ color: 'var(--success)' }} onClick={() => handleAction('approve', o.id)}><CheckCircle size={15} /></button>
                        )}
                        {o.status === 'APPROVED' && (
                          <button className="btn-icon" title="Send to Candidate" style={{ color: 'var(--primary)' }} onClick={() => handleAction('send', o.id)}><Send size={15} /></button>
                        )}
                        {o.status === 'SENT' && (
                          <>
                            <button className="btn-icon" title="Accept" style={{ color: 'var(--success)' }} onClick={() => handleAction('accept', o.id)}><ThumbsUp size={15} /></button>
                            <button className="btn-icon" title="Decline" style={{ color: 'var(--danger)' }} onClick={() => handleAction('decline', o.id)}><ThumbsDown size={15} /></button>
                          </>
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
        <Modal title="Create Offer" onClose={() => setShowModal(false)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleCreate} disabled={saving}>{saving ? 'Creating...' : 'Create'}</button>
          </>
        }>
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Application *</label>
              <select className={`form-control ${errors.applicationId ? 'error' : ''}`} value={form.applicationId} onChange={set('applicationId')}>
                <option value="">Select application</option>
                {(apps || []).map(a => (
                  <option key={a.id} value={a.id}>{a.candidate?.name || '-'} — {a.requisition?.title || a.jobRequisition?.title || '-'}</option>
                ))}
              </select>
              {errors.applicationId && <p className="form-error">{errors.applicationId}</p>}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">CTC (₹) *</label>
                <input className={`form-control ${errors.ctc ? 'error' : ''}`} type="number" min={0} value={form.ctc} onChange={set('ctc')} placeholder="e.g. 1200000" />
                {errors.ctc && <p className="form-error">{errors.ctc}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Joining Date *</label>
                <input className={`form-control ${errors.joiningDate ? 'error' : ''}`} type="date" value={form.joiningDate} onChange={set('joiningDate')} />
                {errors.joiningDate && <p className="form-error">{errors.joiningDate}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Offer Expiry</label>
                <input className="form-control" type="date" value={form.expiryDate} onChange={set('expiryDate')} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Remarks</label>
              <textarea className="form-control" rows={2} value={form.remarks} onChange={set('remarks')} placeholder="Additional remarks..." />
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  )
}
