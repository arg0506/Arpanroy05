"use client";

export function Footer() {
  return (
    <footer className="px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#524841]">
        <span className="font-medium">© 2026 Arpan Roy · Kolkata, IN</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full bg-[#16100D] text-[#C8DC38] px-4 py-1.5 text-[12px] font-bold hover:bg-[#A480F2] hover:text-[#FFFDF7] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
