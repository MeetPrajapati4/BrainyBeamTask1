import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const DEFAULT_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' }
]

export default function Header({
  links = DEFAULT_LINKS,
  logoText = 'AirVault',
  logoSrc = ''
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-sky-50 text-sky-700' : 'text-slate-700 hover:bg-slate-100'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-slate-900">
          {logoSrc ? (
            <img src={logoSrc} alt={logoText} className="h-8 w-8 rounded-lg object-contain" />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-sm font-extrabold text-white">
              AV
            </span>
          )}
          <span className="text-lg tracking-tight">{logoText}</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map(link => {
            const target = link.href || link.to || '/'
            return (
              <NavLink key={target} to={target} end={target === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 md:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="space-y-1 border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          {links.map(link => {
            const target = link.href || link.to || '/'
            return (
              <NavLink
                key={target}
                to={target}
                end={target === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-sky-50 text-sky-700' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            )
          })}
        </nav>
      )}
    </header>
  )
}
