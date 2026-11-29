"use client"

import { useState, useEffect, type ReactNode } from "react"
import Image from "next/image"
import { motion, AnimatePresence, MotionConfig } from "framer-motion"
import { Mail, ArrowUpRight, Menu, X, ChevronLeft, ChevronRight } from "lucide-react"

import Footer from "@/components/footer"
import { TIMELINE } from "@/lib/data"

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Focus" },
  { id: "profile", label: "Profile" },
  { id: "work", label: "Work & Speaking" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
]

const CAPABILITIES = [
  {
    code: "01",
    title: "Security Presales & Architecture",
    summary:
      "Translating enterprise risk into practical security architectures, technical PoCs, and clear executive proposals.",
    items: ["Technical Discovery", "SOCRadar & SIEM", "Solution Design"],
  },
  {
    code: "02",
    title: "Governance & Risk Alignment",
    summary:
      "Connecting compliance standards with day-to-day operations so security supports delivery rather than slowing it down.",
    items: ["ISO/IEC 27001:2022", "GRC", "Risk Assessment"],
  },
  {
    code: "03",
    title: "Applied AI & Explainability",
    summary:
      "Designing transparent machine learning models where every risk score can be audited and understood by decision makers.",
    items: ["Graph Neural Networks", "SHAP / LIME", "Python"],
  },
]

const SELECTED_HIGHLIGHTS = [
  {
    id: "01",
    tag: "Innovation Paper · OJK Jakarta 2025",
    title: "AWANG-AI (2nd Place National)",
    images: [
      {
        src: "/images/ojk-forum.jpg",
        alt: "Nathan Dava presenting the AWANG-AI innovation paper at OJK Jakarta",
      },
      {
        src: "/images/ojk-speaker.jpg",
        alt: "Nathan Dava speaking during the OJK Innovation Paper Competition session",
      },
      {
        src: "/images/ojk-team.jpg",
        alt: "Finalists and colleagues at OJK Innovation Paper Competition 2025 in Jakarta",
      },
    ],
    summary:
      "Innovation paper and prototype combining Graph Neural Networks with SHAP & LIME explainability for auditable anti-money laundering detection—awarded 2nd Place nationally by OJK in Jakarta.",
    metrics: [
      { label: "Detection Precision (PoC)", value: "92%", highlight: true },
      { label: "National Standing", value: "2nd Place", highlight: false },
    ],
    stack: ["Innovation Paper", "GNN + xAI", "OJK Jakarta 2025"],
  },
  {
    id: "02",
    tag: "Management Trainee · Oct 2026 – Present",
    title: "PSI Development Program",
    images: [
      {
        src: "/images/psi-program.jpg",
        alt: "Nathan Dava presenting during the Packet Systems Indonesia Development Program",
      },
      {
        src: "/images/psi-discussion.jpg",
        alt: "Small-group technical discussion during PSI Development Program",
      },
      {
        src: "/images/psi-townhall.jpg",
        alt: "PSI Development Program cohort session at PT Packet Systems Indonesia",
      },
    ],
    summary:
      "Presales Security Management Trainee and Scholarship Awardee at PT Packet Systems Indonesia (Logicalis), supporting enterprise security discovery and solution mapping.",
    metrics: [
      { label: "Current Role", value: "Presales Security", highlight: false },
      { label: "Program Track", value: "MT & Awardee", highlight: false },
    ],
    stack: ["Packet Systems", "Security Presales", "Enterprise"],
  },
  {
    id: "03",
    tag: "Student Speaker · 2026",
    title: "TEDxTelkom University",
    images: [
      {
        src: "/images/tedx-stage.jpg",
        alt: "Nathan Dava speaking on stage at TEDxTelkom University",
      },
      {
        src: "/images/tedx-mic.jpg",
        alt: "Nathan Dava delivering his talk at TEDxTelkom University",
      },
      {
        src: "/images/tedx-sign.jpg",
        alt: "Speakers and organizing team at TEDxTelkom University",
      },
    ],
    summary:
      "Delivered a talk challenging metric-driven comparison in tech and campus culture: \"We are more than metrics—sometimes the answer is fewer performances and more real presence.\"",
    metrics: [
      { label: "Role (Telkom University)", value: "Speaker", highlight: false },
      { label: "Core Thesis", value: "Human > Metric", highlight: false },
    ],
    stack: ["Public Speaking", "Tech Culture", "TEDx 2026"],
  },
]

