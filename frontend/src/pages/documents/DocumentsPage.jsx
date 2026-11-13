import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import Modal from '../../components/Modal.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { documentService } from '../../services/documentService.js'
import { candidateService } from '../../services/candidateService.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDate } from '../../utils/formatDate.js'
import { Plus, Search, Trash2, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

function getFileUrl(url) {
  if (!url) return null
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/)
  if (url.includes('drive.google.com') && match)
    return `https://drive.google.com/file/d/${match[1]}/view`
  return url
}

export default function DocumentsPage() {
  const { data: docs, loading, refetch } = useFetch(documentService.getAll)
  const { data: candidates } = useFetch(candidateService.getAll)
  const { hasRole } = useAuth()
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ ownerId: '', category: 'RESUME', fileName: '', fileUrl: '', expiryDate: '' })
  const [errors, setErrors] = useState({})

  const filtered = (docs || []).filter(d =>
    d.fileName?.toLowerCase().includes(search.toLowerCase()) ||
    d.candidate?.name?.toLowerCase().includes(search.toLowerCase())
  )

  const validate = () => {
    const e = {}
    if (!form.ownerId) e.ownerId = 'Candidate required'
    if (!form.fileName.trim()) e.fileName = 'File name required'
    if (!form.fileUrl.trim()) e.fileUrl = 'File URL required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleUpload = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      await documentService.upload(form)
      toast.success('Document uploaded')
      setShowModal(false)
      setForm({ ownerId: '', category: 'RESUME', fileName: '', fileUrl: '', expiryDate: '' })
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    } finally { setSaving(false) }
  }

  const handleDelete = async () => {
    try {
      await documentService.delete(confirm.id)
      toast.success('Document deleted')
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed')
    }
    setConfirm(null)
  }

  const set = k => e => setForm({ ...form, [k]: e.target.value })

  return (
    <Layout title="Documents">
      <div className="page-header">
        <div>
          <h1 className="page-title">Documents</h1>
          <p className="page-subtitle">Manage candidate documents</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Upload Document</button>
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input className="form-control" placeholder="Search documents..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="loading-center"><div className="spinner" /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>File Name</th><th>Type</th><th>Candidate</th><th>Uploaded</th><th>Expiry Date</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6}><div className="empty-state"><p>No documents found</p></div></td></tr>
                ) : filtered.map(d => (
                  <tr key={d.id}>
                    <td>
                      <div className="flex-center gap-2">
                        <FileText size={15} color="var(--primary)" />
                        {d.fileUrl ? (
                          <button onClick={() => window.open(getFileUrl(d.fileUrl), '_blank')} style={{ color: 'var(--primary)', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: 14 }}>{d.fileName}</button>
                        ) : (
                          <span className="fw-600">{d.fileName}</span>
                        )}
                      </div>
                    </td>
                    <td><span className="badge badge-blue">{d.category || d.documentType}</span></td>
                    <td>{d.candidate?.name || d.ownerId || '-'}</td>
                    <td>{formatDate(d.uploadedAt || d.createdAt)}</td>
                    <td>{d.expiryDate ? formatDate(d.expiryDate) : '-'}</td>
                    <td>
                      <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => setConfirm({ id: d.id })}><Trash2 size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <Modal title="Upload Document" onClose={() => setShowModal(false)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleUpload} disabled={saving}>{saving ? 'Uploading...' : 'Upload'}</button>
          </>
        }>
          <form onSubmit={handleUpload}>
            <div className="form-group">
              <label className="form-label">Candidate *</label>
              <select className={`form-control ${errors.ownerId ? 'error' : ''}`} value={form.ownerId} onChange={set('ownerId')}>
                <option value="">Select candidate</option>
                {(candidates || []).map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.ownerId && <p className="form-error">{errors.ownerId}</p>}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Document Type</label>
                <select className="form-control" value={form.category} onChange={set('category')}>
                  {['RESUME', 'COVER_LETTER', 'ID_PROOF', 'CERTIFICATE', 'OTHER'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">File Name *</label>
                <input className={`form-control ${errors.fileName ? 'error' : ''}`} value={form.fileName} onChange={set('fileName')} placeholder="resume.pdf" />
                {errors.fileName && <p className="form-error">{errors.fileName}</p>}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">File URL *</label>
              <input className={`form-control ${errors.fileUrl ? 'error' : ''}`} value={form.fileUrl} onChange={set('fileUrl')} placeholder="https://..." />
              {errors.fileUrl && <p className="form-error">{errors.fileUrl}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Expiry Date</label>
              <input type="date" className="form-control" value={form.expiryDate} onChange={set('expiryDate')} />
            </div>
          </form>
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog message="Delete this document?" onConfirm={handleDelete} onCancel={() => setConfirm(null)} />
      )}
    </Layout>
  )
}
