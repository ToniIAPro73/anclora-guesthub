import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";
import { getAncloraIdentityConfig, isAncloraIdentityEnabled } from "@/lib/anclora-identity/env";
import { buildIdentityLogoutUrl } from "@/lib/anclora-identity/logoutUrl";
import { clearAncloraIdentityGuestHubSession, getAncloraIdentityGuestHubSession } from "@/lib/anclora-identity/session";

export async function POST() {
  let identityLogoutUrl: string | null = null;
  if (isAncloraIdentityEnabled()) {
    // Only people who signed in through Identity have a central session to end.
    if (await getAncloraIdentityGuestHubSession()) identityLogoutUrl = buildIdentityLogoutUrl(getAncloraIdentityConfig());
    await clearAncloraIdentityGuestHubSession();
  }
  return clearSessionCookie(NextResponse.json({ ok: true, identityLogoutUrl }));
}
