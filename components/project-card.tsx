"use client"

import { useState } from "react"
import { ExternalLink, Lock, AlertTriangle, CheckCircle2, Cpu, Layers, Hash, ArrowUpRight } from "lucide-react"

interface ProjectCardProps {
  title: string
  badge: string
  description: string
  challenge?: string
  solution?: string
  innovation?: string
  status?: string
  metrics?: { label: string; value: string }[]
  links?: { label: string; url: string }[]
  borderColor: string // Hex code
  isClassified?: boolean
}

export default function ProjectCard({
  title,
  badge,
  description,
  challenge,
  solution,
  innovation,
  status,
  metrics,
  links,
  borderColor,
  isClassified = false,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="group relative h-full perspective-1000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. BACKDROP GLOW (Pulse) */}
      <div 
        className="absolute -inset-[1px] rounded-xl opacity-20 group-hover:opacity-50 blur-sm transition-all duration-500"
        style={{ backgroundColor: borderColor }} 
      />

      {/* 2. MAIN CARD CONTAINER */}
      <div className="relative h-full bg-[#0a1124] border border-[#1e293b] rounded-xl overflow-hidden flex flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:border-opacity-50">
        
        {/* Header Bar (Color Coded) */}
        <div className="h-1 w-full relative overflow-hidden">
           <div className="absolute inset-0" style={{ backgroundColor: borderColor }} />
           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
        </div>

        {/* Content Padding */}
        <div className="p-6 flex-1 flex flex-col relative z-10">
          
          {/* Badge Row */}
          <div className="flex justify-between items-start mb-5">
            <span className={`
              px-2 py-1 text-[10px] font-bold font-mono uppercase tracking-widest rounded
              bg-opacity-10 border border-opacity-20 flex items-center gap-2
            `} style={{ backgroundColor: `${borderColor}10`, color: borderColor, borderColor: borderColor }}>
              <Cpu className="w-3 h-3" /> {badge}
            </span>
            
            {isClassified && (
              <div className="flex items-center gap-1 text-[#ff006e] animate-pulse border border-[#ff006e]/30 px-2 py-0.5 rounded bg-[#ff006e]/5">
                <Lock className="w-3 h-3" />
                <span className="text-[9px] font-black tracking-widest">RESTRICTED</span>
              </div>
            )}
          </div>

          {/* Title Area */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-2 font-sans group-hover:text-transparent group-hover:bg-clip-text transition-all"
                style={{ backgroundImage: isHovered ? `linear-gradient(to right, #fff, ${borderColor})` : 'none' }}>
              {title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-slate-800 pl-3 italic">
              "{description}"
            </p>
          </div>

          {/* THE INTEL CORE (Challenge vs Solution) */}
          <div className="space-y-5 mb-8 flex-1 bg-[#020617]/50 p-4 rounded-lg border border-[#1e293b]">
            {challenge && (
              <div className="text-xs group/item">
                <div className="flex items-center gap-2 text-slate-500 font-bold mb-1 uppercase tracking-wider group-hover/item:text-[#ff006e] transition-colors">
                  <AlertTriangle className="w-3 h-3" /> The Noise (Challenge)
                </div>
                <p className="text-slate-300 leading-relaxed">{challenge}</p>
              </div>
            )}
            
            <div className="h-px w-full bg-slate-800/50" />

            {solution && (
              <div className="text-xs group/item">
                <div className="flex items-center gap-2 text-slate-500 font-bold mb-1 uppercase tracking-wider group-hover/item:text-[#39ff14] transition-colors">
                  <CheckCircle2 className="w-3 h-3" /> The Signal (Solution)
                </div>
                <p className="text-slate-300 leading-relaxed">{solution}</p>
              </div>
            )}

            {innovation && (
               <div className="text-xs group/item pt-2">
                <div className="flex items-center gap-2 text-slate-500 font-bold mb-1 uppercase tracking-wider group-hover/item:text-[#00f3ff] transition-colors">
                  <Layers className="w-3 h-3" /> Innovation Logic
                </div>
                <p className="text-slate-300 leading-relaxed">{innovation}</p>
              </div>
            )}
          </div>

          {/* Metrics HUD */}
          {metrics && metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-px bg-[#1e293b] border border-[#1e293b] rounded overflow-hidden mb-6">
              {metrics.map((m, i) => (
                <div key={i} className="text-center bg-[#0a1124] p-3 hover:bg-[#0f172a] transition-colors group/stat">
                  <div className="text-lg font-bold font-[family-name:var(--font-oxanium)] group-hover/stat:scale-110 transition-transform" style={{ color: borderColor }}>
                    {m.value}
                  </div>
                  <div className="text-[9px] text-slate-500 uppercase tracking-wider font-bold mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {status && (
             <div className="mb-6 text-center p-2 border border-dashed border-slate-700 rounded text-xs font-mono text-slate-400">
               STATUS: <span style={{ color: borderColor }}>{status}</span>
             </div>
          )}

          {/* Footer Links */}
          <div className="pt-4 border-t border-[#1e293b] flex flex-wrap gap-3 mt-auto items-center">
            {links?.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-[10px] font-bold uppercase tracking-widest border border-slate-700 text-slate-300 hover:text-black hover:bg-white hover:border-white transition-all rounded-sm group/link"
              >
                {link.label} <ArrowUpRight className="w-3 h-3 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
              </a>
            ))}
            
            <div className="ml-auto text-[9px] font-mono text-slate-700 flex items-center gap-1 opacity-50">
              <Hash className="w-2 h-2" />
              CASE_{Math.floor(Math.random() * 900) + 100}
            </div>
          </div>

        </div>

        {/* Scanline Overlay (Animation) */}
        <div className={`
          absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-white/5 to-transparent
          h-[200%] w-full
          translate-y-[-50%] transition-transform duration-[2s] ease-in-out
          ${isHovered ? 'translate-y-[0%]' : 'translate-y-[-50%]'}
        `} />
        
      </div>
    </div>
  )
}
