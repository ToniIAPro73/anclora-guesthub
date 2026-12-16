export function isGuestHubQaApplicant(email: string, env: Record<string, string | undefined> = process.env): boolean {
  const configuredEmail = env.GUESTHUB_QA_APPLICANT_EMAIL?.trim().toLowerCase()
  return env.GUESTHUB_ACCESS_REQUEST_SCOPE === 'qa'
    && Boolean(configuredEmail)
    && email.trim().toLowerCase() === configuredEmail
}
