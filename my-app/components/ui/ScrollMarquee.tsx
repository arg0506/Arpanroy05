"use client";

import { useEffect, useRef } from "react";

const ITEMS = [
  "FULL-STACK ENGINEER",
  "AI AGENTS",
  "WEB3 INFRASTRUCTURE",
  "BITTENSOR 11",
  "SOLANA",
  "BASE MAINNET",
  "STELLAR & SOROBAN",
  "NEAR PROTOCOL",
  "NEXT.JS & TYPESCRIPT",
];

/**
 * Infinite kinetic ticker that accelerates and tilts subtly with real scroll velocity.
 */
export function ScrollMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let offset = 0;
    let direction = -1;
    let lastScroll = window.scrollY;
    let boost = 0;
    let skew = 0;

    const tick = () => {
      const currentScroll = window.scrollY;
      const delta = currentScroll - lastScroll;
      lastScroll = currentScroll;

      if (Math.abs(delta) > 0.5) {
        direction = delta > 0 ? -1 : 1;
        boost = Math.min(7, boost + Math.abs(delta) * 0.12);
        skew = Math.max(-3, Math.min(3, -delta * 0.055));
      }

      boost *= 0.9;
      skew *= 0.85;

      const speed = 0.5 + boost;
      offset += direction * speed;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (offset <= -halfWidth) offset += halfWidth;
        if (offset >= 0) offset -= halfWidth;
      }

      track.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden py-4 my-1 select-none"
    >
      <div className="bg-[#16100D] text-[#F7F6EE] py-3.5 -mx-2 -rotate-[0.6deg] shadow-[0_10px_28px_rgba(22,16,13,0.14)] overflow-hidden border-y border-[#C8DC38]/30">
        <div
          ref={trackRef}
          className="flex items-center gap-8 whitespace-nowrap will-change-transform w-max"
        >
          {repeated.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="inline-flex items-center gap-8 font-display-chunky text-[15px] sm:text-[18px] tracking-wide"
            >
              <span>{label}</span>
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{
                  backgroundColor: i % 2 === 0 ? "#C8DC38" : "#A480F2",
                }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
