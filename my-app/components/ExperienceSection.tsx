"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollLine } from "@/components/ui/ScrollMotion";
import { EDUCATION, EXPERIENCE, RESUME_URL } from "@/data/portfolio";

export function ExperienceSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = railFillRef.current;
    if (!list || !fill) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.style.transform = "scaleY(1)";
      return;
    }

    let raf = 0;
    const update = () => {
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.72;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / Math.max(1, rect.height - 60))
      );
      fill.style.transform = `scaleY(${progress.toFixed(4)})`;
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

  return (
    <section
      id="experience"
      className="px-3 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto slide-card bg-white border-2 border-[#2E24F4]/12 overflow-hidden">
        {/* Electric Cobalt Slide Header */}
        <div className="bg-[#2E24F4] text-[#FFFDE8] px-6 sm:px-10 lg:px-12 py-8 sm:py-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFFDE8]/75 block mb-2">
              03. Experience &amp; Leadership
            </span>
            <h2
              className="font-display-chunky uppercase leading-[0.95] text-[#FFFDE8]"
              style={{ fontSize: "clamp(34px, 4.6vw, 56px)" }}
            >
              ROLES &amp; IMPACT
            </h2>
          </div>
          <p className="text-[#FFFDE8]/85 text-[14px] max-w-sm leading-relaxed">
            Founder, growth, ambassador, and campus leadership across AI, DeFi,
            cloud, and privacy-first Web3.
          </p>
        </div>

        <div className="p-5 sm:p-10 lg:p-12">
          {/* Scroll-Driven Cobalt Timeline Ledger */}
          <div ref={listRef} className="relative md:pl-8">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px] rounded-full bg-[#E8E8FA]"
            >
              <div
                ref={railFillRef}
                className="w-full h-full origin-top rounded-full bg-[#2E24F4]"
                style={{ transform: "scaleY(0)" }}
              />
            </div>

            {EXPERIENCE.map((item, i) => (
              <div key={item.id} className="relative">
                <ScrollReveal delay={i * 45} direction="up">
                  <article className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 items-start">
                    {/* Index + Date + Role Kind */}
                    <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-2">
                      <span className="font-display-chunky text-[20px] leading-none text-[#2E24F4]">
                        {String(i + 1).padStart(2, "0")}.
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#52526B]">
                        {item.current && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        )}
                        {item.period}
                      </span>
                      <span className="rounded-full bg-[#F2F2FD] border border-[#2E24F4]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2E24F4]">
                        {item.kind}
                      </span>
                    </div>

                    {/* Org + Details */}
                    <div className="md:col-span-9 flex items-start gap-4">
                      {item.logo ? (
                        <div className="w-11 h-11 shrink-0 rounded-xl bg-white border-2 border-[#DFDFF2] flex items-center justify-center p-1.5 overflow-hidden">
                          <Image
                            src={item.logo}
                            alt={`${item.org} logo`}
                            width={28}
                            height={28}
                            unoptimized
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-white font-mono font-bold text-[11px]"
                          style={{ backgroundColor: item.bgColor }}
                        >
                          {item.initials}
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mb-1">
                          <h3 className="text-[16.5px] font-bold text-[#0B0B14]">
                            {item.role}
                          </h3>
                          <span className="text-[14px] font-medium text-[#2E24F4]">
                            {item.org}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#52526B] leading-relaxed mb-2.5">
                          {item.summary}
                        </p>
                        <ul className="space-y-1">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-[13px] text-[#3F3F52] leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2E24F4] mt-2 shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
                <ScrollLine delay={i * 30} />
              </div>
            ))}
          </div>

          {/* Education Strip */}
          <ScrollReveal delay={100} direction="scale">
            <div className="mt-8 rounded-2xl bg-[#F2F2FD] border-2 border-[#2E24F4]/15 px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2E24F4] font-semibold mb-1">
                  Education
                </p>
                <p className="text-[15.5px] font-bold text-[#0B0B14]">
                  {EDUCATION.school}
                </p>
                <p className="text-[13px] text-[#3F3F52]">
                  {EDUCATION.degree} · {EDUCATION.period}
                </p>
              </div>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#2E24F4] text-[#FFFDE8] px-5 py-2.5 text-[12px] font-semibold hover:bg-[#1E16C9] hover:-translate-y-0.5 transition-all shrink-0 self-start md:self-auto shadow-[0_6px_18px_rgba(46,36,244,0.2)]"
              >
                View Resume PDF ↗
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
