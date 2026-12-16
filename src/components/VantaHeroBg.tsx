"use client";

import React, { useEffect, useRef } from "react";

export default function VantaHeroBg() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let vantaEffect: { destroy: () => void } | null = null;
    let active = true;

    async function initVanta() {
      if (!containerRef.current) return;
      try {
        const THREE = await import("three");
        const NET = (await import("vanta/dist/vanta.net.min")).default;
        if (!active || !containerRef.current) return;

        vantaEffect = NET({
          el: containerRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x6366f1,
          backgroundColor: 0x05070b,
          points: 11.0,
          maxDistance: 22.0,
          spacing: 17.0,
          showDots: true,
        });
      } catch {
        // Fallback radial gradient remains active
      }
    }

    initVanta();
    return () => {
      active = false;
      if (vantaEffect) {
        try {
          vantaEffect.destroy();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 -z-10 opacity-85 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.24),_#05070B_65%)]"
    />
  );
}
