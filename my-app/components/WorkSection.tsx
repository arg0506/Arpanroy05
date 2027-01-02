"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  ScrollLine,
  ScrollParallax,
  ScrollTiltFrame,
} from "@/components/ui/ScrollMotion";
import { LavenderBurst, TornPaperEdge } from "@/components/ui/CollageDecor";
import {
  PROJECTS,
  GITHUB_USER,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const FILTERS: ProjectCategory[] = [
  "All",
  "Web3 & DeFi",
  "AI & Agents",
  "Full-Stack",
];

function ProjectCard({
  project,
  reversed,
}: {
  project: ProjectItem;
  reversed: boolean;
}) {
  const [showAlt, setShowAlt] = useState(false);
  const clipRef = useRef<HTMLDivElement>(null);
  const hasToggle = Boolean(project.secondaryImage);

  useEffect(() => {
    const el = clipRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("clip-reveal-active");
          obs.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <article className="slide-card paper-sheet border border-[#E2DFD0] p-5 sm:p-10 lg:p-12 overflow-hidden relative">
      {/* Subtle corner accent dot */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 ${
          reversed ? "-left-10" : "-right-10"
        } w-28 h-28 rounded-full opacity-[0.16] blur-2xl`}
        style={{ backgroundColor: reversed ? "#A480F2" : "#C8DC38" }}
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Real UI Screenshot Frame */}
        <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
          <ScrollTiltFrame>
            <div
              ref={clipRef}
              className="clip-reveal group relative aspect-[16/10] w-full rounded-2xl border-2 border-[#16100D]/12 bg-[#F3F1E6] overflow-hidden shadow-[0_14px_40px_rgba(22,16,13,0.09)] transition-all duration-300 hover:border-[#A480F2]"
            >
              <ScrollParallax
                range={16}
                scaleFrom={1.06}
                scaleTo={1.02}
                className="relative w-full h-full"
              >
                <div
                  key={showAlt ? `${project.id}-alt` : `${project.id}-main`}
                  className="relative w-full h-full animate-art-fade"
                >
                  <Image
                    src={
                      showAlt && project.secondaryImage
                        ? project.secondaryImage
                        : project.primaryImage
                    }
                    alt={
                      showAlt && project.secondaryAlt
                        ? project.secondaryAlt
                        : project.primaryAlt
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover ${
                      !showAlt && project.primaryPosition === "top"
                        ? "object-top"
                        : "object-center"
                    } transition-transform duration-500 group-hover:scale-[1.02]`}
                  />
                </div>
              </ScrollParallax>
            </div>
          </ScrollTiltFrame>

          {hasToggle && (
            <div className="mt-3.5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAlt(false)}
                className={`rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider border-2 transition-colors cursor-pointer ${
                  !showAlt
                    ? "bg-[#16100D] text-[#C8DC38] border-[#16100D] font-bold"
                    : "border-[#DDD9C8] bg-[#FFFDF7] text-[#524841] hover:border-[#A480F2] hover:text-[#16100D]"
                }`}
              >
                {project.primaryLabel ?? "Landing"}
              </button>
              <button
                type="button"
                onClick={() => setShowAlt(true)}
                className={`rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider border-2 transition-colors cursor-pointer ${
                  showAlt
                    ? "bg-[#16100D] text-[#C8DC38] border-[#16100D] font-bold"
                    : "border-[#DDD9C8] bg-[#FFFDF7] text-[#524841] hover:border-[#A480F2] hover:text-[#16100D]"
                }`}
              >
                {project.secondaryLabel ?? "View 2"}
              </button>
            </div>
          )}
        </div>

        {/* Bold Editorial Project Copy */}
        <ScrollReveal
          direction={reversed ? "left" : "right"}
          delay={80}
          className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-display-chunky text-[22px] leading-none text-[#A480F2]">
              {project.index}.
            </span>
            <span className="rounded-full bg-[#C8DC38] text-[#16100D] px-3 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase font-bold">
              {project.category}
            </span>
          </div>

          <h3
            className="font-display-chunky text-[#16100D] uppercase leading-[0.98] mb-2.5"
            style={{ fontSize: "clamp(30px, 3.3vw, 44px)" }}
          >
            {project.name}
          </h3>

          <p className="text-[#7B52D9] text-[15px] font-semibold leading-snug mb-2.5">
            {project.tagline}
          </p>

          <p className="text-[#3B322C] text-[14px] leading-relaxed mb-4">
            {project.description}
          </p>

          <ul className="space-y-2 mb-6">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[13px] text-[#3B322C] leading-relaxed"
              >
                <span className="w-2 h-2 rounded-full mt-1.5 shrink-0 bg-[#A480F2]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mb-7">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-[#F2EFE4] border border-[#DDD9C8] font-mono text-[10px] font-semibold text-[#16100D]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#16100D] text-[#C8DC38] px-5 py-2.5 text-[13px] font-bold hover:bg-[#2E2520] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_8px_22px_rgba(22,16,13,0.16)]"
            >
              Live Demo ↗
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] font-bold text-[#16100D] hover:text-[#7B52D9] transition-colors"
            >
              Source Code →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </article>
  );
}

export function WorkSection() {
  const [filter, setFilter] = useState<ProjectCategory>("All");

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroups.includes(filter));

  return (
    <section
      id="work"
      className="px-3 sm:px-6 lg:px-10 py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Crumpled Paper + Torn Acid-Lime Section Banner */}
        <ScrollReveal direction="up">
          <div className="slide-card overflow-hidden border border-[#E2DFD0] bg-[#FAF9F3] mb-8">
            <div className="relative crumpled-paper px-6 sm:px-10 lg:px-12 pt-8 sm:pt-10 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-65 bg-cover bg-center mix-blend-multiply"
                style={{ backgroundImage: "url('/crumpled-paper.jpg')" }}
              />
              <LavenderBurst
                blur
                className="absolute -top-9 -left-9 w-[84px] h-[84px] sm:w-[108px] sm:h-[108px] opacity-80"
              />
              <LavenderBurst className="hidden sm:block absolute right-6 -top-8 w-[90px] h-[90px] opacity-90 rotate-12" />

              <div className="relative z-10">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#7B52D9] font-bold block mb-2">
                  02. Selected Work
                </span>
                <h2
                  className="font-display-chunky uppercase leading-[0.95] text-[#16100D]"
                  style={{ fontSize: "clamp(36px, 5vw, 62px)" }}
                >
                  MY{" "}
                  <span className="inline-block -rotate-2 text-[#16100D]">
                    PROJECTS
                  </span>
                </h2>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="flex flex-wrap items-center gap-1 bg-[#16100D] rounded-full p-1 shadow-md"
                >
                  {FILTERS.map((cat) => {
                    const active = filter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(cat)}
                        className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#C8DC38] text-[#16100D]"
                            : "text-[#F7F6EE]/85 hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={GITHUB_USER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[12px] font-bold text-[#16100D] hover:text-[#7B52D9] shrink-0"
                >
                  <Image
                    src="/logos/social/github.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="invert opacity-90"
                  />
                  All repos ↗
                </a>
              </div>
            </div>

            <div className="relative -mt-px">
              <TornPaperEdge
                fill="#C8DC38"
                rimColor="#FAF9F3"
                side="bottom"
                variant="a"
                className="h-[22px] sm:h-[26px] -mb-px"
              />
              <div className="lime-cardstock h-5 sm:h-6" />
            </div>
          </div>
        </ScrollReveal>

        <ScrollLine color="bg-[#16100D]/15" className="mb-8" />

        <div className="space-y-7 sm:space-y-9">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
