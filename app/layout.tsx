import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
})

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#16181D",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: "Nathan Dava Arkananta | Cyber Security & AI Architect",
    template: "%s | Nathan Dava Arkananta",
  },
  description:
    "Strategic AI Architect operating at the convergence of Business Strategy, Technical Innovation, and Cyber Resilience.",
  keywords: [
    "Cybersecurity",
    "AI Architect",
    "Threat Intelligence",
    "GNN",
    "Explainable AI",
    "Presales Strategy",
  ],
  authors: [{ name: "Nathan Dava Arkananta" }],
  icons: {
    icon: "/macan-logo.png",
    shortcut: "/macan-logo.png",
    apple: "/macan-logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="font-sans antialiased bg-[#16181D] text-[#ECECEA] overflow-x-hidden selection:bg-[#7EA8E6] selection:text-[#16181D]">
        <main className="relative flex flex-col min-h-screen">{children}</main>
        <Analytics />
      </body>
    </html>
  )
}
