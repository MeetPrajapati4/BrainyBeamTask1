import React, { useId } from 'react'

export default function Input({
  label,
  name,
  id,
  type = 'text',
  placeholder = '',
  helperText = '',
  error = '',
  className = '',
  ...props
}) {
  const fallbackId = useId()
  const inputId = id || name || fallbackId
  const errorId = `${inputId}-error`
  const helperId = `${inputId}-helper`

  const describedBy = [error ? errorId : null, helperText ? helperId : null]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-slate-800">
          {label}
        </label>
      )}

      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={`w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:bg-slate-100 ${
          error
            ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
            : 'border-slate-300 focus:border-sky-600 focus:ring-sky-200'
        }`}
        {...props}
      />

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}

      {helperText && (
        <p id={helperId} className="text-xs text-slate-500">
          {helperText}
        </p>
      )}
    </div>
  )
}
