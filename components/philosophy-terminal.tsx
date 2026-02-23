"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

// --- CONFIGURATION ---
const PROTOCOL_STEPS = [
  {
    id: "01",
    title: "PASSIVE DISCOVERY",
    desc: "Zero-friction context gathering. Understand the terrain before engagement.",
    status: "COMPLETE",
  },
  {
    id: "02",
    title: "ADAPTIVE LOGIC",
    desc: "Objections are just data points. Recalibrate strategy in real-time.",
    status: "ACTIVE",
  },
  {
    id: "03",
    title: "PRECISION STRIKE",
    desc: "Risk-prioritized solutions. Evidence-backed. No wasted movement.",
    status: "READY",
  },
  {
    id: "04",
    title: "RECURSIVE OPTIMIZATION",
    desc: "Security is a loop, not a line. Constant tuning for resilience.",
    status: "STANDBY",
  },
]

const WHITE_TIGER_POEM = [
  "In the noise,",
  "clarity is power.",
  " ",
  "The mind that sees the pattern",
  "becomes the system.",
]

// --- COMPONENTS ---

const GlitchText = ({ text, active }: { text: string; active: boolean }) => {
  const [display, setDisplay] = useState(text)
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/[]"

  useEffect(() => {
    if (!active) {
      setDisplay(text)
      return
    }
    
    let interval: NodeJS.Timeout
    let counter = 0
    
    interval = setInterval(() => {
      setDisplay(
        text.split("").map((char, index) => {
          if (index < counter) return text[index]
          return chars[Math.floor(Math.random() * chars.length)]
        }).join("")
      )
      counter += 1 / 2
      if (counter > text.length) clearInterval(interval)
    }, 30)

    return () => clearInterval(interval)
  }, [active, text])

  return <span>{display}</span>
}

export default function PhilosophySystem() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [showPoem, setShowPoem] = useState(false)

  useEffect(() => {
    // Simulate system boot sequence
    setTimeout(() => setIsLoaded(true), 800)
    setTimeout(() => setShowPoem(true), 2500)
  }, [])

  return (
    <section className="relative min-h-screen bg-[#050b14] text-[#e0f7ff] font-mono py-20 px-4 overflow-hidden flex items-center justify-center">
      
      {/* --- BACKGROUND FX --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,243,255,0.1),transparent_70%)]" />
      </div>

      <div className="container max-w-5xl relative z-30">
        
        {/* --- HEADER TERMINAL --- */}
        <div className="mb-12 border-l-2 border-[#00f3ff] pl-6 relative">
          <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[#00f3ff] blur-[2px]" />
          <h2 className="text-sm md:text-base text-[#00f3ff] tracking-[0.2em] mb-2 uppercase">
            {isLoaded ? ">> SYSTEM_IDENTITY: VERIFIED" : ">> INITIALIZING..."}
          </h2>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter uppercase">
            MACAN_<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#0088ff]">OS</span>
          </h1>
          <p className="mt-2 text-gray-400 text-sm md:text-lg max-w-xl">
            "Detect like a predator. Solve like an architect."
          </p>
        </div>

        {/* --- THE GRID SYSTEM (The 4 Steps) --- */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0 translate-y-10"}`}>
          {PROTOCOL_STEPS.map((step, index) => (
            <div
              key={step.id}
              className="group relative bg-[#0a192f]/60 border border-[#00f3ff]/20 p-6 hover:border-[#00f3ff] hover:bg-[#0a192f]/90 transition-all duration-300"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00f3ff] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00f3ff] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex justify-between items-start mb-4">
                <span className="text-xs text-[#00f3ff] font-bold tracking-widest border border-[#00f3ff]/30 px-2 py-1 rounded">
                  PROTOCOL_{step.id}
                </span>
                <span className={`text-[10px] tracking-widest ${hoveredIndex === index ? "text-[#39ff14] animate-pulse" : "text-gray-600"}`}>
                  [{step.status}]
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00f3ff] transition-colors">
                <GlitchText text={step.title} active={hoveredIndex === index} />
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* --- THE WHITE TIGER (Decrypted File Section) --- */}
        <div className={`mt-24 relative border-t border-[#00f3ff]/20 pt-12 transition-all duration-1000 ${showPoem ? "opacity-100" : "opacity-0"}`}>
          
          {/* Floating Logo Background */}
          <div className="absolute right-0 top-10 opacity-5 md:opacity-10 pointer-events-none">
             <Image 
               src="/macan-logo.png" 
               alt="Logo" 
               width={300} 
               height={300} 
               className="grayscale invert"
             />
          </div>

          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
              <span className="text-xs text-gray-500 tracking-[0.3em]">ENCRYPTED_MESSAGE_REVEALED</span>
            </div>

            <div className="relative pl-8 border-l border-white/10">
              <h3 className="text-3xl font-bold text-white mb-6">THE WHITE TIGER</h3>
              
              <div className="space-y-2 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
                {WHITE_TIGER_POEM.map((line, i) => (
                  <div 
                    key={i} 
                    className="overflow-hidden"
                    style={{ 
                      animation: `slideReveal 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards`,
                      animationDelay: `${2.5 + (i * 0.2)}s`,
                      opacity: 0,
                      transform: 'translateX(-20px)'
                    }}
                  >
                    {line}
                  </div>
                ))}
              </div>

              <div className="mt-8">
                 <p className="text-[#00f3ff] text-sm tracking-widest border-b border-[#00f3ff]/50 inline-block pb-1">
                   SILENT OBSERVATION. PRECISE EXECUTION.
                 </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* --- GLOBAL CSS --- */}
      <style jsx global>{`
        @keyframes slideReveal {
          to { opacity: 1; transform: translateX(0); }
        }
        ::selection {
          background: #00f3ff;
          color: #000;
        }
      `}</style>
    </section>
  )
}
