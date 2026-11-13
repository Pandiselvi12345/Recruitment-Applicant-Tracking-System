import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authService } from '../../services/authService.js'
import { ROLES } from '../../utils/constants.js'
import toast from 'react-hot-toast'

function validateName(v) { return v && v.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(v.trim()) }
function validateEmail(v) { return v && /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(v) }
function validatePhone(v) { return v && /^\d{10}$/.test(v) }
function validatePassword(v) {
  return v && v.length >= 8 && /[A-Z]/.test(v) && /[a-z]/.test(v) && /\d/.test(v) && /[^a-zA-Z0-9]/.test(v)
}

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phoneNumber: '', password: '', role: 'RECRUITER' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const validate = () => {
    const e = {}
    if (!validateName(form.name)) e.name = 'Letters and spaces only, min 2 characters'
    if (!validateEmail(form.email)) e.email = 'Enter a valid email address'
    if (!validatePhone(form.phoneNumber)) e.phoneNumber = 'Enter exactly 10 digits'
    if (!validatePassword(form.password)) e.password = 'Min 8 chars: uppercase, lowercase, number & special char'
    if (!form.role) e.role = 'Select a role'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await authService.register(form)
      toast.success('Registered successfully! Please login.')
      navigate('/login')
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data || 'Registration failed'
      toast.error(typeof msg === 'string' ? msg : 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const set = (k) => (e) => {
    setForm(prev => ({ ...prev, [k]: e.target.value }))
    setErrors(prev => ({ ...prev, [k]: '' }))
  }

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: 480 }}>
        <div className="auth-logo">
          <h1>🎯 ATS Recruit</h1>
          <p>Applicant Tracking System</p>
        </div>
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Fill in your details to register</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                className={`form-control ${errors.name ? 'error' : ''}`}
                placeholder="Pandi Selvi"
                value={form.name}
                onChange={set('name')}
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Phone *</label>
              <input
                className={`form-control ${errors.phoneNumber ? 'error' : ''}`}
                placeholder="9876543210"
                value={form.phoneNumber}
                onChange={set('phoneNumber')}
                maxLength={10}
              />
              {errors.phoneNumber && <p className="form-error">{errors.phoneNumber}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email *</label>
            <input
              className={`form-control ${errors.email ? 'error' : ''}`}
              type="text"
              placeholder="you@company.com"
              value={form.email}
              onChange={set('email')}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Password *</label>
            <div style={{ position: 'relative' }}>
              <input
                className={`form-control ${errors.password ? 'error' : ''}`}
                type={showPass ? 'text' : 'password'}
                placeholder="Pass@1234"
                value={form.password}
                onChange={set('password')}
                style={{ paddingRight: 60 }}
              />
              <button
                type="button"
                onClick={() => setShowPass(p => !p)}
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: 12, color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                {showPass ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <p className="form-error">{errors.password}</p>}
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Example: <strong>Pass@1234</strong> (uppercase + lowercase + number + special char)
            </p>
          </div>

          <div className="form-group">
            <label className="form-label">Role *</label>
            <select
              className={`form-control ${errors.role ? 'error' : ''}`}
              value={form.role}
              onChange={set('role')}
            >
              {Object.keys(ROLES).map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {errors.role && <p className="form-error">{errors.role}</p>}
          </div>

          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading}
            style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '10px' }}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign In</Link>
        </p>
      </div>
    </div>
  )
}
