"use client";

import { Globe2, Laptop2, Moon, Sun } from "lucide-react";
import { themeModes } from "@/lib/preferences";
import { usePreferences } from "@/components/AppPreferencesProvider";
import { LANDING_LOCALES, LANDING_LOCALE_META, useLandingI18n } from "@/lib/i18n/landing";

const themeIcons = { dark: Moon, light: Sun, system: Laptop2 } as const;
const themeNames = {
  es: { dark: "oscuro", light: "claro", system: "sistema" },
  en: { dark: "dark", light: "light", system: "system" },
  de: { dark: "dunkel", light: "hell", system: "System" },
} as const;

export function LoginPreferences() {
  const { theme, setTheme } = usePreferences();
  const { locale, setLocale } = useLandingI18n();
  const themeIndex = themeModes.indexOf(theme);
  const nextTheme = themeModes[(themeIndex + 1) % themeModes.length] ?? themeModes[0]!;
  const ThemeIcon = themeIcons[theme];
  const localeIndex = LANDING_LOCALES.indexOf(locale);
  const nextLocale = LANDING_LOCALES[(localeIndex + 1) % LANDING_LOCALES.length] ?? LANDING_LOCALES[0]!;
  const languageLabel = locale === "en" ? "Language" : locale === "de" ? "Sprache" : "Idioma";
  const themeLabel = locale === "en" ? "Theme" : locale === "de" ? "Design" : "Tema";

  return (
    <div className="fixed right-4 top-4 z-50 flex items-center gap-2">
      <button
        type="button"
        className="l-btn l-btn-ghost h-10 w-10 justify-center p-0"
        onClick={() => setTheme(nextTheme)}
        aria-label={`${themeLabel}: ${themeNames[locale][theme]} → ${themeNames[locale][nextTheme]}`}
        title={`${themeLabel}: ${themeNames[locale][theme]} → ${themeNames[locale][nextTheme]}`}
      >
        <ThemeIcon className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        className="l-btn l-btn-ghost h-10 w-10 justify-center p-0"
        onClick={() => setLocale(nextLocale)}
        aria-label={`${languageLabel}: ${LANDING_LOCALE_META[locale].nativeName} → ${LANDING_LOCALE_META[nextLocale].nativeName}`}
        title={`${languageLabel}: ${LANDING_LOCALE_META[locale].nativeName} → ${LANDING_LOCALE_META[nextLocale].nativeName}`}
      >
        <Globe2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
