import React from 'react'
import { Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return <>
    <header><div className="wrap flex items-center">
      <div className="brand">Umami<span>Go</span></div><small>Admin</small>
    </div></header>
    <main className="wrap"><Outlet /></main>
  </>
}
