"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  ScrollLine,
  ScrollParallax,
  ScrollTiltFrame,
} from "@/components/ui/ScrollMotion";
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
    <article className="slide-card bg-white border-2 border-[#2E24F4]/12 p-5 sm:p-10 lg:p-12 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Real UI Screenshot Frame */}
        <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
          <ScrollTiltFrame>
            <div
              ref={clipRef}
              className="clip-reveal group relative aspect-[16/10] w-full rounded-2xl border-2 border-[#2E24F4]/15 bg-[#F2F2FD] overflow-hidden shadow-[0_14px_40px_rgba(46,36,244,0.1)] transition-all duration-300 hover:border-[#2E24F4]/50"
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
                    ? "bg-[#2E24F4] text-[#FFFDE8] border-[#2E24F4] font-semibold"
                    : "border-[#DFDFF2] bg-white text-[#52526B] hover:border-[#2E24F4] hover:text-[#2E24F4]"
                }`}
              >
                {project.primaryLabel ?? "Landing"}
              </button>
              <button
                type="button"
                onClick={() => setShowAlt(true)}
                className={`rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider border-2 transition-colors cursor-pointer ${
                  showAlt
                    ? "bg-[#2E24F4] text-[#FFFDE8] border-[#2E24F4] font-semibold"
                    : "border-[#DFDFF2] bg-white text-[#52526B] hover:border-[#2E24F4] hover:text-[#2E24F4]"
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
            <span className="font-display-chunky text-[20px] leading-none text-[#2E24F4]">
              {project.index}.
            </span>
            <span className="rounded-full bg-[#2E24F4] text-[#FFFDE8] px-3 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase font-medium">
              {project.category}
            </span>
          </div>

          <h3
            className="font-display-chunky text-[#0B0B14] uppercase leading-[0.98] mb-2.5"
            style={{ fontSize: "clamp(30px, 3.3vw, 44px)" }}
          >
            {project.name}
          </h3>

          <p className="text-[#2E24F4] text-[15px] font-semibold leading-snug mb-2.5">
            {project.tagline}
          </p>

          <p className="text-[#3F3F52] text-[14px] leading-relaxed mb-4">
            {project.description}
          </p>

          <ul className="space-y-2 mb-6">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-[13px] text-[#3F3F52] leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[#2E24F4]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mb-7">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-[#F2F2FD] border border-[#2E24F4]/15 font-mono text-[10px] font-medium text-[#2E24F4]"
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
              className="rounded-full bg-[#2E24F4] text-[#FFFDE8] px-5 py-2.5 text-[13px] font-semibold hover:bg-[#1E16C9] hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_8px_22px_rgba(46,36,244,0.2)]"
            >
              Live Demo ↗
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#0B0B14] hover:text-[#2E24F4] transition-colors"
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
        {/* Bold Cobalt Section Header Banner */}
        <ScrollReveal direction="up">
          <div className="slide-card bg-[#2E24F4] text-[#FFFDE8] px-6 sm:px-10 lg:px-12 py-8 sm:py-10 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFFDE8]/75 block mb-2">
                02. Selected Work
              </span>
              <h2
                className="font-display-chunky uppercase leading-[0.95] text-[#FFFDE8]"
                style={{ fontSize: "clamp(36px, 5vw, 62px)" }}
              >
                MY PROJECTS
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full p-1"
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
                      className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#FFFDE8] text-[#2E24F4]"
                          : "text-[#FFFDE8]/85 hover:text-white"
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
                className="inline-flex items-center gap-2 font-mono text-[12px] text-[#FFFDE8] hover:underline shrink-0"
              >
                <Image
                  src="/logos/social/github.svg"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
                All repos ↗
              </a>
            </div>
          </div>
        </ScrollReveal>

        <ScrollLine color="bg-[#2E24F4]/25" className="mb-8" />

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
