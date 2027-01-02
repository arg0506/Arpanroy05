"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LavenderBurst, TornPaperEdge } from "@/components/ui/CollageDecor";

interface Electron {
  name: string;
  angle: number;
  logo?: string;
  badge?: string;
  badgeBg?: string;
  badgeInk?: string;
  color: string;
  group: string;
  roundCrop?: boolean;
}

interface Shell {
  id: string;
  label: string;
  color: string;
  sizePercent: number;
  duration: string;
  reverse?: boolean;
  electrons: Electron[];
}

function makeShell(
  id: string,
  label: string,
  color: string,
  sizePercent: number,
  duration: string,
  reverse: boolean,
  offsetDeg: number,
  items: Omit<Electron, "angle" | "group">[]
): Shell {
  const step = 360 / items.length;
  return {
    id,
    label,
    color,
    sizePercent,
    duration,
    reverse,
    electrons: items.map((item, idx) => ({
      ...item,
      group: label,
      angle: offsetDeg + idx * step,
    })),
  };
}

const SHELLS: Shell[] = [
  makeShell("frontend", "Frontend", "#A480F2", 34, "24s", false, 0, [
    { name: "Next.js", logo: "/logos/tech/nextjs.svg", color: "#16100D" },
    { name: "React 19", logo: "/logos/tech/react.svg", color: "#0284C7" },
    { name: "TypeScript", logo: "/logos/tech/typescript.svg", color: "#2563EB" },
    { name: "Tailwind CSS", logo: "/logos/tech/tailwindcss.svg", color: "#0891B2" },
    { name: "JavaScript", badge: "JS", badgeBg: "#C8DC38", badgeInk: "#16100D", color: "#8FA310" },
  ]),
  makeShell("backend", "Backend & AI", "#8FA310", 55, "34s", true, 18, [
    { name: "Python", logo: "/logos/tech/python.svg", color: "#2563EB" },
    { name: "FastAPI", logo: "/logos/tech/fastapi.svg", color: "#059669" },
    { name: "Node.js", logo: "/logos/tech/nodejs.svg", color: "#16A34A" },
    { name: "SQLite", logo: "/logos/tech/sqlite.svg", color: "#2563EB" },
    { name: "Gemini AI", logo: "/logos/tech/openai.svg", color: "#16100D" },
    { name: "Supabase", badge: "SB", badgeBg: "#10B981", badgeInk: "#FFFFFF", color: "#059669" },
  ]),
  makeShell("tools", "Engineering & Data", "#16100D", 76, "44s", false, 10, [
    { name: "GitHub", logo: "/logos/tech/github.svg", color: "#16100D" },
    { name: "Socket.io", badge: "IO", badgeBg: "#16100D", badgeInk: "#C8DC38", color: "#16100D" },
    { name: "Express", badge: "EX", badgeBg: "#3B322C", badgeInk: "#FFFFFF", color: "#3B322C" },
    { name: "Firebase", badge: "FB", badgeBg: "#F59E0B", badgeInk: "#16100D", color: "#D97706" },
    { name: "Vite", badge: "VT", badgeBg: "#A480F2", badgeInk: "#FFFDF7", color: "#7B52D9" },
    { name: "C", badge: "C", badgeBg: "#3B82F6", badgeInk: "#FFFFFF", color: "#2563EB" },
  ]),
  makeShell("web3", "Web3 & Chains", "#7B52D9", 97, "56s", true, 5, [
    { name: "Solana", logo: "/logos/tech/solana.svg", color: "#16100D" },
    { name: "Base", logo: "/logos/tech/base.png", color: "#2563EB", roundCrop: true },
    { name: "Bittensor 11", logo: "/logos/tech/bittensor.svg", color: "#16100D" },
    { name: "Stellar", logo: "/logos/tech/stellar.svg", color: "#16100D" },
    { name: "NEAR", logo: "/logos/tech/near.svg", color: "#059669" },
    { name: "Midnight", logo: "/logos/tech/midnight.jpg", color: "#2563EB", roundCrop: true },
    { name: "Foundry", logo: "/logos/tech/foundry.png", color: "#D97706", roundCrop: true },
    { name: "Solidity", badge: "SL", badgeBg: "#3F3F46", badgeInk: "#FFFFFF", color: "#3F3F46" },
    { name: "Hardhat", badge: "HH", badgeBg: "#C8DC38", badgeInk: "#16100D", color: "#8FA310" },
  ]),
];

