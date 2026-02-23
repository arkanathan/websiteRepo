"use client"

import { useState, useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import {
  Mail,
  Shield,
  Brain,
  Scale,
  ChevronDown,
  Menu,
  X,
  Terminal,
  Activity,
  Globe,
  Zap,
  Database,
  LayoutGrid,
  User,
  ExternalLink,
} from "lucide-react"

// Context & Hooks
import { ModeProvider, useMode } from "@/components/mode-context"
import { useKonamiCode } from "@/hooks/use-konami-code"

// Components
import DepartureDashboard from "@/components/departure/dashboard"
import CommandGateway from "@/components/command-gateway"
import Footer from "@/components/footer"
import LoadingScreen from "@/components/loading-screen"
import GlitchText from "@/components/glitch-text"
import ProjectCard from "@/components/project-card"
import Timeline from "@/components/timeline"
import PhilosophyTerminal from "@/components/philosophy-terminal"
import MacanAgentDemo from "@/components/macan-agent-demo"
import TTPCorrelationDemo from "@/components/ttp-correlation-demo"
import SystemBar from "@/components/system-bar"
import ScrollReveal from "@/components/scroll-reveal"
import Scanlines from "@/components/scanlines"

// Dynamic Imports (no SSR)
const HeroGlobe = dynamic(() => import("@/components/hero-globe"), { ssr: false })
const MatrixRain = dynamic(() => import("@/components/matrix-rain"), { ssr: false })
const PlexusBackground = dynamic(() => import("@/components/plexus-background"), { ssr: false })

// --- HERO TYPING ANIMATION ---
function TypewriterName() {
  const [text, setText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const fullText = "NATHAN DAVA"

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(timer)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const blink = setInterval(() => setShowCursor((p) => !p), 530)
    return () => clearInterval(blink)
  }, [])

  const parts = text.split(" ")
  return (
    <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter text-white leading-none">
      <span className="block">{parts[0] || ""}</span>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#0088ff]">
        {parts[1] || ""}
      </span>
      <span
        className={`inline-block w-[4px] h-[0.85em] bg-[#00f0ff] ml-1 align-middle transition-opacity duration-100 ${showCursor ? "opacity-100" : "opacity-0"}`}
      />
    </h1>
  )
}

// --- BREATHING PULSE BLOCK ---
function PulseBlock() {
  const blockRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!blockRef.current) return
      const rect = blockRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (e.clientX - cx) / 80
      const dy = (e.clientY - cy) / 80
      blockRef.current.style.transform = `translate(${dx}px, ${dy}px)`
    }
    window.addEventListener("mousemove", handleMouse)
    return () => window.removeEventListener("mousemove", handleMouse)
  }, [])

  return (
    <div ref={blockRef} className="transition-transform duration-300 ease-out">
      <div className="relative w-16 h-16 md:w-20 md:h-20">
        <div className="absolute inset-0 bg-[#00f0ff] animate-ping opacity-20 rounded-sm" />
        <div className="absolute inset-0 bg-[#00f0ff]/80 rounded-sm flex items-center justify-center">
          <span className="text-[#0a0a0a] text-3xl md:text-4xl font-black select-none font-mono">
            {"//"}
          </span>
        </div>
      </div>
    </div>
  )
}

