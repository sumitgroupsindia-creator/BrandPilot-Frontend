// Auth context - persists user in localStorage, exposes login/logout, default business

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../services/api'

const STORAGE_KEY = 'brandpilot-user'
const BUSINESS_KEY = 'brandpilot-active-business'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const [activeBusiness, setActiveBusinessState] = useState(() => {
    try {
      const raw = localStorage.getItem(BUSINESS_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  useEffect(() => {
    if (activeBusiness) localStorage.setItem(BUSINESS_KEY, JSON.stringify(activeBusiness))
    else localStorage.removeItem(BUSINESS_KEY)
  }, [activeBusiness])

  async function login(email, password) {
    const response = await api.auth.login(email, password)
    const payload = response?.data || response?.user || response
    setUser(payload)
    return response
  }

  async function register(userData) {
    const response = await api.auth.register(userData)
    const payload = response?.data || response?.user || response
    if (payload?.id || payload?.email) setUser(payload)
    return response
  }

  function logout() {
    setUser(null)
    setActiveBusinessState(null)
  }

  function setActiveBusiness(business) {
    setActiveBusinessState(business)
  }

  const value = useMemo(
    () => ({ user, activeBusiness, login, register, logout, setUser, setActiveBusiness }),
    [user, activeBusiness],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
