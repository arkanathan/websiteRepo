"use client"

import { useState, useEffect, useRef } from "react"
import {
  Shield,
  Activity,
  AlertTriangle,
  CheckCircle2,
  BrainCircuit,
  Play,
  Server,
  Globe,
  ChevronRight,
  Terminal,
  Square,
  Database,
  GitBranch,
  Lock
} from "lucide-react"

// --- TYPE DEFINITIONS ---
type EventType = "SYSTEM" | "INGEST" | "THREAT" | "AGENT_THOUGHT" | "EVOLUTION" | "ACTION" | "SUCCESS"

interface SimulationStep {
  id: string
  type: EventType
  content: string
  delay: number
  metadata?: {
    riskScore?: number
    status?: string
    impact?: string
  }
}

// --- SCENARIO: THE SELF-EVOLVING DEFENSE ---
const SCENARIO: SimulationStep[] = [
  {
    id: "1",
    type: "SYSTEM",
    content: "Initializing Macan Neural Core v3.0 (Agentic Mode)...",
    delay: 800,
    metadata: { status: "CALIBRATING", riskScore: 0, impact: "NONE" },
  },
  {
    id: "2",
    type: "INGEST",
    content: "Telemetry Ingest: High-frequency SMB packets from Host 10.8.0.42.",
    delay: 1000,
    metadata: { status: "MONITORING", riskScore: 12, impact: "LOW" },
  },
  {
    id: "3",
    type: "AGENT_THOUGHT",
    content: "Observation: Traffic pattern matches known 'WannaCry' signatures, but the payload structure is novel.",
    delay: 1500,
  },
  {
    id: "4",
    type: "THREAT",
    content: "Anomaly Detected: Zero-Day Variant of Ransomware.Crypt payload.",
    delay: 1200,
    metadata: { status: "ANALYZING", riskScore: 65, impact: "HIGH" },
  },
  
  // --- THE AGENTIC EVOLUTION (Learning) ---
  {
    id: "5",
    type: "AGENT_THOUGHT",
    content: "Hypothesis: This is a polymorphic mutation designed to bypass static signatures.",
    delay: 1200,
  },
  {
    id: "6",
    type: "AGENT_THOUGHT",
    content: "Action: Querying global fleet telemetry to validate mutation hypothesis...",
    delay: 1500,
  },
  {
    id: "7",
    type: "EVOLUTION",
    content: "LEARNING: Mutation confirmed across 3 external nodes. Updating Threat Model weights.",
    delay: 1200,
    metadata: { status: "EVOLVING", riskScore: 88, impact: "CRITICAL" },
  },
  {
    id: "8",
    type: "EVOLUTION",
    content: "ADAPTATION: Generating new heuristic rule #9921-A to block this variant globally.",
    delay: 1000,
  },

  // --- STRATEGIC RESPONSE ---
  {
    id: "9",
    type: "SYSTEM",
    content: "Strategic Risk Score: 0.98 (Imminent Lateral Movement)",
    delay: 1000,
    metadata: { riskScore: 98, status: "ENGAGED", impact: "CRITICAL" },
  },
  {
    id: "10",
    type: "ACTION",
    content: "AUTONOMOUS RESPONSE: Isolating Host 10.8.0.42 via EDR API.",
    delay: 800,
  },
  {
    id: "11",
    type: "ACTION",
    content: "PREVENTION: Pushing new heuristic rule #9921-A to all fleet firewalls.",
    delay: 800,
  },
  {
    id: "12",
    type: "ACTION",
    content: "FORENSICS: Freezing memory state for analysis.",
    delay: 800,
  },

  // --- SUCCESS ---
  {
    id: "13",
    type: "SUCCESS",
    content: "Threat Neutralized. Global Immunity Updated.",
    delay: 2000,
    metadata: { status: "SECURE", riskScore: 0, impact: "MITIGATED" },
  },
]

