"use client"

import { useState, useEffect, useRef } from "react"
import { ShieldAlert, Globe, Cpu, Database, Zap, CheckCircle2, Lock, GitBranch, Terminal, Play, Square, RefreshCw, Activity, Network } from "lucide-react"

// --- CONFIGURATION ---
// Added more nodes for complexity ("Decoy" nodes)
const TTP_NODES = [
  { id: "T1566", label: "Phishing", type: "INITIAL_ACCESS", icon: Globe, sub: "EMAIL_LINK" },
  { id: "T1059", label: "Cmd & Scripting", type: "EXECUTION", icon: Cpu, sub: "POWERSHELL" },
  { id: "T1003", label: "Cred Dumping", type: "CREDENTIALS", icon: Database, sub: "LSASS.EXE" },
  { id: "T1071", label: "App Protocol", type: "CMD_CTRL", icon: Zap, sub: "PORT_443" },
  { id: "T1021", label: "Remote Svc", type: "LATERAL", icon: Network, sub: "RDP_3389" }, // New Node
]

type Phase = "IDLE" | "INGEST" | "CORRELATE" | "EVOLVE" | "NEUTRALIZE" | "SECURE"

interface Log {
  id: number
  text: string
  type: "INFO" | "WARN" | "CRITICAL" | "SUCCESS"
}

