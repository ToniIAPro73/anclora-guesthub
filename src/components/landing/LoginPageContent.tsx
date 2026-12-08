"use client";

import { LandingLocaleProvider } from "@/lib/i18n/landing";
import { CookieConsent } from "./CookieConsent";
import { LandingAnalytics } from "./LandingAnalytics";
import { LoginView } from "./LoginView";

export function LoginPageContent({ identityEnabled = false, identityError }: { identityEnabled?: boolean; identityError?: string }) {
  return (
    <LandingLocaleProvider>
      <div className="landing-root">
        <LandingAnalytics />
        <LoginView identityEnabled={identityEnabled} identityError={identityError} />
        <CookieConsent />
      </div>
    </LandingLocaleProvider>
  );
}
