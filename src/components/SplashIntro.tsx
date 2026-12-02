"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/content";

type SplashPhase = "active" | "exiting" | "done";

const HOLD_MS = 1750;
const EXIT_MS = 420;

export function SplashIntro() {
  const [phase, setPhase] = useState<SplashPhase>("active");
  const exitingRef = useRef(false);
  const doneTimerRef = useRef<number>(0);

  const dismiss = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setPhase("exiting");
    doneTimerRef.current = window.setTimeout(() => {
      setPhase("done");
    }, EXIT_MS);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hasHashTarget = window.location.hash.length > 1;

    if (prefersReducedMotion || hasHashTarget) {
      const frame = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(frame);
    }

    const holdTimer = window.setTimeout(dismiss, HOLD_MS);

    window.addEventListener("pointerdown", dismiss, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", dismiss, { once: true });
    window.addEventListener("wheel", dismiss, { once: true, passive: true });
    window.addEventListener("touchmove", dismiss, {
      once: true,
      passive: true,
    });

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimerRef.current);
      window.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
    };
  }, [dismiss]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      onClick={dismiss}
      className={`bg-engineering-grid fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-canvas px-6 ${
        phase === "exiting"
          ? "animate-splash-exit pointer-events-none"
          : "animate-splash-auto-exit"
      }`}
    >
      {/* Velo ambiental sutil acorde a los 3 colores del cubo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_35%_35%,rgba(57,255,20,0.09),transparent_62%),radial-gradient(500px_circle_at_65%_50%,rgba(255,107,0,0.10),transparent_62%),radial-gradient(540px_circle_at_50%_72%,rgba(0,245,255,0.11),transparent_65%)]" />

      {/* Cristal esmerilado GPU-friendly que se desvanece mientras el cubo enfoca */}
      <div className="animate-splash-glass pointer-events-none absolute inset-0 bg-canvas/45" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="animate-splash-cube">
            <Image
              src={siteConfig.mark.src}
              alt=""
              width={siteConfig.mark.width}
              height={siteConfig.mark.height}
              priority
              className="h-16 w-auto object-contain sm:h-20"
            />
          </div>

          <div className="animate-splash-wordmark overflow-hidden">
            <p className="font-display text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Stack<span className="text-copper">SF</span>
            </p>
          </div>
        </div>

        <div className="animate-splash-bar mt-6 grid h-0.5 w-52 grid-cols-3 sm:w-64">
          <span className="bg-acid" />
          <span className="bg-copper" />
          <span className="bg-teal" />
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-8 font-mono text-[0.6875rem] tracking-[0.14em] text-ink-subtle uppercase">
        Ingeniería de software · Clic para saltar
      </p>
    </div>
  );
}
