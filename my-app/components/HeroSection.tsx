"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { EMAIL } from "@/data/portfolio";
import { LavenderBurst, TornPaperEdge } from "@/components/ui/CollageDecor";

/* Bouncy mixed-case "PORtfOLiO" mirroring the exact playful silhouette of the reference poster */
const WORDMARK = [
  { char: "P", startTilt: -14, endTilt: -9, dx: -1.15, dy: -0.9, rot: -16, scale: 1.04, yOff: "0.06em" },
  { char: "O", startTilt: 11, endTilt: 5, dx: -0.82, dy: 0.45, rot: 13, scale: 0.78, yOff: "0.42em" },
  { char: "R", startTilt: -10, endTilt: -5, dx: -0.5, dy: -1.05, rot: -11, scale: 0.9, yOff: "-0.02em" },
  { char: "t", startTilt: 7, endTilt: 2, dx: -0.15, dy: -1.15, rot: 9, scale: 1.16, yOff: "-0.26em" },
  { char: "f", startTilt: 15, endTilt: 11, dx: 0.2, dy: -0.95, rot: 14, scale: 0.92, yOff: "-0.14em" },
  { char: "O", startTilt: -8, endTilt: -4, dx: 0.52, dy: 0.42, rot: -12, scale: 0.78, yOff: "0.44em" },
  { char: "L", startTilt: -12, endTilt: -7, dx: 0.82, dy: -0.75, rot: -13, scale: 0.86, yOff: "0.18em" },
  { char: "i", startTilt: 9, endTilt: 4, dx: 1.04, dy: -0.92, rot: 12, scale: 0.84, yOff: "-0.04em" },
  { char: "O", startTilt: 12, endTilt: 7, dx: 1.25, dy: 0.35, rot: 15, scale: 0.76, yOff: "0.38em" },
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

    let raf = 0;

    const update = () => {
      const h = section.offsetHeight || window.innerHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.92)));
      const eased = p * p * (3 - 2 * p);

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1400px) scale(${(1 - eased * 0.045).toFixed(4)}) translate3d(0, ${(eased * 18).toFixed(1)}px, 0) rotateX(${(eased * 3).toFixed(2)}deg)`;
      }

      if (photoRef.current) {
        photoRef.current.style.transform = `translate3d(0, ${(-eased * 44).toFixed(1)}px, 0) scale(${(1 + eased * 0.05).toFixed(4)}) rotate(${(eased * 1.6).toFixed(2)}deg)`;
      }

      letterRefs.current.forEach((el, i) => {
        if (!el) return;
        const cfg = WORDMARK[i];
        if (!cfg) return;
        const tx = cfg.dx * eased * 112;
        const ty = cfg.dy * eased * 78;
        const rz = cfg.endTilt + cfg.rot * eased;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rz.toFixed(2)}deg) scale(${cfg.scale})`;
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
      glowRef.current.style.background = `radial-gradient(520px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(200,220,56,0.18), transparent 62%)`;
    }
    if (textGroupRef.current) {
      const mx = (px - 0.5) * -10;
      const my = (py - 0.5) * -7;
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
      className="relative w-full pt-20 sm:pt-24 pb-6 sm:pb-8 px-3 sm:px-6 lg:px-10 flex flex-col justify-center min-h-[100svh] overflow-hidden"
    >
      {/* Crumpled Paper + Torn Acid-Lime Collage Poster */}
      <div
        ref={cardRef}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative max-w-[1280px] w-full mx-auto min-h-[78svh] sm:min-h-[82vh] rounded-[24px] sm:rounded-[32px] crumpled-paper text-[#16100D] overflow-hidden slide-card border border-[#E2DFD0] flex flex-col justify-between will-change-transform"
      >
        {/* Real crumpled paper texture overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.72] bg-cover bg-center mix-blend-multiply"
          style={{ backgroundImage: "url('/crumpled-paper.jpg')" }}
        />

        {/* Subtle interactive lime pointer light */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] transition-[background] duration-200"
          style={{
            background:
              "radial-gradient(520px circle at 26% 24%, rgba(200,220,56,0.14), transparent 62%)",
          }}
        />

        {/* Signature Soft-Blurred Top-Left Lavender Burst + Edge Peeks */}
        <LavenderBurst
          blur
          className="absolute top-[11%] left-[4%] sm:left-[7%] w-[78px] h-[78px] sm:w-[116px] sm:h-[116px] z-[2] -rotate-12 opacity-90"
        />
        <LavenderBurst
          blur
          className="absolute -top-7 right-[11%] w-[72px] h-[72px] sm:w-[98px] sm:h-[98px] z-[2] rotate-[18deg] opacity-80"
        />

        {/* Top Minimal Labels */}
        <div className="relative z-20 flex items-center justify-between gap-4 px-5 sm:px-10 lg:px-12 pt-5 sm:pt-7 text-[11.5px] sm:text-[12.5px] font-medium text-[#3B322C]">
          <span>Full-Stack · AI · Web3</span>
          <span className="font-mono text-[11.5px] sm:text-[12px] tracking-widest text-[#16100D]/75">
            2026
          </span>
        </div>

        {/* Centerpiece Poster Lockup: Giant Bouncy PORtfOLiO + '26 + Flank Copy + Center Cutout */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-8 sm:pt-10 lg:pt-11 px-4 sm:px-10 lg:px-14">
          <h1 className="sr-only">
            Arpan Roy — Full-Stack, AI &amp; Web3 Engineer
          </h1>

          {/* Giant Staggered Wordmark */}
          <div
            ref={textGroupRef}
            className="relative w-full max-w-[960px] flex items-start justify-center transition-transform duration-300 ease-out will-change-transform z-10"
          >
            {/* Tilted lime '26 above right side matching reference */}
            <span
              aria-hidden="true"
              className="hero-pop font-display-chunky text-[#C8DC38] drop-shadow-[0_2px_0_rgba(22,16,13,0.12)] absolute -top-6 sm:-top-8 lg:-top-10 right-[10%] sm:right-[14%] lg:right-[16%] leading-none select-none z-20"
              style={
                {
                  fontSize: "clamp(26px, 4.2vw, 56px)",
                  animationDelay: "480ms",
                  "--tilt-start": "12deg",
                  "--tilt-end": "-4deg",
                } as React.CSSProperties
              }
            >
              &apos;26
            </span>

            <div
              aria-hidden="true"
              className="flex items-start justify-center select-none leading-[0.82] -space-x-[0.04em] sm:-space-x-[0.03em]"
            >
              {WORDMARK.map((item, idx) => (
                <span
                  key={`wm-${idx}`}
                  className="hero-pop inline-block"
                  style={
                    {
                      animationDelay: `${50 + idx * 52}ms`,
                      marginTop: item.yOff,
                      "--tilt-start": `${item.startTilt}deg`,
                      "--tilt-end": `${item.endTilt}deg`,
                    } as React.CSSProperties
                  }
                >
                  <span
                    ref={(el) => {
                      letterRefs.current[idx] = el;
                    }}
                    className="kinetic-letter font-display-chunky block text-[#16100D] cursor-default will-change-transform"
                    style={{
                      fontSize: "clamp(42px, 11.4vw, 158px)",
                      transform: `rotate(${item.endTilt}deg) scale(${item.scale})`,
                    }}
                  >
                    {item.char}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Left & Right Flank Labels (matching UMASHANKAR GIRI / discipline list) */}
          <div className="relative z-20 w-full max-w-[1000px] flex flex-col md:flex-row items-center md:items-start justify-between gap-4 mt-8 sm:mt-10 md:mt-5 lg:mt-4 px-2 sm:px-6 pointer-events-auto">
            <div
              className="hero-pop text-center md:text-left"
              style={{ animationDelay: "520ms" }}
            >
              <p className="font-display-chunky uppercase text-[#16100D] tracking-[-0.01em] text-[15px] sm:text-[18px]">
                ARPAN ROY
              </p>
              <p className="font-script-hand text-[20px] sm:text-[22px] text-[#7B52D9] leading-none mt-0.5">
                Software Engineer &amp; Builder
              </p>
            </div>

            <div
              className="hero-pop text-center md:text-right text-[13px] sm:text-[14.5px] font-medium text-[#16100D] leading-[1.35]"
              style={{ animationDelay: "580ms" }}
            >
              <p>Full-Stack Engineering</p>
              <p>AI &amp; Autonomous Agents</p>
              <p>Web3 &amp; DeFi</p>
              <p>Kolkata, India</p>
            </div>
          </div>

          {/* Spacer so center portrait overlaps wordmark naturally without crowding flank copy */}
          <div className="h-[225px] sm:h-[250px] lg:h-[245px] w-full pointer-events-none" />
        </div>

        {/* Center Portrait Cutout overlapping the bouncy letters and torn lime wave */}
        <div
          ref={photoRef}
          className="absolute left-1/2 -translate-x-1/2 bottom-[104px] sm:bottom-[64px] lg:bottom-[58px] w-[305px] sm:w-[440px] lg:w-[565px] h-[285px] sm:h-[385px] lg:h-[465px] z-[15] pointer-events-none select-none will-change-transform"
        >
          <div className="relative w-full h-full animate-float-gentle">
            <Image
              src="/arpan-hero.png"
              alt="Arpan Roy speaking on stage"
              fill
              priority
              sizes="(max-width: 640px) 310px, (max-width: 1024px) 440px, 565px"
              className="object-contain object-bottom"
              style={{
                filter:
                  "contrast(1.06) drop-shadow(0 0 0 #FFFDF7) drop-shadow(3px 0 0 #FFFDF7) drop-shadow(-3px 0 0 #FFFDF7) drop-shadow(0 -3px 0 #FFFDF7) drop-shadow(0 18px 26px rgba(22,16,13,0.18))",
              }}
            />
          </div>
        </div>

        {/* Torn Acid-Lime Cardstock Wave along bottom of Hero */}
        <div className="relative z-20 w-full mt-auto">
          <TornPaperEdge
            fill="#C8DC38"
            rimColor="#FAF9F3"
            side="bottom"
            variant="a"
            className="h-[34px] sm:h-[46px] -mb-px"
          />

          <div className="relative lime-cardstock px-5 sm:px-10 lg:px-12 pb-6 sm:pb-7 pt-2 sm:pt-3 overflow-hidden">
            {/* Signature sharp lavender bursts peeking cleanly from outer corners */}
            <LavenderBurst className="absolute -left-14 -bottom-11 w-[112px] h-[112px] sm:w-[144px] sm:h-[144px] -rotate-12 opacity-90" />
            <LavenderBurst className="absolute -right-12 -bottom-10 w-[96px] h-[96px] sm:w-[126px] sm:h-[126px] rotate-12 opacity-90" />

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="hidden sm:inline text-[12.5px] font-semibold text-[#16100D]/85">
                Software Engineer &amp; Builder
              </span>

              {/* Clean Dual CTAs */}
              <div
                className="hero-pop flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
                style={{ animationDelay: "620ms" }}
              >
                <a
                  href="#work"
                  className="rounded-full bg-[#16100D] text-[#FFFDF7] px-6 sm:px-7 py-2.5 text-[12.5px] sm:text-[13px] font-bold hover:bg-[#2F2520] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_8px_20px_rgba(22,16,13,0.2)]"
                >
                  Explore work ↓
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="rounded-full bg-[#FFFDF7] text-[#16100D] border-2 border-[#16100D] px-6 sm:px-7 py-2.5 text-[12.5px] sm:text-[13px] font-bold hover:bg-[#A480F2] hover:text-[#FFFDF7] hover:border-[#A480F2] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_6px_16px_rgba(22,16,13,0.1)]"
                >
                  Get in touch ↗
                </a>
              </div>

              <span className="font-mono text-[11px] sm:text-[12px] text-[#16100D]/80">
                @arg05_06 · Kolkata, IN
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
