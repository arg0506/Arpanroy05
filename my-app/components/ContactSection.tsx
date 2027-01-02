"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LavenderBurst, TornPaperEdge } from "@/components/ui/CollageDecor";
import {
  EMAIL,
  GITHUB_USER,
  LINKEDIN_URL,
  RESUME_URL,
  X_URL,
} from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      const rect = banner.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh * 0.78);
      const p = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - p, 3);

      if (lineOneRef.current) {
        lineOneRef.current.style.transform = `translate3d(${((1 - eased) * -58).toFixed(1)}px, 0, 0) rotate(${((1 - eased) * -3).toFixed(2)}deg)`;
      }
      if (lineTwoRef.current) {
        lineTwoRef.current.style.transform = `translate3d(${((1 - eased) * 58).toFixed(1)}px, 0, 0) rotate(${((1 - eased) * 3).toFixed(2)}deg)`;
      }
      if (photoRef.current) {
        photoRef.current.style.transform = `translate3d(${((1 - eased) * 44).toFixed(1)}px, ${((1 - eased) * 52).toFixed(1)}px, 0) rotate(${((1 - eased) * 4).toFixed(2)}deg)`;
      }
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      className="px-3 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto space-y-8">
        {/* Crumpled Paper + Torn Acid-Lime Closing Poster (mirrors Hero!) */}
        <div
          ref={bannerRef}
          className="relative slide-card crumpled-paper border border-[#E2DFD0] text-[#16100D] overflow-hidden min-h-[290px] sm:min-h-[390px] flex flex-col justify-between"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70 bg-cover bg-center mix-blend-multiply"
            style={{ backgroundImage: "url('/crumpled-paper.jpg')" }}
          />
          <LavenderBurst
            blur
            className="absolute top-6 left-[4%] w-[86px] h-[86px] sm:w-[116px] sm:h-[116px] opacity-85 -rotate-12"
          />

          <div className="relative z-20 flex items-center justify-between text-[12px] font-medium text-[#3B322C] px-6 sm:px-12 lg:px-16 pt-7 sm:pt-10">
            <span className="font-mono tracking-[0.18em] uppercase text-[11px] font-bold text-[#7B52D9]">
              06. Connect With Me
            </span>
            <span className="font-mono text-[12px] font-bold text-[#16100D]/75">
              &apos;26
            </span>
          </div>

          <div className="relative z-10 px-6 sm:px-12 lg:px-16 py-6 sm:py-8 lg:pr-[28%]">
            <h2
              className="font-display-chunky uppercase leading-[0.88] text-[#16100D]"
              style={{ fontSize: "clamp(42px, 7.6vw, 102px)" }}
            >
              <span
                ref={lineOneRef}
                className="block will-change-transform origin-left"
              >
                CONNECT
              </span>
              <span
                ref={lineTwoRef}
                className="block will-change-transform origin-left"
              >
                WITH ME
              </span>
            </h2>
            <p className="mt-4 text-[#3B322C] text-[14.5px] sm:text-[15.5px] max-w-md leading-relaxed font-medium">
              Open to SWE, AI &amp; Web3 internships, contract builds, and
              ecosystem collaborations.
            </p>
          </div>

          {/* Arpan's Real Cutout Peeking Playfully above the torn lime seam */}
          <div
            ref={photoRef}
            aria-hidden="true"
            className="hidden md:block absolute right-5 lg:right-12 bottom-[36px] w-[235px] lg:w-[295px] h-[82%] z-[15] pointer-events-none select-none will-change-transform"
          >
            <Image
              src="/arpan-hero.png"
              alt=""
              fill
              sizes="295px"
              className="object-contain object-bottom"
              style={{
                filter:
                  "contrast(1.06) drop-shadow(0 0 0 #FFFDF7) drop-shadow(3px 0 0 #FFFDF7) drop-shadow(-3px 0 0 #FFFDF7) drop-shadow(0 -3px 0 #FFFDF7) drop-shadow(0 16px 24px rgba(22,16,13,0.16))",
              }}
            />
          </div>

          {/* Torn Acid-Lime Bottom Strip */}
          <div className="relative z-20 mt-auto">
            <TornPaperEdge
              fill="#C8DC38"
              rimColor="#FAF9F3"
              side="bottom"
              variant="a"
              className="h-[28px] sm:h-[36px] -mb-px"
            />
            <div className="relative lime-cardstock px-6 sm:px-12 lg:px-16 py-4 flex flex-wrap items-center justify-between gap-3 text-[12px] font-semibold text-[#16100D]/85 overflow-hidden">
              <LavenderBurst className="absolute -right-10 -bottom-11 w-[92px] h-[92px] opacity-90" />
              <span className="relative z-10">
                Arpan Roy&apos;s Portfolio | Full-Stack, AI &amp; Web3 Engineer
              </span>
              <span className="relative z-10 font-mono">
                @arg05_06 · Kolkata, IN
              </span>
            </div>
          </div>
        </div>

        {/* Clean 3-Card Social Showcase (X, LinkedIn, Gmail) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* X Profile Card */}
          <ScrollReveal delay={0} direction="up" className="h-full">
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex flex-col slide-card border border-[#E2DFD0] paper-sheet p-3.5 transition-all duration-300 hover:border-[#A480F2] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/11] w-full rounded-[18px] overflow-hidden bg-[#16100D] border border-black/[0.06] mb-4">
                <Image
                  src="/socials/x-profile.png"
                  alt="Arpan Roy X profile screenshot"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="px-2 pb-1 flex flex-col flex-1 justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="w-7 h-7 rounded-full bg-[#16100D] flex items-center justify-center shrink-0">
                        <Image
                          src="/logos/social/x.svg"
                          alt=""
                          width={12}
                          height={12}
                          unoptimized
                        />
                      </span>
                      <h3 className="text-[17px] font-bold text-[#16100D]">
                        X
                      </h3>
                    </div>
                    <p className="font-mono text-[11.5px] text-[#655A52] mt-1">
                      @arg05_06
                    </p>
                  </div>

                  <span className="rounded-full bg-[#C8DC38] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#16100D] shrink-0">
                    Builder Arc
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E2DFD0] flex items-center justify-between">
                  <span className="text-[12px] text-[#524841]">
                    AI &amp; Web3 build logs
                  </span>
                  <span className="text-[12px] font-bold text-[#7B52D9] group-hover:translate-x-0.5 transition-transform">
                    Follow ↗
                  </span>
                </div>
              </div>
            </a>
          </ScrollReveal>

          {/* LinkedIn Profile Card */}
          <ScrollReveal delay={80} direction="up" className="h-full">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex flex-col slide-card border border-[#E2DFD0] paper-sheet p-3.5 transition-all duration-300 hover:border-[#A480F2] hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/11] w-full rounded-[18px] overflow-hidden bg-[#F4F3EB] border border-black/[0.06] mb-4">
                <Image
                  src="/socials/linkedin-profile.png"
                  alt="Arpan Roy LinkedIn profile screenshot"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="px-2 pb-1 flex flex-col flex-1 justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="w-7 h-7 rounded-full bg-[#16100D] flex items-center justify-center shrink-0">
                        <Image
                          src="/logos/social/linkedin.svg"
                          alt=""
                          width={12}
                          height={12}
                          unoptimized
                        />
                      </span>
                      <h3 className="text-[17px] font-bold text-[#16100D]">
                        LinkedIn
                      </h3>
                    </div>
                    <p className="font-mono text-[11.5px] text-[#655A52] mt-1">
                      Arpan Roy
                    </p>
                  </div>

                  <span className="rounded-full bg-[#C8DC38] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#16100D] shrink-0">
                    500+
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E2DFD0] flex items-center justify-between">
                  <span className="text-[12px] text-[#524841]">
                    Roles &amp; collaborations
                  </span>
                  <span className="text-[12px] font-bold text-[#7B52D9] group-hover:translate-x-0.5 transition-transform">
                    Connect ↗
                  </span>
                </div>
              </div>
            </a>
          </ScrollReveal>

          {/* Gmail Direct Card */}
          <ScrollReveal delay={160} direction="up" className="h-full">
            <div className="group h-full flex flex-col slide-card border border-[#E2DFD0] paper-sheet p-3.5 transition-all duration-300 hover:border-[#A480F2] hover:-translate-y-1.5">
              <div className="relative aspect-[16/11] w-full rounded-[18px] overflow-hidden bg-[#F4F2E8] border border-[#E2DFD0] mb-4 flex flex-col justify-between p-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#E2DFD0]">
                  <span className="text-[11px] font-bold text-[#16100D]">
                    New Message
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#C8DC38]" />
                    <span className="w-2 h-2 rounded-full bg-[#A480F2]" />
                    <span className="w-2 h-2 rounded-full bg-[#16100D]" />
                  </div>
                </div>

                <div className="space-y-2 py-2 flex-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="text-[#655A52] font-mono text-[10px]">
                      To
                    </span>
                    <span className="rounded-full bg-[#FFFDF7] border border-[#DDD9C8] px-2.5 py-0.5 font-mono text-[10px] text-[#16100D] truncate">
                      {EMAIL}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="text-[#655A52] font-mono text-[10px]">
                      Re
                    </span>
                    <span className="text-[11px] text-[#3B322C]">
                      Internship / Engineering role
                    </span>
                  </div>
                  <div className="pt-2 space-y-1.5">
                    <div className="h-1.5 w-[82%] rounded-full bg-[#A480F2]/35" />
                    <div className="h-1.5 w-[64%] rounded-full bg-[#C8DC38]/65" />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E2DFD0]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-[#16100D] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8FA310] animate-pulse" />
                    Replies within 24h
                  </span>
                  <span className="rounded-full bg-[#16100D] text-[#C8DC38] px-3 py-1 text-[10px] font-bold">
                    Send
                  </span>
                </div>
              </div>

              <div className="px-2 pb-1 flex flex-col flex-1 justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="w-7 h-7 rounded-full bg-[#16100D] text-[#C8DC38] flex items-center justify-center shrink-0">
                        <svg
                          viewBox="0 0 24 24"
                          width="13"
                          height="13"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                      </span>
                      <h3 className="text-[17px] font-bold text-[#16100D]">
                        Gmail
                      </h3>
                    </div>
                    <p className="font-mono text-[11px] text-[#655A52] mt-1 truncate">
                      {EMAIL}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#C8DC38] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#16100D] shrink-0">
                    Direct
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E2DFD0] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="rounded-full bg-[#F3F1E6] border border-[#DDD9C8] px-3 py-1 font-mono text-[10.5px] font-bold text-[#16100D] hover:bg-[#16100D] hover:text-[#C8DC38] hover:border-[#16100D] transition-colors cursor-pointer"
                  >
                    {copied ? "Copied ✓" : "Copy email"}
                  </button>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-[12px] font-bold text-[#7B52D9] hover:underline"
                  >
                    Open mail ↗
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Secondary Links Strip */}
        <ScrollReveal delay={180}>
          <div className="slide-card paper-sheet border border-[#E2DFD0] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#3B322C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C8DC38] ring-2 ring-[#16100D]/20 animate-pulse" />
              Open to SWE, AI &amp; Web3 roles · Kolkata, IN (IST)
            </p>
            <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-bold">
              <a
                href={GITHUB_USER}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#16100D] hover:text-[#7B52D9] transition-colors"
              >
                <Image
                  src="/logos/social/github.svg"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                  className="invert opacity-90"
                />
                GitHub ↗
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#16100D] text-[#C8DC38] px-4 py-1.5 text-[12px] font-bold hover:bg-[#2E2520] transition-colors"
              >
                Resume PDF ↗
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