const TOTAL_SKILLS = SHELLS.reduce((sum, s) => sum + s.electrons.length, 0);

export function SkillsSection() {
  const [selected, setSelected] = useState<Electron | null>(null);
  const [activeShell, setActiveShell] = useState<string | null>(null);
  const orbitDriftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = orbitDriftRef.current;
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
      const y = (0.5 - progress) * 34;
      const scale = 0.91 + Math.sin(progress * Math.PI) * 0.09;
      const rot = (progress - 0.5) * 18;
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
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
      id="skills"
      className="px-3 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto slide-card border border-[#E2DFD0] overflow-hidden paper-sheet">
        {/* Crumpled Paper Slide Header with Torn Acid-Lime Seam */}
        <div className="relative crumpled-paper px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10 pb-6 text-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-65 bg-cover bg-center mix-blend-multiply"
            style={{ backgroundImage: "url('/crumpled-paper.jpg')" }}
          />
          <LavenderBurst
            blur
            className="absolute -top-6 left-[6%] w-[90px] h-[90px] sm:w-[116px] sm:h-[116px] opacity-85 -rotate-12"
          />
          <LavenderBurst className="hidden sm:block absolute -bottom-8 right-[5%] w-[98px] h-[98px] opacity-90 rotate-12" />

          <ScrollReveal direction="up" className="relative z-10">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7B52D9] font-bold mb-2">
              04. Tech Stack
            </p>
            <h2
              className="font-display-chunky uppercase leading-[0.95] text-[#16100D] mb-3"
              style={{ fontSize: "clamp(32px, 5vw, 58px)" }}
            >
              SKILLS &amp; EXPERTISE
            </h2>
            <p className="text-[#3B322C] text-[14px] max-w-lg mx-auto">
              Hover to pause — click any node or shell pill below to inspect all{" "}
              {TOTAL_SKILLS} languages, frameworks, and protocols.
            </p>
          </ScrollReveal>
        </div>

        <div className="relative -mt-px">
          <TornPaperEdge
            fill="#C8DC38"
            rimColor="#FAF9F3"
            side="bottom"
            variant="a"
            className="h-[20px] sm:h-[26px] -mb-px"
          />
          <div className="lime-cardstock h-4 sm:h-5" />
        </div>

        {/* Big Full-Coverage Atomic Model on Warm Paper Canvas */}
        <div className="px-4 sm:px-8 lg:px-12 py-10 sm:py-14 paper-sheet relative overflow-hidden">
          <div
            ref={orbitDriftRef}
            className="mx-auto w-full max-w-[680px] will-change-transform p-4 sm:p-6"
          >
            <div className="atom-stage relative mx-auto w-full aspect-square flex items-center justify-center">
              {SHELLS.map((shell) => {
                const shellDimmed = activeShell !== null && activeShell !== shell.id;
                return (
                  <div
                    key={shell.id}
                    style={
                      {
                        width: `${shell.sizePercent}%`,
                        height: `${shell.sizePercent}%`,
                        borderColor: shellDimmed
                          ? "#E6E3D5"
                          : `${shell.color}70`,
                        opacity: shellDimmed ? 0.24 : 1,
                        "--orbit-dur": shell.duration,
                        "--orbit-dir": shell.reverse ? "reverse" : "normal",
                      } as React.CSSProperties
                    }
                    className="orbit-ring absolute rounded-full border-2 border-dashed transition-opacity duration-300"
                  >
                    {shell.electrons.map((el) => {
                      const rad = (el.angle * Math.PI) / 180;
                      const x = (50 + 50 * Math.cos(rad)).toFixed(4);
                      const y = (50 + 50 * Math.sin(rad)).toFixed(4);
                      const isActive = selected?.name === el.name;

                      return (
                        <div
                          key={el.name}
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            transform: "translate(-50%, -50%)",
                          }}
                          className="absolute"
                        >
                          <button
                            type="button"
                            aria-label={`${el.name} (${el.group})`}
                            title={el.name}
                            onClick={() => setSelected(el)}
                            onMouseEnter={() => setSelected(el)}
                            style={
                              {
                                "--orbit-dur": shell.duration,
                                "--orbit-dir": shell.reverse ? "reverse" : "normal",
                                borderColor: isActive ? el.color : "#DDD9C8",
                                backgroundColor: el.badge ? el.badgeBg : "#FFFDF7",
                                color: el.badge ? el.badgeInk : undefined,
                              } as React.CSSProperties
                            }
                            className={`orbit-electron-upright w-[26px] h-[26px] sm:w-10 sm:h-10 md:w-[46px] md:h-[46px] rounded-full border-2 flex items-center justify-center shadow-[0_6px_16px_rgba(22,16,13,0.1)] cursor-pointer transition-all duration-200 ${
                              isActive ? "scale-125 shadow-xl z-30" : "hover:scale-115"
                            } ${el.roundCrop ? "overflow-hidden p-0.5" : el.badge ? "" : "p-1.5 sm:p-2"}`}
                          >
                            {el.logo ? (
                              <Image
                                src={el.logo}
                                alt={el.name}
                                width={28}
                                height={28}
                                unoptimized
                                className={`w-full h-full ${
                                  el.roundCrop ? "object-cover rounded-full" : "object-contain"
                                } select-none pointer-events-none`}
                              />
                            ) : (
                              <span className="font-mono text-[9px] sm:text-[10.5px] font-bold tracking-tight select-none pointer-events-none">
                                {el.badge}
                              </span>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                );
              })}

              {/* Nucleus: Arpan's Portrait inside Lime + Lavender Ring */}
              <div className="relative z-20 w-[72px] h-[72px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] rounded-full p-1.5 bg-[#FFFDF7] border-[3px] border-[#A480F2] shadow-[0_14px_40px_rgba(22,16,13,0.18)]">
                <div className="relative w-full h-full rounded-full overflow-hidden lime-cardstock">
                  <Image
                    src="/arpan-hero.png"
                    alt="Arpan Roy"
                    fill
                    sizes="120px"
                    className="object-cover object-top scale-115 contrast-110 select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Shell Filter Pills + Active Node Readout */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveShell(null)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-bold border-2 transition-colors cursor-pointer ${
                  activeShell === null
                    ? "bg-[#16100D] text-[#C8DC38] border-[#16100D]"
                    : "bg-[#FFFDF7] text-[#3B322C] border-[#DDD9C8] hover:border-[#A480F2] hover:text-[#16100D]"
                }`}
              >
                All ({TOTAL_SKILLS})
              </button>
              {SHELLS.map((shell) => {
                const active = activeShell === shell.id;
                return (
                  <button
                    key={shell.id}
                    type="button"
                    onClick={() => setActiveShell(active ? null : shell.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-bold border-2 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#16100D] text-[#C8DC38] border-[#16100D]"
                        : "bg-[#FFFDF7] text-[#3B322C] border-[#DDD9C8] hover:border-[#A480F2] hover:text-[#16100D]"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/70"
                      style={{ backgroundColor: shell.color }}
                    />
                    {shell.label} ({shell.electrons.length})
                  </button>
                );
              })}
            </div>

            <div className="h-9 flex items-center justify-center">
              {selected ? (
                <p className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#A480F2]/45 bg-[#F4F0FE] px-4 py-1.5 font-mono text-[11.5px] text-[#16100D]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: selected.color }}
                  />
                  <span className="font-bold">{selected.name}</span>
                  <span className="text-[#7B52D9] font-semibold">· {selected.group}</span>
                </p>
              ) : (
                <p className="font-mono text-[11px] text-[#655A52]">
                  {TOTAL_SKILLS} skills revolving across 4 shells
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
