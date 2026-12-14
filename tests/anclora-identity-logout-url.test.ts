import { describe, expect, it } from 'vitest'
import { buildIdentityLogoutUrl } from '@/lib/anclora-identity/logoutUrl'

describe('buildIdentityLogoutUrl', () => {
  it('targets the central end-session endpoint and returns to the product origin', () => {
    const url = new URL(
      buildIdentityLogoutUrl({
        issuerUrl: 'https://anclora-identity.anclora.com',
        clientId: 'client-x',
        redirectUri: 'https://app.anclora.com/api/auth/anclora-identity/callback',
      }),
    )
    expect(url.origin + url.pathname).toBe('https://anclora-identity.anclora.com/session/end')
    expect(url.searchParams.get('client_id')).toBe('client-x')
    expect(url.searchParams.get('post_logout_redirect_uri')).toBe('https://app.anclora.com/')
  })
})
