/**
 * RP-initiated logout (OIDC): after the product clears its own session the browser must also end the central
 * Anclora Identity session, otherwise the next visit silently signs the same person in again.
 * Same contract as Advisor AI and EnergyScan: `<issuer>/session/end?client_id=…&post_logout_redirect_uri=<origin>/`.
 */
export function buildIdentityLogoutUrl(config: { issuerUrl: string; clientId: string; redirectUri: string }): string {
  const url = new URL('/session/end', config.issuerUrl)
  url.searchParams.set('client_id', config.clientId)
  url.searchParams.set('post_logout_redirect_uri', new URL('/', config.redirectUri).toString())
  return url.toString()
}
