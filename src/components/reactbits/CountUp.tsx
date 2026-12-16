"use client";

import React, { useEffect, useState } from "react";

interface CountUpProps {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export default function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1100,
  className = "",
}: CountUpProps) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let rafId = 0;

    function tick(ts: number) {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * to));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [to, duration]);

  return (
    <span className={className}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}
