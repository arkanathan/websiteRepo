"use client"

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Terminal, Shield, Database, Zap } from 'lucide-react'
import { PROFILE, PROJECTS, TIMELINE } from '@/lib/data'

// --- SUB-COMPONENTS & UTILS ---

// 1. CRT VISUAL OVERLAY
const CRTOverlay = () => (
  <div className="crt-overlay pointer-events-none fixed inset-0 z-[100]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.4)_100%)]" />
  </div>
)

// 2. SCRAMBLE TEXT EFFECT (Decryption)
const DecipherText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [display, setDisplay] = useState("")
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*"

  useEffect(() => {
    let timeout: NodeJS.Timeout
    let iteration = 0
    
    const startDecipher = () => {
      const interval = setInterval(() => {
        setDisplay(
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) return text[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join("")
        )

        if (iteration >= text.length) {
          clearInterval(interval)
        }
        
        iteration += 1/3 // Decryption speed
      }, 30)
    }

    timeout = setTimeout(startDecipher, delay)
    return () => clearTimeout(timeout)
  }, [text, delay])

  return <span className="font-mono">{display}</span>
}

// 3. NUMBER TICKER (CountUp)
const Ticker = ({ value, delay = 0 }: { value: string, delay?: number }) => {
  const [display, setDisplay] = useState("0")
  // Extract numbers if mixed string (e.g., ">140%")
  const numeric = parseInt(value.replace(/\D/g, "")) || 0
  const suffix = value.replace(/[0-9]/g, "")

  useEffect(() => {
    setTimeout(() => {
      let current = 0
      const step = Math.ceil(numeric / 20)
      const interval = setInterval(() => {
        current += step
        if (current >= numeric) {
          current = numeric
          clearInterval(interval)
        }
        setDisplay(current.toString())
      }, 30)
    }, delay)
  }, [numeric, delay])

  return <span>{display}{suffix}</span>
}

// 4. BOOT SEQUENCE SCREEN
const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [logs, setLogs] = useState<string[]>([])
  const bootLogs = [
    "INITIALIZING KERNEL...",
    "LOADING MACAN_OS CORE MODULES...",
    "BYPASSING SECURITY LAYERS...",
    "HANDSHAKE ESTABLISHED: PORT 443",
    "MOUNTING FILE SYSTEM...",
    "DECRYPTING USER PROFILE...",
    "ACCESS GRANTED."
  ]

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[i]])
        i++
      } else {
        clearInterval(interval)
        setTimeout(onComplete, 500)
      }
    }, 150) // Speed of logs

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-screen w-full bg-[#050505] text-[#FFB000] font-mono p-8 flex flex-col justify-end pb-24">
      {logs.map((log, i) => (
        <div key={i} className="mb-1 text-xs md:text-sm opacity-80">
          <span className="mr-2 opacity-50">{`[${new Date().toLocaleTimeString()}]`}</span>
          {`> ${log}`}
        </div>
      ))}
      <div className="w-4 h-6 bg-[#FFB000] animate-pulse mt-2" />
    </div>
  )
}

// --- MAIN COMPONENT ---

