import React from 'react'
import { Link } from 'react-router-dom'

const DEFAULT_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' }
]

export default function Footer({
  businessName = 'AirVault Pty Ltd',
  abn = '00 000 000 000',
  address = 'Guildford, WA 6055',
  links = DEFAULT_LINKS
}) {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">{businessName}</h3>
          <p className="mt-2 text-sm text-slate-400">
            Serving Guildford and surrounding areas.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map(link => {
              const target = link.href || link.to || '/'
              return (
                <li key={target}>
                  <Link to={target} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
            Guildford ABN Details
          </h4>
          <p className="mt-3 text-sm text-slate-300">{businessName}</p>
          <p className="text-sm text-slate-400">ABN: {abn}</p>
          <p className="text-sm text-slate-400">{address}</p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {businessName} • Guildford • ABN {abn}
      </div>
    </footer>
  )
}
