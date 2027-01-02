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
            ? "py-2.5 bg-[#FAF9F3]/92 backdrop-blur-md border-b border-[#E2DFD0]"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className="font-display-chunky text-[20px] sm:text-[22px] leading-none text-[#16100D] hover:opacity-80 transition-opacity flex items-center"
          >
            ARPAN
            <span className="text-[#A480F2]">.</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center bg-[#FFFDF7]/95 backdrop-blur-md rounded-full p-1 border border-[#16100D]/12 shadow-[0_6px_20px_rgba(22,16,13,0.06)] gap-0.5"
          >
            {navLinks.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={
                    isActive
                      ? "bg-[#C8DC38] text-[#16100D] rounded-full px-4 py-1.5 text-[12px] font-bold transition-all duration-200 shadow-xs"
                      : "text-[#3B322C] hover:text-[#16100D] hover:bg-[#F3F1E5] rounded-full px-4 py-1.5 text-[12px] font-medium transition-all duration-200"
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
              className="bg-[#16100D] text-[#C8DC38] rounded-full px-4 sm:px-5 py-2 text-[12px] font-bold hover:bg-[#2E2520] hover:-translate-y-0.5 transition-all shadow-[0_6px_16px_rgba(22,16,13,0.16)]"
            >
              Resume ↗
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden w-9 h-9 rounded-full bg-[#FFFDF7] border border-[#16100D]/15 text-[#16100D] flex items-center justify-center shadow-xs hover:border-[#A480F2] transition-colors cursor-pointer"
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
            className="md:hidden max-w-[1280px] mx-auto mt-3 rounded-2xl bg-[#FFFDF7] border border-[#16100D]/12 shadow-[0_18px_40px_rgba(22,16,13,0.12)] p-2 grid grid-cols-2 gap-1.5 animate-art-fade"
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
                      ? "bg-[#C8DC38] text-[#16100D] rounded-xl px-4 py-2.5 text-[13px] font-bold text-center"
                      : "text-[#3B322C] hover:bg-[#F3F1E5] hover:text-[#16100D] rounded-xl px-4 py-2.5 text-[13px] font-medium text-center transition-colors"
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
