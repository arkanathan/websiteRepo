"use client"

import { useMode } from "@/components/mode-context"
import { Terminal } from "lucide-react"

export default function Footer() {
  const { setGatewayOpen } = useMode()

  return (
    <footer className="py-8 border-t border-[#1e293b] text-center relative bg-[#020617]">
      <div className="flex items-center justify-center gap-2 text-[#00f3ff]/50 text-xs font-mono">
        <div className="w-2 h-2 bg-[#00f3ff] rounded-full animate-pulse" />
        
        {/* THE TRIGGER BUTTON */}
        <button
          onClick={() => setGatewayOpen(true)}
          className="hover:text-[#FFB000] transition-colors duration-300 relative group"
        >
          <span className="relative z-10 group-hover:animate-glitch">MACAN_OS SYSTEM SECURE</span>
          
          {/* Hover Glitch Effect */}
          <span className="absolute top-0 left-0 -z-10 w-full h-full text-[#FFB000] opacity-0 group-hover:opacity-50 group-hover:translate-x-[1px] transition-all duration-75">
            MACAN_OS SYSTEM SECURE
          </span>
        </button>
        
        <span>// © 2025 NATHAN DAVA</span>
      </div>

      {/* CSS for Glitch Animation */}
      <style jsx>{`
        @keyframes glitch-text {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .group:hover .group-hover\:animate-glitch {
          animation: glitch-text 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
          color: #FFB000;
        }
      `}</style>
    </footer>
  )
}
