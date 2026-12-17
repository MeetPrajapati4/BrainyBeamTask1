import React, { useState } from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Credentials from '../components/Credentials'
import { login, verifyCode } from '../services/api'
import { useAuth } from '../hooks/useAuth'

export default function Login() {
  const { signIn } = useAuth()
  const [challenge, setChallenge] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setError('')
    try {
      const { data } = challenge ? await verifyCode({ challenge, ...fields }) : await login(fields)
      if (data.challenge) return setChallenge(data.challenge)
      signIn(data.token)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not connect. Check the API and retry.')
    } finally {
      setBusy(false)
    }
  }

  return <form className="panel" onSubmit={submit}>
    <ShieldCheck size={32} />
    <h1>{challenge ? 'Verify your code' : 'Admin sign in'}</h1>
    {challenge && <p>Enter the six-digit code from your authenticator app within three minutes.</p>}
    {challenge ? <label>Authenticator code
      <input name="code" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" required />
    </label> : <Credentials />}
    {error && <p role="alert">{error}</p>}
    <button className="pill" disabled={busy}>
      {busy ? 'Checking...' : challenge ? 'Verify' : 'Continue'}
      <ArrowRight size={18} />
    </button>
    {challenge && <button type="button" disabled={busy} onClick={() => { setChallenge(''); setError('') }}>Start over</button>}
  </form>
}
