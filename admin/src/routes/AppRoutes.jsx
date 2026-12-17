import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import ProtectedRoute from './ProtectedRoute'

export default function AppRoutes() {
  return <Routes>
    <Route element={<AdminLayout />}>
      <Route path="/login" element={<Login />} />
      <Route index element={
        <ProtectedRoute>{user => <Dashboard user={user} />}</ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
}
