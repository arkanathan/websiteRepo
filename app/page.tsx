"use client"

import { useState, useEffect, useRef, type ReactNode } from "react"
import Image from "next/image"
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform } from "framer-motion"
import {
  Mail,
  ArrowUpRight,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Maximize2,
} from "lucide-react"

import Footer from "@/components/footer"
import { TIMELINE } from "@/lib/data"

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "About" },
  { id: "capabilities", label: "Focus" },
  { id: "work", label: "Work & Speaking" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
]

const CAPABILITIES = [
  {
    code: "01",
    title: "Security Presales & Discovery",
    image: "/images/focus-presales.jpg",
    imageAlt: "Hand-drawn editorial illustration of a compass, shield, and folded map",
    summary:
      "Bridging Network Security (securing how enterprise traffic moves) and SOC Security (how teams monitor, detect, and respond) into realistic architectures and PoCs.",
    items: ["Network Security", "SOC Security", "Solution Design"],
  },
  {
    code: "02",
    title: "Governance & Risk",
    image: "/images/focus-governance.jpg",
    imageAlt: "Hand-drawn editorial illustration of a precision balance scale with a document and key",
    summary:
      "Making compliance and risk frameworks useful in real life, so security helps teams ship instead of just saying no.",
    items: ["ISO/IEC 27001:2022", "GRC", "Risk Assessment"],
  },
  {
    code: "03",
    title: "AI Orchestration & Context Eng",
    image: "/images/focus-ai.jpg",
    imageAlt: "Hand-drawn editorial illustration of a fountain pen guiding a blue ink ribbon through geometric blocks",
    summary:
      "Building agentic workflows, custom skills, and explainable ML prototypes where humans stay firmly in the loop.",
    items: ["Context Engineering", "Agentic Workflows", "GNN · SHAP/LIME"],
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
      "Presales Security, Architect of Change, and Scholarship Awardee at PT Packet Systems Indonesia (Logicalis), supporting enterprise security discovery and solution mapping.",
    metrics: [
      { label: "Current Role", value: "Architect of Change", highlight: false },
      { label: "Program Track", value: "Presales Security", highlight: false },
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

const SYSTEM_NODES = [
  {
    id: "presales",
    label: "Presales",
    sub: "Discovery · PoC",
    y: 22,
    cy: 46,
    detail: "PSI Development Program — scoping enterprise security architectures & PoCs.",
    target: "work",
  },
  {
    id: "governance",
    label: "Governance",
    sub: "ISO 27001 · GRC",
    y: 111,
    cy: 135,
    detail: "Aligning ISO/IEC 27001:2022 risk controls with operational delivery.",
    target: "capabilities",
  },
  {
    id: "ai",
    label: "AI Orchestration",
    sub: "Context · Agents",
    y: 200,
    cy: 224,
    detail: "Context engineering, agentic workflows, and AWANG-AI (OJK 2025, 2nd Place).",
    target: "work",
  },
] as const

type SystemNodeId = (typeof SYSTEM_NODES)[number]["id"]

function HeroArchitectureDiagram({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [activeNode, setActiveNode] = useState<SystemNodeId>("presales")
  const selected = SYSTEM_NODES.find((n) => n.id === activeNode) || SYSTEM_NODES[0]

  return (
    <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-5 transition-colors duration-200">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3 text-xs text-[var(--ink-muted)]">
        <span className="font-mono text-[var(--ink)]">SYSTEM MAP // NATHAN DAVA</span>
        <span className="font-mono text-[var(--sage)]">INTERACTIVE</span>
      </div>

      <div
        className="relative overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] p-4"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <svg
          viewBox="0 0 420 270"
          className="h-auto w-full"
          role="img"
          aria-label="Interactive architecture diagram showing Presales, Governance, and Applied AI converging into Decision-Ready Architecture"
        >
          {/* Orthogonal connectors */}
          <path
            d="M 118 46 L 184 46 L 184 135 L 236 135"
            fill="none"
            stroke={activeNode === "presales" ? "var(--accent)" : "var(--border-hairline)"}
            strokeWidth={activeNode === "presales" ? "1.6" : "1.25"}
          />
          <path
            d="M 118 135 L 236 135"
            fill="none"
            stroke={activeNode === "governance" ? "var(--accent)" : "var(--border-hairline)"}
            strokeWidth={activeNode === "governance" ? "1.6" : "1.25"}
          />
          <path
            d="M 118 224 L 184 224 L 184 135 L 236 135"
            fill="none"
            stroke={activeNode === "ai" ? "var(--accent)" : "var(--border-hairline)"}
            strokeWidth={activeNode === "ai" ? "1.6" : "1.25"}
          />
          <path d="M 358 135 L 392 135" fill="none" stroke="var(--sage)" strokeWidth="1.5" />

          {/* Animated mini line-art slime following the active node's orthogonal path */}
          <motion.g
            key={activeNode}
            initial={{
              x: 118,
              y: activeNode === "presales" ? 46 : activeNode === "governance" ? 135 : 224,
              opacity: 0,
            }}
            animate={
              activeNode === "presales"
                ? {
                    x: [118, 184, 184, 228],
                    y: [46, 46, 135, 135],
                    opacity: [0, 1, 1, 0],
                  }
                : activeNode === "governance"
                  ? {
                      x: [118, 174, 228],
                      y: [135, 129, 135],
                      opacity: [0, 1, 0],
                    }
                  : {
                      x: [118, 184, 184, 228],
                      y: [224, 224, 135, 135],
                      opacity: [0, 1, 1, 0],
                    }
            }
            transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
          >
            <g transform="translate(-9, -11)">
              <path
                d="M9 1C4.5 1 1 5.5 1 10c0 2.8 3.2 3.8 8 3.8s8-1 8-3.8C17 5.5 13.5 1 9 1z"
                fill="var(--surface)"
                stroke="var(--accent)"
                strokeWidth="1.4"
              />
              <circle cx="7" cy="8.2" r="0.9" fill="var(--accent)" />
              <circle cx="11.5" cy="8.2" r="0.9" fill="var(--accent)" />
            </g>
          </motion.g>

          {/* Interactive Left Nodes */}
          {SYSTEM_NODES.map((node) => {
            const isSelected = activeNode === node.id
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActiveNode(node.id)}
                onClick={() => {
                  setActiveNode(node.id)
                  onNavigate(node.target)
                }}
                className="cursor-pointer"
              >
                <rect
                  x="12"
                  y={node.y}
                  width="106"
                  height="48"
                  rx="4"
                  fill={isSelected ? "var(--accent-tint)" : "var(--surface-elevated)"}
                  stroke={isSelected ? "var(--accent)" : "var(--border-hairline)"}
                  strokeWidth={isSelected ? "1.4" : "1"}
                />
                <text
                  x="22"
                  y={node.y + 20}
                  fill="var(--ink)"
                  fontSize="11"
                  fontFamily="var(--font-sans)"
                  fontWeight="500"
                >
                  {node.label}
                </text>
                <text
                  x="22"
                  y={node.y + 35}
                  fill={isSelected ? "var(--accent)" : "var(--ink-muted)"}
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {node.sub}
                </text>
              </g>
            )
          })}

          {/* Focal Convergence Node (Biru Tinta) */}
          <g>
            <rect
              x="236"
              y="97"
              width="122"
              height="76"
              rx="6"
              fill="var(--accent-tint)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
            <text x="248" y="124" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-mono)">
              OUTCOME
            </text>
            <text x="248" y="143" fill="var(--ink)" fontSize="12" fontFamily="var(--font-sans)" fontWeight="600">
              Decision-Ready
            </text>
            <text x="248" y="159" fill="var(--ink)" fontSize="12" fontFamily="var(--font-sans)" fontWeight="600">
              Architecture
            </text>
          </g>

          <polygon points="392,131 402,135 392,139" fill="var(--sage)" />
        </svg>
      </div>

      {/* Live node readout */}
      <div className="mt-3 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink-muted)]">
        <span className="font-medium text-[var(--ink)]">{selected.label}: </span>
        <span>{selected.detail}</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
        <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2">
          <div className="text-[var(--ink-muted)]">Current</div>
          <div className="mt-0.5 font-mono text-[var(--ink)]">PSI DP</div>
        </div>
        <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2">
          <div className="text-[var(--ink-muted)]">OJK 2025</div>
          <div className="mt-0.5 font-mono text-[var(--accent)]">2nd Place</div>
        </div>
        <div className="rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3 py-2">
          <div className="text-[var(--ink-muted)]">TEDx 2026</div>
          <div className="mt-0.5 font-mono text-[var(--ink)]">Speaker</div>
        </div>
      </div>
    </div>
  )
}

function CapabilitySchematic({ code }: { code: string }) {
  if (code === "01") {
    return (
      <svg viewBox="0 0 220 44" className="mb-4 h-11 w-full" aria-hidden="true">
        <rect x="2" y="10" width="52" height="24" rx="4" fill="var(--surface)" stroke="var(--border-hairline)" />
        <line x1="54" y1="22" x2="82" y2="22" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <rect x="82" y="10" width="56" height="24" rx="4" fill="var(--accent-tint)" stroke="var(--accent)" />
        <line x1="138" y1="22" x2="166" y2="22" stroke="var(--sage)" strokeWidth="1.2" />
        <rect x="166" y="10" width="52" height="24" rx="4" fill="var(--surface)" stroke="var(--border-hairline)" />
        <text x="28" y="25" textAnchor="middle" fill="var(--ink-muted)" fontSize="9" fontFamily="var(--font-mono)">RISK</text>
        <text x="110" y="25" textAnchor="middle" fill="var(--accent)" fontSize="9" fontFamily="var(--font-mono)">DESIGN</text>
        <text x="192" y="25" textAnchor="middle" fill="var(--sage)" fontSize="9" fontFamily="var(--font-mono)">POC</text>
      </svg>
    )
  }
  if (code === "02") {
    return (
      <svg viewBox="0 0 220 44" className="mb-4 h-11 w-full" aria-hidden="true">
        <rect x="2" y="6" width="216" height="32" rx="4" fill="var(--surface)" stroke="var(--border-hairline)" />
        <rect x="10" y="14" width="60" height="16" rx="3" fill="var(--surface-elevated)" />
        <rect x="78" y="14" width="64" height="16" rx="3" fill="var(--accent-tint)" stroke="var(--accent)" strokeWidth="0.9" />
        <rect x="150" y="14" width="60" height="16" rx="3" fill="var(--surface-elevated)" />
        <text x="40" y="25" textAnchor="middle" fill="var(--ink-muted)" fontSize="8.5" fontFamily="var(--font-mono)">POLICY</text>
        <text x="110" y="25" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="var(--font-mono)">ISO 27001</text>
        <text x="180" y="25" textAnchor="middle" fill="var(--sage)" fontSize="8.5" fontFamily="var(--font-mono)">AUDIT</text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 220 44" className="mb-4 h-11 w-full" aria-hidden="true">
      <line x1="22" y1="14" x2="64" y2="22" stroke="var(--border-hairline)" strokeWidth="1.2" />
      <line x1="22" y1="30" x2="64" y2="22" stroke="var(--border-hairline)" strokeWidth="1.2" />
      <line x1="64" y1="22" x2="108" y2="22" stroke="var(--accent)" strokeWidth="1.4" />
      <circle cx="22" cy="14" r="5" fill="var(--surface)" stroke="var(--ink-muted)" />
      <circle cx="22" cy="30" r="5" fill="var(--surface)" stroke="var(--ink-muted)" />
      <circle cx="64" cy="22" r="6" fill="var(--accent-tint)" stroke="var(--accent)" />
      <rect x="118" y="11" width="98" height="22" rx="4" fill="var(--surface)" stroke="var(--border-hairline)" />
      <rect x="126" y="18" width="44" height="8" rx="2" fill="var(--accent)" />
      <text x="176" y="25" fill="var(--ink-muted)" fontSize="8.5" fontFamily="var(--font-mono)">xAI</text>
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
  onOpenLightbox,
}: {
  images: { src: string; alt: string }[]
  title: string
  onOpenLightbox: (images: { src: string; alt: string }[], startIndex: number, title: string) => void
}) {
  const [index, setIndex] = useState(0)
  const total = images.length
  const current = images[index]

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  return (
    <div className="mb-5">
      <div className="group/img relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)]">
        <button
          type="button"
          onClick={() => onOpenLightbox(images, index, title)}
          aria-label={`Expand ${title} photo ${index + 1}`}
          className="relative block h-full w-full cursor-zoom-in"
        >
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
                className="object-cover object-center transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
              />
            </motion.div>
          </AnimatePresence>
        </button>

        <button
          type="button"
          onClick={() => onOpenLightbox(images, index, title)}
          aria-label={`Open lightbox for ${title}`}
          className="absolute top-2 right-2 rounded-[4px] border border-[#ECECEA]/20 bg-[#16181D]/80 p-1.5 text-[#ECECEA] opacity-0 transition-opacity group-hover/img:opacity-100 hover:border-[#7EA8E6]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>

        {total > 1 && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-center justify-between">
            <span className="rounded-[4px] border border-[#ECECEA]/20 bg-[#16181D]/85 px-2 py-0.5 font-mono text-xs text-[#ECECEA]">
              {index + 1}/{total}
            </span>
            <div className="pointer-events-auto flex items-center gap-1">
              <button
                type="button"
                onClick={prev}
                aria-label={`Previous photo for ${title}`}
                className="rounded-[4px] border border-[#ECECEA]/20 bg-[#16181D]/85 p-1.5 text-[#ECECEA] transition-colors hover:border-[#7EA8E6] hover:text-[#7EA8E6]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={`Next photo for ${title}`}
                className="rounded-[4px] border border-[#ECECEA]/20 bg-[#16181D]/85 p-1.5 text-[#ECECEA] transition-colors hover:border-[#7EA8E6] hover:text-[#7EA8E6]"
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
                i === index
                  ? "bg-[var(--accent)]"
                  : "bg-[var(--border-hairline)] hover:bg-[var(--ink-muted)]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const DAILY_RHYTHM = [
  {
    id: "sleep",
    range: "00:00 – 07:00",
    hours: 7,
    label: "Silent Recharge",
    short: "Sleep",
    note: "Completely offline, quiet mode, zero notifications — full battery reset.",
    tone: "muted",
  },
  {
    id: "tea",
    range: "07:00 – 09:00",
    hours: 2,
    label: "Tea & Slow Start",
    short: "Tea",
    note: "Warm tea first to think clearly before opening any architecture doc.",
    tone: "sage",
  },
  {
    id: "work",
    range: "09:00 – 17:00",
    hours: 8,
    label: "Presales Security & People",
    short: "Presales",
    note: "Discovery sessions, security design, and connecting with teams at Packet Systems.",
    tone: "accent",
  },
  {
    id: "ai",
    range: "17:00 – 21:00",
    hours: 4,
    label: "Coffee & AI Workflows",
    short: "AI & Coffee",
    note: "Coffee refill while wiring up custom agent skills, context pipelines, and diagrams.",
    tone: "ink",
  },
  {
    id: "anime",
    range: "21:00 – 24:00",
    hours: 3,
    label: "Long-Title Anime",
    short: "Tensura",
    note: "Unwinding with anime whose titles read like full paragraphs (especially Tensura).",
    tone: "soft",
  },
] as const

type RhythmId = (typeof DAILY_RHYTHM)[number]["id"]

function OffTheClockSection() {
  const [sageTriggered, setSageTriggered] = useState(false)
  const [activeBlock, setActiveBlock] = useState<RhythmId>("work")
  const selected = DAILY_RHYTHM.find((b) => b.id === activeBlock) || DAILY_RHYTHM[2]

  const toneClass = (tone: (typeof DAILY_RHYTHM)[number]["tone"], isSelected: boolean) => {
    if (tone === "accent") return "bg-[var(--accent)] text-[var(--on-accent)]"
    if (tone === "sage") return "bg-[var(--sage)]/80 text-[#16181D]"
    if (tone === "ink") return "bg-[var(--ink)]/75 text-[var(--surface)]"
    if (tone === "soft") return "bg-[var(--accent-tint)] text-[var(--accent)] border border-[var(--accent)]/40"
    return isSelected
      ? "bg-[var(--ink-muted)]/45 text-[var(--ink)]"
      : "bg-[var(--border-hairline)] text-[var(--ink-muted)]"
  }

  return (
    <section className="border-b border-[var(--border-hairline)] px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left: Editorial Desk Illustration + Subtle Tensura Easter Egg */}
        <FadeIn>
          <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[#16181D]">
              <Image
                src="/images/off-the-clock.jpg"
                alt="Minimalist desk illustration with teacup, coffee mug, laptop node graph, microphone, books, and a tiny blue slime"
                fill
                className="object-cover object-center"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSageTriggered((v) => !v)}
                className="inline-flex items-center gap-2 text-left text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <svg
                  viewBox="0 0 24 20"
                  className="h-4 w-5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2C7 2 3 7.5 3 13c0 3.5 4 5 9 5s9-1.5 9-5c0-5.5-4-11-9-11z"
                    fill="var(--accent-tint)"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                  />
                  <circle cx="9.2" cy="11.5" r="1" fill="var(--accent)" />
                  <circle cx="14.8" cy="11.5" r="1" fill="var(--accent)" />
                </svg>
                <span>
                  {sageTriggered
                    ? "Hide desk note"
                    : "Spotted the little blue slime beside the teacup?"}
                </span>
              </button>
              <span className="font-mono text-xs text-[var(--ink-muted)]">4:3 · Desk</span>
            </div>

            <AnimatePresence>
              {sageTriggered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-[4px] border border-[var(--accent)]/40 bg-[var(--accent-tint)] px-3 py-2 font-mono text-xs text-[var(--ink)]">
                    [Notice] Great Sage confirms: yes, that&apos;s a Tensura reference.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </FadeIn>

        {/* Right: 24-Hour Rhythm Strip + Random Facts */}
        <FadeIn delay={0.08}>
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
            Off the Clock
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight text-[var(--ink)] md:text-4xl">
            Good tea, good coffee, and a 24-hour rhythm.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            Outside of security presales and AI workflows, I enjoy meeting new people, recharging
            quietly, and unwinding with stories that have unnecessarily long titles.
          </p>

          {/* 24-Hour Rhythm Strip */}
          <div className="mt-7 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span className="font-medium text-[var(--ink)]">A Typical 24 Hours</span>
              <span className="font-mono">click or hover a block</span>
            </div>

            <div className="flex h-10 w-full gap-1">
              {DAILY_RHYTHM.map((block) => {
                const isSelected = activeBlock === block.id
                return (
                  <button
                    key={block.id}
                    type="button"
                    onMouseEnter={() => setActiveBlock(block.id)}
                    onClick={() => setActiveBlock(block.id)}
                    style={{ width: `${(block.hours / 24) * 100}%` }}
                    aria-label={`${block.label} (${block.range})`}
                    className={`flex items-center justify-center overflow-hidden rounded-[4px] px-1 font-mono text-[11px] font-medium transition-opacity ${toneClass(
                      block.tone,
                      isSelected
                    )} ${isSelected ? "opacity-100 ring-1 ring-[var(--ink)]/30" : "opacity-80 hover:opacity-100"}`}
                  >
                    <span className="truncate">{block.short}</span>
                  </button>
                )
              })}
            </div>

            {/* Time Axis Ticks */}
            <div className="mt-2 flex justify-between font-mono text-[11px] text-[var(--ink-muted)]">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>24:00</span>
            </div>

            {/* Active Block Detail */}
            <div className="mt-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-[var(--ink)]">{selected.label}</span>
                <span className="font-mono text-xs text-[var(--accent)]">
                  {selected.range} · {selected.hours}h
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                {selected.note}
              </p>
            </div>
          </div>

          {/* Random Facts */}
          <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Random Facts
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--ink-muted)]">
              <li>— Runs on both tea and coffee; tea for deep thinking, coffee for shipping.</li>
              <li>— Sleeps in complete silence to reset, then wakes up ready to talk to people.</li>
              <li>— Unironically enjoys anime with paragraph-long titles (especially Tensura).</li>
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function SlimePose({
  variant,
  className = "h-8 w-11",
}: {
  variant: "reflective" | "stage" | "glasses" | "laptop"
  className?: string
}) {
  if (variant === "stage") {
    return (
      <svg viewBox="0 0 48 32" className={className} aria-hidden="true">
        {/* Slime outline */}
        <path
          d="M17 7C10.5 7 6 13.5 6 19.5c0 4 4.8 5.5 11 5.5s11-1.5 11-5.5C28 13.5 23.5 7 17 7z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="16.5" r="1.1" fill="currentColor" />
        <circle cx="21" cy="16.5" r="1.1" fill="currentColor" />
        {/* Mini microphone + stand */}
        <line x1="33" y1="15" x2="33" y2="25" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="29.5" y1="25" x2="36.5" y2="25" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="30.5" y="9.5" width="5" height="6" rx="2.5" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
        {/* Sound waves */}
        <path d="M38.5 11c1.3 1 1.3 3 0 4" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M41.5 9.5c2 1.8 2 5.2 0 7" fill="none" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === "glasses") {
    return (
      <svg viewBox="0 0 44 32" className={className} aria-hidden="true">
        <path
          d="M22 6C14 6 8 13.5 8 20c0 4.2 5.8 6 14 6s14-1.8 14-6C36 13.5 30 6 22 6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Round glasses */}
        <circle cx="17" cy="17" r="3.2" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
        <circle cx="27" cy="17" r="3.2" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
        <line x1="20.2" y1="17" x2="23.8" y2="17" stroke="var(--accent)" strokeWidth="1.3" />
        <circle cx="17" cy="17" r="0.9" fill="currentColor" />
        <circle cx="27" cy="17" r="0.9" fill="currentColor" />
      </svg>
    )
  }

  if (variant === "laptop") {
    return (
      <svg viewBox="0 0 52 32" className={className} aria-hidden="true">
        {/* Slime sitting behind laptop */}
        <path
          d="M17 7C10.5 7 6 13.5 6 19.5c0 4 4.8 5.5 11 5.5s11-1.5 11-5.5C28 13.5 23.5 7 17 7z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="15" cy="16.5" r="1.1" fill="currentColor" />
        <circle cx="21" cy="16.5" r="1.1" fill="currentColor" />
        {/* Mini open laptop */}
        <path d="M31 24.5h15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M33 24.5L36 14h11l-3 10.5" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="40.5" cy="19" r="1" fill="var(--accent)" />
      </svg>
    )
  }

  // reflective (PullQuoteBand)
  return (
    <svg viewBox="0 0 44 32" className={className} aria-hidden="true">
      <path
        d="M22 9C15 9 10 15.5 10 21c0 3.8 5 5.2 12 5.2s12-1.4 12-5.2C34 15.5 29 9 22 9z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="19" r="1.1" fill="currentColor" />
      <circle cx="25.5" cy="19" r="1.1" fill="currentColor" />
      {/* Tiny reflective sparks above */}
      <line x1="22" y1="2.5" x2="22" y2="5.5" stroke="var(--accent)" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="15.5" y1="4.5" x2="17" y2="6.5" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="28.5" y1="4.5" x2="27" y2="6.5" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function SlimeLoader({
  onStartDrop,
  onFinish,
}: {
  onStartDrop: () => void
  onFinish: () => void
}) {
  const [phase, setPhase] = useState<"walk" | "drop">("walk")
  const [captionIndex, setCaptionIndex] = useState(0)
  const captions = ["Brewing tea...", "Almost there..."]

  useEffect(() => {
    const t1 = setTimeout(() => setCaptionIndex(1), 1600)
    const t2 = setTimeout(() => {
      setPhase("drop")
      onStartDrop()
    }, 3200)
    const t3 = setTimeout(() => onFinish(), 3600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onFinish, onStartDrop])

  const handleSkip = () => {
    setPhase("drop")
    onStartDrop()
    setTimeout(onFinish, 220)
  }

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#16181D] text-[#ECECEA]"
      role="status"
      aria-label="Loading Nathan Dava portfolio"
    >
      <div className="relative flex h-48 w-80 flex-col items-center justify-center">
        {/* Track floor line (ends on right so slime drops off the edge) */}
        <motion.div
          animate={{ opacity: phase === "drop" ? 0.2 : 1 }}
          transition={{ duration: 0.18 }}
          className="absolute bottom-14 left-6 right-12 h-[1.5px] bg-[#ECECEA]/20"
        />

        {/* Balanced Anime-Style Hopping / Fast-Drop Slime */}
        <motion.div
          initial={{ x: -112, y: 0 }}
          animate={
            phase === "walk"
              ? {
                  x: [-112, -84, -56, -28, 0, 28, 56, 84, 112],
                  y: [0, -34, 0, -34, 0, -34, 0, -34, 0],
                  scaleX: [1.18, 0.88, 1.16, 0.88, 1.16, 0.88, 1.16, 0.88, 1.12],
                  scaleY: [0.82, 1.15, 0.84, 1.15, 0.84, 1.15, 0.84, 1.15, 0.88],
                  rotate: [-2, 8, -2, 8, -2, 8, -2, 8, 4],
                }
              : {
                  x: 126,
                  y: [0, 210],
                  scaleX: 0.84,
                  scaleY: 1.24,
                  rotate: 12,
                  opacity: [1, 1, 0],
                }
          }
          transition={
            phase === "walk"
              ? { duration: 3.15, ease: "linear" }
              : { duration: 0.38, ease: [0.6, 0, 1, 0.45] }
          }
          className="relative z-10 mb-6"
        >
          {/* Vertical falling lines trailing above slime during drop */}
          <AnimatePresence>
            {phase === "drop" && (
              <motion.svg
                viewBox="0 0 64 52"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="pointer-events-none absolute -top-12 left-1/2 h-12 w-16 -translate-x-1/2"
                aria-hidden="true"
              >
                <line x1="16" y1="4" x2="16" y2="38" stroke="#ECECEA" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="32" y1="0" x2="32" y2="48" stroke="#7EA8E6" strokeOpacity="0.95" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="48" y1="8" x2="48" y2="40" stroke="#ECECEA" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
              </motion.svg>
            )}
          </AnimatePresence>

          <svg viewBox="0 0 80 64" className="h-14 w-[70px]" aria-hidden="true">
            <path
              d="M40 8C22 8 10 26 10 43c0 11 13 15 30 15s30-4 30-15C70 26 58 8 40 8z"
              fill="#7EA8E6"
              stroke="#ECECEA"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M23 27c2-5 6-9 11-11"
              fill="none"
              stroke="#ECECEA"
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Eyes looking slightly right */}
            <circle cx="35" cy="37" r="2.6" fill="#16181D" />
            <circle cx="52" cy="37" r="2.6" fill="#16181D" />
          </svg>
        </motion.div>
      </div>

      <p className="mt-2 font-mono text-sm tracking-wide text-[#B8BCC4]">
        {phase === "drop" ? "Dropping in!" : captions[captionIndex]}
      </p>

      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-6 bottom-6 rounded-[6px] border border-[#ECECEA]/15 px-3.5 py-1.5 font-mono text-xs text-[#B8BCC4] transition-colors hover:border-[#7EA8E6] hover:text-[#ECECEA]"
      >
        Skip
      </button>
    </motion.div>
  )
}

function PullQuoteBand() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [18, -18])
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.4, 1, 1, 0.4])

  return (
    <section
      ref={ref}
      className="border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-6 py-24 md:py-32 transition-colors duration-200"
    >
      <motion.div style={{ y, opacity }} className="mx-auto max-w-4xl text-center">
        <div className="mb-5 flex justify-center text-[var(--ink-muted)]">
          <SlimePose variant="reflective" className="h-8 w-11" />
        </div>
        <p className="font-serif text-3xl leading-[1.28] tracking-tight text-[var(--ink)] sm:text-4xl md:text-[2.75rem]">
          “Security guards the system and AI scales the work, yet we are more than{" "}
          <strong className="font-sans font-semibold italic text-[var(--accent)]">just</strong>{" "}
          metrics on a screen — we are people with real stories, meant to connect.”
        </p>
        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          On Security, AI &amp; Humanity · TEDxTelkom University
        </p>
      </motion.div>
    </section>
  )
}

export default function Portfolio() {
  const [showLoader, setShowLoader] = useState(false)
  const [loaderDropping, setLoaderDropping] = useState(false)
  const [activeSection, setActiveSection] = useState("overview")
  const [navOpen, setNavOpen] = useState(false)
  const [register, setRegister] = useState<"stage" | "editorial">("stage")
  const [lightbox, setLightbox] = useState<{
    images: { src: string; alt: string }[]
    index: number
    title: string
  } | null>(null)

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("nd_loader_seen")) {
        setShowLoader(true)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const finishLoader = () => {
    try {
      sessionStorage.setItem("nd_loader_seen", "1")
    } catch {
      // ignore storage errors
    }
    setShowLoader(false)
    setLoaderDropping(false)
  }

  useEffect(() => {
    const root = document.documentElement
    if (register === "stage") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [register])

  useEffect(() => {
    if (!lightbox) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null)
      if (e.key === "ArrowRight") {
        setLightbox((lb) =>
          lb ? { ...lb, index: (lb.index + 1) % lb.images.length } : null
        )
      }
      if (e.key === "ArrowLeft") {
        setLightbox((lb) =>
          lb ? { ...lb, index: (lb.index - 1 + lb.images.length) % lb.images.length } : null
        )
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [lightbox])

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
      <AnimatePresence>
        {showLoader && (
          <SlimeLoader
            onStartDrop={() => setLoaderDropping(true)}
            onFinish={finishLoader}
          />
        )}
      </AnimatePresence>

      <motion.div
        animate={{
          y: showLoader && !loaderDropping ? -48 : 0,
          opacity: showLoader && !loaderDropping ? 0.25 : 1,
        }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen bg-[var(--surface)] text-[var(--ink)] transition-colors duration-200"
      >
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--surface)] transition-colors duration-200">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <button
              type="button"
              onClick={() => scrollToSection("overview")}
              className="flex items-center gap-3 text-left"
            >
              <span className="font-serif text-xl tracking-tight text-[var(--ink)]">
                Nathan Dava
              </span>
              <span className="hidden text-xs text-[var(--ink-muted)] sm:inline">
                / Presales Security &amp; AI
              </span>
            </button>

            <div className="flex items-center gap-3">
              <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`relative rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? "text-[var(--accent)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navActiveBg"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-[6px] bg-[var(--accent-tint)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  )
                })}
              </nav>

              <button
                type="button"
                onClick={() => setRegister((r) => (r === "stage" ? "editorial" : "stage"))}
                aria-label="Toggle Stage Dark or Editorial Light register"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
              >
                {register === "stage" ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Editorial</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Stage</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setNavOpen(!navOpen)}
                className="rounded-[6px] border border-[var(--border-hairline)] p-2 text-[var(--ink)] md:hidden"
                aria-label="Toggle navigation"
              >
                {navOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {navOpen && (
            <div className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-6 py-4 md:hidden">
              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-[6px] px-3 py-2 text-left text-sm ${
                      activeSection === item.id
                        ? "bg-[var(--accent-tint)] text-[var(--accent)]"
                        : "text-[var(--ink-muted)]"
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
        <section id="overview" className="border-b border-[var(--border-hairline)] px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 inline-flex items-center gap-2.5 text-xs text-[var(--sage)]">
                <span className="inline-block h-2 w-2 rounded-[2px] bg-[var(--sage)]" aria-hidden="true" />
                <span>Open to collaboration · Jakarta, Indonesia</span>
              </div>

              <h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-[var(--ink)] sm:text-6xl md:text-7xl">
                Security presales, AI orchestration, and honest conversations on stage.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
                Hi, I&apos;m Nathan — currently an Architect of Change (Presales Security, PSI
                Development Program) at PT Packet Systems Indonesia (Logicalis). A cybersecurity
                enthusiast who enjoys wiring up AI agent workflows, breaking down risk, and talking
                openly about the human side of tech.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:nathandava20@gmail.com"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  Get in Touch
                </a>
                <a
                  href="https://linkedin.com/in/nathandava"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink-muted)]"
                >
                  LinkedIn Profile
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroArchitectureDiagram onNavigate={scrollToSection} />
            </motion.div>
          </div>
        </section>

        {/* Profile (About Me) */}
        <section id="profile" className="border-b border-[var(--border-hairline)] px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[320px_1fr] lg:items-start">
            <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)]">
                <Image
                  src="/images/profile-slime.jpg"
                  alt="Nathan Dava Arkananta with a small hand-drawn blue slime doodle on his shoulder"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-4 space-y-2 border-t border-[var(--border-hairline)] pt-4 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Current</span>
                  <span className="text-right text-[var(--ink)]">Architect of Change · PSI</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--ink-muted)]">Role</span>
                  <span className="text-right text-[var(--sage)]">Presales Security &amp; Speaker</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                About Me
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.1] tracking-tight text-[var(--ink)] md:text-5xl">
                Curious by default, energized by connecting with people.
              </h2>

              <div className="mt-6 space-y-4 border-l-2 border-[var(--border-hairline)] pl-5 text-base leading-relaxed text-[var(--ink-muted)] md:text-[17px]">
                <p>
                  I studied Informatics at Telkom University and found my sweet spot where{" "}
                  <span className="text-[var(--ink)]">cybersecurity</span>,{" "}
                  <span className="text-[var(--ink)]">AI orchestration</span>, and{" "}
                  <span className="text-[var(--ink)]">people</span> meet. Right now, I&apos;m in the
                  PSI Development Program at PT Packet Systems Indonesia (Logicalis) as a Presales
                  Security Management Trainee and Scholarship Awardee.
                </p>
                <p>
                  I genuinely enjoy talking with people from different backgrounds—whether
                  listening to an enterprise team&apos;s security challenges, wiring up custom AI
                  agent workflows, or sharing an honest story on a stage like TEDx.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
                  <div className="text-xs text-[var(--ink-muted)]">Based in</div>
                  <div className="mt-1 font-mono text-sm text-[var(--ink)]">Jakarta, ID</div>
                </div>
                <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
                  <div className="text-xs text-[var(--ink-muted)]">AI &amp; Tech Stack</div>
                  <div className="mt-1 font-mono text-sm text-[var(--ink)]">
                    Context Eng · Agentic AI · Python
                  </div>
                </div>
                <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
                  <div className="text-xs text-[var(--ink-muted)]">Interests</div>
                  <div className="mt-1 text-sm text-[var(--ink)]">
                    Cybersecurity · Speaking · Tea &amp; Coffee
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Off the Clock (Visual Fun Facts & 24-Hour Rhythm) */}
        <OffTheClockSection />

        {/* Capabilities (Areas of Focus) */}
        <section id="capabilities" className="border-b border-[var(--border-hairline)] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <FadeIn className="mb-12">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                Areas of Focus
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.1] tracking-tight text-[var(--ink)] md:text-5xl">
                Three disciplines connecting technical depth with business context.
              </h2>
            </FadeIn>

            <div className="grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((cap, idx) => (
                <FadeIn key={cap.code} delay={idx * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-7 transition-colors hover:border-[var(--ink-muted)]">
                    <div>
                      <div className="relative mb-5 aspect-video w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[#16181D]">
                        <Image
                          src={cap.image}
                          alt={cap.imageAlt}
                          fill
                          className="object-cover object-center"
                        />
                      </div>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">{cap.code}</span>
                      <h3 className="mt-2 font-serif text-2xl text-[var(--ink)]">{cap.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                        {cap.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
                      {cap.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-[4px] border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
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

        {/* Pull-Quote Band */}
        <PullQuoteBand />

        {/* Selected Work & Speaking */}
        <section id="work" className="border-b border-[var(--border-hairline)] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <FadeIn className="mb-12">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                Selected Work &amp; Speaking
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.1] tracking-tight text-[var(--ink)] md:text-5xl">
                Research, enterprise presales, and human-centered speaking.{" "}
                <span className="inline-block align-middle text-[var(--ink-muted)]">
                  <SlimePose variant="stage" className="h-9 w-12" />
                </span>
              </h2>
            </FadeIn>

            <div className="grid gap-6 md:grid-cols-3">
              {SELECTED_HIGHLIGHTS.map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.06}>
                  <article className="flex h-full flex-col justify-between rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-6 transition-colors hover:border-[var(--ink-muted)]">
                    <div>
                      <CardPhotoCarousel
                        images={item.images}
                        title={item.title}
                        onOpenLightbox={(images, index, title) =>
                          setLightbox({ images, index, title })
                        }
                      />

                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                        <span className="font-mono">{item.id}</span>
                        <span>{item.tag}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl text-[var(--ink)]">{item.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="grid grid-cols-2 gap-4 border-y border-[var(--border-hairline)] py-4">
                        {item.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div
                              className={`font-serif text-2xl ${
                                metric.highlight ? "text-[var(--accent)]" : "text-[var(--ink)]"
                              }`}
                            >
                              {metric.value}
                            </div>
                            <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[4px] border border-[var(--border-hairline)] px-2 py-0.5 font-mono text-xs text-[var(--ink-muted)]"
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
        <section id="experience" className="border-b border-[var(--border-hairline)] px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                How I Work
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.15] tracking-tight text-[var(--ink)]">
                Listen carefully before designing the solution.{" "}
                <span className="inline-block align-middle text-[var(--ink-muted)]">
                  <SlimePose variant="glasses" className="h-7 w-10" />
                </span>
              </h2>

              <div className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {WORKING_PRINCIPLES.map((item) => (
                  <div key={item.step} className="grid grid-cols-[40px_1fr] gap-4 py-5">
                    <span className="font-mono text-xs text-[var(--ink-muted)]">{item.step}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                  Field Notes
                </p>
                {FIELD_NOTES.map((entry) => (
                  <div
                    key={entry.context}
                    className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4"
                  >
                    <div className="text-xs font-medium text-[var(--ink)]">{entry.context}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {entry.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                Experience &amp; Milestones
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-[1.15] tracking-tight text-[var(--ink)]">
                Track record across presales, research, and security engineering.{" "}
                <span className="inline-block align-middle text-[var(--ink-muted)]">
                  <SlimePose variant="laptop" className="h-7 w-11" />
                </span>
              </h2>

              <div className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {TIMELINE.map((item, idx) => (
                  <div key={`${item.role}-${idx}`} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium text-[var(--ink)]">{item.role}</h3>
                      <span className="text-xs text-[var(--ink-muted)]">{item.year}</span>
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--ink)]/80">
                      {item.company}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-6 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                Contact
              </p>
              <h2 className="mt-2 max-w-2xl font-serif text-3xl leading-[1.1] tracking-tight text-[var(--ink)] md:text-5xl">
                Always up for a good conversation — over tea, coffee, or a quick call.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--ink-muted)]">
                Whether you want to talk security architecture, AI workflows, speaking
                opportunities, or simply connect, feel free to say hello.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:nathandava20@gmail.com"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  nathandava20@gmail.com
                </a>
                <a
                  href="https://linkedin.com/in/nathandava"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] px-5 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink-muted)]"
                >
                  Connect on LinkedIn
                  <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            <FadeIn delay={0.06}>
              <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-elevated)] p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[#16181D]">
                  <Image
                    src="/images/contact-slime-tea.jpg"
                    alt="Hand-drawn editorial illustration of a blue slime sipping steaming tea with an open notebook and pen"
                    fill
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        <Footer />

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightbox(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#16181D]/90 p-4 sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-label={`${lightbox.title} photo viewer`}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl rounded-[8px] border border-[#ECECEA]/15 bg-[#1C1F26] p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div className="font-serif text-lg text-[#ECECEA]">{lightbox.title}</div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#A4A8B0]">
                      {lightbox.index + 1} / {lightbox.images.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightbox(null)}
                      aria-label="Close photo viewer"
                      className="rounded-[4px] border border-[#ECECEA]/15 p-1.5 text-[#ECECEA] transition-colors hover:border-[#7EA8E6]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#ECECEA]/10 bg-[#16181D]">
                  <Image
                    src={lightbox.images[lightbox.index].src}
                    alt={lightbox.images[lightbox.index].alt}
                    fill
                    className="object-cover object-center"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="text-xs text-[#A4A8B0]">
                    {lightbox.images[lightbox.index].alt}
                  </p>
                  {lightbox.images.length > 1 && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox((lb) =>
                            lb
                              ? {
                                  ...lb,
                                  index: (lb.index - 1 + lb.images.length) % lb.images.length,
                                }
                              : null
                          )
                        }
                        aria-label="Previous photo"
                        className="rounded-[4px] border border-[#ECECEA]/15 px-2.5 py-1.5 text-xs text-[#ECECEA] transition-colors hover:border-[#7EA8E6]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox((lb) =>
                            lb ? { ...lb, index: (lb.index + 1) % lb.images.length } : null
                          )
                        }
                        aria-label="Next photo"
                        className="rounded-[4px] border border-[#ECECEA]/15 px-2.5 py-1.5 text-xs text-[#ECECEA] transition-colors hover:border-[#7EA8E6]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </MotionConfig>
  )
}
