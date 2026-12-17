import React, { useState } from 'react'
import { ArrowRight, UserRound } from 'lucide-react'
import Credentials from '../components/Credentials'
import { login } from '../services/api'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const { signIn } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setError('')
    try {
      const { data } = await login(fields)
      signIn(data.token)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not connect. Check the API and retry.')
    } finally {
      setBusy(false)
    }
  }

  return <form className="panel" onSubmit={submit}>
    <UserRound size={30} />
    <h1>Welcome back</h1>
    <Credentials />
    {error && <p role="alert">{error}</p>}
    <button className="pill" disabled={busy}>
      {busy ? 'Checking...' : 'Sign in'}
      <ArrowRight size={18} />
    </button>

  </form>
}
