"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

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
  makeShell("frontend", "Frontend", "#2E24F4", 34, "24s", false, 0, [
    { name: "Next.js", logo: "/logos/tech/nextjs.svg", color: "#111111" },
    { name: "React 19", logo: "/logos/tech/react.svg", color: "#0284C7" },
    { name: "TypeScript", logo: "/logos/tech/typescript.svg", color: "#2563EB" },
    { name: "Tailwind CSS", logo: "/logos/tech/tailwindcss.svg", color: "#0891B2" },
    { name: "JavaScript", badge: "JS", badgeBg: "#F5C518", badgeInk: "#0B0B14", color: "#CA8A04" },
  ]),
  makeShell("backend", "Backend & AI", "#059669", 55, "34s", true, 18, [
    { name: "Python", logo: "/logos/tech/python.svg", color: "#2563EB" },
    { name: "FastAPI", logo: "/logos/tech/fastapi.svg", color: "#059669" },
    { name: "Node.js", logo: "/logos/tech/nodejs.svg", color: "#16A34A" },
    { name: "SQLite", logo: "/logos/tech/sqlite.svg", color: "#2563EB" },
    { name: "Gemini AI", logo: "/logos/tech/openai.svg", color: "#111111" },
    { name: "Supabase", badge: "SB", badgeBg: "#10B981", badgeInk: "#FFFFFF", color: "#059669" },
  ]),
  makeShell("tools", "Engineering & Data", "#0B0B14", 76, "44s", false, 10, [
    { name: "GitHub", logo: "/logos/tech/github.svg", color: "#111111" },
    { name: "Socket.io", badge: "IO", badgeBg: "#0B0B14", badgeInk: "#FFFDE8", color: "#0B0B14" },
    { name: "Express", badge: "EX", badgeBg: "#27272A", badgeInk: "#FFFFFF", color: "#3F3F46" },
    { name: "Firebase", badge: "FB", badgeBg: "#F59E0B", badgeInk: "#111111", color: "#D97706" },
    { name: "Vite", badge: "VT", badgeBg: "#2E24F4", badgeInk: "#FFFDE8", color: "#2E24F4" },
    { name: "C", badge: "C", badgeBg: "#3B82F6", badgeInk: "#FFFFFF", color: "#2563EB" },
  ]),
  makeShell("web3", "Web3 & Chains", "#7C3AED", 97, "56s", true, 5, [
    { name: "Solana", logo: "/logos/tech/solana.svg", color: "#111111" },
    { name: "Base", logo: "/logos/tech/base.png", color: "#2563EB", roundCrop: true },
    { name: "Bittensor 11", logo: "/logos/tech/bittensor.svg", color: "#111111" },
    { name: "Stellar", logo: "/logos/tech/stellar.svg", color: "#111111" },
    { name: "NEAR", logo: "/logos/tech/near.svg", color: "#059669" },
    { name: "Midnight", logo: "/logos/tech/midnight.jpg", color: "#2563EB", roundCrop: true },
    { name: "Foundry", logo: "/logos/tech/foundry.png", color: "#D97706", roundCrop: true },
    { name: "Solidity", badge: "SL", badgeBg: "#3F3F46", badgeInk: "#FFFFFF", color: "#3F3F46" },
    { name: "Hardhat", badge: "HH", badgeBg: "#F5C518", badgeInk: "#0B0B14", color: "#CA8A04" },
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
      <div className="max-w-[1280px] mx-auto slide-card border-2 border-[#2E24F4]/12 overflow-hidden bg-white">
        {/* Bold Cobalt Slide Header (mirrors "SKILLS & EXPERTISE" slide) */}
        <div className="bg-[#2E24F4] text-[#FFFDE8] px-6 sm:px-10 lg:px-12 py-8 sm:py-10 text-center">
          <ScrollReveal direction="up">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFFDE8]/75 mb-2">
              04. Tech Stack
            </p>
            <h2
              className="font-display-chunky uppercase leading-[0.95] text-[#FFFDE8] mb-3"
              style={{ fontSize: "clamp(32px, 5vw, 58px)" }}
            >
              SKILLS &amp; EXPERTISE
            </h2>
            <p className="text-[#FFFDE8]/85 text-[14px] max-w-lg mx-auto">
              Hover to pause — click any node or shell pill below to inspect all{" "}
              {TOTAL_SKILLS} languages, frameworks, and protocols.
            </p>
          </ScrollReveal>
        </div>

        {/* Big Full-Coverage Atomic Model on Crisp White Canvas */}
        <div className="px-4 sm:px-8 lg:px-12 py-10 sm:py-14 bg-white">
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
                          ? "#E4E4F0"
                          : `${shell.color}55`,
                        opacity: shellDimmed ? 0.22 : 1,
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
                                borderColor: isActive ? el.color : "#DFDFF2",
                                backgroundColor: el.badge ? el.badgeBg : "#FFFFFF",
                                color: el.badge ? el.badgeInk : undefined,
                              } as React.CSSProperties
                            }
                            className={`orbit-electron-upright w-[26px] h-[26px] sm:w-10 sm:h-10 md:w-[46px] md:h-[46px] rounded-full border-2 flex items-center justify-center shadow-[0_6px_16px_rgba(46,36,244,0.12)] cursor-pointer transition-all duration-200 ${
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

              {/* Nucleus: Arpan's Portrait inside Cobalt Ring */}
              <div className="relative z-20 w-[72px] h-[72px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] rounded-full p-1.5 bg-white border-2 border-[#2E24F4] shadow-[0_14px_40px_rgba(46,36,244,0.28)]">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#2E24F4]">
                  <Image
                    src="/arpan-hero.png"
                    alt="Arpan Roy"
                    fill
                    sizes="120px"
                    className="object-cover object-top scale-115 contrast-115 select-none pointer-events-none"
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
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold border-2 transition-colors cursor-pointer ${
                  activeShell === null
                    ? "bg-[#2E24F4] text-[#FFFDE8] border-[#2E24F4]"
                    : "bg-white text-[#3F3F52] border-[#DFDFF2] hover:border-[#2E24F4] hover:text-[#2E24F4]"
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
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold border-2 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#2E24F4] text-[#FFFDE8] border-[#2E24F4]"
                        : "bg-white text-[#3F3F52] border-[#DFDFF2] hover:border-[#2E24F4] hover:text-[#2E24F4]"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/60"
                      style={{ backgroundColor: shell.color }}
                    />
                    {shell.label} ({shell.electrons.length})
                  </button>
                );
              })}
            </div>

            <div className="h-9 flex items-center justify-center">
              {selected ? (
                <p className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#2E24F4]/25 bg-[#F2F2FD] px-4 py-1.5 font-mono text-[11.5px] text-[#0B0B14]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: selected.color }}
                  />
                  <span className="font-bold">{selected.name}</span>
                  <span className="text-[#2E24F4]">· {selected.group}</span>
                </p>
              ) : (
                <p className="font-mono text-[11px] text-[#64647A]">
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
