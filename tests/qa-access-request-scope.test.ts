import { describe, expect, it } from 'vitest'
import { isGuestHubQaApplicant } from '../src/lib/qaAccessRequest'

describe('GuestHub isolated QA request routing', () => {
  const env = {
    GUESTHUB_ACCESS_REQUEST_SCOPE: 'qa',
    GUESTHUB_QA_APPLICANT_EMAIL: 'tonipmi.test@gmail.com',
  } as NodeJS.ProcessEnv

  it('routes only the configured QA applicant to the isolated intake', () => {
    expect(isGuestHubQaApplicant(' TONIPMI.TEST@gmail.com ', env)).toBe(true)
    expect(isGuestHubQaApplicant('other@example.com', env)).toBe(false)
  })

  it('keeps production routing when QA mode or its allowlist is missing', () => {
    expect(isGuestHubQaApplicant('tonipmi.test@gmail.com', { ...env, GUESTHUB_ACCESS_REQUEST_SCOPE: '' })).toBe(false)
    expect(isGuestHubQaApplicant('tonipmi.test@gmail.com', { ...env, GUESTHUB_QA_APPLICANT_EMAIL: '' })).toBe(false)
  })
})
