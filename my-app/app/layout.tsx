import type { Metadata } from "next";
import { Bowlby_One, Caveat, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bowlby = Bowlby_One({
  variable: "--font-display-face",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-script-face",
  weight: ["600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans-face",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arpan Roy — Full-Stack, AI & Web3 Engineer",
  description:
    "Portfolio of Arpan Roy — Full-Stack, AI, and Web3 Engineer shipping production systems across Bittensor, Solana, Base, Stellar, and NEAR.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bowlby.variable} ${caveat.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col paper-deck text-[#16100D]">
        {children}
      </body>
    </html>
  );
}