export default function DepartureDashboard({ onClose }: { onClose: () => void }) {
  const [booted, setBooted] = useState(false)
  const [time, setTime] = useState("")

  // Clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toISOString().split('T')[1].split('.')[0]), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] bg-[#050505] text-[#FFB000] font-mono overflow-hidden selection:bg-[#FFB000] selection:text-black cursor-crosshair">
      <CRTOverlay />

      {/* Background Radar Scan */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
         <div className="w-full h-full" 
              style={{ 
                 backgroundImage: `linear-gradient(#FFB000 1px, transparent 1px), linear-gradient(90deg, #FFB000 1px, transparent 1px)`,
                 backgroundSize: '40px 40px'
              }} 
         />
         <motion.div 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFB000]/20 to-transparent h-[20%]"
            animate={{ top: ['-20%', '120%'] }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
         />
      </div>

      {!booted ? (
        <BootSequence onComplete={() => setBooted(true)} />
      ) : (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="relative z-10 h-full w-full p-4 md:p-8 overflow-y-auto scrollbar-hide"
        >
          
          {/* HEADER HUD */}
          <header className="flex justify-between items-start border-b border-[#FFB000] pb-4 mb-8 animate-flicker">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-widest glow-text mb-2">
                <DecipherText text="MACAN_OS" />
              </h1>
              <div className="flex items-center gap-4 text-xs opacity-70">
                <span className="bg-[#FFB000] text-black px-1 font-bold">OPERATOR: {PROFILE.name}</span>
                <span>SECURE_CONNECTION</span>
              </div>
            </div>
            <div className="text-right text-xs space-y-1">
               <div>SYS_TIME: {time}</div>
               <div className="text-red-500 animate-pulse">REC ●</div>
               <button onClick={onClose} className="mt-2 border border-[#FFB000] px-2 py-1 hover:bg-[#FFB000] hover:text-black transition-colors flex items-center gap-2 ml-auto">
                 <X className="w-3 h-3" /> ABORT
               </button>
            </div>
          </header>

          {/* GRID CONTENT */}
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            
            {/* 1. BIO SHARD */}
            <motion.aside 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="border border-[#FFB000] p-5 bg-[#050505]/90 relative group hover:bg-[#FFB000]/5 transition-colors">
                <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-[#FFB000]" />
                <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-[#FFB000]" />
                
                <h3 className="text-xs uppercase tracking-[0.2em] border-b border-[#FFB000]/30 pb-2 mb-3 flex items-center gap-2">
                  <Terminal className="w-3 h-3" /> BIO_DATA
                </h3>
                <p className="text-sm leading-relaxed opacity-90 mb-4 text-justify">
                  {PROFILE.bio}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs border-t border-[#FFB000]/30 pt-3">
                   <div>ROLE: {PROFILE.role}</div>
                   <div>BASE: {PROFILE.base}</div>
                </div>
              </div>

              {/* STACK MATRIX */}
              <div className="border border-[#FFB000] p-5 bg-[#050505]/90">
                 <h3 className="text-xs uppercase tracking-[0.2em] border-b border-[#FFB000]/30 pb-2 mb-3 flex items-center gap-2">
                    <Database className="w-3 h-3" /> TECH_MATRIX
                 </h3>
                 <div className="grid grid-cols-2 gap-2">
                    {PROFILE.stack.map((tech, i) => (
                       <div key={i} className="text-xs flex justify-between items-center border border-[#FFB000]/30 px-2 py-1">
                          <span>{tech.toUpperCase()}</span>
                          <div className="w-1.5 h-1.5 bg-[#FFB000] animate-pulse" />
                       </div>
                    ))}
                 </div>
              </div>
            </motion.aside>

            {/* 2. MAIN OPERATIONS */}
            <motion.main 
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              className="lg:col-span-8 space-y-6"
            >
              {/* PROJECTS GRID */}
              <div className="border-2 border-[#FFB000] p-1">
                <div className="bg-[#FFB000] text-black px-2 py-1 text-xs font-bold mb-1 flex justify-between">
                   <span>ACTIVE_OPERATIONS</span>
                   <span>// LEVEL 5 CLEARANCE</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
                  {PROJECTS.map((proj) => (
                     <div key={proj.id} className="border border-[#FFB000]/50 p-4 relative hover:bg-[#FFB000]/10 transition-all group">
                        <div className="flex justify-between items-start mb-2">
                           <span className="text-[10px] opacity-60 font-bold">{proj.id}</span>
                           <span className={`text-[9px] px-1 border ${proj.status === 'CLASSIFIED' ? 'border-red-500 text-red-500' : 'border-[#FFB000] text-[#FFB000]'}`}>
                              {proj.status}
                           </span>
                        </div>
                        <h4 className="text-xl font-bold mb-2 group-hover:underline decoration-[#FFB000] underline-offset-4">
                           <DecipherText text={proj.title} delay={500} />
                        </h4>
                        <p className="text-xs opacity-80 mb-4 line-clamp-2">{proj.description}</p>
                        
                        {/* STATS */}
                        <div className="grid grid-cols-2 gap-4 border-t border-[#FFB000]/20 pt-3">
                           {proj.stats.map((stat, k) => (
                              <div key={k}>
                                 <div className="text-[9px] opacity-50 mb-1">{stat.label}</div>
                                 <div className="text-lg font-bold glow-text">
                                    <Ticker value={stat.value} delay={800 + (k * 200)} />
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>
                  ))}
                </div>
              </div>

              {/* TIMELINE LOGS */}
              <div className="border border-[#FFB000] p-5 bg-[#050505]/90">
                 <h3 className="text-xs uppercase tracking-[0.2em] border-b border-[#FFB000]/30 pb-2 mb-4 flex items-center gap-2">
                    <Shield className="w-3 h-3" /> MISSION_HISTORY
                 </h3>
                 <div className="space-y-4">
                    {TIMELINE.map((item, i) => (
                       <div key={i} className="flex gap-4 text-sm group hover:bg-[#FFB000]/5 p-2 transition-colors">
                          <div className="w-16 font-bold shrink-0 opacity-60">{item.year}</div>
                          <div className="w-[1px] bg-[#FFB000]/50 group-hover:bg-[#FFB000] transition-colors" />
                          <div>
                             <div className="font-bold flex items-center gap-2">
                                {item.role.toUpperCase()} 
                                <span className="text-[9px] bg-[#FFB000]/20 px-1 rounded text-[#FFB000]">@ {item.company}</span>
                             </div>
                             <div className="opacity-70 text-xs mt-1 font-light">{item.description}</div>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
            </motion.main>

          </motion.div>

          {/* FOOTER */}
          <footer className="mt-12 border-t border-[#FFB000]/50 pt-4 text-[10px] flex justify-between opacity-60 uppercase">
             <div>Macan_OS v1.0 // Build 2025.11.13</div>
             <div className="animate-pulse">System Stable</div>
          </footer>

        </motion.div>
      )}
    </div>
  )
}
