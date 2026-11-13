import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { candidateService } from '../../services/candidateService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { validateEmail, validatePhone, validateName } from '../../utils/validation.js'
import { formatDate } from '../../utils/formatDate.js'
import { Plus, Search, Eye, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

const empty = { name: '', email: '', phone: '', skills: '', experience: '', currentCompany: '', currentRole: '', resumeUrl: '', source: '' }
const SOURCES = ['PORTAL', 'REFERRAL', 'LINKEDIN', 'NAUKRI', 'CAMPUS', 'OTHER']

export default function CandidatesPage() {
  const { data: candidates, loading, refetch } = useFetch(candidateService.getAll)
  const { hasRole } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null) // null | 'create' | 'edit'
  const [selected, setSelected] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const filtered = (candidates || []).filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.skills?.toLowerCase().includes(search.toLowerCase())
  )

  const validate = () => {
    const e = {}
    if (!validateName(form.name)) e.name = 'Valid name required'
    if (!validateEmail(form.email)) e.email = 'Valid email required'
    if (form.phone && !validatePhone(form.phone)) e.phone = '10-digit phone required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const openCreate = () => { setForm(empty); setErrors({}); setModal('create') }
  const openEdit = (c) => { setForm({ name: c.name, email: c.email, phone: c.phoneNumber || c.phone || '', skills: c.skills || '', experience: c.experience || '', currentCompany: c.currentCompany || '', currentRole: c.currentRole || '', resumeUrl: c.resumeUrl || '', source: c.source || '' }); setSelected(c); setErrors({}); setModal('edit') }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      const payload = { ...form, phoneNumber: form.phone, experience: form.experience ? String(form.experience) : '', source: form.source || null }
      if (modal === 'create') await candidateService.create(payload)
      else await candidateService.update(selected.id, payload)
      toast.success(`Candidate ${modal === 'create' ? 'created' : 'updated'}`)
      setModal(null)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    try {
      await candidateService.delete(confirm.id)
      toast.success('Candidate deleted')
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    }
    setConfirm(null)
  }

  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Candidates">
      <div className="page-header">
        <div>
          <h1 className="page-title">Candidates</h1>
          <p className="page-subtitle">Manage candidate profiles</p>
        </div>
        {hasRole('ADMIN', 'RECRUITER', 'HR_HEAD') && (
          <button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Add Candidate</button>
        )}
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input className="form-control" placeholder="Search by name, email, skills..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="loading-center"><div className="spinner" /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Skills</th><th>Experience</th><th>Added</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7}><div className="empty-state"><p>No candidates found</p></div></td></tr>
                ) : filtered.map(c => (
                  <tr key={c.id}>
                    <td><span className="fw-600">{c.name}</span></td>
                    <td>{c.email}</td>
                    <td>{c.phoneNumber || c.phone || '-'}</td>
                    <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.skills || '-'}</td>
                    <td>{c.experience ? `${c.experience} yrs` : '-'}</td>
                    <td>{formatDate(c.createdDate || c.createdAt)}</td>
                    <td>
                      <div className="flex gap-2">
                        <button className="btn-icon" title="View" onClick={() => navigate(`/candidates/${c.id}`)}><Eye size={15} /></button>
                        {hasRole('ADMIN', 'RECRUITER', 'HR_HEAD') && (
                          <>
                            <button className="btn-icon" title="Edit" onClick={() => openEdit(c)}><Pencil size={15} /></button>
                            <button className="btn-icon" title="Delete" style={{ color: 'var(--danger)' }} onClick={() => setConfirm({ id: c.id })}><Trash2 size={15} /></button>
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

      {modal && (
        <Modal title={modal === 'create' ? 'Add Candidate' : 'Edit Candidate'} onClose={() => setModal(null)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
          </>
        }>
          <form onSubmit={handleSave}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={set('name')} placeholder="John Doe" />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className={`form-control ${errors.email ? 'error' : ''}`} type="email" value={form.email} onChange={set('email')} placeholder="john@example.com" />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className={`form-control ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={set('phone')} placeholder="9876543210" />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Experience (years)</label>
                <input className="form-control" type="number" min={0} value={form.experience} onChange={set('experience')} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Current Company</label>
              <input className="form-control" value={form.currentCompany} onChange={set('currentCompany')} placeholder="Company name" />
            </div>
            <div className="form-group">
              <label className="form-label">Current Role</label>
              <input className="form-control" value={form.currentRole} onChange={set('currentRole')} placeholder="e.g. Software Engineer" />
            </div>
            <div className="form-group">
              <label className="form-label">Resume URL</label>
              <input className="form-control" value={form.resumeUrl} onChange={set('resumeUrl')} placeholder="https://..." />
            </div>
            <div className="form-group">
              <label className="form-label">Source</label>
              <select className="form-control" value={form.source} onChange={set('source')}>
                <option value="">Select source</option>
                {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Skills</label>
              <textarea className="form-control" rows={2} value={form.skills} onChange={set('skills')} placeholder="Java, React, SQL..." />
            </div>
          </form>
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog message="Delete this candidate? This cannot be undone." onConfirm={handleDelete} onCancel={() => setConfirm(null)} />
      )}
    </Layout>
  )
}
