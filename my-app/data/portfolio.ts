export type ProjectCategory = "All" | "Web3 & DeFi" | "AI & Agents" | "Full-Stack";

export interface ProjectItem {
  id: "kavel" | "runway" | "orion" | "lemo" | "automa";
  index: string;
  name: string;
  category: string;
  filterGroups: Exclude<ProjectCategory, "All">[];
  tagline: string;
  description: string;
  highlights: string[];
  accent: string;
  tags: string[];
  primaryImage: string;
  primaryAlt: string;
  primaryPosition?: "top" | "center";
  secondaryImage?: string;
  secondaryAlt?: string;
  secondaryLabel?: string;
  primaryLabel?: string;
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  kind: "Founder" | "Growth" | "Lead" | "Ambassador" | "Organiser";
  current?: boolean;
  logo: string | null;
  initials: string;
  bgColor: string;
  summary: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  color: string;
  skills: string[];
}

export const GITHUB_USER = "https://github.com/arg0506";
export const EMAIL = "arpanroy0506@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/arpan-roy-75955031a/";
export const X_URL = "https://x.com/arg05_06";
export const RESUME_URL = "/Arpanroy_resumeup.pdf";

export const PROJECTS: ProjectItem[] = [
  {
    id: "kavel",
    index: "01",
    name: "Kavel",
    category: "Bittensor 11 · Base",
    filterGroups: ["Web3 & DeFi", "AI & Agents"],
    tagline: "On-chain risk forecasting, verified by math.",
    description:
      "A calibrated 24-hour rug and unsellability forecasting subnet on Base Mainnet built on Bittensor 11.",
    highlights: [
      "SR25519 commit-reveal sealing prevents miners from copying predictions.",
      "Deterministic outcome resolution validated against Foundry Anvil forks.",
    ],
    accent: "#3B82F6",
    tags: ["Python", "Bittensor 11", "Base", "FastAPI", "Anvil"],
    primaryImage: "/projects/kavel-ui.png",
    primaryAlt: "Kavel on-chain risk forecasting landing page",
    primaryPosition: "top",
    primaryLabel: "Landing",
    secondaryImage: "/projects/kavel-dashboard.png",
    secondaryAlt: "Kavel live operations dashboard",
    secondaryLabel: "Dashboard",
    liveUrl: "https://kavel-self.vercel.app",
    repoUrl: `${GITHUB_USER}/Kavel`,
  },
  {
    id: "runway",
    index: "02",
    name: "Runway",
    category: "Treasury · Solana",
    filterGroups: ["Web3 & DeFi", "Full-Stack"],
    tagline: "Separate liquid USDC from SOL volatility.",
    description:
      "Non-custodial payroll intelligence and treasury protection for Solana teams.",
    highlights: [
      "Detects recurring transfers and stress-tests −30% / −50% SOL drawdowns via CoinGecko data.",
      "Sizes guarded Jupiter v6 swaps so payroll runway stays liquid without custody.",
    ],
    accent: "#818CF8",
    tags: ["TypeScript", "Next.js", "Solana", "Jupiter v6"],
    primaryImage: "/projects/runway-hero.png",
    primaryAlt: "Runway Treasury orbital landing hero",
    primaryLabel: "Landing",
    secondaryImage: "/projects/runway-dashboard.png",
    secondaryAlt: "Runway Treasury overview dashboard",
    secondaryLabel: "Dashboard",
    liveUrl: "https://runway-nine-sooty.vercel.app",
    repoUrl: `${GITHUB_USER}/Runway`,
  },
  {
    id: "orion",
    index: "03",
    name: "Orion",
    category: "Wallet · Multi-Chain",
    filterGroups: ["Web3 & DeFi"],
    tagline: "One recovery phrase across EVM, Solana, and Stellar.",
    description:
      "Multi-chain developer wallet built to remove context-switching across modern ecosystems.",
    highlights: [
      "Supports EIP-6963, Wallet Standard, and SEP-43 discovery protocols natively.",
      "Includes pre-sign simulation, integrated testnet faucets, and real cancel/speed-up.",
    ],
    accent: "#E4E4E7",
    tags: ["TypeScript", "EIP-6963", "Solana", "Stellar"],
    primaryImage: "/projects/orion-ui.png",
    primaryAlt: "Orion multi-chain wallet landing page",
    primaryPosition: "top",
    liveUrl: "https://orion-xi-blond.vercel.app",
    repoUrl: `${GITHUB_USER}/Orion`,
  },
  {
    id: "lemo",
    index: "04",
    name: "Lemo",
    category: "Workspace · Realtime",
    filterGroups: ["Full-Stack", "AI & Agents"],
    tagline: "Realtime collaboration workspace built for developers.",
    description:
      "All-in-one dev platform combining chat, voice, whiteboarding, code execution, and AI agents.",
    highlights: [
      "Built live chat, browser voice channels, role-based communities, and a shared whiteboard.",
      "Shipped a sandboxed JS runner alongside a visual AI agent workflow studio.",
    ],
    accent: "#4C7BFF",
    tags: ["React 19", "Socket.io", "Express", "TypeScript"],
    primaryImage: "/projects/lemo-ui.png",
    primaryAlt: "Lemo realtime developer workspace landing page",
    primaryPosition: "top",
    liveUrl: "https://devpulse-lake-kappa.vercel.app",
    repoUrl: `${GITHUB_USER}/Lemo`,
  },
  {
    id: "automa",
    index: "05",
    name: "Automa",
    category: "AI Agents · NEAR",
    filterGroups: ["AI & Agents", "Web3 & DeFi"],
    tagline: "Policy-controlled financial rails for AI agents.",
    description:
      "Programmable wallet infrastructure letting autonomous agents hold, budget, and spend digital assets under human-defined rules.",
    highlights: [
      "Combines crypto wallets, spending policies, execution, and monitoring in one layer.",
      "Leading product positioning, developer documentation, pitching, and ecosystem outreach.",
    ],
    accent: "#2DD4BF",
    tags: ["AI Agents", "NEAR", "Policy Wallets", "TypeScript"],
    primaryImage: "/projects/automa-ui.png",
    primaryAlt: "Automa AI agent financial infrastructure landing page",
    primaryPosition: "top",
    liveUrl: "https://automa-landing-omega.vercel.app/",
    repoUrl: `${GITHUB_USER}/Automa-lp--v1`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "automa-exp",
    role: "Founder & Growth Lead",
    org: "Automa",
    period: "Present",
    kind: "Founder",
    current: true,
    logo: "/logos/automa.png",
    initials: "AU",
    bgColor: "#0F766E",
    summary:
      "Programmable financial infrastructure for autonomous AI agents to transact under human-defined spending policies.",
    bullets: [
      "Architected product direction spanning wallets, policy controls, execution, and monitoring.",
      "Owned launch positioning, developer docs, live pitching, and early ecosystem outreach.",
    ],
  },
  {
    id: "nundina",
    role: "Growth Team",
    org: "Nundina Finance",
    period: "Present",
    kind: "Growth",
    current: true,
    logo: null,
    initials: "NF",
    bgColor: "#312E81",
    summary:
      "Web3 platform modernizing the private credit secondary market.",
    bullets: [
      "Drove brand awareness, content strategy, social narrative, and community initiatives.",
      "Designed interactive waitlist campaign turning signups into shareable boarding passes.",
    ],
  },
  {
    id: "aws",
    role: "Lead",
    org: "AWS Student Builder Group, GCELT",
    period: "Aug 2026 – Jul 2027",
    kind: "Lead",
    current: true,
    logo: "/logos/aws.svg",
    initials: "AWS",
    bgColor: "#232F3E",
    summary:
      "Leading the campus cloud and AI engineering community at GCELT.",
    bullets: [
      "Organising hands-on technical workshops on AWS cloud, AI, and production shipping.",
      "Mentoring student teams to collaborate and ship real-world software builds.",
    ],
  },
  {
    id: "stellar",
    role: "Ambassador",
    org: "Stellar Development Foundation",
    period: "Jul 2026 – Present",
    kind: "Ambassador",
    current: true,
    logo: "/logos/stellar.svg",
    initials: "S",
    bgColor: "#1F2937",
    summary:
      "Growing the Stellar developer and student builder ecosystem.",
    bullets: [
      "Leading developer outreach and hands-on build sessions across campus communities.",
      "Also built Vertex, a streamlined decentralized exchange concept on Stellar.",
    ],
  },
  {
    id: "midnight",
    role: "Ambassador",
    org: "Midnight",
    period: "Jul 2026 – Present",
    kind: "Ambassador",
    current: true,
    logo: "/logos/midnight.jpg",
    initials: "M",
    bgColor: "#1E1B4B",
    summary:
      "Championing privacy-preserving Web3 technologies and developer education.",
    bullets: [
      "Producing educational content on privacy-first blockchain architecture.",
      "Hosting campus and online workshops to onboard new Web3 developers.",
    ],
  },
  {
    id: "community-events",
    role: "Founder, Organiser & Speaker",
    org: "Nakshatra Coding Club · ClickOptions · DevDays",
    period: "2025 – Present",
    kind: "Organiser",
    logo: null,
    initials: "NC",
    bgColor: "#9A3412",
    summary:
      "Building high-signal developer rooms through clubs, hackathons, and meetups.",
    bullets: [
      "Founded Nakshatra Coding Club and organised a college hackathon.",
      "Co-organised ClickOptions and DevDays; delivered stage talks and live product pitches.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    color: "#FF7A24",
    skills: ["TypeScript", "JavaScript", "Python", "C", "Solidity", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend & Realtime",
    color: "#3B82F6",
    skills: ["Next.js", "React 19", "Tailwind CSS", "Socket.io", "Vite", "HTML / CSS"],
  },
  {
    id: "backend",
    label: "Backend, Data & AI",
    color: "#FFC857",
    skills: ["FastAPI", "Node.js", "Express", "REST APIs", "Supabase", "Firebase", "SQLite", "Gemini AI"],
  },
  {
    id: "web3",
    label: "Web3 & Smart Contracts",
    color: "#2DD4BF",
    skills: [
      "Solana",
      "Base",
      "Bittensor 11",
      "Stellar / Soroban",
      "NEAR",
      "Midnight",
      "Foundry",
      "Hardhat",
      "Jupiter v6",
      "EIP-6963",
      "MetaMask / Freighter",
    ],
  },
];

export const EDUCATION = {
  school: "Government College of Engineering and Leather Technology",
  shortName: "GCELT, Kolkata",
  degree: "Bachelor of Technology in Leather Technology",
  period: "Oct 2025 – Aug 2029",
  highlights: [
    "Lead — AWS Student Builder Group, GCELT",
    "Founder — Nakshatra Coding Club",
    "Organiser — College Hackathon, ClickOptions & DevDays",
  ],
};
