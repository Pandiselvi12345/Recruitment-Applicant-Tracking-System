import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { requisitionService } from '../../services/requisitionService.js'
import { userService } from '../../services/userService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate.js'
import { DEPARTMENTS, DEPARTMENT_MAP } from '../../utils/constants.js'
import { Plus, Search, Eye, Trash2, CheckCircle, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const empty = { title: '', department: '', departmentId: '', hiringManagerId: '', location: '', openings: 1, ctcBudget: '', targetDate: '', description: '' }

export default function RequisitionsPage() {
  const { data: reqs, loading, refetch } = useFetch(requisitionService.getAll)
  const { data: users } = useFetch(userService.getAll)
  const { hasRole } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const filtered = (reqs || []).filter(r =>
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.department?.toLowerCase().includes(search.toLowerCase())
  )

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title required'
    if (!form.department) e.department = 'Department required'
    if (!form.location.trim()) e.location = 'Location required'
    if (!form.openings || form.openings < 1) e.openings = 'Min 1 opening'
    if (form.ctcBudget && isNaN(form.ctcBudget)) e.ctcBudget = 'Valid CTC required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      await requisitionService.create({ ...form, ctcBudget: form.ctcBudget || null, targetDate: form.targetDate || null, hiringManagerId: form.hiringManagerId || null })
      toast.success('Requisition created')
      setShowModal(false)
      setForm(empty)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to create')
    } finally { setSaving(false) }
  }

  const handleAction = async (action, id) => {
    try {
      if (action === 'delete') await requisitionService.delete(id)
      else if (action === 'approve') await requisitionService.approve(id)
      else if (action === 'reject') await requisitionService.reject(id)
      toast.success(`Requisition ${action}d`)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Action failed')
    }
    setConfirm(null)
  }

  const setDept = e => {
    const dept = e.target.value
    setForm({ ...form, department: dept, departmentId: DEPARTMENT_MAP[dept] || '' })
  }
  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Requisitions">
      <div className="page-header">
        <div>
          <h1 className="page-title">Job Requisitions</h1>
          <p className="page-subtitle">Manage open positions and hiring needs</p>
        </div>
        {hasRole('ADMIN', 'HR_HEAD', 'RECRUITER', 'HIRING_MANAGER') && (
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> New Requisition</button>
        )}
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input className="form-control" placeholder="Search requisitions..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="loading-center"><div className="spinner" /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th><th>Department</th><th>Location</th><th>Openings</th><th>CTC Budget</th><th>Target Date</th><th>Status</th><th>Created</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={9}><div className="empty-state"><p>No requisitions found</p></div></td></tr>
                ) : filtered.map(r => (
                  <tr key={r.id}>
                    <td><span className="fw-600">{r.title}</span></td>
                    <td>{r.department}</td>
                    <td>{r.location}</td>
                    <td>{r.openings}</td>
                    <td>{r.ctcBudget ? `₹${Number(r.ctcBudget).toLocaleString('en-IN')}` : '-'}</td>
                    <td>{formatDate(r.targetDate) || '-'}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td>{formatDate(r.createdAt)}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn-icon" title="View" onClick={() => navigate(`/requisitions/${r.id}`)}><Eye size={15} /></button>
                        {hasRole('ADMIN', 'HR_HEAD') && r.status === 'PENDING' && (
                          <>
                            <button className="btn-icon" title="Approve" style={{ color: 'var(--success)' }} onClick={() => setConfirm({ action: 'approve', id: r.id, msg: 'Approve this requisition?' })}><CheckCircle size={15} /></button>
                            <button className="btn-icon" title="Reject" style={{ color: 'var(--danger)' }} onClick={() => setConfirm({ action: 'reject', id: r.id, msg: 'Reject this requisition?' })}><XCircle size={15} /></button>
                          </>
                        )}
                        {hasRole('ADMIN', 'HR_HEAD', 'RECRUITER') && (
                          <button className="btn-icon" title="Delete" style={{ color: 'var(--danger)' }} onClick={() => setConfirm({ action: 'delete', id: r.id, msg: 'Delete this requisition?' })}><Trash2 size={15} /></button>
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
        <Modal title="New Requisition" onClose={() => setShowModal(false)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleCreate} disabled={saving}>{saving ? 'Creating...' : 'Create'}</button>
          </>
        }>
          <form onSubmit={handleCreate}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Job Title *</label>
                <input className={`form-control ${errors.title ? 'error' : ''}`} value={form.title} onChange={set('title')} placeholder="e.g. Senior Engineer" />
                {errors.title && <p className="form-error">{errors.title}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Department *</label>
                <select className={`form-control ${errors.department ? 'error' : ''}`} value={form.department} onChange={setDept}>
                  <option value="">Select department</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                {errors.department && <p className="form-error">{errors.department}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Location *</label>
                <input className={`form-control ${errors.location ? 'error' : ''}`} value={form.location} onChange={set('location')} placeholder="e.g. Bangalore" />
                {errors.location && <p className="form-error">{errors.location}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Openings *</label>
                <input className={`form-control ${errors.openings ? 'error' : ''}`} type="number" min={1} value={form.openings} onChange={set('openings')} />
                {errors.openings && <p className="form-error">{errors.openings}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Hiring Manager</label>
                <select className="form-control" value={form.hiringManagerId} onChange={set('hiringManagerId')}>
                  <option value="">Select hiring manager</option>
                  {(users || []).map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">CTC Budget (₹)</label>
                <input className={`form-control ${errors.ctcBudget ? 'error' : ''}`} type="number" min={0} value={form.ctcBudget} onChange={set('ctcBudget')} placeholder="e.g. 1200000" />
                {errors.ctcBudget && <p className="form-error">{errors.ctcBudget}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Target Date</label>
                <input className="form-control" type="date" value={form.targetDate} onChange={set('targetDate')} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows={3} value={form.description} onChange={set('description')} placeholder="Job description..." />
            </div>
          </form>
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog message={confirm.msg} onConfirm={() => handleAction(confirm.action, confirm.id)} onCancel={() => setConfirm(null)} />
      )}
    </Layout>
  )
}
