export function allowed(user, claims, role) {
  return Boolean(user && claims && claims.kind === 'access' &&
    String(user.id) === claims.sub && user.role === role && claims.role === role &&
    (role === 'customer' || (role === 'admin' && claims.mfa === true)))
}
