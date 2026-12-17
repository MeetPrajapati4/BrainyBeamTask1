import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import Home from '../pages/Home'
import { pages } from './pages'
import Account from '../pages/Account'
import Login from '../pages/Login'
import ProtectedRoute from './ProtectedRoute'

export default function AppRoutes() {
  return <Routes>
    <Route element={<PublicLayout />}>
      <Route index element={<Home />} />
      {pages.map(([path, title, Icon]) => <Route key={path} path={path} element={
        <section className="panel"><Icon /><h1>{title}</h1><Link to="/">Back home</Link></section>
      } />)}
      <Route path="/login" element={<Login />} />
      <Route path="/account" element={
        <ProtectedRoute>{user => <Account user={user} />}</ProtectedRoute>
      } />
      <Route path="*" element={<section className="panel">
        <h1>Page not found</h1><Link to="/">Back home</Link>
      </section>} />
    </Route>
  </Routes>
}
