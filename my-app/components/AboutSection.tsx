"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollLine, ScrollSlideShift } from "@/components/ui/ScrollMotion";
import { RESUME_URL } from "@/data/portfolio";

export function AboutSection() {
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [sway, setSway] = useState(0);

  useEffect(() => {
    const el = cardWrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / (vh + rect.height))
      );
      const angle = (0.5 - progress) * 8;
      setSway(Number(angle.toFixed(2)));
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

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="about"
      className="px-3 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto slide-card overflow-hidden border-2 border-[#2E24F4]/12 bg-white grid grid-cols-1 lg:grid-cols-12">
        {/* Left Cobalt Split Half: ABOUT ME + Matte-Black & Yellow Hanging ID Badge */}
        <ScrollSlideShift
          direction="left"
          distance={36}
          className="lg:col-span-5 bg-[#2E24F4] relative px-6 sm:px-10 pb-12 pt-0 flex flex-col items-center overflow-hidden"
        >
          <div className="w-full flex items-center justify-between pt-6 mb-2">
            <span className="font-display-chunky text-[28px] sm:text-[32px] leading-none text-[#FFFDE8]">
              01.
            </span>
            <span className="font-display-chunky text-[22px] sm:text-[26px] leading-none text-[#FFFDE8]/95">
              ABOUT ME
            </span>
          </div>

          <div
            ref={cardWrapRef}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{ perspective: "1200px" }}
            className="relative flex flex-col items-center select-none mt-1"
          >
            {/* Wide Matte-Black Printed Lanyard Strap */}
            <div
              aria-hidden="true"
              className="relative z-0 w-[104px] h-[94px] bg-[#0B0B0D] overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.28)] flex items-end justify-center pb-3"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px)",
              }}
            >
              <span
                className="pointer-events-none select-none font-extrabold tracking-[-0.06em] text-[#F5C518] leading-none whitespace-nowrap absolute"
                style={{
                  fontSize: "74px",
                  lineHeight: 0.9,
                  left: "36px",
                  top: "94px",
                  transformOrigin: "left top",
                  transform: "rotate(-90deg)",
                }}
              >
                arpan
              </span>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-black/55 to-transparent" />
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#E4E4E7] to-[#A1A1AA] ring-2 ring-[#27272A] shadow-inner" />
            </div>

            {/* Matte-Black Wire D-Ring + Swivel Clasp */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 62"
              className="relative z-20 w-[108px] h-[56px] -mt-1 -mb-7 pointer-events-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.34)]"
              fill="none"
            >
              <path
                d="M14 2 C10 18, 22 24, 60 24 C98 24, 110 18, 106 2"
                stroke="#18181B"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M14 2 C10 18, 22 24, 60 24 C98 24, 110 18, 106 2"
                stroke="#52525B"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.65"
              />
              <rect x="49" y="19" width="22" height="10" rx="4" fill="#18181B" />
              <rect x="52" y="21" width="16" height="2" rx="1" fill="#52525B" opacity="0.7" />
              <path
                d="M54 29 L46 47 C45 50, 47 52, 50 51 L56 49"
                stroke="#18181B"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M62 29 C67 35, 67 47, 60 54 C54 60, 47 57, 48 49"
                stroke="#111111"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M61 31 C65 37, 65 46, 59 52"
                stroke="#52525B"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.55"
              />
              <circle cx="57" cy="34" r="2" fill="#52525B" />
            </svg>

            {/* Physical Matte-Black Vertical PVC Badge */}
            <div
              className="relative z-10 w-[min(308px,80vw)] aspect-[2/3.02] rounded-[18px] bg-[#08080A] overflow-hidden shadow-[0_32px_70px_rgba(8,6,60,0.45),0_10px_24px_rgba(0,0,0,0.22)] ring-1 ring-white/10 transition-transform duration-200 ease-out origin-top will-change-transform"
              style={{
                transform: `rotateZ(${sway}deg) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/60 z-0"
              />

              {/* Circular Punch Hole */}
              <div
                aria-hidden="true"
                className="absolute top-3.5 left-1/2 -translate-x-1/2 z-30 w-5 h-5 rounded-full bg-[#2E24F4] ring-2 ring-[#27272A]/80 shadow-inner"
              />

              {/* Massive Cropped Vertical Yellow Wordmark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
              >
                <span
                  className="font-extrabold tracking-[-0.06em] text-[#F5C518] whitespace-nowrap block absolute"
                  style={{
                    fontSize: "118px",
                    lineHeight: 0.88,
                    left: "-20px",
                    bottom: "-10px",
                    transformOrigin: "left top",
                    transform: "rotate(-90deg)",
                  }}
                >
                  arpan
                </span>
              </div>

              {/* Dramatic B&W Portrait Cutout with Electric-Yellow Rim Light */}
              <div className="absolute inset-x-0 bottom-[6%] top-[10%] z-20 flex items-end justify-end overflow-hidden">
                <div className="relative w-[108%] h-full -right-6">
                  <Image
                    src="/arpan-hero.png"
                    alt="Arpan Roy ID badge portrait"
                    fill
                    sizes="340px"
                    className="object-cover object-top scale-105 select-none pointer-events-none"
                    style={{
                      filter:
                        "grayscale(1) contrast(1.22) brightness(0.96) drop-shadow(0px -2px 2px #F5C518) drop-shadow(-3px -2px 6px rgba(245,197,24,0.72)) drop-shadow(4px -1px 6px rgba(245,197,24,0.62))",
                    }}
                  />
                </div>
              </div>

              {/* Angled Bottom-Right Black Panel with Crisp Yellow Accent Line */}
              <svg
                aria-hidden="true"
                viewBox="0 0 336 185"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] w-full h-auto"
                preserveAspectRatio="none"
              >
                <path
                  d="M114 185 L146 72 C150 58, 158 52, 174 46 L336 0 L336 185 Z"
                  fill="#08080A"
                />
                <path
                  d="M114 185 L146 72 C150 58, 158 52, 174 46 L336 0"
                  stroke="#F5C518"
                  strokeWidth="2.5"
                  fill="none"
                />
              </svg>

              {/* Right-Aligned Name & Role */}
              <div className="absolute right-5 bottom-5 z-30 text-right w-[170px]">
                <p className="font-bold text-[28px] leading-[0.94] tracking-[-0.03em] text-white">
                  Arpan
                </p>
                <p className="font-bold text-[28px] leading-[0.98] tracking-[-0.03em] text-[#F5C518]">
                  Roy
                </p>
                <div className="w-full h-[1.5px] bg-[#F5C518] my-2" />
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white leading-tight">
                  Full-Stack &amp; AI
                </p>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#F5C518] leading-tight mt-0.5">
                  Web3 Engineer
                </p>
              </div>

              {/* Subtle Interactive Gloss Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40"
                style={{
                  background: `radial-gradient(circle at ${(50 + tilt.ry * 3.5).toFixed(1)}% ${(30 - tilt.rx * 3.5).toFixed(1)}%, rgba(255,255,255,0.12), transparent 58%)`,
                }}
              />
            </div>
          </div>
        </ScrollSlideShift>

        {/* Right Pure White Half: Playful Intro + Recruiter Bio */}
        <ScrollSlideShift
          direction="right"
          distance={36}
          className="lg:col-span-7 bg-white p-6 sm:p-12 lg:p-16 flex flex-col justify-center"
        >
          <ScrollReveal direction="up">
            <p className="text-[18px] sm:text-[20px] font-semibold text-[#2E24F4] mb-1">
              hello! i&apos;m
            </p>
            <h2
              className="font-display-chunky text-[#2E24F4] leading-[0.95] mb-6"
              style={{ fontSize: "clamp(48px, 6.2vw, 84px)" }}
            >
              ARPAN
            </h2>

            <p className="text-[#0B0B14] text-[15.5px] sm:text-[16.5px] leading-relaxed mb-4 max-w-[560px]">
              I&apos;m a B.Tech student at Government College of Engineering and
              Leather Technology in Kolkata focused on turning ambitious ideas
              into fast, deployed software — from frontend craft to smart
              contracts and AI infrastructure.
            </p>
            <p className="text-[#52526B] text-[14.5px] sm:text-[15px] leading-relaxed mb-8 max-w-[560px]">
              I&apos;ve shipped live products spanning Bittensor risk subnets,
              Solana treasury tooling, multi-chain wallets, and realtime dev
              workspaces. Outside of code, I lead the AWS Student Builder Group
              at GCELT and serve as an Ambassador for Stellar and Midnight.
            </p>
          </ScrollReveal>

          <ScrollLine className="mb-7" />

          <ScrollReveal delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E24F4] font-semibold mb-1">
                  Location
                </p>
                <p className="text-[14px] font-semibold text-[#0B0B14]">
                  Kolkata, India (IST)
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E24F4] font-semibold mb-1">
                  Education
                </p>
                <p className="text-[14px] font-semibold text-[#0B0B14]">
                  B.Tech, GCELT (2025–29)
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#2E24F4] font-semibold mb-1">
                  Status
                </p>
                <p className="text-[14px] font-semibold text-emerald-700">
                  Internships &amp; Remote
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#2E24F4] text-[#FFFDE8] px-6 py-3 text-[13px] font-semibold hover:bg-[#1E16C9] hover:-translate-y-0.5 transition-all shadow-[0_8px_22px_rgba(46,36,244,0.22)]"
              >
                Resume PDF ↗
              </a>
              <a
                href="#work"
                className="rounded-full bg-[#F2F2FD] border border-[#2E24F4]/20 text-[#2E24F4] px-6 py-3 text-[13px] font-semibold hover:bg-[#2E24F4] hover:text-[#FFFDE8] hover:-translate-y-0.5 transition-all"
              >
                Explore work →
              </a>
            </div>
          </ScrollReveal>
        </ScrollSlideShift>
      </div>
    </section>
  );
}
