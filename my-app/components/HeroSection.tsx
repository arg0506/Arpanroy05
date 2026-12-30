"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { EMAIL } from "@/data/portfolio";

const ROW_ONE = [
  { char: "A", startTilt: -10, endTilt: -4, dx: -1.1, dy: -0.9, rot: -15 },
  { char: "R", startTilt: 8, endTilt: 2, dx: -0.55, dy: -1.1, rot: 12 },
  { char: "P", startTilt: -8, endTilt: -3, dx: -0.05, dy: -0.82, rot: -11 },
  { char: "A", startTilt: 9, endTilt: 3, dx: 0.45, dy: -1.05, rot: 13 },
  { char: "N", startTilt: -7, endTilt: -2, dx: 1.0, dy: -0.88, rot: -13 },
];

const ROW_TWO = [
  { char: "R", startTilt: -11, endTilt: -4, dx: -0.9, dy: 0.72, rot: -15 },
  { char: "O", startTilt: 10, endTilt: 3, dx: 0.05, dy: 0.9, rot: 14 },
  { char: "Y", startTilt: -9, endTilt: -3, dx: 1.0, dy: 0.68, rot: -14 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const allLetters = [...ROW_ONE, ...ROW_TWO];
    let raf = 0;

    const update = () => {
      const h = section.offsetHeight || window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.92)));
      const eased = p * p * (3 - 2 * p);

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1400px) scale(${(1 - eased * 0.045).toFixed(4)}) translate3d(0, ${(eased * 18).toFixed(1)}px, 0) rotateX(${(eased * 3).toFixed(2)}deg)`;
      }

      if (photoRef.current) {
        photoRef.current.style.transform = `translate3d(${(eased * 26).toFixed(1)}px, ${(-eased * 56).toFixed(1)}px, 0) scale(${(1 + eased * 0.05).toFixed(4)}) rotate(${(eased * 2).toFixed(2)}deg)`;
      }

      letterRefs.current.forEach((el, i) => {
        if (!el) return;
        const cfg = allLetters[i];
        if (!cfg) return;
        const tx = cfg.dx * eased * 115;
        const ty = cfg.dy * eased * 82;
        const rz = cfg.endTilt + cfg.rot * eased;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rz.toFixed(2)}deg)`;
        el.style.opacity = `${Math.max(0.18, 1 - eased * 0.78).toFixed(3)}`;
      });

      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(520px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,253,232,0.16), transparent 60%)`;
    }
    if (textGroupRef.current) {
      const mx = (px - 0.5) * -12;
      const my = (py - 0.5) * -8;
      textGroupRef.current.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    if (textGroupRef.current) {
      textGroupRef.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full pt-20 sm:pt-22 pb-5 sm:pb-8 px-3 sm:px-6 lg:px-10 flex flex-col justify-center min-h-[100svh] overflow-hidden"
    >
      {/* Signature Clean Electric Cobalt Poster */}
      <div
        ref={cardRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative max-w-[1280px] w-full mx-auto min-h-[78svh] sm:min-h-[82vh] rounded-[24px] sm:rounded-[34px] bg-[#2E24F4] text-[#FFFDE8] overflow-hidden slide-card flex flex-col justify-between p-5 sm:p-10 lg:p-12 will-change-transform"
      >
        {/* Interactive Pointer Spotlight */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-[background] duration-200"
          style={{
            background:
              "radial-gradient(520px circle at 24% 28%, rgba(255,253,232,0.12), transparent 60%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] rounded-full bg-[#0F0A8C]/38 blur-3xl"
        />

        {/* Minimal Top Labels */}
        <div className="relative z-20 flex items-center justify-between gap-4 text-[11.5px] sm:text-[13px] font-medium text-[#FFFDE8]/82">
          <span>Full-Stack · AI · Web3</span>
          <span className="font-mono text-[11.5px] sm:text-[12px] tracking-widest">
            2026
          </span>
        </div>

        {/* Centerpiece: Giant Kinetic ARPAN / ROY */}
        <div
          ref={textGroupRef}
          className="relative z-10 flex-1 flex flex-col items-center justify-center pt-6 pb-4 sm:py-10 md:pr-[26%] lg:pr-[22%] transition-transform duration-300 ease-out will-change-transform"
        >
          <h1 className="sr-only">
            Arpan Roy — Full-Stack, AI &amp; Web3 Engineer
          </h1>

          {/* Row 1: ARPAN */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-0.5 sm:gap-2 leading-[0.84] select-none"
          >
            {ROW_ONE.map((item, idx) => (
              <span
                key={`r1-${idx}`}
                className="hero-pop inline-block"
                style={
                  {
                    animationDelay: `${60 + idx * 60}ms`,
                    "--tilt-start": `${item.startTilt}deg`,
                    "--tilt-end": `${item.endTilt}deg`,
                  } as React.CSSProperties
                }
              >
                <span
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className="kinetic-letter font-display-chunky block text-[#FFFDE8] drop-shadow-[0_10px_24px_rgba(12,8,96,0.3)] cursor-default will-change-transform"
                  style={{
                    fontSize: "clamp(48px, 12.2vw, 172px)",
                    transform: `rotate(${item.endTilt}deg)`,
                  }}
                >
                  {item.char}
                </span>
              </span>
            ))}
          </div>

          {/* Row 2: ROY */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-1 sm:gap-3 leading-[0.84] -mt-1 sm:-mt-3 sm:ml-6 select-none"
          >
            {ROW_TWO.map((item, idx) => (
              <span
                key={`r2-${idx}`}
                className="hero-pop inline-block"
                style={
                  {
                    animationDelay: `${340 + idx * 70}ms`,
                    "--tilt-start": `${item.startTilt}deg`,
                    "--tilt-end": `${item.endTilt}deg`,
                  } as React.CSSProperties
                }
              >
                <span
                  ref={(el) => {
                    letterRefs.current[ROW_ONE.length + idx] = el;
                  }}
                  className="kinetic-letter font-display-chunky block text-[#FFFDE8] drop-shadow-[0_10px_24px_rgba(12,8,96,0.3)] cursor-default will-change-transform"
                  style={{
                    fontSize: "clamp(54px, 13.2vw, 184px)",
                    transform: `rotate(${item.endTilt}deg)`,
                  }}
                >
                  {item.char}
                </span>
              </span>
            ))}
          </div>

          {/* Clean Dual CTAs */}
          <div
            className="hero-pop flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-7 sm:mt-10 z-20"
            style={{ animationDelay: "580ms" }}
          >
            <a
              href="#work"
              className="rounded-full bg-[#FFFDE8] text-[#1A13A8] px-6 sm:px-7 py-2.5 sm:py-3 text-[12.5px] sm:text-[13px] font-bold hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_10px_26px_rgba(12,8,96,0.28)]"
            >
              Explore work ↓
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full bg-[#0B0B14] text-[#FFFDE8] px-6 sm:px-7 py-2.5 sm:py-3 text-[12.5px] sm:text-[13px] font-semibold hover:bg-[#1E1E2E] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_10px_26px_rgba(12,8,96,0.26)]"
            >
              Get in touch ↗
            </a>
          </div>

          {/* Mobile Portrait (visible cleanly below CTAs on phones) */}
          <div className="md:hidden relative w-[220px] sm:w-[260px] aspect-[4/3] mt-6 -mb-5 mx-auto pointer-events-none select-none">
            <Image
              src="/arpan-hero.png"
              alt="Arpan Roy speaking on stage"
              fill
              priority
              sizes="260px"
              className="object-contain object-bottom"
              style={{
                filter:
                  "contrast(1.08) drop-shadow(0 0 0 #FFFDE8) drop-shadow(3px 0 0 #FFFDE8) drop-shadow(-3px 0 0 #FFFDE8) drop-shadow(0 -3px 0 #FFFDE8)",
              }}
            />
          </div>
        </div>

        {/* Tablet & Desktop Portrait Cutout */}
        <div
          ref={photoRef}
          className="hidden md:block absolute right-2 lg:right-8 bottom-0 w-[260px] lg:w-[400px] xl:w-[445px] h-[64%] lg:h-[78%] z-10 pointer-events-none select-none will-change-transform"
        >
          <div className="relative w-full h-full animate-float-gentle">
            <Image
              src="/arpan-hero.png"
              alt="Arpan Roy speaking on stage"
              fill
              priority
              sizes="(max-width: 1280px) 38vw, 445px"
              className="object-contain object-bottom"
              style={{
                filter:
                  "contrast(1.08) drop-shadow(0 0 0 #FFFDE8) drop-shadow(4px 0 0 #FFFDE8) drop-shadow(-4px 0 0 #FFFDE8) drop-shadow(0 -4px 0 #FFFDE8) drop-shadow(0 18px 28px rgba(10,6,80,0.42))",
              }}
            />
          </div>
        </div>

        {/* Minimal Bottom Labels */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-[11.5px] sm:text-[13px] font-medium text-[#FFFDE8]/85 pt-3 border-t border-white/10 md:border-t-0">
          <span>Software Engineer &amp; Builder</span>
          <span className="font-mono text-[11px] sm:text-[12px] text-[#FFFDE8]/75">
            @arg05_06 · Kolkata, IN
          </span>
        </div>
      </div>
    </section>
  );
}
