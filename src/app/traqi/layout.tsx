import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./traqi.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", weight: ["400", "500", "600", "700"] });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono-traqi", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Traqi AI — Attribution & Performance Intelligence",
  description:
    "The truth about your ad spend. Traqi tracks every sale to its real source — true ROAS, profit, RTO and what to do next, in dark or light.",
};

export default function TraqiLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${geist.variable} ${geistMono.variable}`}
      style={
        {
          "--font-display": "var(--font-geist), Inter, system-ui, sans-serif",
          "--font-body": "var(--font-geist), Inter, system-ui, sans-serif",
          "--font-mono": "var(--font-geist-mono-traqi), ui-monospace, monospace",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
