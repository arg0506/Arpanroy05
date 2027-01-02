"use client";

import type { CSSProperties } from "react";

/**
 * Signature chunky 7-arm lavender starburst / asterisk from the collage poster.
 */
export function LavenderBurst({
  className = "",
  color = "#A480F2",
  style,
  blur = false,
  spin = false,
}: {
  className?: string;
  color?: string;
  style?: CSSProperties;
  blur?: boolean;
  spin?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={`pointer-events-none select-none ${blur ? "blur-[2.2px]" : ""} ${
        spin ? "animate-spin-slow" : ""
      } ${className}`}
      style={style}
    >
      <g transform="translate(60 60)" fill={color}>
        {[0, 51.4, 102.8, 154.2, 205.6, 257, 308.4].map((deg) => (
          <rect
            key={deg}
            x="-12.5"
            y="-52"
            width="25"
            height="56"
            rx="1.5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="18" />
      </g>
    </svg>
  );
}

const TEAR_A =
  "M0,40 L18,37 L34,42 L56,34 L78,39 L104,31 L126,38 L148,30 L170,35 L194,27 L218,34 L242,26 L268,33 L292,29 L318,36 L342,28 L368,35 L394,25 L418,32 L442,27 L466,35 L492,28 L518,36 L544,29 L568,34 L594,26 L620,33 L646,27 L672,36 L696,29 L722,34 L748,25 L774,33 L800,28 L826,36 L852,29 L878,35 L904,26 L930,33 L956,28 L982,36 L1008,27 L1034,34 L1060,29 L1086,35 L1112,26 L1138,32 L1164,28 L1190,34 L1216,29 L1242,36 L1268,28 L1294,34 L1320,27 L1346,35 L1372,29 L1398,33 L1424,28 L1440,32";

const TEAR_B =
  "M0,26 L22,32 L48,24 L74,30 L98,22 L124,29 L152,23 L178,31 L204,25 L230,33 L256,24 L282,30 L308,22 L334,29 L360,25 L386,32 L412,23 L438,31 L464,26 L490,33 L516,24 L542,30 L568,22 L594,29 L620,25 L646,32 L672,24 L698,31 L724,23 L750,29 L776,26 L802,33 L828,24 L854,30 L880,22 L906,29 L932,25 L958,32 L984,24 L1010,30 L1036,23 L1062,31 L1088,25 L1114,32 L1140,24 L1166,30 L1192,23 L1218,31 L1244,25 L1270,32 L1296,24 L1322,30 L1348,23 L1374,29 L1400,26 L1424,31 L1440,27";

/**
 * Organic torn-paper edge divider with crisp white deckled fiber lip.
 * When `side="bottom"`, fills the lower region (e.g. lime cardstock rising up from bottom of hero).
 * When `side="top"`, fills the upper region (e.g. lime cardstock tearing down over off-white paper).
 */
export function TornPaperEdge({
  fill = "#C8DC38",
  rimColor = "#FFFFFF",
  side = "bottom",
  variant = "a",
  className = "",
}: {
  fill?: string;
  rimColor?: string;
  side?: "top" | "bottom";
  variant?: "a" | "b";
  className?: string;
}) {
  const path = variant === "a" ? TEAR_A : TEAR_B;
  const closed =
    side === "bottom"
      ? `${path} L1440,68 L0,68 Z`
      : `${path} L1440,0 L0,0 Z`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 68"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none block w-full ${className}`}
    >
      {/* Subtle torn white fiber rim behind/along the rip */}
      <path
        d={closed}
        fill={rimColor}
        transform={side === "bottom" ? "translate(0, -5)" : "translate(0, 5)"}
        opacity="0.96"
      />
      <path d={closed} fill={fill} />
    </svg>
  );
}
