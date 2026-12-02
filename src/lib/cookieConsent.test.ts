import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  COOKIE_CONSENT_MAX_AGE,
  COOKIE_CONSENT_NAME,
  parseCookieConsent,
  serializeCookieConsent,
} from "./cookieConsent.ts";

describe("cookieConsent", () => {
  it("parses valid essential and all consent cookies", () => {
    assert.equal(parseCookieConsent(`${COOKIE_CONSENT_NAME}=essential`), "essential");
    assert.equal(parseCookieConsent(`${COOKIE_CONSENT_NAME}=all`), "all");
    assert.equal(
      parseCookieConsent(`theme=light; ${COOKIE_CONSENT_NAME}=all; lang=es`),
      "all",
    );
  });

  it("ignores missing, tampered, prefixed, or malformed cookie values", () => {
    assert.equal(parseCookieConsent(""), null);
    assert.equal(parseCookieConsent("other=1; foo=bar"), null);
    assert.equal(parseCookieConsent(`prefix_${COOKIE_CONSENT_NAME}=all`), null);
    assert.equal(parseCookieConsent(`${COOKIE_CONSENT_NAME}=marketing`), null);
    assert.equal(parseCookieConsent(`${COOKIE_CONSENT_NAME}=%E0%A4%A`), null);
    assert.equal(parseCookieConsent("malformed-entry-without-equals"), null);
  });

  it("serializes cookie attributes with Secure only over HTTPS", () => {
    assert.equal(
      serializeCookieConsent("essential", true),
      `${COOKIE_CONSENT_NAME}=essential; Path=/; Max-Age=${COOKIE_CONSENT_MAX_AGE}; SameSite=Lax; Secure`,
    );
    assert.equal(
      serializeCookieConsent("all", false),
      `${COOKIE_CONSENT_NAME}=all; Path=/; Max-Age=${COOKIE_CONSENT_MAX_AGE}; SameSite=Lax`,
    );
  });
});
