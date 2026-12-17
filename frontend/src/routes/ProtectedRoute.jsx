import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { loadProfile } from '../services/api'
import { readToken, remainingTime, clearSession } from '../utils/session'

export default function ProtectedRoute({ children }) {
  const [state, set] = useState({})
  useEffect(() => {
    const controller = new AbortController()
    function deny() {
      controller.abort()
      clearSession()
      set({ denied: true })
    }
    if (!readToken()) { deny(); return }
    function recheck() {
      if (!readToken()) deny()
    }
    window.addEventListener('pageshow', recheck)
    window.addEventListener('focus', recheck)
    const timer = setTimeout(deny, remainingTime())
    loadProfile(controller.signal).then(({ data }) => {
      if (controller.signal.aborted) return
      if (!readToken() || data.role !== 'customer') return deny()
      set({ user: data })
    }).catch(err => {
      if (controller.signal.aborted) return
      if ([401, 403].includes(err.response?.status)) deny()
      else set({ offline: true })
    })
    return () => {
      window.removeEventListener('pageshow', recheck)
      window.removeEventListener('focus', recheck)
      controller.abort()
      clearTimeout(timer)
    }
  }, [])
  if (state.denied) return <Navigate replace to="/login" />
  if (state.offline) return <p className="p-12">Unable to check access. Refresh to retry.</p>
  if (!state.user) return <p className="p-12">Checking access...</p>
  return children(state.user)
}
