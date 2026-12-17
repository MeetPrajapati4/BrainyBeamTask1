import React from 'react'

export default function Credentials() {
  return <>
    <label>Email<input type="email" name="email" autoComplete="username" required /></label>
    <label>Password<input type="password" name="password" autoComplete="current-password" required minLength={10} maxLength={72} /></label>

  </>
}
