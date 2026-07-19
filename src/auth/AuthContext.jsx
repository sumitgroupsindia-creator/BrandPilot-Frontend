// Auth context - persists user in localStorage, exposes login/logout, default business

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../services/api'
import {
  AUTH_SESSION_EXPIRED_EVENT,
  clearAuthStorage,
  normalizeAuthUser,
  normalizeLoginSession,
  readStoredBusiness,
  readStoredUser,
  writeStoredBusiness,
  writeStoredUser,
} from './session'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => {
    try {
      return readStoredUser()
    } catch {
      return null
    }
  })

  const [activeBusiness, setActiveBusinessState] = useState(() => {
    try {
      return readStoredBusiness()
    } catch {
      return null
    }
  })

  useEffect(() => {
    writeStoredUser(user)
  }, [user])

  useEffect(() => {
    writeStoredBusiness(activeBusiness)
  }, [activeBusiness])

  useEffect(() => {
    function handleExpiredSession() {
      setUserState(null)
      setActiveBusinessState(null)
    }

    window.addEventListener(AUTH_SESSION_EXPIRED_EVENT, handleExpiredSession)
    return () => window.removeEventListener(AUTH_SESSION_EXPIRED_EVENT, handleExpiredSession)
  }, [])

  function setUser(nextUser) {
    setUserState((current) => normalizeAuthUser(typeof nextUser === 'function' ? nextUser(current) : nextUser, current))
  }

  async function login(email, password) {
    clearAuthStorage()
    setUserState(null)
    setActiveBusinessState(null)

    const response = await api.auth.login(email, password)
    const nextUser = normalizeLoginSession(response)
    writeStoredUser(nextUser)
    setUserState(nextUser)
    return response
  }

  async function register(userData) {
    const response = await api.auth.register(userData)
    const payload = normalizeAuthUser(response, null, { preservePrevious: false })
    if (payload?.id || payload?.email) {
      clearAuthStorage()
      writeStoredUser(payload)
      setUserState(payload)
      setActiveBusinessState(null)
    }
    return response
  }

  function logout() {
    clearAuthStorage()
    setUserState(null)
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

export function useOptionalAuth() {
  return useContext(AuthContext)
}
