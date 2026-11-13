import React, { useState } from 'react'
import Layout from '../../components/Layout.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import { useFetch } from '../../hooks/useFetch.js'
import { userService } from '../../services/userService.js'
import { formatDate } from '../../utils/formatDate.js'
import { Search, UserCheck, UserX } from 'lucide-react'
import toast from 'react-hot-toast'

export default function UsersPage() {
  const { data: users, loading, refetch } = useFetch(userService.getAll)
  const [search, setSearch] = useState('')

  const filtered = (users || []).filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  )

  const handleToggle = async (user) => {
    try {
      if (user.active) await userService.deactivate(user.id)
      else await userService.activate(user.id)
      toast.success(`User ${user.active ? 'deactivated' : 'activated'}`)
      refetch()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Action failed')
    }
  }

  return (
    <Layout title="User Management">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage system users and roles</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={16} />
          <input className="form-control" placeholder="Search by name, email, role..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        {loading ? <div className="loading-center"><div className="spinner" /></div> : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7}><div className="empty-state"><p>No users found</p></div></td></tr>
                ) : filtered.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div className="flex-center gap-2">
                        <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="fw-600">{u.name}</span>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>{u.phoneNumber || '-'}</td>
                    <td><span className="badge badge-purple">{u.role}</span></td>
                    <td>
                      <span className={`badge ${u.active ? 'badge-green' : 'badge-red'}`}>
                        {u.active ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </td>
                    <td>{formatDate(u.createdDate)}</td>
                    <td>
                      <button
                        className={`btn btn-sm ${u.active ? 'btn-danger' : 'btn-success'}`}
                        onClick={() => handleToggle(u)}
                        style={{ gap: 4 }}
                      >
                        {u.active ? <><UserX size={13} /> Deactivate</> : <><UserCheck size={13} /> Activate</>}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}
