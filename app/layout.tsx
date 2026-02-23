import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"

// --- 1. TYPOGRAPHY STACK ---
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
})

import { Orbitron, JetBrains_Mono, Oxanium, Oxanium as V0_Font_Oxanium, Source_Code_Pro as V0_Font_Source_Code_Pro, Source_Serif_4 as V0_Font_Source_Serif_4 } from 'next/font/google'

// Initialize fonts
const _oxanium = V0_Font_Oxanium({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800"] })
const _sourceCodePro = V0_Font_Source_Code_Pro({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900"] })
const _sourceSerif_4 = V0_Font_Source_Serif_4({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900"] })

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  display: "swap",
})

// --- 2. METADATA (SEO) ---
export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: "Nathan Dava | Cyber Security & AI Architect",
    template: "%s | MACAN_OS",
  },
  description:
    "Engineering intelligent security for tomorrow's threats. Enter the Macan OS Threat Intelligence Platform.",
  keywords: ["Cybersecurity", "AI Engineer", "Threat Intelligence", "SecOps", "Macan OS"],
  authors: [{ name: "Nathan Dava Arkananta" }],
  icons: {
    icon: "/macan-logo.png",
    shortcut: "/macan-logo.png",
    apple: "/macan-logo.png",
  },
    generator: 'v0.app'
}

// --- 3. GLOBAL LAYOUT ---
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`
          ${orbitron.variable} 
          ${jetbrainsMono.variable} 
          ${oxanium.variable} 
          font-sans antialiased 
          bg-[#020617] text-slate-200
          scrollbar-thin scrollbar-track-[#020617] scrollbar-thumb-[#1e293b] hover:scrollbar-thumb-[#00f3ff]
          overflow-x-hidden
        `}
      >
        {/* --- BACKGROUND GRID (Subtle, strictly behind content) --- */}
        <div
          className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(#00f3ff 1px, transparent 1px), linear-gradient(90deg, #00f3ff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(circle at center, black 60%, transparent 100%)",
          }}
        />

        {/* --- AMBIENT GLOW (Very faint, behind everything) --- */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] z-[-2] bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.03)_0%,transparent_70%)] pointer-events-none" />

        {/* --- MAIN CONTENT --- */}
        <main className="relative z-10 flex flex-col min-h-screen">{children}</main>

        <Analytics />
      </body>
    </html>
  )
}
