import React from 'react'
import { useAuth } from '../hooks/useAuth'

export default function Dashboard({ user }) {
  const { logout } = useAuth()
  return <section className="panel">
    <h1>Admin dashboard</h1>
    <p>{user.email}</p>
    <button className="pill" onClick={logout}>Sign out</button>
  </section>
}
