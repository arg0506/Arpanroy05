# Arpan Roy — Portfolio

A bold, responsive developer portfolio for **Arpan Roy** (Full-Stack, AI & Web3 Engineer), designed in an electric cobalt (`#2E24F4`), cream (`#FFFDE8`), and graph-paper editorial slide-deck style with 60fps scroll-driven motion throughout.

---

## Features

- **3D Laptop-Opening Loader (`LaptopLoader.tsx`):** A cinematic intro where a matte-aluminum 3D laptop with the `A.` brand mark swings open, boots the `ARPAN ROY` display, and zooms straight through the screen into the live site. Includes a `Skip →` control and honors `prefers-reduced-motion`.
- **Kinetic Hero (`HeroSection.tsx`):** Framed `#2E24F4` poster featuring staggered chunky `ARPAN ROY` lettering (`Bowlby One`), interactive pointer spotlight & parallax, per-letter hover spring bounce, scroll-linked scatter/tilt, and a cutout portrait visible across mobile and desktop.
- **Velocity-Reactive Marquee (`ScrollMarquee.tsx`):** Infinite angled ticker ribbon that accelerates, skews gently, and flips direction based on scroll velocity.
- **About + Hanging Builder ID Card (`AboutSection.tsx`):** 50/50 split slide pairing a recruiter-focused bio with a matte-black and electric-yellow hanging ID badge (woven lanyard, rivet, swivel clasp, yellow rim-lit portrait, diagonal nameplate) featuring scroll-linked pendulum sway and 3D mouse-tilt.
- **Filterable Projects (`WorkSection.tsx`):** Real UI screenshots for **Kavel**, **Runway**, **Orion**, **Lemo**, and **Automa** with category filters (`All`, `Web3 & DeFi`, `AI & Agents`, `Full-Stack`), `Landing` / `Dashboard` toggles, `clip-path` wipe reveals, 3D perspective settle, inner parallax, and live demo / GitHub links.
- **Experience & Leadership (`ExperienceSection.tsx`):** Ledger timeline with a scroll-filled vertical cobalt rail covering **Automa**, **Nundina Finance**, **AWS Student Builder Group (GCELT)**, **Stellar Development Foundation**, **Midnight**, **Nakshatra Coding Club / ClickOptions / DevDays**, and **GCELT** education.
- **Interactive Atomic Tech Stack (`SkillsSection.tsx`):** A large 4-shell orbiting atomic model covering **26 skills** across Frontend, Backend & AI, Engineering & Data, and Web3 & Chains — hover to pause, click any node for details, or filter by shell pill.
- **Resume Card & Fullscreen Viewer (`ResumeSection.tsx`):** Crisp 200 DPI rendered paper preview card ([resume-preview.png](my-app/public/resume-preview.png)) that opens a fullscreen modal with `Fit width` / `Zoom 140%`, `Open PDF ↗`, `Download ↓`, and `Esc` close.
- **Connect With Me (`ContactSection.tsx`):** Closing poster paired with 3 clean social cards for **X** (`@arg05_06`), **LinkedIn**, and **Gmail** (with one-click copy email), plus GitHub and Resume links.
- **Responsive Across Devices:** Floating pill navigation with a mobile hamburger drawer, fluid typography (`clamp()`), `overflow-x: clip`, and custom `A.` SVG favicon ([icon.svg](my-app/app/icon.svg)).

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Bundler:** Turbopack
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography:** `Bowlby One`, `Inter`, and `JetBrains Mono` via `next/font/google`
- **Language:** TypeScript

---

## Project Structure

```text
my-app/
├── app/
│   ├── globals.css          # Theme variables, graph-paper grid & animations
│   ├── icon.svg             # Custom electric cobalt "A." favicon
│   ├── layout.tsx           # Fonts & metadata
│   └── page.tsx             # Page assembly
├── components/
│   ├── Navbar.tsx           # Sticky pill navbar + mobile drawer + progress bar
│   ├── HeroSection.tsx      # Kinetic ARPAN ROY poster hero
│   ├── AboutSection.tsx     # 50/50 split card + hanging ID badge
│   ├── WorkSection.tsx      # Filterable project showcase with real UI screenshots
│   ├── ExperienceSection.tsx# Scroll-filled timeline + education strip
│   ├── SkillsSection.tsx    # 4-shell interactive atomic tech stack (26 skills)
│   ├── ResumeSection.tsx    # Resume preview card + fullscreen zoomable viewer
│   ├── ContactSection.tsx   # Connect poster + X, LinkedIn, Gmail cards
│   ├── Footer.tsx           # Minimal footer & back-to-top button
│   └── ui/
│       ├── LaptopLoader.tsx # 3D laptop-opening preloader
│       ├── ScrollMarquee.tsx# Velocity-reactive infinite ticker
│       ├── ScrollMotion.tsx # ScrollProgressBar, Parallax, Tilt, SlideShift, Line
│       └── ScrollReveal.tsx # IntersectionObserver blur/spring reveal
├── data/
│   └── portfolio.ts         # Structured projects, experience, education & links
└── public/
    ├── Arpanroy_resumeup.pdf
    ├── resume-preview.png   # Rendered preview of resume PDF
    ├── arpan-hero.png       # Cutout portrait
    ├── logos/               # Tech & social logos
    ├── projects/            # Project UI screenshots
    └── socials/             # X & LinkedIn profile screenshots
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or pnpm / yarn)

### Local Development

```bash
git clone https://github.com/arg0506/Arpanroy05.git
cd Arpanroy05/my-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

Run inside `my-app/`:

```bash
npm run dev     # Start local dev server (Turbopack)
npm run build   # Build for production
npm run start   # Serve production build
npm run lint    # Run ESLint
```

---

## Connect

- **Email:** [arpanroy0506@gmail.com](mailto:arpanroy0506@gmail.com)
- **GitHub:** [github.com/arg0506](https://github.com/arg0506)
- **LinkedIn:** [linkedin.com/in/arpan-roy-75955031a](https://www.linkedin.com/in/arpan-roy-75955031a/)
- **X:** [@arg05_06](https://x.com/arg05_06)

---

## License

MIT License. Built by [Arpan Roy](https://github.com/arg0506).
