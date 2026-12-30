"use client";

export function Footer() {
  return (
    <footer className="px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-[#52526B]">
        <span>© 2026 Arpan Roy · Kolkata, IN</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full bg-[#2E24F4] text-[#FFFDE8] px-4 py-1.5 text-[12px] font-semibold hover:bg-[#1E16C9] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
