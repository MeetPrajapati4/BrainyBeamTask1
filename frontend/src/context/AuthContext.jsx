import React, { createContext, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession, saveSession } from '../utils/session'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const actions = useMemo(() => ({
    signIn(token) {
      if (!token) throw new Error('Missing access token')
      saveSession(token)
      navigate('/account', { replace: true })
    },
    logout() {
      clearSession()
      navigate('/login', { replace: true })
    }
  }), [navigate])
  return <AuthContext.Provider value={actions}>{children}</AuthContext.Provider>
}
