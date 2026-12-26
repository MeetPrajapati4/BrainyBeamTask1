import React from 'react'
import { useLocation } from 'react-router-dom'

export default function AdminLayout() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-800 text-white p-4">
        <a href="/admin" className="text-white mr-4">Dashboard</a>
        <a href="/admin/login" className="text-white mr-4">Login</a>
      </nav>
      <div className="p-8">
        {location.pathname === '/admin/login' ? (
          <Login />
        ) : (
          <div>
            <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
            {location.pathname !== '/admin/login' && <p>Welcome to the admin panel</p>}
          </div>
        )}
      </div>
    </div>
  )
}