export default function MacanAgentDemo() {
  const [isRunning, setIsRunning] = useState(false)
  const [logs, setLogs] = useState<SimulationStep[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  
  // HUD State
  const [hud, setHud] = useState({
    status: "STANDBY",
    riskScore: 0,
    impact: "NONE"
  })

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isUserScrolledUp = useRef(false)

  // --- SMART SCROLL LOGIC ---
  // Only auto-scroll if user is at the bottom
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    if (!isUserScrolledUp.current) {
      container.scrollTop = container.scrollHeight
    }
  }, [logs])

  const handleScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return

    const { scrollTop, scrollHeight, clientHeight } = container
    // Check if user is near bottom (20px tolerance)
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 20
    isUserScrolledUp.current = !isAtBottom
  }

  // --- ENGINE ---
  useEffect(() => {
    if (!isRunning) return
    if (currentStep >= SCENARIO.length) {
      setIsRunning(false)
      return
    }

    const step = SCENARIO[currentStep]
    const timer = setTimeout(() => {
      setLogs(prev => [...prev, step])
      if (step.metadata) {
        setHud(prev => ({
          ...prev,
          status: step.metadata?.status || prev.status,
          riskScore: step.metadata?.riskScore ?? prev.riskScore,
          impact: step.metadata?.impact || prev.impact
        }))
      }
      setCurrentStep(prev => prev + 1)
    }, step.delay)

    return () => clearTimeout(timer)
  }, [currentStep, isRunning])

  const handleStart = () => {
    setLogs([])
    setCurrentStep(0)
    setHud({ status: "MONITORING", riskScore: 0, impact: "ASSESSING" })
    setIsRunning(true)
    isUserScrolledUp.current = false
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      
      {/* --- DASHBOARD CONTAINER --- */}
      <div className="relative bg-[#0b1221] border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[600px] group">
        
        {/* --- LEFT COLUMN: INTELLIGENCE FEED --- */}
        <div className="flex-1 flex flex-col border-r border-slate-800 bg-[#0b1221]">
          {/* Header */}
          <div className="p-4 border-b border-slate-800 bg-[#0f172a]/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-300 tracking-widest uppercase font-[family-name:var(--font-oxanium)]">
                Neural Stream
              </span>
            </div>
            {isRunning && <div className="w-2 h-2 bg-[#00f3ff] rounded-full animate-pulse" />}
          </div>

          {/* Log Stream */}
          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 p-5 overflow-y-auto space-y-4 font-mono text-xs relative scroll-smooth"
          >
            {logs.length === 0 && !isRunning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
                <Activity className="w-12 h-12 mb-4 opacity-20" />
                <p className="tracking-widest font-[family-name:var(--font-oxanium)]">AWAITING NEURAL LINK</p>
              </div>
            )}
            
            {logs.map((log) => (
              <div key={log.id} className="animate-fade-in">
                
                {/* CASE 1: AGENT REASONING (The "Brain") */}
                {log.type === "AGENT_THOUGHT" ? (
                  <div className="ml-4 pl-4 border-l-2 border-[#00f3ff]/30 bg-[#00f3ff]/5 p-3 rounded-r max-w-[95%]">
                    <div className="flex items-center gap-2 text-[#00f3ff] text-[10px] font-bold uppercase tracking-wider mb-1 font-[family-name:var(--font-oxanium)]">
                      <BrainCircuit className="w-3 h-3" />
                      Agent Reasoning
                    </div>
                    <div className="text-slate-300 text-sm font-sans leading-relaxed italic">"{log.content}"</div>
                  </div>
                ) : 
                /* CASE 2: EVOLUTION (The "Learning") */
                log.type === "EVOLUTION" ? (
                  <div className="ml-4 pl-4 border-l-2 border-[#a855f7]/50 bg-[#a855f7]/5 p-3 rounded-r max-w-[95%]">
                    <div className="flex items-center gap-2 text-[#a855f7] text-[10px] font-bold uppercase tracking-wider mb-1 font-[family-name:var(--font-oxanium)]">
                      <GitBranch className="w-3 h-3" />
                      Model Evolution
                    </div>
                    <div className="text-slate-200 text-sm font-sans leading-relaxed">{log.content}</div>
                  </div>
                ) :
                /* CASE 3: STANDARD LOGS */
                (
                  <div className="flex gap-3 items-start">
                    <div className="mt-0.5 shrink-0">
                      {log.type === "SYSTEM" && <Server className="w-3 h-3 text-slate-500" />}
                      {log.type === "INGEST" && <Globe className="w-3 h-3 text-[#00f3ff]" />}
                      {log.type === "THREAT" && <AlertTriangle className="w-3 h-3 text-[#ff006e]" />}
                      {log.type === "ACTION" && <ChevronRight className="w-3 h-3 text-amber-400" />}
                      {log.type === "SUCCESS" && <CheckCircle2 className="w-3 h-3 text-[#39ff14]" />}
                    </div>
                    <div className={`
                      leading-relaxed break-words
                      ${log.type === "THREAT" ? "text-[#ff006e] font-bold" : ""}
                      ${log.type === "SUCCESS" ? "text-[#39ff14] font-bold" : "text-slate-400"}
                      ${log.type === "ACTION" ? "text-slate-200" : ""}
                    `}>
                      {log.content}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* --- RIGHT COLUMN: EXECUTIVE HUD (The Consultant) --- */}
        <div className="w-full md:w-80 bg-[#0f172a]/30 flex flex-col border-l border-slate-800">
          
          {/* Operational Status */}
          <div className="p-6 border-b border-slate-800">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold font-[family-name:var(--font-oxanium)]">
              System Status
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-3 h-3 rounded-full ${hud.status === "CRITICAL" || hud.status === "ENGAGED" ? "bg-[#ff006e] animate-pulse" : (hud.status === "SECURE" ? "bg-[#39ff14]" : "bg-[#00f3ff]")}`} />
              <span className={`text-lg font-bold font-[family-name:var(--font-oxanium)] ${hud.status === "CRITICAL" || hud.status === "ENGAGED" ? "text-[#ff006e]" : (hud.status === "SECURE" ? "text-[#39ff14]" : "text-slate-100")}`}>
                {hud.status}
              </span>
            </div>
            
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-bold font-[family-name:var(--font-oxanium)]">
              Business Impact
            </div>
            <div className={`text-sm font-[family-name:var(--font-oxanium)] ${hud.impact === "CRITICAL" ? "text-[#ff006e]" : "text-slate-300"}`}>
              {hud.impact}
            </div>
          </div>

          {/* Dynamic Risk Score */}
          <div className="p-6 border-b border-slate-800 flex-1 flex flex-col justify-center relative overflow-hidden">
            {/* Gradient Top Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f3ff]/50 to-transparent" />
            
            <div className="text-center relative z-10">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold font-[family-name:var(--font-oxanium)]">
                Live Risk Probability
              </div>
              <div className={`text-6xl font-bold transition-colors duration-500 font-[family-name:var(--font-oxanium)] ${hud.riskScore > 75 ? "text-[#ff006e]" : "text-[#00f3ff]"}`}>
                {hud.riskScore}
                <span className="text-lg text-slate-600 ml-1">%</span>
              </div>
            </div>
            
            {/* Animated Bar Chart BG */}
            <div className="absolute bottom-0 left-0 right-0 h-12 flex items-end justify-between gap-1 px-6 opacity-10 pointer-events-none">
              {[30, 50, 25, 80, 45, 95, 40].map((h, i) => (
                <div key={i} 
                     className={`w-full rounded-t transition-all duration-500 ${hud.riskScore > 50 ? "bg-[#00f3ff]" : "bg-slate-600"}`} 
                     style={{ height: `${hud.riskScore > 0 ? h : 15}%` }} 
                />
              ))}
            </div>
          </div>

          {/* Action Deck */}
          <div className="p-6 bg-[#020617]">
            <button
              onClick={isRunning ? () => setIsRunning(false) : handleStart}
              className={`
                w-full py-4 px-4 rounded font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 font-[family-name:var(--font-oxanium)]
                ${isRunning 
                  ? "bg-[#ff006e]/10 text-[#ff006e] border border-[#ff006e] hover:bg-[#ff006e]/20" 
                  : "bg-[#00f3ff] text-[#020617] hover:bg-[#00f3ff]/90 shadow-[0_0_20px_rgba(0,243,255,0.3)]"}
              `}
            >
              {isRunning ? (
                <> <Square className="w-3 h-3 fill-current" /> ABORT AGENT </>
              ) : (
                <> <Play className="w-3 h-3 fill-current" /> DEPLOY AGENT </>
              )}
            </button>
            
            <div className="mt-4 flex justify-between text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> AUTO-DEFENSE</span>
              <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> ENCRYPTED</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