const WORKING_PRINCIPLES = [
  {
    step: "01",
    title: "Context First",
    detail: "Understand business constraints, stakeholders, and existing infrastructure before proposing any technology.",
  },
  {
    step: "02",
    title: "Evidence Over Hype",
    detail: "Anchor technical recommendations in measurable risk reduction, clear trade-offs, and realistic PoC scope.",
  },
  {
    step: "03",
    title: "Explainable Systems",
    detail: "Security and AI systems only earn trust when decision makers can audit why an alert or score happened.",
  },
  {
    step: "04",
    title: "Continuous Iteration",
    detail: "Treat architecture, governance, and communication as living practices refined through real feedback.",
  },
]

const FIELD_NOTES = [
  {
    context: "Presales Intern · PT. Alfa Siber Teknologi",
    note: "Grounded client proposals in SOCRadar and Stellar Cyber intelligence, improving technical PoC clarity.",
  },
  {
    context: "Jr Product Solution · Media Telekomunikasi Mandiri",
    note: "Aligned SD-WAN, SASE, and MDR architectures with concrete enterprise network and risk requirements.",
  },
  {
    context: "OJK Innovation Forum · Jakarta, Aug 2025",
    note: "Invited to share the story behind AWANG-AI—bridging academic GNN research with financial regulatory needs.",
  },
]

