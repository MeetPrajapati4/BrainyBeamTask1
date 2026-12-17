import React from 'react'
import { Link } from 'react-router-dom'
import { pages } from '../routes/pages'

export default function Footer() {
  return <footer><div className="wrap bottom">
    <span>&copy; {new Date().getFullYear()} UmamiGo</span>
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {pages.map(([path, title]) => <Link key={path} to={path}>{title}</Link>)}
    </div>
  </div></footer>
}
