"use client";

import { useEffect, useState } from "react";
import { LavenderBurst } from "@/components/ui/CollageDecor";

type Phase = "closed" | "opening" | "zooming" | "fading" | "done";

export function LaptopLoader() {
  const [phase, setPhase] = useState<Phase>("closed");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const done = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(done);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setPhase("opening"), 160);
    const t2 = window.setTimeout(() => setPhase("zooming"), 1420);
    const t3 = window.setTimeout(() => setPhase("fading"), 2180);
    const t4 = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = prevOverflow;
    }, 2800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const skip = () => {
    document.body.style.overflow = "";
    setPhase("done");
  };

  if (phase === "done") return null;

  const isLidOpen = phase === "opening" || phase === "zooming" || phase === "fading";
  const isZooming = phase === "zooming" || phase === "fading";
  const isFading = phase === "fading";

  return (
    <div
      aria-label="Loading Arpan Roy portfolio"
      role="status"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#18120F] transition-opacity duration-[620ms] ease-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 44%, #2B241E 0%, #17120F 54%, #0E0B09 100%)",
      }}
    >
      {/* Subtle paper-cut grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(247,246,238,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,246,238,0.18) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Ambient acid-lime & lavender glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[min(92vw,720px)] h-[min(92vw,720px)] rounded-full blur-3xl transition-all duration-[1100ms] ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(200,220,56,0.42) 0%, rgba(164,128,242,0.28) 46%, transparent 72%)",
          opacity: isLidOpen ? 1 : 0.18,
          transform: isLidOpen ? "scale(1.12)" : "scale(0.68)",
        }}
      />

      {/* Responsive 3D Camera Rig */}
      <div
        className="relative flex flex-col items-center justify-center will-change-transform"
        style={{
          perspective: "1500px",
          transformOrigin: "50% 42%",
          transition: isZooming
            ? "transform 0.88s cubic-bezier(0.65, 0, 0.2, 1)"
            : "transform 0.6s ease-out",
          transform: isZooming
            ? "translate3d(0, 6%, 0) scale(5.6)"
            : "translate3d(0, 0, 0) scale(1)",
        }}
      >
        <div
          className="relative flex flex-col items-center"
          style={{
            transformStyle: "preserve-3d",
            transform: isZooming ? "rotateX(0deg)" : "rotateX(10deg)",
            transition: "transform 0.88s cubic-bezier(0.65, 0, 0.2, 1)",
          }}
        >
          {/* Laptop Lid */}
          <div
            className="relative w-[74vw] max-w-[460px] aspect-[16/10] will-change-transform"
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
              transition: "transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)",
              transform: isLidOpen ? "rotateX(0deg)" : "rotateX(-86deg)",
            }}
          >
            {/* Inner Bezel & Crumpled Paper Screen */}
            <div
              className="absolute inset-0 rounded-t-[14px] sm:rounded-t-[20px] bg-[#14100E] p-[7px] sm:p-[11px] border border-white/15 shadow-[0_20px_56px_rgba(0,0,0,0.58)] flex flex-col"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="flex justify-center mb-[4px] sm:mb-[5px] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3A322C] ring-1 ring-white/10" />
              </div>

              <div className="relative flex-1 rounded-[6px] sm:rounded-[9px] crumpled-paper overflow-hidden flex flex-col items-center justify-center p-3 sm:p-5 text-center">
                {/* Lime bottom accent strip inside laptop screen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] lime-cardstock"
                />

                <LavenderBurst
                  className="absolute -top-3 -left-3 w-12 h-12 sm:w-16 sm:h-16 opacity-90"
                  blur
                />
                <LavenderBurst
                  className="absolute -bottom-3 -right-3 w-11 h-11 sm:w-14 sm:h-14 opacity-95"
                />

                <div className="absolute top-2 inset-x-2.5 sm:top-2.5 sm:inset-x-3.5 flex items-center justify-between text-[6px] sm:text-[8.5px] font-mono text-[#16100D]/70">
                  <span>Full-Stack · AI · Web3</span>
                  <span className="font-bold text-[#8B9E12]">&apos;26</span>
                </div>

                <div className="relative z-10 leading-[0.86] select-none -mt-3">
                  <p
                    className="font-display-chunky text-[#16100D] tracking-[-0.03em] transition-all duration-700 ease-out"
                    style={{
                      fontSize: "clamp(20px, 5vw, 46px)",
                      opacity: isLidOpen ? 1 : 0,
                      transform: isLidOpen
                        ? "translateY(0) rotate(-3deg)"
                        : "translateY(12px) rotate(-6deg)",
                    }}
                  >
                    PORtfOLiO
                  </p>
                  <p
                    className="font-mono text-[8px] sm:text-[10px] font-bold tracking-[0.22em] uppercase text-[#16100D] mt-1.5 transition-all duration-700 delay-75 ease-out"
                    style={{
                      opacity: isLidOpen ? 1 : 0,
                      transform: isLidOpen ? "translateY(0)" : "translateY(8px)",
                    }}
                  >
                    ARPAN ROY
                  </p>
                </div>

                <div className="relative z-10 mt-4 sm:mt-5 w-[52%] max-w-[170px] h-[4px] rounded-full bg-[#16100D]/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#16100D] transition-all duration-[1120ms] ease-out"
                    style={{ width: isLidOpen ? "100%" : "6%" }}
                  />
                </div>
              </div>
            </div>

            {/* Outer Aluminum Lid */}
            <div
              className="absolute inset-0 rounded-t-[14px] sm:rounded-t-[20px] bg-gradient-to-b from-[#2F2A26] via-[#1C1815] to-[#120F0D] border border-white/15 flex items-center justify-center shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
              style={{
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden",
              }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#C8DC38] flex items-center justify-center shadow-[0_0_24px_rgba(200,220,56,0.45)]">
                <span className="font-display-chunky text-[19px] sm:text-[24px] text-[#16100D] leading-none">
                  A<span className="text-[#A480F2]">.</span>
                </span>
              </div>
            </div>
          </div>

          {/* Hinge */}
          <div
            aria-hidden="true"
            className="w-[74vw] max-w-[460px] h-[5px] sm:h-[6px] bg-gradient-to-r from-[#181411] via-[#403731] to-[#181411] rounded-b-sm"
          />

          {/* Base Deck */}
          <div
            aria-hidden="true"
            className="relative w-[86vw] max-w-[540px] h-[16px] sm:h-[22px] rounded-b-[12px] sm:rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#3A322C] via-[#221D19] to-[#120F0D] border border-white/15 shadow-[0_28px_60px_rgba(0,0,0,0.75)] flex items-start justify-center"
          >
            <div className="w-12 sm:w-20 h-[4px] sm:h-[6px] rounded-b-md bg-[#120F0D] border-x border-b border-white/10" />
            <div className="pointer-events-none absolute inset-x-4 bottom-[2px] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </div>

          {/* Ground Shadow */}
          <div
            aria-hidden="true"
            className="mt-2 w-[78vw] max-w-[500px] h-5 sm:h-6 rounded-full bg-black/55 blur-xl"
          />
        </div>
      </div>

      {/* Skip pill */}
      <button
        type="button"
        onClick={skip}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F6EE]/85 hover:bg-[#C8DC38] hover:text-[#16100D] hover:border-[#C8DC38] transition-all cursor-pointer ${
          isZooming ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        Skip →
      </button>
    </div>
  );
}
