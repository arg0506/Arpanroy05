"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollLine, ScrollSlideShift } from "@/components/ui/ScrollMotion";
import { LavenderBurst, TornPaperEdge } from "@/components/ui/CollageDecor";
import { EMAIL, RESUME_URL, X_URL } from "@/data/portfolio";

export function AboutSection() {
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [sway, setSway] = useState(-6);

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
      /* Gentle pendulum swing centered around the reference's tilted -6deg pose */
      const angle = -6 + (0.5 - progress) * 8;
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
      <div className="max-w-[1280px] mx-auto slide-card overflow-hidden border border-[#E2DFD0] bg-[#F7F6EE] relative">
        {/* Textured Acid-Lime Poster Band mirroring bottom half of reference */}
        <div className="relative lime-cardstock px-6 sm:px-10 lg:px-14 pt-0 pb-12 sm:pb-16 overflow-hidden">
          {/* Decorative lavender bursts peeking from right and bottom-left edges */}
          <LavenderBurst className="absolute -right-8 top-6 sm:top-10 w-[96px] h-[96px] sm:w-[138px] sm:h-[138px] rotate-12 opacity-95 z-0" />
          <LavenderBurst className="absolute -left-6 -bottom-10 w-[86px] h-[86px] sm:w-[120px] sm:h-[120px] -rotate-12 opacity-95 z-20" />

          {/* Subtle white curved wire cord on far left (mirrors reference detail) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 260"
            className="hidden lg:block pointer-events-none absolute top-0 left-0 w-[90px] h-[220px] opacity-75 z-0"
            fill="none"
          >
            <path
              d="M52 0 C48 92, 26 168, 0 245"
              stroke="#FFFDF7"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Hanging ID Badge with lavender molded holder & translucent lime strap */}
            <ScrollSlideShift
              direction="left"
              distance={32}
              className="lg:col-span-4 flex flex-col items-center"
            >
              <div
                ref={cardWrapRef}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={{ perspective: "1200px" }}
                className="relative flex flex-col items-center select-none"
              >
                {/* Translucent Chartreuse Cord & Clip Assembly */}
                <div className="relative z-20 flex flex-col items-center pointer-events-none">
                  <div
                    aria-hidden="true"
                    className="w-[10px] h-[68px] sm:h-[84px] rounded-b-sm bg-gradient-to-b from-[#E5F29E]/80 via-[#AFC42A]/90 to-[#8D9E18] shadow-[0_6px_14px_rgba(22,16,13,0.18)] rotate-[12deg] translate-x-2.5"
                  />
                  {/* Molded clasp */}
                  <div
                    aria-hidden="true"
                    className="w-6 h-11 -mt-2 rounded-full bg-gradient-to-b from-[#B7C941] via-[#8EA119] to-[#6B7A11] border border-white/35 shadow-[0_6px_14px_rgba(22,16,13,0.22)] rotate-[10deg] translate-x-1"
                  />
                </div>

                {/* Tilted Photo Badge in Lavender Molded Frame */}
                <div
                  className="relative z-10 -mt-3 w-[min(256px,72vw)] sm:w-[272px] rounded-[20px] p-[6px] bg-gradient-to-b from-[#B99BF6] via-[#A480F2] to-[#8A61E0] shadow-[0_28px_58px_rgba(22,16,13,0.28),0_8px_18px_rgba(22,16,13,0.14)] transition-transform duration-200 ease-out origin-top will-change-transform"
                  style={{
                    transform: `rotateZ(${sway}deg) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  {/* Top lavender clip tab + punch slot */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-[92px] h-7 rounded-t-[10px] bg-[#A480F2] border-t border-x border-white/25 flex items-center justify-center shadow-sm"
                  >
                    <div className="w-9 h-2.5 rounded-full bg-[#C8DC38] shadow-inner" />
                  </div>

                  {/* Lavender side bumpers mirroring reference badge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[2px] top-1/2 -translate-y-1/2 w-[7px] h-14 rounded-r-md bg-[#A480F2] z-30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[2px] top-1/2 -translate-y-1/2 w-[7px] h-14 rounded-l-md bg-[#A480F2] z-30"
                  />

                  {/* Inner Studio Portrait Frame */}
                  <div className="relative aspect-[3/3.65] w-full rounded-[15px] overflow-hidden studio-backdrop">
                    <Image
                      src="/arpan-hero.png"
                      alt="Arpan Roy ID badge portrait"
                      fill
                      sizes="280px"
                      className="object-cover object-top scale-105 select-none pointer-events-none"
                      style={{
                        filter: "contrast(1.08) brightness(0.98)",
                      }}
                    />

                    {/* Subtle lower label bar */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16100D]/90 via-[#16100D]/45 to-transparent p-4 pt-10 flex items-end justify-between">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#C8DC38] font-bold">
                          Builder ID · 01
                        </p>
                        <p className="text-[16px] font-bold text-[#FFFDF7] leading-tight">
                          Arpan Roy
                        </p>
                      </div>
                      <span className="rounded-full bg-[#A480F2] text-[#FFFDF7] px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider">
                        Web3
                      </span>
                    </div>

                    {/* Interactive plastic sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20"
                      style={{
                        background: `radial-gradient(circle at ${(50 + tilt.ry * 3.5).toFixed(1)}% ${(28 - tilt.rx * 3.5).toFixed(1)}%, rgba(255,255,255,0.22), transparent 56%)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </ScrollSlideShift>

            {/* Right Open Editorial Bio + Lavender Heading Columns */}
            <ScrollSlideShift
              direction="right"
              distance={32}
              className="lg:col-span-8 lg:pt-14"
            >
              <ScrollReveal direction="up">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#16100D]/70 font-semibold">
                    01. About Me
                  </span>
                </div>

                <h2
                  className="font-bold tracking-[-0.03em] text-[#8E62EA] leading-[0.98] mb-4 drop-shadow-[0_1px_0_rgba(255,255,255,0.28)]"
                  style={{ fontSize: "clamp(38px, 5vw, 58px)" }}
                >
                  Hello!
                </h2>

                <p className="text-[#16100D] text-[15.5px] sm:text-[17px] leading-relaxed mb-3.5 max-w-[650px] font-medium">
                  I&apos;m{" "}
                  <span className="font-script-hand text-[28px] sm:text-[31px] leading-none text-[#16100D] px-0.5 inline-block -mb-0.5">
                    Arpan Roy
                  </span>
                  , a B.Tech student at Government College of Engineering and
                  Leather Technology in Kolkata focused on turning ambitious
                  ideas into fast, deployed software — from frontend craft to
                  smart contracts and AI infrastructure.
                </p>
                <p className="text-[#2D251F] text-[14.5px] sm:text-[15px] leading-relaxed mb-8 max-w-[650px]">
                  I&apos;ve shipped live products spanning Bittensor risk
                  subnets, Solana treasury tooling, multi-chain wallets, and
                  realtime dev workspaces. Outside of code, I lead the AWS
                  Student Builder Group at GCELT and serve as an Ambassador for
                  Stellar and Midnight.
                </p>
              </ScrollReveal>

              <ScrollLine color="bg-[#16100D]/15" className="mb-7" />

              {/* Open-column Reference Info Grid (Lavender headings, crisp dark text) */}
              <ScrollReveal delay={90}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 mb-9">
                  <div>
                    <p className="text-[19px] font-bold tracking-[-0.02em] text-[#8054DE] mb-2">
                      Location
                    </p>
                    <p className="text-[14.5px] font-semibold text-[#16100D]">
                      Kolkata, India (IST)
                    </p>
                    <p className="text-[13px] text-[#3B322C] mt-0.5">
                      Remote friendly globally
                    </p>
                  </div>

                  <div>
                    <p className="text-[19px] font-bold tracking-[-0.02em] text-[#8054DE] mb-2">
                      Education
                    </p>
                    <p className="text-[14.5px] font-semibold text-[#16100D]">
                      B.Tech, GCELT
                    </p>
                    <p className="text-[13px] text-[#3B322C] mt-0.5">
                      2025 – 2029
                    </p>
                  </div>

                  <div>
                    <p className="text-[19px] font-bold tracking-[-0.02em] text-[#8054DE] mb-2">
                      Status
                    </p>
                    <p className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#16100D]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#16100D] ring-2 ring-[#FFFDF7]" />
                      Internships &amp; Remote
                    </p>
                    <p className="text-[13px] text-[#3B322C] mt-0.5">
                      <a
                        href={X_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        @arg05_06
                      </a>{" "}
                      ·{" "}
                      <a
                        href={`mailto:${EMAIL}`}
                        className="hover:underline"
                      >
                        Email
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#16100D] text-[#FFFDF7] px-6 py-3 text-[13px] font-bold hover:bg-[#2E2520] hover:-translate-y-0.5 transition-all shadow-[0_8px_22px_rgba(22,16,13,0.18)]"
                  >
                    Resume PDF ↗
                  </a>
                  <a
                    href="#work"
                    className="rounded-full bg-[#FFFDF7] border-2 border-[#16100D] text-[#16100D] px-6 py-3 text-[13px] font-bold hover:bg-[#A480F2] hover:border-[#A480F2] hover:text-[#FFFDF7] hover:-translate-y-0.5 transition-all"
                  >
                    Explore work →
                  </a>
                </div>
              </ScrollReveal>
            </ScrollSlideShift>
          </div>
        </div>

        {/* Bottom Torn-Paper Reveal into Crumpled Off-White Strip */}
        <div className="relative crumpled-paper -mt-px">
          <TornPaperEdge
            fill="#C8DC38"
            rimColor="#FFFFFF"
            side="top"
            variant="b"
            className="h-[34px] sm:h-[44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 bg-cover bg-center mix-blend-multiply"
            style={{ backgroundImage: "url('/crumpled-paper.jpg')" }}
          />
          <div className="h-5 sm:h-7" />
        </div>
      </div>
    </section>
  );
}
