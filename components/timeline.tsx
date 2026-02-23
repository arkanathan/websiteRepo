"use client"

import { useState } from "react"
import { ExternalLink, Trophy, ShieldCheck, Cpu, ChevronRight } from "lucide-react"

// --- DATA ---
interface TimelineItem {
  id: string
  year: string
  title: string
  role: string
  category: "AWARD" | "CERTIFICATION" | "TRAINING"
  linkedinUrl: string
  icon: any
  color: string // Tailwind text color class
  hex: string // Hex code for glows
}

const timelineItems: TimelineItem[] = [
  {
    id: "LOG_01",
    year: "2025",
    title: "National Innovation Victor",
    role: "Team Lead & Architect",
    category: "AWARD",
    linkedinUrl: "https://www.linkedin.com/posts/nathan-dava-arkananta_risk-governance-summit-journey-nathan-dava-activity-7363768873159979008-9t6w/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADMSmvQBRiOoJgFdU-7xJ_ylArAG8eXdUJc",
    icon: Trophy,
    color: "text-[#00f3ff]",
    hex: "#00f3ff"
  },
  {
    id: "LOG_02",
    year: "2025",
    title: "ISO 27001:2022",
    role: "ISMS Auditor Trainee",
    category: "TRAINING",
    linkedinUrl: "https://www.linkedin.com/posts/nathan-dava-arkananta_what-i-took-from-cisometric-academy-bootcamp-activity-7352873520827125760-ldLd?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADMSmvQBRiOoJgFdU-7xJ_ylArAG8eXdUJc",
    icon: ShieldCheck,
    color: "text-[#ff006e]",
    hex: "#ff006e"
  },
  {
    id: "LOG_03",
    year: "2024",
    title: "Digistar Class",
    role: "Hustler & Hacker",
    category: "TRAINING",
    linkedinUrl: "https://www.linkedin.com/posts/nathan-dava-arkananta_digistar-learnig-journey-nathan-dava-arkananta-activity-7248142250675732481-TlPZ?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADMSmvQBRiOoJgFdU-7xJ_ylArAG8eXdUJc",
    icon: Cpu,
    color: "text-[#39ff14]",
    hex: "#39ff14"
  },
]

// --- EXPERIMENTAL COMPONENTS ---

const GlitchHeader = ({ text }: { text: string }) => {
  return (
    <div className="relative inline-block group">
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-[#00f3ff] opacity-0 group-hover:opacity-70 group-hover:translate-x-[2px] transition-all duration-100 select-none">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-[#ff006e] opacity-0 group-hover:opacity-70 group-hover:-translate-x-[2px] transition-all duration-100 select-none">{text}</span>
    </div>
  )
}

const CyberCard = ({ item, index }: { item: TimelineItem, index: number }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div 
      className="relative w-full md:w-[350px] perspective-1000 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. ROTATING WIREFRAME BACKDROP (Experimental) */}
      <div className={`
        absolute -inset-4 border border-dashed border-slate-800 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-700
        ${index % 2 === 0 ? 'rotate-3' : '-rotate-3'} scale-95 group-hover:scale-100
      `} style={{ borderColor: `${item.hex}30` }} />

      {/* 2. MAIN CARD CONTAINER (Angled Cut) */}
      <div 
        className="relative bg-[#0a101f] border border-slate-800 p-6 transition-all duration-500 ease-out transform-style-3d group-hover:translate-x-2 group-hover:-translate-y-2 shadow-2xl"
        style={{ 
          clipPath: "polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)",
          boxShadow: isHovered ? `0 0 30px -10px ${item.hex}40` : 'none'
        }}
      >
        {/* Animated Scanline Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_2px,3px_100%] opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Top Decorative Bar */}
        <div className="flex justify-between items-start mb-6 relative z-10">
           <div className="flex flex-col">
              <span className={`text-4xl font-black font-[family-name:var(--font-oxanium)] tracking-tighter opacity-20 group-hover:opacity-100 transition-opacity duration-500 ${item.color}`}>
                 {item.year}
              </span>
              <span className="text-[9px] text-slate-500 font-mono tracking-[0.3em]">TIMESTAMP</span>
           </div>
           
           {/* Icon Box */}
           <div className={`
              w-12 h-12 flex items-center justify-center border bg-[#020617]
              transition-colors duration-300 group-hover:bg-${item.color.split('-')[1]}/10
           `} style={{ borderColor: isHovered ? item.hex : '#1e293b' }}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
           </div>
        </div>

        {/* Content Body */}
        <div className="relative z-10 space-y-2 mb-6">
           <div className="flex items-center gap-2 mb-1">
              <span className={`w-1 h-1 rounded-full ${item.color.replace('text-', 'bg-')}`} />
              <span className={`text-[10px] font-bold font-mono tracking-widest ${item.color}`}>{item.category}</span>
           </div>
           
           <h3 className="text-xl font-bold text-slate-100 leading-tight group-hover:text-white">
             <GlitchHeader text={item.title} />
           </h3>
           <p className="text-xs text-slate-400 font-mono border-l-2 border-slate-800 pl-3 ml-1">
             {item.role}
           </p>
        </div>

        {/* Action Footer */}
        <div className="relative z-10 pt-4 border-t border-slate-800/50 flex justify-between items-center group/btn">
           <div className="text-[9px] font-mono text-slate-600 group-hover:text-slate-400 transition-colors">
              ID: {item.id}
           </div>
           
           <a 
             href={item.linkedinUrl}
             target="_blank"
             rel="noopener noreferrer"
             className={`
               flex items-center gap-2 px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase
               border border-transparent hover:border-${item.color.split('-')[1]} hover:bg-${item.color.split('-')[1]}/10
               transition-all duration-300
             `}
             style={{ color: isHovered ? item.hex : '#64748b' }}
           >
             ACCESS_DATA <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
           </a>
        </div>

        {/* Hover Corner Accents */}
        <div className={`absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 transition-all duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} style={{ borderColor: item.hex }} />
        <div className={`absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 transition-all duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} style={{ borderColor: item.hex }} />
        
      </div>
    </div>
  )
}

export default function Timeline() {
  return (
    <div className="relative w-full py-10 px-4 md:px-0">
      
      {/* --- MOBILE / TABLET VIEW (Vertical Stack) --- */}
      <div className="md:hidden space-y-12 pl-4 border-l border-slate-800 ml-4">
         {timelineItems.map((item, index) => (
            <div key={index} className="relative pl-8">
               <div className={`absolute -left-[21px] top-6 w-3 h-3 rounded-full bg-[#020617] border-2 ${item.color.split(' ')[1]}`} />
               <CyberCard item={item} index={index} />
            </div>
         ))}
      </div>

      {/* --- DESKTOP VIEW (Staggered Grid) --- */}
      <div className="hidden md:grid grid-cols-3 gap-8 relative">
         {/* Background Connecting Line */}
         <div className="absolute top-24 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent z-0" />
         
         {timelineItems.map((item, index) => (
            <div key={index} className={`relative z-10 flex flex-col items-center ${index % 2 === 1 ? 'translate-y-16' : ''}`}>
               
               {/* Connection Node on Line */}
               <div className={`
                  w-4 h-4 bg-[#020617] border-2 ${item.color.split(' ')[1]} rotate-45 mb-8
                  shadow-[0_0_10px_currentColor] transition-all duration-500 hover:scale-150
               `} style={{ color: item.hex }} />
               
               <CyberCard item={item} index={index} />
            </div>
         ))}
      </div>

    </div>
  )
}
