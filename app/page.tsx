"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import Image from "next/image"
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
} from "lucide-react"

// 1. Import Provider and Hooks
import { ModeProvider, useMode } from "@/components/mode-context"
import { useKonamiCode } from "@/hooks/use-konami-code"

// 2. Import Components
import DepartureDashboard from "@/components/departure/dashboard"
import CommandGateway from "@/components/command-gateway"
import Footer from "@/components/footer"

// Components
import LoadingScreen from "@/components/loading-screen"
import PlexusBackground from "@/components/plexus-background"
import GlitchText from "@/components/glitch-text"
import ProjectCard from "@/components/project-card"
import Timeline from "@/components/timeline"
import PhilosophyTerminal from "@/components/philosophy-terminal"
import MacanAgentDemo from "@/components/macan-agent-demo"
import TTPCorrelationDemo from "@/components/ttp-correlation-demo"

// Dynamic Imports
const HeroGlobe = dynamic(() => import("@/components/hero-globe"), { ssr: false })

// 3. Create a Wrapper Component for the Logic
function PortfolioContent() {
  const { isRetroMode, setRetroMode, setGatewayOpen } = useMode()
  const { triggered, setTriggered } = useKonamiCode()

  const [loading, setLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    if (triggered) {
      setRetroMode(true)
      setTriggered(false) // Reset hook state
    }
  }, [triggered, setRetroMode, setTriggered])

  useEffect(() => {
    if (!loading) {
      setTimeout(() => setShowContent(true), 100)
    }
  }, [loading])

  // Scroll Spy logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "focus", "profile", "philosophy", "projects", "journey", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      setNavOpen(false)
    }
  }

  // --- RENDER RETRO MODE ---
  if (isRetroMode) {
    return <DepartureDashboard onClose={() => setRetroMode(false)} />
  }

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />
  }

  const NAV_ITEMS = [
    { id: "hero", label: "COMMAND_CENTER", icon: Globe },
    { id: "focus", label: "INTEL_BRIEF", icon: Activity },
    { id: "profile", label: "OPERATOR_ID", icon: User },
    { id: "philosophy", label: "PROTOCOL", icon: Terminal },
    { id: "projects", label: "OPERATIONS", icon: Zap },
    { id: "journey", label: "LOGS", icon: Database },
    { id: "contact", label: "UPLINK", icon: Mail },
  ]

  // --- RENDER MODERN PORTFOLIO ---
  return (
    <main className="relative min-h-screen bg-[#020617] overflow-x-hidden">
      <PlexusBackground />

      <CommandGateway />

      {showContent && (
        <>
          {/* --- 1. TOP NAVIGATION HUD --- */}
          <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#020617]/80 backdrop-blur-md border-b border-[#1e293b] flex items-center justify-between px-4 md:px-8 transition-all duration-500 animate-fade-in">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
              <div className="relative w-8 h-8 group">
                <Image
                  src="/macan-logo.png"
                  alt="System Core"
                  fill
                  className="object-contain group-hover:animate-spin-slow transition-transform"
                />
              </div>
              <div className="hidden md:block">
                <div className="text-[#00f3ff] text-xs font-bold tracking-[0.2em] font-oxanium">MACAN_OS</div>
                <div className="text-slate-500 text-[9px] font-mono">SYSTEM STATUS: ONLINE</div>
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`
                    relative px-4 py-2 text-[10px] font-bold tracking-widest transition-all duration-300 group overflow-hidden border border-transparent
                    ${
                      activeSection === item.id
                        ? "text-[#020617] bg-[#00f3ff] border-[#00f3ff]"
                        : "text-slate-400 hover:text-[#00f3ff] hover:border-[#00f3ff]/30 hover:bg-[#00f3ff]/5"
                    }
                  `}
                  style={{ clipPath: "polygon(10% 0, 100% 0, 90% 100%, 0% 100%)" }}
                >
                  <span className="flex items-center gap-2">
                    <item.icon className="w-3 h-3" />
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>

            <button
              className="lg:hidden p-2 text-[#00f3ff] border border-[#00f3ff]/30 bg-[#00f3ff]/10"
              onClick={() => setNavOpen(!navOpen)}
            >
              {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </header>

          {/* ... MOBILE NAV MENU (Keep Existing) ... */}
          {navOpen && (
            <div className="fixed inset-0 z-40 bg-[#020617]/95 backdrop-blur-xl pt-20 px-6 lg:hidden">
              <div className="flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left p-4 border-l-2 border-[#00f3ff] bg-[#00f3ff]/5 text-[#00f3ff] font-mono text-sm tracking-widest hover:bg-[#00f3ff] hover:text-black transition-colors"
                  >
                    {`> ${item.label}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ... HERO SECTION (Keep Existing) ... */}
          <section id="hero" className="relative h-screen w-full flex flex-col pt-16 overflow-hidden">
            <div className="absolute inset-0 z-0">
              <HeroGlobe />
            </div>
            {/* ... Hero Content ... */}
            <div className="relative z-10 container mx-auto h-full flex flex-col items-center justify-center pointer-events-none">
              <div className="text-center space-y-4 mt-[-10vh] pointer-events-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00f3ff]/30 bg-[#00f3ff]/5 backdrop-blur-md mb-4 animate-fade-in">
                  <div className="w-2 h-2 bg-[#39ff14] rounded-full animate-pulse" />
                  <span className="text-[#00f3ff] text-[10px] font-mono tracking-widest">OPEN FOR COLLABORATION</span>
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-2">
                  <span className="glitch-text block" data-text="NATHAN">
                    NATHAN
                  </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#0088ff]">
                    DAVA
                  </span>
                </h1>
                <p className="text-slate-400 text-sm md:text-lg font-mono max-w-2xl mx-auto leading-relaxed">
                  Engineering <span className="text-[#00f3ff]">Intelligent Security</span> for Tomorrow's Threats.
                  <br />
                  Bridging Business Strategy, AI, and Cyber Defense.
                </p>
              </div>
            </div>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce pointer-events-none">
              <ChevronDown className="w-6 h-6 text-[#00f3ff]/50" />
            </div>
          </section>

          {/* --- 3. INTEL BRIEF --- */}
          <section id="focus" className="py-24 px-4 relative border-t border-[#1e293b] overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(circle_at_center,#00f3ff_1px,transparent_1px)] [background-size:40px_40px]" />
            <div className="container mx-auto max-w-7xl relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#1e293b] pb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-[#00f3ff]/10 border border-[#00f3ff]/50 rounded">
                    <Activity className="w-6 h-6 text-[#00f3ff]" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">INTEL_BRIEF</h2>
                    <p className="text-slate-500 font-mono text-sm mt-1">CORE_COMPETENCIES // SKILL_MATRIX</p>
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Shield,
                    color: "text-[#00f3ff]",
                    borderColor: "#00f3ff",
                    title: "Defensive Strategy",
                    desc: "Proactive threat neutralization and architecture. Seeing the unseen before it strikes.",
                    tags: ["Threat Hunting", "Zero Trust", "Cyber Resilience"],
                  },
                  {
                    icon: Scale,
                    color: "text-[#ff006e]",
                    borderColor: "#ff006e",
                    title: "Governance & Risk",
                    desc: "Mastering the ecosystem. Transforming compliance from a blocker into a business enabler.",
                    tags: ["GRC", "IT Audit", "Risk Strategy"],
                  },
                  {
                    icon: Brain,
                    color: "text-[#39ff14]",
                    borderColor: "#39ff14",
                    title: "AI Engineering",
                    desc: "Leveraging Neural Networks to detect patterns and automate adaptive defense responses.",
                    tags: ["GNN", "xAI", "ML Ops"],
                  },
                ].map((item, i) => (
                  <div key={i} className="group relative h-full">
                    <div
                      className="relative h-full bg-[#0a1124] border border-[#1e293b] p-8 flex flex-col overflow-hidden group-hover:border-opacity-50 transition-all duration-300"
                      style={{ borderColor: item.borderColor }}
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div
                          className={`p-3 rounded bg-opacity-10 ${item.color}`}
                          style={{ backgroundColor: `${item.borderColor}20` }}
                        >
                          <item.icon className="w-8 h-8" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 font-oxanium">{item.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{item.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-mono px-2 py-1 rounded border"
                            style={{
                              color: item.borderColor,
                              borderColor: `${item.borderColor}40`,
                              backgroundColor: `${item.borderColor}10`,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- 4. PROFILE / BIO --- */}
          <section id="profile" className="py-24 px-4 border-t border-[#1e293b]">
            <div className="container mx-auto max-w-7xl">
              <div className="flex flex-col md:flex-row gap-12 items-start">
                {/* ID Card */}
                <div className="w-full md:w-1/3">
                  <div className="relative bg-gradient-to-br from-[#0a1124] to-[#050b14] border border-[#00f3ff]/50 rounded-lg p-6 shadow-xl overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00f3ff] via-[#39ff14] to-[#ff006e]" />
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00f3ff]/10 rounded-full blur-3xl" />
                    <div className="relative mb-4">
                      <img
                        src="/personal-image.png"
                        alt="Operator Profile"
                        className="w-full aspect-square object-cover rounded border-2 border-[#00f3ff]/30"
                      />
                      <div className="absolute top-2 left-2 px-2 py-1 bg-[#00f3ff]/90 text-[#020617] text-xs font-bold rounded">
                        CLASSIFIED
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">CLEARANCE_LVL</span>
                        <span className="text-white font-mono">OMEGA</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">STATUS</span>
                        <span className="text-[#00f3ff] animate-pulse">ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-2/3">
                  <h2 className="text-3xl font-bold text-white mb-6 font-oxanium">PERSONNEL_FILE</h2>
                  <div className="prose prose-invert max-w-none text-slate-400 text-sm leading-relaxed mb-8 border-l-2 border-slate-800 pl-4 space-y-4">
                    <p>
                      <strong className="text-white">Strategic AI Architect</strong> operating with calculated precision
                      at the convergence of <span className="text-[#00f3ff]">Business Strategy</span>,{" "}
                      <span className="text-[#39ff14]">Technical Innovation</span>, and{" "}
                      <span className="text-[#ff006e]">Cyber Resilience</span>.
                    </p>
                    <p>
                      Driven by the <strong className="text-white">Macan Philosophy</strong>: Silent Observation,
                      Adaptive Strategy, and Decisive Execution.
                    </p>
                    <p>
                      My mission is to <strong className="text-white">hunt the signal in the noise</strong>. I
                      specialize in architecting Machine Learning ecosystems that act as autonomous immune systems for
                      the enterprise—technically robust, commercially viable, and secure by design. From high-stakes
                      boardroom pitching to deploying scalable neural networks, I bridge the gap between code and
                      executive strategy to <strong className="text-[#00f3ff]">de-risk the future</strong>.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-[#0a1124] border border-[#1e293b] p-4 rounded">
                      <div className="text-xs font-bold mb-1 text-[#39ff14]">Base of Ops</div>
                      <div className="text-white font-mono text-sm">Jakarta, ID</div>
                    </div>
                    <div className="bg-[#0a1124] border border-[#1e293b] p-4 rounded">
                      <div className="text-xs font-bold mb-1 text-[#00f3ff]">Core Arsenal</div>
                      <div className="text-white font-mono text-sm">Python / ML / Cloud</div>
                    </div>
                    <div className="bg-[#0a1124] border border-[#1e293b] p-4 rounded">
                      <div className="text-xs font-bold mb-1 text-[#ff006e]">Superpower</div>
                      <div className="text-white font-mono text-sm">Strategic Pitching</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ... PHILOSOPHY (Keep Existing) ... */}
          <section id="philosophy" className="py-24 bg-[#050b14] relative border-y border-[#1e293b]">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#00f3ff_1px,transparent_1px)] [background-size:20px_20px]" />
            <PhilosophyTerminal />
          </section>

          {/* ... PROJECTS (Keep Existing) ... */}
          <section id="projects" className="py-24 px-4">
            {/* ... Projects content ... */}
            <div className="container mx-auto max-w-7xl">
              <div className="flex items-center justify-between mb-16">
                <h2 className="text-3xl font-bold text-white">
                  <GlitchText>ACTIVE_OPERATIONS</GlitchText>
                </h2>
                <LayoutGrid className="w-6 h-6 text-[#00f3ff] opacity-50" />
              </div>
              <div className="space-y-16">
                <div className="border border-[#1e293b] bg-[#0a192f]/30 p-1 rounded-xl">
                  <TTPCorrelationDemo />
                </div>
                <div className="border border-[#1e293b] bg-[#0a192f]/30 p-1 rounded-xl">
                  <MacanAgentDemo />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <ProjectCard
                    title="CASE FILE: AWANG-AI"
                    badge="NATIONAL CHAMPION"
                    description="Advanced threat intelligence framework for OJK leveraging Graph Neural Networks (GNN) and Explainable AI (xAI)."
                    borderColor="#00f3ff"
                    metrics={[
                      { label: "Precision", value: "92%" },
                      { label: "False Positives", value: "-85%" },
                    ]}
                    tags={["GNN", "xAI", "FinTech", "RegTech"]}
                    links={[{ label: "Research Paper", url: "#" }]}
                  />
                  <ProjectCard
                    title="CASE FILE: CarbonChain AI"
                    badge="REGTECH INNOVATION"
                    description="B2B SaaS automating carbon tax compliance for enterprise."
                    borderColor="#39ff14"
                    metrics={[
                      { label: "Accuracy", value: "94%" },
                      { label: "Processing Time", value: "-60%" },
                    ]}
                    tags={["NLP", "ESG", "SaaS"]}
                    links={[{ label: "View Demo", url: "#" }]}
                  />
                  <ProjectCard
                    title="CASE FILE: AI Sales Intelligence"
                    badge="ENTERPRISE SCALE"
                    description="AI-driven platform optimizing enterprise sales funnels."
                    borderColor="#ff006e"
                    metrics={[
                      { label: "Win Rate", value: "+140%" },
                      { label: "Cycle Time", value: "-35%" },
                    ]}
                    tags={["ML", "CRM", "B2B"]}
                    links={[{ label: "Case Study", url: "#" }]}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ... TIMELINE (Keep Existing) ... */}
          <section id="journey" className="py-24 px-4 border-t border-[#1e293b]">
            <div className="container mx-auto max-w-7xl">
              <h2 className="text-3xl font-bold text-white mb-16">
                <GlitchText>MISSION_LOGS</GlitchText>
              </h2>
              <Timeline />
            </div>
          </section>

          {/* ... CONTACT (Keep Existing) ... */}
          <section id="contact" className="py-24 px-4 border-t border-[#1e293b]">
            <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-4xl font-bold text-white mb-6">
                <GlitchText>ESTABLISH_UPLINK</GlitchText>
              </h2>
              <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
                Open channel for strategic collaboration. Encrypted communications preferred.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:contact@example.com"
                  className="px-8 py-4 bg-[#00f3ff] text-[#020617] font-bold tracking-wider hover:bg-[#00d4ff] transition-colors border-2 border-[#00f3ff] hover:shadow-[0_0_20px_rgba(0,243,255,0.5)]"
                >
                  <Mail className="inline-block w-5 h-5 mr-2" />
                  INITIATE_CONTACT
                </a>
                <a
                  href="https://linkedin.com"
                  className="px-8 py-4 border-2 border-[#00f3ff] text-[#00f3ff] font-bold tracking-wider hover:bg-[#00f3ff] hover:text-[#020617] transition-colors"
                >
                  VIEW_CREDENTIALS
                </a>
              </div>
            </div>
          </section>

          <Footer />
        </>
      )}
    </main>
  )
}

export default function Portfolio() {
  return (
    <ModeProvider>
      <PortfolioContent />
    </ModeProvider>
  )
}
