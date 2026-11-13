import React, { createContext, useContext, useState, useEffect } from 'react'
import { storage } from '../utils/storage.js'
import { authService } from '../services/authService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getUser())
  const [loading, setLoading] = useState(false) 
  const login = async (credentials) => {
    setLoading(true)
    try {
      const res = await authService.login(credentials)
      const { token, role, email, userId } = res.data
      const userData = { id: userId, email, role, name: email.split('@')[0] }
      storage.setToken(token)
      storage.setUser(userData)
      setUser(userData)
      return userData
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    storage.clear()
    setUser(null)
  }

  const hasRole = (...roles) => roles.includes(user?.role)

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, hasRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
