"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollLine, ScrollTiltFrame } from "@/components/ui/ScrollMotion";
import { LavenderBurst } from "@/components/ui/CollageDecor";
import { RESUME_URL } from "@/data/portfolio";

export function ResumeSection() {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeModal = () => {
    setOpen(false);
    setZoomed(false);
  };

  return (
    <section
      id="resume"
      className="px-3 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto slide-card lime-cardstock border border-[#B2C626] p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative overflow-hidden">
        <LavenderBurst className="absolute -left-10 -bottom-10 w-[132px] h-[132px] sm:w-[164px] sm:h-[164px] opacity-90 -rotate-12" />
        <LavenderBurst
          blur
          className="hidden sm:block absolute -top-8 right-[26%] w-[104px] h-[104px] opacity-75 rotate-[16deg]"
        />

        {/* Left: Crisp Overview & Actions */}
        <div className="lg:col-span-5 relative z-10">
          <ScrollReveal direction="left">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#16100D]/75 font-bold block mb-2">
              05. Resume
            </span>
            <h2
              className="font-display-chunky uppercase text-[#16100D] leading-[0.95] mb-5"
              style={{ fontSize: "clamp(36px, 4.6vw, 56px)" }}
            >
              MY RESUME
            </h2>
            <p className="text-[#2D251F] text-[15px] leading-relaxed mb-7 max-w-md font-medium">
              A concise one-page summary of my education, shipped AI &amp; Web3
              builds, ambassador roles, and technical skills. Click the sheet to
              view it fullscreen.
            </p>
          </ScrollReveal>

          <ScrollLine color="bg-[#16100D]/15" className="mb-6" />

          <ScrollReveal delay={80}>
            <div className="grid grid-cols-2 gap-5 mb-8 text-[13px]">
              <div>
                <p className="text-[14px] font-bold text-[#7B52D9] mb-0.5">
                  Format
                </p>
                <p className="font-bold text-[#16100D]">PDF · 1 Page</p>
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#7B52D9] mb-0.5">
                  Updated
                </p>
                <p className="font-bold text-[#16100D]">2026</p>
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#7B52D9] mb-0.5">
                  Degree
                </p>
                <p className="font-bold text-[#16100D]">B.Tech, GCELT &apos;29</p>
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#7B52D9] mb-0.5">
                  Focus
                </p>
                <p className="font-bold text-[#16100D]">Full-Stack · AI · Web3</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#16100D] text-[#FFFDF7] px-6 py-3 text-[13px] font-bold shadow-[0_8px_22px_rgba(22,16,13,0.18)] hover:bg-[#2E2520] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6" />
                  <path d="M9 21H3v-6" />
                  <path d="m21 3-7 7" />
                  <path d="m3 21 7-7" />
                </svg>
                Open fullscreen
              </button>
              <a
                href={RESUME_URL}
                download="Arpan_Roy_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7] border-2 border-[#16100D] text-[#16100D] px-6 py-3 text-[13px] font-bold hover:bg-[#A480F2] hover:border-[#A480F2] hover:text-[#FFFDF7] hover:-translate-y-0.5 transition-all"
              >
                Download PDF ↓
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Right: Clickable Resume Paper Card */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end relative z-10">
          <ScrollTiltFrame className="w-full max-w-[460px]">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open Arpan Roy resume fullscreen"
              className="group relative block w-full rounded-2xl border-2 border-[#16100D]/15 paper-sheet p-3 sm:p-4 shadow-[0_24px_60px_rgba(22,16,13,0.18)] transition-all duration-300 hover:border-[#A480F2] hover:-translate-y-1 cursor-pointer text-left"
            >
              <div className="relative aspect-[1/1.38] w-full rounded-xl overflow-hidden bg-white border border-black/[0.06]">
                <Image
                  src="/resume-preview.png"
                  alt="Arpan Roy resume preview"
                  fill
                  sizes="(max-width: 1024px) 92vw, 460px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-[#16100D]/0 group-hover:bg-[#16100D]/22 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 rounded-full bg-[#16100D] text-[#C8DC38] px-4 py-2 text-[12px] font-bold shadow-lg">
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
                      <path d="M15 3h6v6" />
                      <path d="M9 21H3v-6" />
                      <path d="m21 3-7 7" />
                      <path d="m3 21 7-7" />
                    </svg>
                    Click to expand
                  </span>
                </div>
              </div>

              <div className="mt-3 px-1 flex items-center justify-between font-mono text-[10px] text-[#524841]">
                <span>Arpanroy_resumeup.pdf</span>
                <span className="text-[#7B52D9] font-bold">Expand ⤢</span>
              </div>
            </button>
          </ScrollTiltFrame>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Arpan Roy Resume Fullscreen Viewer"
          className="fixed inset-0 z-50 bg-[#16100D]/88 backdrop-blur-md flex flex-col animate-art-fade"
          onClick={closeModal}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-white/15 bg-[#16100D]/80"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-[13px] font-bold text-[#F7F6EE] truncate">
                Arpan Roy — Resume
              </span>
              <span className="hidden sm:inline font-mono text-[10px] text-[#F7F6EE]/60">
                1 page · PDF
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {zoomed ? "Fit width" : "Zoom 140%"}
              </button>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11.5px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                Open PDF ↗
              </a>
              <a
                href={RESUME_URL}
                download="Arpan_Roy_Resume.pdf"
                className="rounded-full bg-[#C8DC38] text-[#16100D] px-4 py-1.5 text-[11.5px] font-bold hover:bg-[#D5E949] transition-colors"
              >
                Download ↓
              </a>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close resume modal"
                className="ml-1 w-9 h-9 rounded-full border border-white/25 bg-white/10 text-white text-[18px] leading-none flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-5 sm:p-10 flex justify-center items-start"
            onClick={closeModal}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ${
                zoomed ? "w-full max-w-[1160px]" : "w-full max-w-[820px]"
              }`}
            >
              <Image
                src="/resume-preview.png"
                alt="Arpan Roy full resume"
                width={1700}
                height={2200}
                priority
                className="w-full h-auto block select-text"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
