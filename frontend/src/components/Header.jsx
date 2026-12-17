import React, { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { pages } from '../routes/pages'
import { readToken } from '../utils/session'

export default function Header() {
  const [open, toggle] = useState(false)
  const { pathname } = useLocation()
  const signedIn = Boolean(readToken())
  return <header onKeyDown={e => { if (e.key === 'Escape') toggle(false) }}>
    <div className="wrap topbar">
      <Link className="brand" to="/" onClick={() => toggle(false)}>Umami<span>Go</span></Link>
      <nav className={open ? 'open' : ''} id="navigation" aria-label="Main">
        {[['/', 'Home'], ...pages].map(([path, title]) =>
          <NavLink end key={path} to={path} onClick={() => toggle(false)}>{title}</NavLink>)}
      </nav>
      <div className="flex items-center gap-4">
        {pathname !== '/login' && <Link className="login" to={signedIn ? '/account' : '/login'} onClick={() => toggle(false)}>
          {signedIn ? 'Account' : 'Log in'}
        </Link>}
        <button className="menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open}
          onClick={() => toggle(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>
}
