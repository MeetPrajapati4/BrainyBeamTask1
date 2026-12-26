import React from 'react'

export default function StickyCallButton({
  phone = '08 6102 4890',
  label = 'Call Now'
}) {
  const cleanPhone = String(phone).replace(/[^+\d]/g, '')

  return (
    <a
      href={`tel:${cleanPhone}`}
      aria-label={`${label} ${phone}`}
      className="fixed bottom-4 right-4 z-40 rounded-full bg-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      {label} • {phone}
    </a>
  )
}