function HeroArchitectureDiagram() {
  return (
    <div className="rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-5">
      <div className="mb-3 flex items-center justify-between border-b border-[#ECECEA]/10 pb-3 text-xs text-[#A4A8B0]">
        <span className="font-mono text-[#ECECEA]">SYSTEM MAP // NATHAN DAVA</span>
        <span className="font-mono text-[#8CC1B0]">PRESALES · AI · GRC</span>
      </div>

      <div
        className="relative overflow-hidden rounded-[6px] border border-[#ECECEA]/10 bg-[#16181D] p-4"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(236,236,234,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(236,236,234,0.035) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <svg
          viewBox="0 0 420 270"
          className="h-auto w-full"
          role="img"
          aria-label="Architecture diagram showing Security Presales, Governance & Risk, and Applied AI converging into Enterprise Resilience"
        >
          {/* Orthogonal connectors */}
          <path
            d="M 118 46 L 184 46 L 184 135 L 236 135"
            fill="none"
            stroke="rgba(236,236,234,0.22)"
            strokeWidth="1.25"
          />
          <path
            d="M 118 135 L 236 135"
            fill="none"
            stroke="rgba(236,236,234,0.22)"
            strokeWidth="1.25"
          />
          <path
            d="M 118 224 L 184 224 L 184 135 L 236 135"
            fill="none"
            stroke="rgba(236,236,234,0.22)"
            strokeWidth="1.25"
          />
          <path
            d="M 358 135 L 392 135"
            fill="none"
            stroke="#8CC1B0"
            strokeWidth="1.5"
          />

          {/* Subtle signal pulse along central path */}
          <motion.circle
            r="2.5"
            fill="#7EA8E6"
            initial={{ cx: 118, cy: 135, opacity: 0 }}
            animate={{ cx: [118, 236], cy: 135, opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          />

          {/* Left Input Nodes */}
          <g>
            <rect
              x="12"
              y="22"
              width="106"
              height="48"
              rx="4"
              fill="#1C1F26"
              stroke="rgba(236,236,234,0.18)"
            />
            <text x="22" y="42" fill="#ECECEA" fontSize="11" fontFamily="var(--font-sans)" fontWeight="500">
              Presales
            </text>
            <text x="22" y="57" fill="#A4A8B0" fontSize="9.5" fontFamily="var(--font-mono)">
              Discovery · PoC
            </text>
          </g>

          <g>
            <rect
              x="12"
              y="111"
              width="106"
              height="48"
              rx="4"
              fill="#1C1F26"
              stroke="rgba(236,236,234,0.18)"
            />
            <text x="22" y="131" fill="#ECECEA" fontSize="11" fontFamily="var(--font-sans)" fontWeight="500">
              Governance
            </text>
            <text x="22" y="146" fill="#A4A8B0" fontSize="9.5" fontFamily="var(--font-mono)">
              ISO 27001 · GRC
            </text>
          </g>

          <g>
            <rect
              x="12"
              y="200"
              width="106"
              height="48"
              rx="4"
              fill="#1C1F26"
              stroke="rgba(236,236,234,0.18)"
            />
            <text x="22" y="220" fill="#ECECEA" fontSize="11" fontFamily="var(--font-sans)" fontWeight="500">
              Applied AI
            </text>
            <text x="22" y="235" fill="#A4A8B0" fontSize="9.5" fontFamily="var(--font-mono)">
              GNN · SHAP/LIME
            </text>
          </g>

          {/* Focal Convergence Node (Biru Tinta) */}
          <g>
            <rect
              x="236"
              y="97"
              width="122"
              height="76"
              rx="6"
              fill="rgba(126,168,230,0.10)"
              stroke="#7EA8E6"
              strokeWidth="1.5"
            />
            <text x="248" y="124" fill="#7EA8E6" fontSize="9.5" fontFamily="var(--font-mono)">
              OUTCOME
            </text>
            <text x="248" y="143" fill="#ECECEA" fontSize="12" fontFamily="var(--font-sans)" fontWeight="600">
              Decision-Ready
            </text>
            <text x="248" y="159" fill="#ECECEA" fontSize="12" fontFamily="var(--font-sans)" fontWeight="600">
              Architecture
            </text>
          </g>

          {/* Output Arrowhead */}
          <polygon points="392,131 402,135 392,139" fill="#8CC1B0" />
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-[4px] border border-[#ECECEA]/10 bg-[#16181D] px-3 py-2">
          <div className="text-[#A4A8B0]">Current</div>
          <div className="mt-0.5 font-mono text-[#ECECEA]">PSI DP</div>
        </div>
        <div className="rounded-[4px] border border-[#ECECEA]/10 bg-[#16181D] px-3 py-2">
          <div className="text-[#A4A8B0]">OJK 2025</div>
          <div className="mt-0.5 font-mono text-[#7EA8E6]">2nd Place</div>
        </div>
        <div className="rounded-[4px] border border-[#ECECEA]/10 bg-[#16181D] px-3 py-2">
          <div className="text-[#A4A8B0]">TEDx 2026</div>
          <div className="mt-0.5 font-mono text-[#ECECEA]">Speaker</div>
        </div>
      </div>
    </div>
  )
}

function CapabilitySchematic({ code }: { code: string }) {
  if (code === "01") {
    return (
      <svg viewBox="0 0 220 44" className="mb-4 h-11 w-full" aria-hidden="true">
        <rect x="2" y="10" width="52" height="24" rx="4" fill="#16181D" stroke="rgba(236,236,234,0.2)" />
        <line x1="54" y1="22" x2="82" y2="22" stroke="rgba(236,236,234,0.25)" strokeWidth="1.2" />
        <rect x="82" y="10" width="56" height="24" rx="4" fill="rgba(126,168,230,0.12)" stroke="#7EA8E6" />
        <line x1="138" y1="22" x2="166" y2="22" stroke="#8CC1B0" strokeWidth="1.2" />
        <rect x="166" y="10" width="52" height="24" rx="4" fill="#16181D" stroke="rgba(236,236,234,0.2)" />
        <text x="28" y="25" textAnchor="middle" fill="#A4A8B0" fontSize="9" fontFamily="var(--font-mono)">RISK</text>
        <text x="110" y="25" textAnchor="middle" fill="#7EA8E6" fontSize="9" fontFamily="var(--font-mono)">DESIGN</text>
        <text x="192" y="25" textAnchor="middle" fill="#8CC1B0" fontSize="9" fontFamily="var(--font-mono)">POC</text>
      </svg>
    )
  }
  if (code === "02") {
    return (
      <svg viewBox="0 0 220 44" className="mb-4 h-11 w-full" aria-hidden="true">
        <rect x="2" y="6" width="216" height="32" rx="4" fill="#16181D" stroke="rgba(236,236,234,0.12)" />
        <rect x="10" y="14" width="60" height="16" rx="3" fill="rgba(236,236,234,0.06)" />
        <rect x="78" y="14" width="64" height="16" rx="3" fill="rgba(126,168,230,0.14)" stroke="#7EA8E6" strokeWidth="0.9" />
        <rect x="150" y="14" width="60" height="16" rx="3" fill="rgba(140,193,176,0.12)" />
        <text x="40" y="25" textAnchor="middle" fill="#A4A8B0" fontSize="8.5" fontFamily="var(--font-mono)">POLICY</text>
        <text x="110" y="25" textAnchor="middle" fill="#7EA8E6" fontSize="8.5" fontFamily="var(--font-mono)">ISO 27001</text>
        <text x="180" y="25" textAnchor="middle" fill="#8CC1B0" fontSize="8.5" fontFamily="var(--font-mono)">AUDIT</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 220 44" className="mb-4 h-11 w-full" aria-hidden="true">
      <line x1="22" y1="14" x2="64" y2="22" stroke="rgba(236,236,234,0.22)" strokeWidth="1.2" />
      <line x1="22" y1="30" x2="64" y2="22" stroke="rgba(236,236,234,0.22)" strokeWidth="1.2" />
      <line x1="64" y1="22" x2="108" y2="22" stroke="#7EA8E6" strokeWidth="1.4" />
      <circle cx="22" cy="14" r="5" fill="#16181D" stroke="rgba(236,236,234,0.35)" />
      <circle cx="22" cy="30" r="5" fill="#16181D" stroke="rgba(236,236,234,0.35)" />
      <circle cx="64" cy="22" r="6" fill="rgba(126,168,230,0.15)" stroke="#7EA8E6" />
      <rect x="118" y="11" width="98" height="22" rx="4" fill="#16181D" stroke="rgba(236,236,234,0.15)" />
      <rect x="126" y="18" width="44" height="8" rx="2" fill="#7EA8E6" />
      <text x="176" y="25" fill="#A4A8B0" fontSize="8.5" fontFamily="var(--font-mono)">xAI</text>
    </svg>
  )
}

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function CardPhotoCarousel({
  images,
  title,
}: {
  images: { src: string; alt: string }[]
  title: string
}) {
  const [index, setIndex] = useState(0)
  const total = images.length
  const current = images[index]

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  return (
    <div className="mb-5">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#ECECEA]/10 bg-[#16181D]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <div className="absolute inset-x-2 bottom-2 flex items-center justify-between">
            <span className="rounded-[4px] border border-[#ECECEA]/15 bg-[#16181D]/85 px-2 py-0.5 font-mono text-xs text-[#ECECEA]">
              {index + 1}/{total}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prev}
                aria-label={`Previous photo for ${title}`}
                className="rounded-[4px] border border-[#ECECEA]/15 bg-[#16181D]/85 p-1.5 text-[#ECECEA] transition-colors hover:border-[#7EA8E6] hover:text-[#7EA8E6]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={`Next photo for ${title}`}
                className="rounded-[4px] border border-[#ECECEA]/15 bg-[#16181D]/85 p-1.5 text-[#ECECEA] transition-colors hover:border-[#7EA8E6] hover:text-[#7EA8E6]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {total > 1 && (
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View photo ${i + 1} for ${title}`}
              className={`h-[2px] w-full transition-colors ${
                i === index ? "bg-[#7EA8E6]" : "bg-[#ECECEA]/15 hover:bg-[#ECECEA]/35"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("overview")
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el) {
          const { offsetTop, offsetHeight } = el
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id)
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

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#16181D] text-[#ECECEA]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#ECECEA]/12 bg-[#16181D]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => scrollToSection("overview")}
            className="flex items-center gap-3 text-left"
          >
            <span className="font-serif text-xl tracking-tight text-[#ECECEA]">
              Nathan Dava
            </span>
            <span className="hidden text-xs text-[#A4A8B0] sm:inline">
              / Presales Security &amp; AI
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#7EA8E6]/12 text-[#7EA8E6]"
                      : "text-[#A4A8B0] hover:text-[#ECECEA]"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => setNavOpen(!navOpen)}
            className="rounded-[6px] border border-[#ECECEA]/12 p-2 text-[#ECECEA] md:hidden"
            aria-label="Toggle navigation"
          >
            {navOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {navOpen && (
          <div className="border-t border-[#ECECEA]/12 bg-[#16181D] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-[6px] px-3 py-2 text-left text-sm ${
                    activeSection === item.id
                      ? "bg-[#7EA8E6]/12 text-[#7EA8E6]"
                      : "text-[#A4A8B0]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="overview" className="border-b border-[#ECECEA]/12 px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-8 inline-flex items-center gap-2.5 text-xs text-[#8CC1B0]">
              <span className="inline-block h-2 w-2 rounded-[2px] bg-[#8CC1B0]" aria-hidden="true" />
              <span>Open to collaboration · Jakarta, Indonesia</span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-[#ECECEA] sm:text-5xl md:text-6xl">
              Bridging enterprise security, applied AI, and clear human communication.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A4A8B0] md:text-lg">
              Nathan Dava Arkananta — Presales Security (PSI Development Program, PT Packet Systems
              Indonesia). Management Trainee and Scholarship Awardee focused on turning complex
              technical architectures into practical business outcomes.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="mailto:nathandava20@gmail.com"
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#7EA8E6] px-5 py-3 text-sm font-medium text-[#16181D] transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
              <a
                href="https://linkedin.com/in/nathandava"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-[6px] border border-[#ECECEA]/15 px-5 py-3 text-sm font-medium text-[#ECECEA] transition-colors hover:border-[#ECECEA]/35"
              >
                LinkedIn Profile
                <ArrowUpRight className="h-4 w-4 text-[#A4A8B0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroArchitectureDiagram />
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mb-12">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              Areas of Focus
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
              Three disciplines connecting technical depth with business context.
            </h2>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <FadeIn key={cap.code} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-7 transition-colors hover:border-[#ECECEA]/25">
                <div>
                  <CapabilitySchematic code={cap.code} />
                  <span className="font-mono text-xs text-[#A4A8B0]">{cap.code}</span>
                  <h3 className="mt-2 font-serif text-2xl text-[#ECECEA]">{cap.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A4A8B0]">{cap.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#ECECEA]/10 pt-5">
                  {cap.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-[4px] border border-[#ECECEA]/12 px-2.5 py-1 font-mono text-xs text-[#ECECEA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Profile */}
      <section id="profile" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[320px_1fr] lg:items-start">
          <div className="rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] border border-[#ECECEA]/10">
              <Image
                src="/images/profile-whatsapp.jpg"
                alt="Nathan Dava Arkananta"
                fill
                className="object-cover object-center"
              />
            </div>
            <div className="mt-4 space-y-2 border-t border-[#ECECEA]/10 pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[#A4A8B0]">Current</span>
                <span className="text-right text-[#ECECEA]">Presales Security (PSI DP)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#A4A8B0]">Track</span>
                <span className="text-right text-[#8CC1B0]">MT &amp; Scholarship Awardee</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">Profile</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
              Engineering clarity between technical depth and real-world context.
            </h2>

            <div className="mt-6 space-y-4 border-l-2 border-[#ECECEA]/20 pl-5 text-base leading-relaxed text-[#A4A8B0]">
              <p>
                Trained in Informatics at Telkom University, my work sits at the intersection of{" "}
                <span className="text-[#ECECEA]">Security Presales</span>,{" "}
                <span className="text-[#ECECEA]">Applied AI</span>, and{" "}
                <span className="text-[#ECECEA]">Enterprise Solution Design</span>.
              </p>
              <p>
                Whether presenting fraud-detection research to financial regulators, speaking on a
                TEDx stage about human connection beyond metrics, or scoping security architectures
                in the PSI Development Program at PT Packet Systems Indonesia, my focus stays the
                same: listen carefully, design clearly, and solve problems that matter.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[6px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
                <div className="text-xs text-[#A4A8B0]">Location</div>
                <div className="mt-1 font-mono text-sm text-[#ECECEA]">Jakarta, ID</div>
              </div>
              <div className="rounded-[6px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
                <div className="text-xs text-[#A4A8B0]">Technical Stack</div>
                <div className="mt-1 font-mono text-sm text-[#ECECEA]">Python · PyTorch · Cloud</div>
              </div>
              <div className="rounded-[6px] border border-[#ECECEA]/12 bg-[#1C1F26] p-4">
                <div className="text-xs text-[#A4A8B0]">Current Focus</div>
                <div className="mt-1 text-sm text-[#ECECEA]">Security Presales &amp; Architecture</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work & Speaking */}
      <section id="work" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mb-12">
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              Selected Work &amp; Speaking
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
              Research, enterprise presales, and human-centered speaking.
            </h2>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-3">
            {SELECTED_HIGHLIGHTS.map((item, idx) => (
              <FadeIn key={item.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-[8px] border border-[#ECECEA]/12 bg-[#1C1F26] p-6 transition-colors hover:border-[#ECECEA]/25">
                <div>
                  <CardPhotoCarousel images={item.images} title={item.title} />

                  <div className="flex items-center justify-between gap-2 text-xs text-[#A4A8B0]">
                    <span className="font-mono">{item.id}</span>
                    <span>{item.tag}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl text-[#ECECEA]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A4A8B0]">{item.summary}</p>
                </div>

                <div className="mt-6">
                  <div className="grid grid-cols-2 gap-4 border-y border-[#ECECEA]/10 py-4">
                    {item.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div
                          className={`font-serif text-2xl ${
                            metric.highlight ? "text-[#7EA8E6]" : "text-[#ECECEA]"
                          }`}
                        >
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[#A4A8B0]">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[4px] border border-[#ECECEA]/10 px-2 py-0.5 font-mono text-xs text-[#A4A8B0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How I Work & Experience */}
      <section id="experience" className="border-b border-[#ECECEA]/12 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          {/* Left: How I Work */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              How I Work
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA]">
              Listen carefully before designing the solution.
            </h2>

            <div className="mt-8 divide-y divide-[#ECECEA]/12 border-y border-[#ECECEA]/12">
              {WORKING_PRINCIPLES.map((item) => (
                <div key={item.step} className="grid grid-cols-[40px_1fr] gap-4 py-5">
                  <span className="font-mono text-xs text-[#A4A8B0]">{item.step}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#ECECEA]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#A4A8B0]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
                Field Notes
              </p>
              {FIELD_NOTES.map((entry) => (
                <div
                  key={entry.context}
                  className="rounded-[6px] border border-[#ECECEA]/10 bg-[#1C1F26] p-4"
                >
                  <div className="text-xs font-medium text-[#ECECEA]">{entry.context}</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A4A8B0]">{entry.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">
              Experience &amp; Milestones
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-[#ECECEA]">
              Track record across presales, research, and security engineering.
            </h2>

            <div className="mt-8 divide-y divide-[#ECECEA]/12 border-y border-[#ECECEA]/12">
              {TIMELINE.map((item, idx) => (
                <div key={`${item.role}-${idx}`} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-[#ECECEA]">{item.role}</h3>
                    <span className="text-xs text-[#A4A8B0]">{item.year}</span>
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#ECECEA]/80">{item.company}</div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A4A8B0]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A4A8B0]">Contact</p>
          <h2 className="mt-2 max-w-2xl font-serif text-3xl tracking-tight text-[#ECECEA] md:text-4xl">
            Open for conversations on security architecture, presales, and speaking.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:nathandava20@gmail.com"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[#7EA8E6] px-5 py-3 text-sm font-medium text-[#16181D] transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              nathandava20@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/nathandava"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-[6px] border border-[#ECECEA]/15 px-5 py-3 text-sm font-medium text-[#ECECEA] transition-colors hover:border-[#ECECEA]/35"
            >
              Connect on LinkedIn
              <ArrowUpRight className="h-4 w-4 text-[#A4A8B0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
    </MotionConfig>
  )
}
