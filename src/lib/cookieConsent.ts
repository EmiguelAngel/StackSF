export type CookieConsent = "essential" | "all";

export const COOKIE_CONSENT_NAME = "stacksf_cookie_consent";
export const COOKIE_CONSENT_MAX_AGE = 60 * 60 * 24 * 180; // 180 días
export const COOKIE_CONSENT_CHANGE_EVENT = "stacksf:cookie-consent-change";
export const COOKIE_CONSENT_OPEN_EVENT = "stacksf:cookie-consent-open";

function isCookieConsent(value: string): value is CookieConsent {
  return value === "essential" || value === "all";
}

export function parseCookieConsent(cookieHeader: string): CookieConsent | null {
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const separatorIndex = part.indexOf("=");
    if (separatorIndex === -1) continue;

    const name = part.slice(0, separatorIndex).trim();
    if (name !== COOKIE_CONSENT_NAME) continue;

    const rawValue = part.slice(separatorIndex + 1).trim();
    try {
      const decoded = decodeURIComponent(rawValue);
      return isCookieConsent(decoded) ? decoded : null;
    } catch {
      return null;
    }
  }

  return null;
}

export function serializeCookieConsent(
  value: CookieConsent,
  isSecure: boolean,
): string {
  const parts = [
    `${COOKIE_CONSENT_NAME}=${value}`,
    "Path=/",
    `Max-Age=${COOKIE_CONSENT_MAX_AGE}`,
    "SameSite=Lax",
  ];
  if (isSecure) {
    parts.push("Secure");
  }
  return parts.join("; ");
}

export function readCookieConsent(): CookieConsent | null {
  if (typeof document === "undefined") return null;
  return parseCookieConsent(document.cookie);
}

export function saveCookieConsent(value: CookieConsent): void {
  if (typeof document === "undefined") return;
  document.cookie = serializeCookieConsent(
    value,
    window.location.protocol === "https:",
  );
  window.dispatchEvent(
    new CustomEvent<CookieConsent>(COOKIE_CONSENT_CHANGE_EVENT, {
      detail: value,
    }),
  );
}

export function openCookiePreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(COOKIE_CONSENT_OPEN_EVENT));
}