export default function TTPCorrelationDemo() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  const [phase, setPhase] = useState<Phase>("IDLE")
  const [logs, setLogs] = useState<Log[]>([])
  
  // Physics State
  const nodesRef = useRef(TTP_NODES.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 })))
  const phaseRef = useRef<Phase>("IDLE")

  const addLog = (text: string, type: Log["type"] = "INFO") => {
    setLogs(prev => [{ id: Date.now(), text, type }, ...prev.slice(0, 4)])
  }

  useEffect(() => { phaseRef.current = phase }, [phase])

  // --- ANIMATION LOOP ---
  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const updateSize = () => {
      canvas.width = containerRef.current?.clientWidth || 800
      canvas.height = containerRef.current?.clientHeight || 500
    }
    updateSize()
    window.addEventListener('resize', updateSize)

    const cx = canvas.width / 2
    const cy = canvas.height / 2

    // Init Random Positions
    if (phase === "IDLE") {
      nodesRef.current = nodesRef.current.map(() => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5
      }))
    }

    // Structured Layout (Pentagon for 5 nodes)
    const targets = TTP_NODES.map((_, i) => {
        const angle = (i / TTP_NODES.length) * Math.PI * 2 - (Math.PI / 2)
        return {
            x: cx + Math.cos(angle) * 180,
            y: cy + Math.sin(angle) * 180
        }
    })

    let frame = 0
    const animate = () => {
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const currPhase = phaseRef.current

      // 1. UPDATE PHYSICS
      nodesRef.current.forEach((node, i) => {
        if (currPhase === "IDLE" || currPhase === "INGEST") {
          // Chaos Movement
          node.x += node.vx * 0.5
          node.y += node.vy * 0.5
          
          // Bounce off walls
          if (node.x < 50 || node.x > canvas.width - 50) node.vx *= -1
          if (node.y < 50 || node.y > canvas.height - 50) node.vy *= -1

          // --- REPULSION FORCE (Fixes Overlap) ---
          // Push nodes away from the Top-Left UI area (300x200px zone)
          if (node.x < 300 && node.y < 200) {
             node.vx += 0.05 // Push Right
             node.vy += 0.05 // Push Down
          }

        } else {
          // Magnetize to Structure
          const tx = targets[i].x
          const ty = targets[i].y
          node.x += (tx - node.x) * 0.08
          node.y += (ty - node.y) * 0.08
        }

        // DOM Update
        const el = document.getElementById(`ttp-node-${i}`)
        if (el) el.style.transform = `translate(${node.x}px, ${node.y}px) translate(-50%, -50%)`
      })

      // 2. DRAW CONNECTIONS
      if (currPhase !== "IDLE" && currPhase !== "INGEST") {
        // Draw Neural Web (All to Center)
        nodesRef.current.forEach((node) => {
           ctx.beginPath()
           ctx.moveTo(cx, cy)
           ctx.lineTo(node.x, node.y)
           
           if (currPhase === "NEUTRALIZE" || currPhase === "SECURE") {
             ctx.strokeStyle = "rgba(57, 255, 20, 0.4)"
             ctx.lineWidth = 2
           } else if (currPhase === "EVOLVE") {
             ctx.strokeStyle = "rgba(168, 85, 247, 0.3)"
             ctx.lineWidth = 1
           } else {
             ctx.strokeStyle = "rgba(0, 243, 255, 0.15)"
             ctx.lineWidth = 1
           }
           ctx.stroke()

           // Data Flow Packets
           if (currPhase === "NEUTRALIZE" || currPhase === "EVOLVE") {
             const speed = (frame * 0.02) % 1
             const t = currPhase === "EVOLVE" ? (1 - speed) : speed
             const px = cx + (node.x - cx) * t
             const py = cy + (node.y - cy) * t
             
             ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2)
             ctx.fillStyle = currPhase === "EVOLVE" ? "#a855f7" : "#39ff14"
             ctx.fill()
           }
        })

        // Draw Outer Perimeter (Node to Node)
        ctx.beginPath()
        nodesRef.current.forEach((node, i) => {
            const next = nodesRef.current[(i + 1) % nodesRef.current.length]
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(next.x, next.y)
        })
        ctx.strokeStyle = currPhase === "SECURE" ? "rgba(57, 255, 20, 0.2)" : "rgba(0, 243, 255, 0.1)"
        ctx.stroke()
      }

      // 3. DRAW CENTRAL BRAIN
      if (currPhase !== "IDLE") {
         const r = 40 + Math.sin(frame * 0.1) * 5
         ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2)
         ctx.strokeStyle = currPhase === "EVOLVE" ? "#a855f7" : (currPhase === "SECURE" ? "#39ff14" : "#00f3ff")
         ctx.lineWidth = 2; ctx.setLineDash([10, 15]); ctx.lineDashOffset = -frame
         ctx.stroke(); ctx.setLineDash([])

         ctx.beginPath(); ctx.arc(cx, cy, 15, 0, Math.PI * 2)
         ctx.fillStyle = ctx.strokeStyle; ctx.fill()
         ctx.shadowBlur = 20; ctx.shadowColor = ctx.strokeStyle; ctx.fill(); ctx.shadowBlur = 0
      }

      requestAnimationFrame(animate)
    }
    const animId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animId)
  }, [phase])

  // --- ACTION LOGIC ---
  const handleStart = async () => {
    if (phase !== "IDLE") return
    setPhase("INGEST"); addLog("INGESTING ARTIFACTS...", "INFO"); await new Promise(r => setTimeout(r, 1500))
    setPhase("CORRELATE"); addLog("CORRELATING TTP PATTERN...", "WARN"); await new Promise(r => setTimeout(r, 1500))
    setPhase("EVOLVE"); addLog("NEW VARIANT. EVOLVING MODEL...", "CRITICAL"); await new Promise(r => setTimeout(r, 2000))
    addLog("HEURISTIC UPDATED. CONFIDENCE: 99.9%", "SUCCESS"); await new Promise(r => setTimeout(r, 1000))
    setPhase("NEUTRALIZE"); addLog("NEUTRALIZING TARGETS...", "INFO"); await new Promise(r => setTimeout(r, 1500))
    setPhase("SECURE"); addLog("THREAT ELIMINATED.", "SUCCESS")
  }

  const handleReset = () => {
    setPhase("IDLE"); setLogs([])
  }

  return (
    <div ref={containerRef} className="relative w-full h-[550px] bg-[#020617] border border-[#1e293b] rounded-xl overflow-hidden shadow-2xl font-mono group select-none">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#0f172a_0%,#020617_100%)] z-0" />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      {/* CANVAS */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10 pointer-events-none" />

      {/* --- HTML NODES --- */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {TTP_NODES.map((node, i) => (
          <div 
            key={node.id}
            id={`ttp-node-${i}`}
            className="absolute top-0 left-0 flex flex-col items-center justify-center w-32 transition-opacity duration-500"
            style={{ opacity: phase === "IDLE" ? 0.6 : 1 }}
          >
            <div className={`
               w-12 h-12 flex items-center justify-center rounded-lg border-2 backdrop-blur-md mb-2 shadow-xl transition-colors duration-500
               ${phase === "SECURE" ? "bg-[#39ff14]/20 border-[#39ff14] text-[#39ff14]" : 
                (phase === "EVOLVE" ? "bg-[#a855f7]/20 border-[#a855f7] text-[#a855f7]" : 
                (phase === "IDLE" ? "bg-[#0f172a] border-slate-700 text-slate-500" : "bg-[#00f3ff]/20 border-[#00f3ff] text-[#00f3ff]"))}
            `}>
               <node.icon className="w-6 h-6" />
            </div>
            <div className="text-center">
               <div className={`text-[10px] font-bold tracking-widest mb-0.5 ${phase === "SECURE" ? "text-[#39ff14]" : "text-white"}`}>{node.label}</div>
               <div className="text-[9px] text-slate-500 bg-[#020617]/90 px-1 rounded border border-slate-800 inline-block">{node.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* --- TOP LEFT: LOGS (High Z-Index + Backdrop to fix collision) --- */}
      <div className="absolute top-6 left-6 z-50 w-64 pointer-events-none">
         <div className="bg-[#0f172a]/80 backdrop-blur-md border-l-2 border-[#00f3ff] p-3 rounded-r-md">
            <div className="flex items-center gap-2 text-[#00f3ff] mb-2 pb-2 border-b border-[#00f3ff]/20">
                <Terminal className="w-3 h-3" />
                <span className="text-[10px] font-bold tracking-[0.2em]">NEURAL_LOGS</span>
            </div>
            <div className="flex flex-col gap-1">
                {logs.length === 0 && <span className="text-[9px] text-slate-500">System Standby...</span>}
                {logs.map((log) => (
                <div key={log.id} className={`text-[9px] border-l-2 pl-2 animate-fade-in
                    ${log.type === 'CRITICAL' ? 'border-[#a855f7] text-[#e9d5ff]' : 
                    (log.type === 'SUCCESS' ? 'border-[#39ff14] text-[#39ff14]' : 
                    (log.type === 'WARN' ? 'border-[#ff006e] text-[#ffe4e6]' : 'border-slate-600 text-slate-400'))}
                `}>
                    {log.text}
                </div>
                ))}
            </div>
         </div>
      </div>

      {/* --- TOP RIGHT: STATUS --- */}
      <div className="absolute top-6 right-6 z-30 text-right pointer-events-none">
         <div className="flex items-center justify-end gap-2 text-[#00f3ff] mb-1">
            <span className="text-[10px] font-bold tracking-widest">MACAN_CORE</span>
            <Cpu className="w-3 h-3" />
         </div>
         <div className={`text-xs font-bold ${phase === 'EVOLVE' ? 'text-[#a855f7]' : 'text-slate-400'}`}>
            {phase === "EVOLVE" ? "LEARNING..." : (phase === "SECURE" ? "OPTIMIZED" : "ACTIVE")}
         </div>
      </div>

      {/* --- BOTTOM CONTROL --- */}
      <div className="absolute bottom-8 inset-x-0 flex justify-center z-40 pointer-events-auto">
         <button 
            onClick={phase === "SECURE" ? handleReset : handleStart}
            disabled={phase !== "IDLE" && phase !== "SECURE"}
            className={`
               group relative flex items-center gap-3 px-8 py-3 bg-[#0f172a]/90 backdrop-blur-xl border transition-all duration-500 rounded-full
               ${phase === "SECURE" 
                 ? "border-[#39ff14] text-[#39ff14] hover:bg-[#39ff14]/10" 
                 : (phase === "IDLE" ? "border-[#00f3ff] text-[#00f3ff] hover:bg-[#00f3ff]/10 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)]" : "border-slate-600 text-slate-500 opacity-80 cursor-wait")}
            `}
         >
            {phase === "IDLE" && (
                <>
                   <Play className="w-4 h-4 fill-current" />
                   <span className="text-xs font-bold tracking-[0.2em]">INITIALIZE CORE</span>
                </>
            )}
            
            {(phase === "INGEST" || phase === "CORRELATE") && (
                <>
                   <Activity className="w-4 h-4 animate-pulse" />
                   <span className="text-xs font-bold tracking-[0.2em]">PROCESSING...</span>
                </>
            )}

            {phase === "EVOLVE" && (
                <>
                   <GitBranch className="w-4 h-4 animate-pulse text-[#a855f7]" />
                   <span className="text-xs font-bold tracking-[0.2em] text-[#a855f7]">EVOLVING MODEL...</span>
                </>
            )}

            {phase === "NEUTRALIZE" && (
                <>
                   <Zap className="w-4 h-4 animate-bounce text-[#00f3ff]" />
                   <span className="text-xs font-bold tracking-[0.2em] text-[#00f3ff]">NEUTRALIZING</span>
                </>
            )}

            {phase === "SECURE" && (
                <>
                   <RefreshCw className="w-4 h-4" />
                   <span className="text-xs font-bold tracking-[0.2em]">RESET SYSTEM</span>
                </>
            )}
         </button>
      </div>

      <style jsx>{`
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}
