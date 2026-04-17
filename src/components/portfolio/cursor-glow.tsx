"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let frame = 0;

    const updatePosition = (event: PointerEvent) => {
      if (!glowRef.current) {
        return;
      }

      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (!glowRef.current) {
          return;
        }

        glowRef.current.style.transform = `translate3d(${event.clientX - 168}px, ${event.clientY - 168}px, 0)`;
      });
    };

    window.addEventListener("pointermove", updatePosition, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", updatePosition);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-84 w-84 rounded-full bg-[radial-gradient(circle,rgba(120,249,209,0.18)_0%,rgba(138,180,255,0.12)_28%,rgba(182,156,255,0.08)_45%,transparent_72%)] blur-3xl md:block"
    />
  );
}
