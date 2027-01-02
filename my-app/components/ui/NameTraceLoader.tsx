"use client";

import { useEffect, useState } from "react";
import { LavenderBurst, TornPaperEdge } from "@/components/ui/CollageDecor";

type Phase = "tracing" | "holding" | "exiting" | "done";

export function NameTraceLoader() {
  const [phase, setPhase] = useState<Phase>("tracing");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const done = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(done);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setPhase("holding"), 1900);
    const t2 = window.setTimeout(() => setPhase("exiting"), 2300);
    const t3 = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = prevOverflow;
    }, 3180);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const skip = () => {
    document.body.style.overflow = "";
    setPhase("done");
  };

  if (phase === "done") return null;

  const isHolding = phase === "holding" || phase === "exiting";
  const isExiting = phase === "exiting";

  return (
    <div
      aria-label="Loading Arpan Roy portfolio"
      role="status"
      className="fixed inset-0 z-[100] flex flex-col will-change-transform"
      style={{
        transform: isExiting
          ? "translate3d(0, -112%, 0)"
          : "translate3d(0, 0, 0)",
        transition: "transform 0.86s cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      {/* Main Crumpled Paper Poster Sheet */}
      <div className="relative flex-1 w-full crumpled-paper flex flex-col items-center justify-between overflow-hidden px-5 sm:px-10 lg:px-12 pt-6 sm:pt-8 pb-12 sm:pb-16">
        {/* Photorealistic subtle crumpled paper texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.75] bg-cover bg-center mix-blend-multiply"
          style={{ backgroundImage: "url('/crumpled-paper.jpg')" }}
        />

        {/* Soft decorative lavender bursts matching Hero */}
        <LavenderBurst
          blur
          className="absolute top-[12%] left-[5%] sm:left-[8%] w-[86px] h-[86px] sm:w-[132px] sm:h-[132px] -rotate-12 opacity-85 z-[1]"
        />
        <LavenderBurst
          blur
          className="absolute -top-8 right-[10%] w-[76px] h-[76px] sm:w-[112px] sm:h-[112px] rotate-[18deg] opacity-75 z-[1]"
        />
        <LavenderBurst
          className="absolute bottom-[11%] -right-8 sm:right-[6%] w-[76px] h-[76px] sm:w-[104px] sm:h-[104px] rotate-12 opacity-90 z-[1]"
        />

        {/* Top Editorial Metadata */}
        <div className="relative z-10 w-full max-w-[1280px] flex items-center justify-between text-[11.5px] sm:text-[12.5px] font-medium text-[#3B322C]">
          <span>Full-Stack · AI · Web3</span>
          <span className="font-display-chunky text-[16px] sm:text-[18px] text-[#C8DC38] drop-shadow-[0_1px_0_rgba(22,16,13,0.16)] -rotate-3">
            &apos;26
          </span>
        </div>

        {/* Centerpiece: Live Left-to-Right Pen-Sweep Trace of "Arpan Roy" */}
        <div
          className="relative z-10 w-full max-w-[920px] flex flex-col items-center justify-center transition-all duration-500 ease-out"
          style={{
            transform: isExiting
              ? "translate3d(0, -26px, 0) scale(0.96)"
              : isHolding
                ? "translate3d(0, 0, 0) scale(1.015)"
                : "translate3d(0, 0, 0) scale(1)",
            opacity: isExiting ? 0.45 : 1,
          }}
        >
          <svg
            viewBox="0 0 820 260"
            className="w-full h-auto max-w-[780px] overflow-visible select-none"
            aria-hidden="true"
          >
            {/* Wiped left-to-right so letters actively draw like ink on paper */}
            <g className="trace-wipe-group">
              {/* Offset acid-lime zine shadow trace */}
              <text
                x="410"
                y="162"
                textAnchor="middle"
                fill="none"
                stroke="#C8DC38"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(5, 5)"
                className="trace-name-text"
                style={
                  {
                    fontFamily: "var(--font-script), cursive",
                    fontSize: "162px",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    "--dash-len": "620",
                    animationDelay: "100ms",
                  } as React.CSSProperties
                }
              >
                Arpan Roy
              </text>

              {/* Primary espresso ink contour trace -> solid fill wash */}
              <text
                x="410"
                y="162"
                textAnchor="middle"
                fill="#16100D"
                stroke="#16100D"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="trace-name-text"
                style={
                  {
                    fontFamily: "var(--font-script), cursive",
                    fontSize: "162px",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    "--dash-len": "620",
                  } as React.CSSProperties
                }
              >
                Arpan Roy
              </text>
            </g>

            {/* Hand-drawn acid-lime underline swoosh */}
            <path
              d="M175 208 C295 222, 495 194, 656 207"
              fill="none"
              stroke="#C8DC38"
              strokeWidth="12"
              strokeLinecap="round"
              className="trace-swoosh-path"
            />
            {/* Thin espresso ink accent line hugging swoosh */}
            <path
              d="M192 213 C312 226, 498 199, 642 210"
              fill="none"
              stroke="#16100D"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="trace-swoosh-path"
              style={{ animationDelay: "1.14s" }}
            />

            {/* Signature lavender dot pop cleanly after traced name */}
            <circle
              cx="704"
              cy="158"
              r="11"
              fill="#A480F2"
              className="trace-pop-dot"
            />
          </svg>

          <p className="mt-2 font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.26em] text-[#3B322C]/80 font-semibold">
            Portfolio · 2026
          </p>
        </div>

        {/* Bottom Progress Track + Skip Control */}
        <div className="relative z-10 w-full max-w-[1280px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-[260px]">
            <div className="h-[4px] flex-1 rounded-full bg-[#16100D]/12 overflow-hidden">
              <div className="h-full w-full rounded-full bg-[#16100D] trace-progress-bar" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#655A52]">
              Loading
            </span>
          </div>

          <button
            type="button"
            onClick={skip}
            className="rounded-full bg-[#16100D] text-[#C8DC38] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] font-bold hover:bg-[#A480F2] hover:text-[#FFFDF7] transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </div>

        {/* Torn acid-lime bottom trim flush inside viewport */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5]">
          <TornPaperEdge
            fill="#C8DC38"
            rimColor="#FAF9F3"
            side="bottom"
            variant="a"
            className="h-[22px] sm:h-[28px] -mb-px"
          />
          <div className="lime-cardstock h-2.5 sm:h-3" />
        </div>
      </div>

      {/* Hanging torn lip revealed smoothly as the curtain peels upward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-full inset-x-0 -mt-px drop-shadow-[0_16px_26px_rgba(22,16,13,0.18)]"
      >
        <TornPaperEdge
          fill="#C8DC38"
          rimColor="transparent"
          side="top"
          variant="b"
          className="h-[34px] sm:h-[46px]"
        />
      </div>
    </div>
  );
}