// --- SKILL CARD WITH DECRYPT HOVER ---
function SkillCard({
  icon: Icon,
  color,
  borderColor,
  title,
  desc,
  tags,
  index,
}: {
  icon: React.ElementType
  color: string
  borderColor: string
  title: string
  desc: string
  tags: string[]
  index: number
}) {
  const [hovered, setHovered] = useState(false)
  const [decryptedTitle, setDecryptedTitle] = useState(title)

  useEffect(() => {
    if (!hovered) {
      setDecryptedTitle(title)
      return
    }
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ_"
    let iteration = 0
    const interval = setInterval(() => {
      setDecryptedTitle(
        title
          .split("")
          .map((char, i) => {
            if (i < iteration) return title[i]
            return chars[Math.floor(Math.random() * chars.length)]
          })
          .join("")
      )
      iteration += 1 / 2
      if (iteration >= title.length) clearInterval(interval)
    }, 30)
    return () => clearInterval(interval)
  }, [hovered, title])

  return (
    <ScrollReveal delay={index * 0.15}>
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
        className="relative h-full group cursor-default"
      >
        {/* Glow border on hover */}
        <motion.div
          className="absolute -inset-[1px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, ${borderColor}40, transparent, ${borderColor}40)`,
          }}
        />

        <div className="relative h-full bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#1a1a2e] rounded-lg p-8 flex flex-col overflow-hidden group-hover:border-[#1a1a2e]/50 transition-all duration-500">
          {/* Matrix mini rain on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.06 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 pointer-events-none font-mono text-[8px] text-[#00f0ff] leading-[10px] overflow-hidden break-all p-2"
              >
                {Array.from({ length: 200 }, () =>
                  String.fromCharCode(0x30a0 + Math.random() * 96)
                ).join("")}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between items-start mb-6 relative z-10">
            <motion.div
              className="p-3 rounded-lg"
              style={{ backgroundColor: `${borderColor}15` }}
              animate={hovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Icon className="w-8 h-8" style={{ color: borderColor }} />
            </motion.div>
          </div>

          <h3
            className="text-xl font-bold text-white mb-3 font-mono tracking-wide relative z-10 transition-colors duration-300"
            style={{ color: hovered ? borderColor : "white" }}
          >
            {decryptedTitle}
          </h3>
          <p className="text-[#666] text-sm leading-relaxed mb-6 flex-grow relative z-10">
            {desc}
          </p>
          <div className="flex flex-wrap gap-2 relative z-10">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all duration-300"
                style={{
                  color: borderColor,
                  borderColor: hovered ? `${borderColor}60` : `${borderColor}30`,
                  backgroundColor: hovered ? `${borderColor}15` : `${borderColor}08`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  )
}

// --- EXPLORATION NETWORK GRAPH ---
const EXPLORATION_NODES = [
  { id: "awang", label: "AWANG-AI\n(OJK 2nd Place)", tooltip: "AWANG-AI: 2nd Place National OJK \u2014 Engineered ensemble Graph Neural Network (GNN) + XAI (SHAP & LIME) to drastically reduce false positives in AML & fraud detection for financial institutions. Delivered transparent, auditable insights that meet strict regulatory standards.", angle: -90, size: "lg" as const },
  { id: "magang", label: "Presales Engineer\nIntern @ Alfa Siber", tooltip: "Learned to translate complex cybersecurity architectures into compelling client proposals using SOCRadar & Stellar Cyber intelligence.", angle: -18, size: "md" as const },
  { id: "product", label: "Jr Product Solution\n@ Media Telkom", tooltip: "Bridging SD-WAN, SASE, and MDR solutions with real enterprise pain points at Media Telekomunikasi Mandiri.", angle: 54, size: "md" as const },
  { id: "security", label: "AI Security\nExplorations (GNN+XAI)", tooltip: "Exploring how Graph Neural Networks and Explainable AI can build autonomous, transparent threat detection systems.", angle: 162, size: "sm" as const },
  { id: "sase", label: "SASE & MDR\nArchitecture", tooltip: "Studying modern Secure Access Service Edge and Managed Detection & Response frameworks for enterprise-scale defense.", angle: 234, size: "sm" as const },
]

function ExplorationGraph() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => { setIsMounted(true) }, [])

  const centerX = 50
  const centerY = 50
  const radius = 36

  return (
    <div className="relative w-full max-w-[600px] mx-auto aspect-square">
      {/* SVG connecting lines with data-flow pulse */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {EXPLORATION_NODES.map((node, idx) => {
          const rad = (node.angle * Math.PI) / 180
          const nx = centerX + radius * Math.cos(rad)
          const ny = centerY + radius * Math.sin(rad)
          return (
            <g key={node.id}>
              <motion.line
                x1={centerX}
                y1={centerY}
                x2={nx}
                y2={ny}
                stroke={hoveredNode === node.id ? "#a855f7" : "#1a1a2e"}
                strokeWidth={hoveredNode === node.id ? 0.5 : 0.2}
                strokeDasharray="1.5 1"
                initial={{ pathLength: 0 }}
                animate={isMounted ? { pathLength: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5 + idx * 0.1 }}
              />
              {/* Data flow pulse dot */}
              {isMounted && (
                <motion.circle
                  r="0.6"
                  fill="#00f0ff"
                  initial={{ opacity: 0 }}
                  animate={{
                    cx: [centerX, nx],
                    cy: [centerY, ny],
                    opacity: [0, 0.8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3 + idx * 0.5,
                    delay: 2 + idx * 0.6,
                    ease: "easeInOut",
                  }}
                />
              )}
            </g>
          )
        })}
      </svg>

      {/* Central node */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          animate={{ boxShadow: ["0 0 20px rgba(0,240,255,0.15)", "0 0 40px rgba(0,240,255,0.3)", "0 0 20px rgba(0,240,255,0.15)"] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-[#0a0a0a]/90 backdrop-blur-xl border border-[#00f0ff]/30 flex flex-col items-center justify-center gap-1.5 cursor-default"
        >
          <span className="text-3xl md:text-4xl opacity-40 select-none" role="img" aria-hidden="true">
            {/* White tiger silhouette as text glyph */}
          </span>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 flex items-center justify-center"
          >
            <div className="w-3 h-3 md:w-4 md:h-4 bg-[#00f0ff]/60 rounded-full" />
          </motion.div>
          <span className="text-[9px] md:text-[10px] font-mono font-bold text-[#00f0ff] tracking-[0.15em] text-center leading-tight mt-1">
            THE MACAN<br />WAY
          </span>
        </motion.div>
      </div>

      {/* Outer nodes */}
      {EXPLORATION_NODES.map((node, i) => {
        const rad = (node.angle * Math.PI) / 180
        const left = centerX + radius * Math.cos(rad)
        const top = centerY + radius * Math.sin(rad)

        const sizeClasses = {
          lg: "w-24 h-24 md:w-32 md:h-32",
          md: "w-20 h-20 md:w-24 md:h-24",
          sm: "w-16 h-16 md:w-20 md:h-20",
        }
        const textSize = {
          lg: "text-[8px] md:text-[10px]",
          md: "text-[7px] md:text-[9px]",
          sm: "text-[6px] md:text-[8px]",
        }

        return (
          <motion.div
            key={node.id}
            className="absolute z-30"
            style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
            initial={{ opacity: 0, scale: 0 }}
            animate={isMounted ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.8 + i * 0.15, type: "spring", stiffness: 260, damping: 20 }}
          >
            <motion.div
              onHoverStart={() => setHoveredNode(node.id)}
              onHoverEnd={() => setHoveredNode(null)}
              whileHover={{ scale: 1.12, transition: { type: "spring", stiffness: 400, damping: 15 } }}
              className="relative cursor-default group"
            >
              <div className={`
                ${sizeClasses[node.size]} rounded-full flex items-center justify-center
                bg-[#0a0a0a]/80 backdrop-blur-md border transition-all duration-500
                ${hoveredNode === node.id
                  ? node.id === "awang"
                    ? "border-[#00f0ff]/60 shadow-[0_0_30px_rgba(0,240,255,0.25)]"
                    : "border-[#a855f7]/60 shadow-[0_0_25px_rgba(168,85,247,0.2)]"
                  : "border-[#1a1a2e]"
                }
              `}>
                <span className={`${textSize[node.size]} font-mono text-center leading-tight px-2 whitespace-pre-line transition-colors duration-300 select-none ${
                  hoveredNode === node.id
                    ? node.id === "awang" ? "text-[#00f0ff]" : "text-[#a855f7]"
                    : "text-[#888]"
                }`}>
                  {node.label}
                </span>
              </div>

              {/* Tooltip */}
              <AnimatePresence>
                {hoveredNode === node.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 px-4 py-3 bg-[#0a0a0a]/95 backdrop-blur-xl border rounded-lg z-50 ${
                      node.id === "awang"
                        ? "w-64 md:w-80 border-[#00f0ff]/30 shadow-[0_0_20px_rgba(0,240,255,0.1)]"
                        : "w-48 md:w-56 border-[#a855f7]/30 shadow-[0_0_20px_rgba(168,85,247,0.1)]"
                    }`}
                  >
                    <p className="text-[10px] md:text-[11px] text-[#999] leading-relaxed text-center italic">
                      {node.tooltip}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

// --- LEARNING STREAM ---
const LEARNING_CARDS = [
  {
    title: "Key takeaway from Presales Magang @ Alfa Siber",
    body: "Data-driven proposals win deals. Replaced gut feeling with SOCRadar & Stellar Cyber intelligence \u2014 win rate increased significantly.",
    color: "#00f0ff",
  },
  {
    title: "What I built in AWANG-AI",
    body: "My proudest achievement so far: Built a three-phase ensemble Graph Neural Network framework that cut false positives in traditional Anti-Money Laundering systems. Integrated SHAP & LIME Explainable AI for full transparency and regulatory compliance. Won 2nd Place nationally in the OJK competition \u2014 my first real experience turning complex financial data into actionable risk control.",
    color: "#a855f7",
  },
  {
    title: "Insight from AI Sales Intelligence",
    body: "Numbers don't lie. Predictive models turned client conversations into precise security architectures.",
    color: "#ff00aa",
  },
  {
    title: "Currently exploring as Jr Product Solution",
    body: "Bridging technical SD-WAN/SASE/MDR solutions with real client pain points at Media Telekomunikasi Mandiri.",
    color: "#39ff14",
  },
  {
    title: "Latest Macan Way reflection",
    body: "Silence isn't inaction \u2014 it's observation. The best architects listen to the system before they redesign it.",
    color: "#00f0ff",
  },
]

function LearningStream() {
  return (
    <div className="relative">
      {/* Vertical timeline line */}
      <div className="absolute left-4 md:left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#1a1a2e] to-transparent" />

      <div className="space-y-6">
        {LEARNING_CARDS.map((card, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ x: 4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="relative pl-12 md:pl-16 group cursor-default"
            >
              {/* Dot on timeline */}
              <motion.div
                className="absolute left-[11px] md:left-[19px] top-5 w-2.5 h-2.5 rounded-full border-2 transition-all duration-500"
                style={{ borderColor: card.color, backgroundColor: "transparent" }}
                whileHover={{ backgroundColor: card.color, scale: 1.4 }}
              />

              {/* Card */}
              <div className="bg-[#0a0a0a]/60 backdrop-blur-md border border-[#1a1a2e] rounded-lg p-5 md:p-6 group-hover:border-[#1a1a2e]/80 transition-all duration-500 overflow-hidden relative">
                {/* Subtle heartbeat glow */}
                <motion.div
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  animate={{ opacity: [0, 0.03, 0] }}
                  transition={{ repeat: Infinity, duration: 4, delay: i * 0.8 }}
                  style={{ backgroundColor: card.color }}
                />

                <h3
                  className="text-xs font-bold font-mono tracking-[0.1em] mb-3 transition-colors duration-300"
                  style={{ color: card.color }}
                >
                  {card.title}
                </h3>
                <p className="text-[#666] text-sm leading-[1.8] group-hover:text-[#888] transition-colors duration-500">
                  {card.body}
                </p>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

// --- MAIN PORTFOLIO CONTENT ---
function PortfolioContent() {
  const { isRetroMode, setRetroMode } = useMode()
  const { triggered, setTriggered } = useKonamiCode()
  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [navOpen, setNavOpen] = useState(false)

  // Parallax for hero
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0])
  const heroY = useTransform(scrollY, [0, 500], [0, 150])

  useEffect(() => {
    if (triggered) {
      setRetroMode(true)
      setTriggered(false)
    }
  }, [triggered, setRetroMode, setTriggered])

  useEffect(() => {
    if (!loading) setTimeout(() => setShowContent(true), 100)
  }, [loading])

  // Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "focus", "profile", "philosophy", "projects", "journey", "contact"]
      const scrollPosition = window.scrollY + 120
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const { offsetTop, offsetHeight } = el
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setNavOpen(false)
  }

  if (isRetroMode) {
    return <DepartureDashboard onClose={() => setRetroMode(false)} />
  }

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />
  }

  const NAV_ITEMS = [
    { id: "hero", label: "HOME", icon: Globe },
    { id: "focus", label: "INTELLIGENCE", icon: Activity },
    { id: "profile", label: "ABOUT", icon: User },
    { id: "philosophy", label: "PROTOCOL", icon: Terminal },
    { id: "projects", label: "PROJECTS", icon: Zap },
    { id: "journey", label: "LOGS", icon: Database },
    { id: "contact", label: "CONTACT", icon: Mail },
  ]

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      {/* --- AMBIENT LAYERS --- */}
      <MatrixRain />
      <PlexusBackground />
      <Scanlines />

      {/* --- SYSTEM BAR --- */}
      <SystemBar />

      {/* --- COMMAND GATEWAY MODAL --- */}
      <CommandGateway />

      <AnimatePresence>
        {showContent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
            {/* --- NAVIGATION --- */}
            <header className="fixed top-7 left-0 right-0 z-50 h-14 bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-[#1a1a2e]/50 flex items-center justify-between px-4 md:px-8">
              <div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => scrollToSection("hero")}
              >
                <div className="relative w-7 h-7">
                  <Image
                    src="/macan-logo.png"
                    alt="MACAN OS"
                    fill
                    className="object-contain group-hover:brightness-150 transition-all duration-300"
                  />
                </div>
                <div className="hidden md:block">
                  <div className="text-[#00f0ff] text-[10px] font-bold tracking-[0.25em]">MACAN_OS</div>
                  <div className="text-[#444] text-[8px] font-mono">STATUS: OPERATIONAL</div>
                </div>
              </div>

              <nav className="hidden lg:flex items-center gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="relative px-4 py-2 text-[10px] font-bold tracking-[0.15em] transition-all duration-300 group/nav"
                  >
                    <span
                      className={`flex items-center gap-2 relative z-10 transition-colors duration-300 ${
                        activeSection === item.id ? "text-[#00f0ff]" : "text-[#555] hover:text-white"
                      }`}
                    >
                      <item.icon className="w-3 h-3" />
                      {item.label}
                    </span>
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-[#00f0ff]/8 border border-[#00f0ff]/20 rounded"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </nav>

              <button
                className="lg:hidden p-2 text-[#00f0ff]/70 hover:text-[#00f0ff] transition-colors"
                onClick={() => setNavOpen(!navOpen)}
              >
                {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </header>

            {/* Mobile Nav */}
            <AnimatePresence>
              {navOpen && (
                <motion.div
                  initial={{ opacity: 0, x: "100%" }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: "100%" }}
                  transition={{ type: "spring", damping: 25 }}
                  className="fixed inset-0 z-40 bg-[#0a0a0a]/98 backdrop-blur-2xl pt-24 px-6 lg:hidden"
                >
                  <div className="flex flex-col gap-3">
                    {NAV_ITEMS.map((item, i) => (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => scrollToSection(item.id)}
                        className="text-left p-4 border-l-2 border-[#00f0ff]/30 text-[#00f0ff] font-mono text-sm tracking-widest hover:bg-[#00f0ff]/10 hover:border-[#00f0ff] transition-all"
                      >
                        {`> ${item.label}`}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ==================== HERO ==================== */}
            <motion.section
              id="hero"
              className="relative h-screen w-full flex flex-col pt-[calc(1.75rem+3.5rem)] overflow-hidden"
              style={{ opacity: heroOpacity }}
            >
              <div className="absolute inset-0 z-0">
                <HeroGlobe />
              </div>

              <motion.div
                className="relative z-10 container mx-auto h-full flex flex-col items-center justify-center pointer-events-none"
                style={{ y: heroY }}
              >
                <div className="text-center space-y-6 pointer-events-auto">
                  {/* Status badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#39ff14]/30 bg-[#39ff14]/5 backdrop-blur-md"
                  >
                    <div className="w-1.5 h-1.5 bg-[#39ff14] rounded-full animate-pulse" />
                    <span className="text-[#39ff14] text-[10px] font-mono tracking-[0.2em]">
                      OPEN FOR COLLABORATION
                    </span>
                  </motion.div>

                  {/* Animated Name */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                    <TypewriterName />
                  </motion.div>

                  {/* Subtitle */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="text-[#555] text-sm md:text-base font-mono max-w-xl mx-auto leading-relaxed"
                  >
                    Cyber Security Architect{" "}
                    <span className="text-[#444]">|</span>{" "}
                    AI Systems Engineer{" "}
                    <span className="text-[#444]">|</span>{" "}
                    <span className="text-[#00f0ff]/70">White Tiger Protocol</span>
                  </motion.p>

                  {/* Pulse Block */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="flex justify-center pt-4"
                  >
                    <PulseBlock />
                  </motion.div>
                </div>
              </motion.div>

              {/* Scroll Indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                  <ChevronDown className="w-5 h-5 text-[#00f0ff]/30" />
                </motion.div>
              </motion.div>
            </motion.section>

            {/* ==================== INTELLIGENCE / SKILLS ==================== */}
            <section id="focus" className="py-28 px-4 relative">
              <div className="container mx-auto max-w-7xl relative z-10">
                <ScrollReveal>
                  <div className="flex items-center gap-4 mb-16">
                    <div className="p-2.5 bg-[#00f0ff]/8 border border-[#00f0ff]/20 rounded-lg">
                      <Activity className="w-5 h-5 text-[#00f0ff]" />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        THREAT INTELLIGENCE
                      </h2>
                      <p className="text-[#444] font-mono text-xs mt-1 tracking-wider">
                        CORE_COMPETENCIES // SKILL_MATRIX
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <div className="grid md:grid-cols-3 gap-6">
                  <SkillCard
                    icon={Shield}
                    color="text-[#00f0ff]"
                    borderColor="#00f0ff"
                    title="DEFENSIVE STRATEGY"
                    desc="Proactive threat neutralization and architecture. Seeing the unseen before it strikes."
                    tags={["Threat Hunting", "Zero Trust", "Cyber Resilience"]}
                    index={0}
                  />
                  <SkillCard
                    icon={Scale}
                    color="text-[#ff00aa]"
                    borderColor="#ff00aa"
                    title="GOVERNANCE & RISK"
                    desc="Mastering the ecosystem. Transforming compliance from a blocker into a business enabler."
                    tags={["GRC", "IT Audit", "Risk Strategy"]}
                    index={1}
                  />
                  <SkillCard
                    icon={Brain}
                    color="text-[#39ff14]"
                    borderColor="#39ff14"
                    title="AI ENGINEERING"
                    desc="Leveraging Neural Networks to detect patterns and automate adaptive defense responses."
                    tags={["GNN", "xAI", "ML Ops"]}
                    index={2}
                  />
                </div>
              </div>
            </section>

            {/* ==================== ABOUT / PROFILE ==================== */}
            <section id="profile" className="py-28 px-4 relative">
              <div className="container mx-auto max-w-6xl relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                  {/* ID Card */}
                  <ScrollReveal direction="left" className="w-full lg:w-[380px] flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="relative bg-[#0a0a0a]/80 backdrop-blur-xl border border-[#1a1a2e] rounded-xl p-5 overflow-hidden group"
                    >
                      {/* Top accent */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00f0ff] via-[#ff00aa] to-[#39ff14]" />
                      {/* Glow */}
                      <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00f0ff]/5 rounded-full blur-3xl group-hover:bg-[#00f0ff]/10 transition-all duration-700" />

                      <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden border border-[#1a1a2e] mb-5">
                        <Image
                          src="/personal-image.png"
                          alt="Nathan Dava Arkananta"
                          fill
                          className="object-cover object-top"
                        />
                        {/* Scan line animation */}
                        <div
                          className="absolute left-0 right-0 h-[2px] bg-[#00f0ff]/40 z-10"
                          style={{ animation: "scanVertical 4s linear infinite" }}
                        />
                        <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#00f0ff]/30 rounded text-[#00f0ff] text-[9px] font-mono tracking-widest">
                          CLASSIFIED
                        </div>
                      </div>

                      <div className="space-y-2.5 font-mono text-[11px]">
                        <div className="flex justify-between border-b border-[#1a1a2e] pb-2">
                          <span className="text-[#555]">CALLSIGN</span>
                          <span className="text-white font-bold">MACAN</span>
                        </div>
                        <div className="flex justify-between border-b border-[#1a1a2e] pb-2">
                          <span className="text-[#555]">CLEARANCE</span>
                          <span className="text-[#00f0ff]">OMEGA</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#555]">STATUS</span>
                          <span className="text-[#39ff14] animate-pulse">ACTIVE</span>
                        </div>
                      </div>
                    </motion.div>
                  </ScrollReveal>

                  {/* Bio */}
                  <ScrollReveal direction="right" delay={0.2} className="flex-1">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-tight">
                      PERSONNEL_FILE
                    </h2>
                    <div className="space-y-4 text-[#777] text-sm leading-[1.8] mb-10 border-l-2 border-[#1a1a2e] pl-5">
                      <p>
                        <strong className="text-white">Strategic AI Architect</strong> operating
                        with calculated precision at the convergence of{" "}
                        <span className="text-[#00f0ff]">Business Strategy</span>,{" "}
                        <span className="text-[#39ff14]">Technical Innovation</span>, and{" "}
                        <span className="text-[#ff00aa]">Cyber Resilience</span>.
                      </p>
                      <p>
                        Driven by the <strong className="text-white">Macan Philosophy</strong>:
                        Silent Observation, Adaptive Strategy, and Decisive Execution.
                      </p>
                      <p>
                        My mission is to{" "}
                        <strong className="text-white">hunt the signal in the noise</strong>. I
                        specialize in architecting Machine Learning ecosystems that act as
                        autonomous immune systems for the enterprise — technically robust,
                        commercially viable, and secure by design. From high-stakes boardroom
                        pitching to deploying scalable neural networks, I bridge the gap between
                        code and executive strategy to{" "}
                        <strong className="text-[#00f0ff]">de-risk the future</strong>.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { label: "Base of Ops", value: "Jakarta, ID", color: "#39ff14" },
                        { label: "Core Arsenal", value: "Python / ML / Cloud", color: "#00f0ff" },
                        { label: "Superpower", value: "Strategic Pitching", color: "#ff00aa" },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ y: -4, borderColor: item.color }}
                          className="bg-[#0a0a0a]/60 border border-[#1a1a2e] p-4 rounded-lg transition-all duration-300"
                        >
                          <div className="text-[10px] font-bold mb-1.5 tracking-wider" style={{ color: item.color }}>
                            {item.label}
                          </div>
                          <div className="text-white font-mono text-sm">{item.value}</div>
                        </motion.div>
                      ))}
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>

            {/* ==================== PHILOSOPHY ==================== */}
            <section id="philosophy" className="py-28 relative">
              <div className="absolute inset-0 bg-[#050508]" />
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="relative z-10">
                <ScrollReveal>
                  <PhilosophyTerminal />
                </ScrollReveal>
              </div>
            </section>

            {/* ==================== ACTIVE EXPLORATIONS ==================== */}
            <section id="projects" className="py-28 px-4">
              <div className="container mx-auto max-w-5xl">
                <ScrollReveal>
                  <div className="text-center mb-20">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#00f0ff] tracking-tight font-mono drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                      ACTIVE EXPLORATIONS
                    </h2>
                    <p className="text-[#555] text-sm mt-3 max-w-md mx-auto leading-relaxed">
                      My Cyber Journey & Achievements — Living The Macan Way
                    </p>
                  </div>
                </ScrollReveal>

                {/* Network Graph */}
                <ScrollReveal delay={0.2}>
                  <ExplorationGraph />
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                  <p className="text-center text-[#444] font-mono text-[11px] tracking-[0.2em] mt-16">
                    {'>'} Building my path one insight at a time
                  </p>
                </ScrollReveal>
              </div>
            </section>

            {/* ==================== LEARNING STREAM ==================== */}
            <section id="journey" className="py-28 px-4 relative">
              <div className="absolute inset-0 bg-[#050508]/50" />
              {/* Subtle scanline overlay */}
              <div className="absolute inset-0 opacity-[0.015] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#00f0ff_2px,#00f0ff_3px)] pointer-events-none" />
              <div className="container mx-auto max-w-3xl relative z-10">
                <ScrollReveal>
                  <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#00f0ff] tracking-tight font-mono drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                      LEARNING STREAM
                    </h2>
                    <p className="text-[#555] text-sm mt-3 max-w-md mx-auto leading-relaxed">
                      Reflections, insights, and moments that shaped the journey.
                    </p>
                  </div>
                </ScrollReveal>

                <LearningStream />
              </div>
            </section>

            {/* ==================== CONTACT ==================== */}
            <section id="contact" className="py-28 px-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f0ff]/[0.02] to-transparent" />
              <div className="container mx-auto max-w-4xl text-center relative z-10">
                <ScrollReveal>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                    ESTABLISH <span className="text-[#00f0ff]">UPLINK</span>
                  </h2>
                  <p className="text-[#555] text-sm mb-10 max-w-lg mx-auto font-mono leading-relaxed">
                    Open channel for strategic collaboration. Encrypted communications preferred.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a
                      href="mailto:nathandava20@gmail.com"
                      whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(0,240,255,0.3)" }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 py-4 bg-[#00f0ff] text-[#0a0a0a] font-bold tracking-wider text-sm rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      SEND TRANSMISSION
                    </motion.a>
                    <motion.a
                      href="https://linkedin.com/in/nathandava"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 py-4 border border-[#1a1a2e] text-[#777] hover:text-[#00f0ff] hover:border-[#00f0ff]/30 font-bold tracking-wider text-sm rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      VIEW CREDENTIALS
                    </motion.a>
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* --- FOOTER --- */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global keyframe styles */}
      <style jsx global>{`
        @keyframes scanVertical {
          0% { top: -2px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  )
}

// --- MAIN EXPORT ---
export default function Portfolio() {
  return (
    <ModeProvider>
      <PortfolioContent />
    </ModeProvider>
  )
}
