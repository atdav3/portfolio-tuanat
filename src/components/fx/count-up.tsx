"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

interface CountUpProps {
  value: number;
  suffix?: string;
  className?: string;
}

/**
 * Renders the REAL final value in the server HTML (so crawlers and
 * no-JS readers see e.g. "4+", never "0"), then, once hydrated and
 * scrolled into view, replays a count-up by mutating textContent.
 */
export function CountUp({ value, suffix = "", className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = String(Math.round(v)) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref} className={className}>
      {String(value) + suffix}
    </span>
  );
}
