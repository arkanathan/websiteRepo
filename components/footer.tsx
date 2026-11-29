"use client"

import { useMode } from "@/components/mode-context"

export default function Footer() {
  const { setGatewayOpen } = useMode()

  return (
    <footer className="border-t border-[#ECECEA]/12 bg-[#16181D] py-8 px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="text-xs text-[#A4A8B0]">
          <span>Nathan Dava Arkananta — Cyber Security &amp; AI Architect</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-[#A4A8B0]">
          <button
            type="button"
            onClick={() => setGatewayOpen(true)}
            className="font-mono text-[#A4A8B0] transition-colors hover:text-[#7EA8E6]"
          >
            CLI Gateway
          </button>
          <span>© 2026 Nathan Dava</span>
        </div>
      </div>
    </footer>
  )
}
