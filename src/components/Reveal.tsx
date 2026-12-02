"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delayMs?: number;
}

export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const revealNow = () => setRevealed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          revealNow();
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -7% 0px",
      },
    );

    // Garantiza que navegar con Tab nunca deje el foco en un bloque oculto
    node.addEventListener("focusin", revealNow, { once: true });
    observer.observe(node);

    return () => {
      observer.disconnect();
      node.removeEventListener("focusin", revealNow);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? "true" : "false"}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-base ${className}`}
    >
      {children}
    </div>
  );
}
