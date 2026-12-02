"use client";

import { type PointerEvent, type ReactNode, useEffect, useRef } from "react";

interface SpotlightCardProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function SpotlightCard({
  children,
  className = "",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--lx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--ly", `${event.clientY - rect.top}px`);
    node.style.setProperty("--spot-opacity", "1");
  };

  const handlePointerLeave = () => {
    ref.current?.style.setProperty("--spot-opacity", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}

interface TiltPanelProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function TiltPanel({ children, className = "" }: TiltPanelProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    rafId: 0,
  });

  useEffect(() => {
    const state = stateRef.current;
    return () => {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
      }
    };
  }, []);

  const scheduleTick = () => {
    const state = stateRef.current;
    if (state.rafId) return;

    const tick = () => {
      const inner = innerRef.current;
      if (!inner) {
        state.rafId = 0;
        return;
      }

      state.currentX += (state.targetX - state.currentX) * 0.1;
      state.currentY += (state.targetY - state.currentY) * 0.1;

      const rotateY = state.currentX * 3.8;
      const rotateX = state.currentY * -3.2;

      inner.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      inner.style.setProperty("--gx", state.currentX.toFixed(3));

      const settled =
        Math.abs(state.targetX - state.currentX) < 0.004 &&
        Math.abs(state.targetY - state.currentY) < 0.004;

      if (settled) {
        if (state.targetX === 0 && state.targetY === 0) {
          inner.style.transform = "";
        }
        state.rafId = 0;
      } else {
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    state.rafId = window.requestAnimationFrame(tick);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const rect = outer.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    stateRef.current.targetX = Math.max(-1, Math.min(1, nx));
    stateRef.current.targetY = Math.max(-1, Math.min(1, ny));

    inner.style.setProperty("--lx", `${event.clientX - rect.left}px`);
    inner.style.setProperty("--ly", `${event.clientY - rect.top}px`);
    inner.style.setProperty("--spot-opacity", "1");
    inner.style.setProperty("--sheen-opacity", "1");
    scheduleTick();
  };

  const handlePointerLeave = () => {
    stateRef.current.targetX = 0;
    stateRef.current.targetY = 0;
    const inner = innerRef.current;
    if (inner) {
      inner.style.setProperty("--spot-opacity", "0");
      inner.style.setProperty("--sheen-opacity", "0");
    }
    scheduleTick();
  };

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1200px" }}
      className={className}
    >
      <div
        ref={innerRef}
        className="spotlight-card tilt-sheen will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
