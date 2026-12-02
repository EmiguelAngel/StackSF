"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { cookieContent } from "@/data/content";
import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_OPEN_EVENT,
  type CookieConsent,
  openCookiePreferences,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/cookieConsent";

type ConsentSnapshot = CookieConsent | null | "loading";

function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, onStoreChange);
  return () =>
    window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, onStoreChange);
}

function getClientSnapshot(): ConsentSnapshot {
  return readCookieConsent();
}

function getServerSnapshot(): ConsentSnapshot {
  return "loading";
}

export function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribeToConsent,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [reopened, setReopened] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      setReopened(true);
      window.requestAnimationFrame(() => bannerRef.current?.focus());
    };
    window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, handleOpen);
    return () =>
      window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, handleOpen);
  }, []);

  const savedConsent =
    consent === "all" || consent === "essential" ? consent : null;
  const canDismiss = reopened && savedConsent !== null;

  useEffect(() => {
    if (!canDismiss) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setReopened(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canDismiss]);

  const isVisible = consent === null || reopened;
  if (!isVisible) return null;

  const choose = (value: CookieConsent) => {
    saveCookieConsent(value);
    setReopened(false);
  };

  return (
    <aside
      ref={bannerRef}
      tabIndex={-1}
      role="region"
      aria-labelledby="cookie-banner-title"
      style={{ animationDuration: "260ms" }}
      className="animate-hero-enter fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-4xl border border-line-strong bg-surface/95 shadow-[0_8px_30px_rgba(17,19,24,0.12)] backdrop-blur-md focus:outline-none sm:inset-x-6 sm:bottom-6"
    >
      <div aria-hidden="true" className="grid h-0.5 w-full grid-cols-3">
        <span className="bg-acid" />
        <span className="bg-copper" />
        <span className="bg-teal" />
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-line bg-surface-elevated/60 px-5 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] text-copper-text uppercase">
            {cookieContent.eyebrow}
          </p>
          {savedConsent && (
            <p className="font-mono text-[0.6875rem] font-medium text-teal-text">
              · {cookieContent.statusLabel[savedConsent]}
            </p>
          )}
        </div>
        {canDismiss && (
          <button
            type="button"
            aria-label={cookieContent.closeLabel}
            onClick={() => setReopened(false)}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-line bg-surface text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="min-w-0 flex-1">
          <h2
            id="cookie-banner-title"
            className="font-display text-base font-semibold tracking-tight text-ink"
          >
            {cookieContent.title}
          </h2>

          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {cookieContent.description}{" "}
            <Link
              href="/cookies"
              onClick={() => setReopened(false)}
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-copper-text hover:decoration-copper-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {cookieContent.policyLabel}
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-sm border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-[border-color,background-color,transform] duration-150 ease-out hover:border-ink hover:bg-surface-elevated active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {cookieContent.essentialLabel}
          </button>

          <button
            type="button"
            onClick={() => choose("all")}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-sm bg-copper px-5 text-sm font-semibold text-ink shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] transition-[background-color,transform] duration-150 ease-out hover:bg-copper-hover active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {cookieContent.acceptLabel}
          </button>
        </div>
      </div>
    </aside>
  );
}

export function CookieSettingsButton({
  className,
  children,
}: {
  readonly className?: string;
  readonly children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={className}
    >
      {children ?? cookieContent.settingsLabel}
    </button>
  );
}
