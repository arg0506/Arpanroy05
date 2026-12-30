"use client";

import { useState, useEffect } from "react";
import { ScrollProgressBar } from "@/components/ui/ScrollMotion";
import { RESUME_URL } from "@/data/portfolio";

const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Connect" },
];

export function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -45% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`fixed top-0 inset-x-0 z-40 px-4 sm:px-6 lg:px-10 transition-all duration-300 ${
          scrolled || menuOpen
            ? "py-2.5 bg-[#FDFDFF]/92 backdrop-blur-md border-b border-[#DFDFF2]"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className="font-display-chunky text-[20px] sm:text-[22px] leading-none text-[#2E24F4] hover:opacity-80 transition-opacity"
          >
            ARPAN<span className="text-[#0B0B14]">.</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center bg-white/95 backdrop-blur-md rounded-full p-1 border border-[#2E24F4]/15 shadow-[0_6px_20px_rgba(46,36,244,0.07)] gap-0.5"
          >
            {navLinks.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={
                    isActive
                      ? "bg-[#2E24F4] text-[#FFFDE8] rounded-full px-4 py-1.5 text-[12px] font-semibold transition-all duration-200"
                      : "text-[#3F3F52] hover:text-[#2E24F4] rounded-full px-4 py-1.5 text-[12px] font-medium transition-all duration-200"
                  }
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2E24F4] text-[#FFFDE8] rounded-full px-4 sm:px-5 py-2 text-[12px] font-semibold hover:bg-[#1E16C9] hover:-translate-y-0.5 transition-all shadow-[0_6px_16px_rgba(46,36,244,0.2)]"
            >
              Resume ↗
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden w-9 h-9 rounded-full bg-white border border-[#DFDFF2] text-[#0B0B14] flex items-center justify-center shadow-xs hover:border-[#2E24F4] transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <>
                    <path d="M6 6l12 12" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden max-w-[1280px] mx-auto mt-3 rounded-2xl bg-white border border-[#DFDFF2] shadow-[0_18px_40px_rgba(24,20,120,0.12)] p-2 grid grid-cols-2 gap-1.5 animate-art-fade"
          >
            {navLinks.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={
                    isActive
                      ? "bg-[#2E24F4] text-[#FFFDE8] rounded-xl px-4 py-2.5 text-[13px] font-semibold text-center"
                      : "text-[#3F3F52] hover:bg-[#F2F2FD] hover:text-[#2E24F4] rounded-xl px-4 py-2.5 text-[13px] font-medium text-center transition-colors"
                  }
                >
                  {label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
