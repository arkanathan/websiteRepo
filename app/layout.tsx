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
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#16181D" },
    { media: "(prefers-color-scheme: light)", color: "#F6F1E7" },
  ],
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL("https://nathandava.vercel.app"),
  title: {
    default: "Nathan Dava Arkananta | Presales Security & AI",
    template: "%s | Nathan Dava Arkananta",
  },
  description:
    "Presales Security (PSI Development Program, PT Packet Systems Indonesia) bridging enterprise security, applied AI, and clear human communication.",
  keywords: [
    "Presales Security",
    "Applied AI",
    "Graph Neural Networks",
    "Explainable AI",
    "PSI Development Program",
    "AWANG-AI",
    "TEDxTelkom University",
  ],
  authors: [{ name: "Nathan Dava Arkananta" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Nathan Dava Arkananta | Presales Security & AI",
    description:
      "Bridging enterprise security, applied AI, and clear human communication.",
    url: "https://nathandava.vercel.app",
    siteName: "Nathan Dava Arkananta",
    type: "website",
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
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-[var(--surface)] text-[var(--ink)] overflow-x-hidden selection:bg-[var(--accent)] selection:text-[var(--on-accent)] transition-colors duration-200">
        <main className="relative flex flex-col min-h-screen">{children}</main>
        <Analytics />
      </body>
    </html>
  )
}
